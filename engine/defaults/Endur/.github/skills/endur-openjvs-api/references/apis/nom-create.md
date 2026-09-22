# NomCreate

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class NomCreate extends java.lang.Object`

This class contains methods for programmtically creating and altering Nominations.

## Constructors

### `NomCreate`

```java
public NomCreate()
```

No description documented.

## Methods

### `createData`

```java
public static Table createData() throws OException
```

Creates a table to use for booking nominations. The table created has 8 table columns (for purchases, sales, interconnect_receipts, interconnect_deliveris, pool_storage_imbalance_receipts, pools_storage_imbalance_deliveries, upstream and downstream). The table will have one row with an empty table in each column. This creates a set of tables that match the structure of the Nomination Creation Screen panels. When initially created the tables will be empty. Commands described below will be used to add data to these tables (in a fashion replicating what a user would do manually on the screen) so that the system knows what type of nomination to create. GUI: Trading Manager -> Blotters->Gas Scheduling->Nomination Creation Screen At the end of a script that uses this function, Destroy should be used. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** NOM_BookingCreateData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table booking_table = NomCreate.createData(); NomCreate.addICReceiptRow (booking_table, 29613, 1, 40019, 8300, 150); } }

### `Destroy`

```java
public static void Destroy( Table booking_table) throws OException
```

Destroys the booking table. This safely destroys the table structure. This should be done after a nomination has been processed to prevent duplication. This function needs to be called whenever table created by createData needs to be destroyed. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- booking_table - table to destroy. The booking_table is the main table that holds all of the sub-tables that are used to schedule to and from on the nom creation screen. There are a total of six tables: Purchases, Sales, Interconnect Receipts, Interconnect Deliveries, Pools/Storage/Imbalance Receipts, and Pools/Storage/Imbalance Deliveries. PSI stands for Pools/Storage/Imbalance and represents the two tables (receipt and delivery) that are displayed on the nom creation screen.

**Throws**
- OException

**AvsFunction:** NOM_BookingDestroyData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table; int delivery_id = 20138; int contract = 20211; int param_seq_num = 1; int location = 20311; double avail_quantity = 1000.0; double selected_quantity = 500.0; int tran_num = 23944; int deal_tracking_num = 23944; int version_number = 8; int retval = 0; Table status_table = Table.tableNew(); Nomination nomCheck = Nomination.create(); booking_table = NomCreate.createCommSchedData(); NomCreate.addInventoryDeliveryRow (booking_table, contract, param_seq_num, location, avail_quantity, selected_quantity, tran_num, deal_tracking_num, version_number); NomCreate.addSaleRow (booking_table, 29613, 1, 40019, 37314, 37314, 29613, 35805, 8300); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); OConsole.oprint("Retval \n" + retval); if (nom == nomCheck){ retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); } NomCreate.Destroy(booking_table); } }

### `addICReceiptRow`

```java
public static int addICReceiptRow( Table booking_table, int contract, int delivery_side, int location, double avail_quantity, double selected_quantity) throws OException
```

Adds a row to interconnect receipts table in booking table and fills in the values. The row will be added to the top of the table (I.e. the previous row 1 will become row 2). GUI: Trading Manager > Blotters > Gas Scheduling > Nom Creation MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- booking_table - The booking_table is the main table that holds all of the sub-tables that are used to schedule to and from on the nom creation screen. There are a total of six tables: Purchases, Sales, Interconnect Receipts, Interconnect Deliveries, Pools/Storage/Imbalance Receipts, and Pools/Storage/Imbalance Deliveries. PSI stands for Pools/Storage/Imbalance and represents the two tables (receipt and delivery) that are displayed on the nom creation screen.
- contract - service provider contract
- delivery_side - the delivery sode of the nomination
- location - deal location of the physical side
- avail_quantity - available quantity
- selected_quantity - selected quantity

**Throws**
- OException

**AvsFunction:** NOM_BookingAddICReceiptRow

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table booking_table = NomCreate.createData(); NomCreate.addICReceiptRow (booking_table, 29613, 1, 40019, 8300, 150); } }

### `addICDeliveryRow`

```java
public static int addICDeliveryRow( Table booking_table, int contract, int delivery_side, int location, double avail_quantity, double selected_quantity) throws OException
```

Adds an interconnect delivery row. GUI: Nom Creation Screen MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- booking_table - The booking_table is the main table that holds all of the sub-tables that are used to schedule to and from on the nom creation screen. There are a total of six tables: Purchases, Sales, Interconnect Receipts, Interconnect Deliveries, Pools/Storage/Imbalance Receipts, and Pools/Storage/Imbalance Deliveries. PSI stands for Pools/Storage/Imbalance and represents the two tables (receipt and delivery) that are displayed on the nom creation screen.
- contract - service provider contract
- delivery_side - delivery side of the nom
- location - deal location of the physical side
- avail_quantity - available quantity
- selected_quantity - selected quantity

**Throws**
- OException

**AvsFunction:** NOM_BookingAddICDeliveryRow

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table booking_table = NomCreate.createData(); NomCreate.addICDeliveryRow (booking_table, 29613, 1, 40019, 8300, 150); } }

### `addPSIReceiptRow`

```java
public static int addPSIReceiptRow( Table booking_table, int contract, int param_seq_num, int location, double avail_quantity, double selected_quantity, java.lang.String type, int tran_num, int deal_tracking_num, int version_number) throws OException
```

Adds a row to the psi receipt sub table in the booking_table and fills in the values. The first argument of the function booking_table is a table of sub tables, and the psi receipt sub table is one of the sub tables on column BOOKING_PSI_RECEIPTS_COL. The function adds a new row to the psi receipt sub table, and fills in all columns for the new row with values passed in from the argument list: contract, param_seq_num, location, avail_quantity, selected_quantity, type, tran_num, deal_tracking_num and version_number. GUI: Trading Manager > Blotters > Gas Scheduling > Nom Creation MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- booking_table - The booking_table is the main table that holds all of the sub-tables that are used to schedule to and from on the nom creation screen. There are a total of six tables: Purchases, Sales, Interconnect Receipts, Interconnect Deliveries, Pools/Storage/Imbalance Receipts, and Pools/Storage/Imbalance Deliveries. PSI stands for Pools/Storage/Imbalance and represents the two tables (receipt and delivery) that are displayed on the nom creation screen.
- contract - service provider contract
- param_seq_num - physical side
- location - deal location of the physical side
- avail_quantity - available quantity
- selected_quantity - selected quantity
- type - values of Pool, Storage, or Imbalance
- tran_num - deal tran number
- deal_tracking_num - deal tracking number
- version_number - deal version number

**Throws**
- OException

**AvsFunction:** NOM_BookingAddPSIReceiptRow

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table booking_table; int contract = 0; int param_seq_num = 0; int location = 0; double avail_quantity = 0; double selected_quantity = 0; String type = ""; int tran_num = 0; int deal_tracking_num = 0; int version_number = 0; int retval; booking_table = NomCreate.createData(); retval = NomCreate.addPSIReceiptRow (booking_table, contract, param_seq_num, location, avail_quantity, selected_quantity, type, tran_num, deal_tracking_num, version_number); } }

### `addPSIDeliveryRow`

```java
public static int addPSIDeliveryRow( Table booking_table, int contract, int param_seq_num, int location, double avail_quantity, double selected_quantity, java.lang.String type, int tran_num, int deal_tracking_num, int version_number) throws OException
```

Adds a row to the psi delivery sub table in the booking_table and fills in the values. The first argument of the function booking_table is a table of sub tables, and the psi delivery sub table is one of the sub tables on column BOOKING_PSI_DELIVERIES_COL. The function adds a new row to the psi delivery sub table, and fills in all columns for the new row with values passed in from the argument list: contract, param_seq_num, location, avail_quantity, selected_quantity, type, tran_num, deal_tracking_num and version_number. GUI: Trading Manager > Blotters > Gas Scheduling > Nom Creation MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- booking_table - The booking_table is the main table that holds all of the sub-tables that are used to schedule to and from on the nom creation screen. There are a total of six tables: Purchases, Sales, Interconnect Receipts, Interconnect Deliveries, Pools/Storage/Imbalance Receipts, and Pools/Storage/Imbalance Deliveries. PSI stands for Pools/Storage/Imbalance and represents the two tables (receipt and delivery) that are displayed on the nom creation screen.
- contract - service provider contract
- param_seq_num - physical side
- location - deal location of the physical side
- avail_quantity - available quantity
- selected_quantity - selected quantity
- type - values of Pool, Storage, or Imbalance
- tran_num - deal tran number
- deal_tracking_num - deal tracking number
- version_number - deal version number

**Throws**
- OException

**AvsFunction:** NOM_BookingAddPSIDeliveryRow

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table booking_table; int contract = 0; int param_seq_num = 0; int location = 0; double avail_quantity = 0; double selected_quantity = 0; String type = ""; int tran_num = 0; int deal_tracking_num = 0; int version_number = 0; int retval; booking_table = NomCreate.createData(); retval = NomCreate.addPSIDeliveryRow (booking_table, contract, param_seq_num, location, avail_quantity, selected_quantity, type, tran_num, deal_tracking_num, version_number); } }

### `setDealGrouping`

```java
public static int setDealGrouping( Table booking_table, int receipt_delivery, int on_off) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- booking_table -
- receipt_delivery -
- on_off -

**Throws**
- OException

**AvsFunction:** NOM_BookingSetDealGrouping

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table, status_table; int delivery_id, retval; delivery_id = 20138; status_table = Table.tableNew(); booking_table = NomCreate.createData(); NomCreate.addPurchaseRow(booking_table, 29613, 1, 40019, 29613, 8300, 150, 37801); NomCreate.addPurchaseRow(booking_table, 29614, 1, 40019, 29614, 8300, 150, 37801); NomCreate.setDealGrouping(booking_table, 0, 1); NomCreate.addSaleRow(booking_table, 29613, 1, 40019, 29613, 8300, 150, 37802); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_APPROVED, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_EXISTING, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_APPROVED, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_EXISTING, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); NomCreate.Destroy(booking_table); } }

### `NOM_Query`

```java
public static Table NOM_Query(int internal_lentity, int internal_bunit, int agent_lentity, int service_provider, int gas_day) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- internal_lentity -
- internal_bunit -
- agent_lentity -
- service_provider -
- gas_day -

**Throws**
- OException

**AvsFunction:** NOM_Query_int

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table results = NomCreate.NOM_Query(20005, 20009, 20005, 40005, 37257); results.viewTable(); } }

### `NOM_Query`

```java
public static Table NOM_Query(int internal_lentity, int internal_bunit, int agent_lentity, int service_provider, int gas_day, double min_display_volume) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- internal_lentity -
- internal_bunit -
- agent_lentity -
- service_provider -
- gas_day -
- min_display_volume -

**Throws**
- OException

**AvsFunction:** NOM_Query_int

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double min_display_volume = 0; Table results = NomCreate.NOM_Query(20005, 20009, 20005, 40005, 37257, min_display_volume); results.viewTable(); } }

### `NOM_Query`

```java
public static Table NOM_Query(int internal_lentity, int internal_bunit, int agent_lentity, int service_provider, int gas_day, double min_display_volume, int apply_min_display_volume_to_ip) throws OException
```

This function queries for purchase, sales, interconnect and PSI receipt and delivery records for the given criteria. GUI: Nom Creation Screen MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- internal_lentity - internal legal entity
- internal_bunit - internal business unit
- agent_lentity - agent legal entity
- service_provider - service provider
- gas_day - specifies the gas day
- min_display_volume - minimum display volume
- apply_min_display_volume_to_ip - applies the minimum display volume to the JP (TRUE or FALSE).

**Throws**
- OException

**AvsFunction:** NOM_Query_int

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int apply_min_display_volume_to_ip = 0; double min_display_volume = 0; Table results = NomCreate.NOM_Query(20005, 20009, 20005, 40005, 37257, min_display_volume, apply_min_display_volume_to_ip); results.viewTable(); } }

### `NOM_Query`

```java
public static Table NOM_Query( Table internal_lentity_table, Table external_lentity_table, int agent_lentity, int service_provider, int gas_day) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- internal_lentity_table -
- external_lentity_table -
- agent_lentity -
- service_provider -
- gas_day -

**Throws**
- OException

**AvsFunction:** NOM_Query_TablePtr

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table internal_lentity_table, external_lentity_table, results; int agent_lentity = 0, service_provider = 0, gas_day = 0; int int_le1 = 0, int_le2 = 0; int ext_le1 = 0, ext_le2 = 0; // get values for all integer and double variables here. internal_lentity_table = Table.tableNew ("int_le_tbl"); internal_lentity_table.addCol("int_le", COL_TYPE_ENUM.COL_INT); internal_lentity_table.addNumRows(2); internal_lentity_table.setInt(1, 1, int_le1); internal_lentity_table.setInt(1, 2, int_le2); external_lentity_table = Table.tableNew ("ext_le_tbl"); external_lentity_table.addCol("ext_le", COL_TYPE_ENUM.COL_INT); external_lentity_table.addNumRows(2); external_lentity_table.setInt(1, 1, ext_le1); external_lentity_table.setInt(1, 2, ext_le2); results = NomCreate.NOM_Query (internal_lentity_table, external_lentity_table, agent_lentity, service_provider, gas_day); results.viewTable(); } }

### `NOM_Query`

```java
public static Table NOM_Query( Table internal_lentity_table, Table external_lentity_table, int agent_lentity, int service_provider, int gas_day, double min_display_volume) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- internal_lentity_table -
- external_lentity_table -
- agent_lentity -
- service_provider -
- gas_day -
- min_display_volume -

**Throws**
- OException

**AvsFunction:** NOM_Query_TablePtr

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table internal_lentity_table, external_lentity_table, results; int agent_lentity = 0, service_provider = 0, gas_day = 0; double min_display_volume = 0; int int_le1 = 0, int_le2 = 0; int ext_le1 = 0, ext_le2 = 0; // get values for all integer and double variables here. internal_lentity_table = Table.tableNew ("int_le_tbl"); internal_lentity_table.addCol("int_le", COL_TYPE_ENUM.COL_INT); internal_lentity_table.addNumRows(2); internal_lentity_table.setInt(1, 1, int_le1); internal_lentity_table.setInt(1, 2, int_le2); external_lentity_table = Table.tableNew ("ext_le_tbl"); external_lentity_table.addCol("ext_le", COL_TYPE_ENUM.COL_INT); external_lentity_table.addNumRows(2); external_lentity_table.setInt(1, 1, ext_le1); external_lentity_table.setInt(1, 2, ext_le2); results = NomCreate.NOM_Query (internal_lentity_table, external_lentity_table, agent_lentity, service_provider, gas_day, min_display_volume); results.viewTable(); } }

### `NOM_Query`

```java
public static Table NOM_Query( Table internal_lentity_table, Table external_lentity_table, int agent_lentity, int service_provider, int gas_day, double min_display_volume, int apply_min_display_volume_to_ip) throws OException
```

This function queries for purchase, sales, interconnect and PSI receipt and delivery records for the given criteria. New prototype allows script writer to specify a table of internal_lentities and external_lentities in integer column one of each table, rather than just one of each. All other columns in provided tables are ignored. GUI: Nom Creation Screen MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- internal_lentity_table - Table , internal legal entities in column one of a table, should be freed by script after calling this function
- external_lentity_table - Table , internal business units in column one of a table, should be freed by script after calling this function
- agent_lentity - int , agent legal entity
- service_provider - int , service provider
- gas_day - int , specifies the gas day
- min_display_volume - double , minimum display volume, defaults to 1.0
- apply_min_display_volume_to_ip - int , applies the minimum display volume to the JP (TRUE or FALSE), defaults to FALSE

**Throws**
- OException

**AvsFunction:** NOM_Query_TablePtr

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table internal_lentity_table, external_lentity_table, results; int agent_lentity = 0, service_provider = 0, gas_day = 0; double min_display_volume = 0; int apply_min_display_volume_to_ip = 0; int int_le1 = 0, int_le2 = 0; int ext_le1 = 0, ext_le2 = 0; // get values for all integer and double variables here. internal_lentity_table = Table.tableNew ("int_le_tbl"); internal_lentity_table.addCol("int_le", COL_TYPE_ENUM.COL_INT); internal_lentity_table.addNumRows(2); internal_lentity_table.setInt(1, 1, int_le1); internal_lentity_table.setInt(1, 2, int_le2); external_lentity_table = Table.tableNew ("ext_le_tbl"); external_lentity_table.addCol("ext_le", COL_TYPE_ENUM.COL_INT); external_lentity_table.addNumRows(2); external_lentity_table.setInt(1, 1, ext_le1); external_lentity_table.setInt(1, 2, ext_le2); results = NomCreate.NOM_Query (internal_lentity_table, external_lentity_table, agent_lentity, service_provider, gas_day, min_display_volume, apply_min_display_volume_to_ip); results.viewTable(); } }

### `attachPathingTable`

```java
public static int attachPathingTable( Table booking_table, Table pathing_table) throws OException
```

Attaches pathing table to the booking table used for auto-nomination. This function is used to attach the results of the functions getCurrentPath and getOldPath to the booking table prior to calling process . Security privilege Create New Nomination (43002) is required to perform pathing using the process script function. Associated GUI: Nom Creation screen offers pathing functionality by right-clicking on any row in the purchases or sales panel and choosing "Adjust Current Path" or "Add to Old Path" MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- booking_table - Table , container used for nomination process data.
- pathing_table - Table , sub-table to be inserted into booking table: contains pathing data for aut-nomination.

**Throws**
- OException

**AvsFunction:** NOM_BookingAttachPathingTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table returnt = context.getReturnTable(); int k, retval, row; int delivery_id = 19000; int start_date = 37394; // May 20th 2002 int end_date = 37394; // May 20th 2002 int purchase_deal = 32301; int purchase_tran = 32301; int rec_loc = 41685; int transport_deal = 32304; int pool_loc = 40490; // Midcontinent Pool int external_lentity = 20724; String detailed_status; Nomination nom; Table booking_table; Table purchase, sale; Table status_table = Table.tableNew(); Table pathing_table; OConsole.oprint("Begin Auto Nomination Creation Script\n"); //Initialize Nomination and Set Critical Nom Attributes //--------------------------------------------------------------------------- nom = Nomination.create(); // Start with the Page Controls nom.setField(NOMF_FIELD.NOMF_NOMINATION_PIPELINE_ID.toInt(), 0, "", "NGPL"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_INTERNAL_LEGAL_ENTITY.toInt(), 0, "", "BRG HOLDINGS LP_LE"); nom.setField(NOMF_FIELD.NOMF_GLOBAL_GAS_DAY.toInt(), 0, "", "12-Feb-2004"); // Select the transport contract nom.setField(NOMF_FIELD.NOMF_NOMINATION_SERVICE_PROVIDER_CONTRACT_ID.toInt(), 0, "","jr0423"); // Set other nomination attributes nom.setField(NOMF_FIELD.NOMF_NOMINATION_END_DATE.toInt(), 0, "", "12-Feb-2004"); // Create Initial Data for Purchase to Pool Nomination //----------------------------------------------------------------------------- booking_table = NomCreate.createData(); NomCreate.addPurchaseRow (booking_table, purchase_deal, 1, rec_loc, purchase_tran, 102, 0, 0, external_lentity); pathing_table = nom.getCurrentPath(0, rec_loc, external_lentity); for (row = 2; row <= pathing_table.getNumRows(); row++){ pathing_table.delRow(row); } NomCreate.attachPathingTable(booking_table, pathing_table); // Process the Nomination retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_ADD_TO_OLD_PATH, status_table); detailed_status = status_table.getString(2, 1); OConsole.oprint ("Status Message: " + retval + " " + detailed_status + "\n"); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_ADD_TO_OLD_PATH, status_table); detailed_status = status_table.getString(2, 1); OConsole.oprint ("Status Message: " + retval + " " + detailed_status + "\n"); // Clean up the data created NomCreate.Destroy(booking_table); status_table.destroy(); } }

### `createCommSchedData`

```java
public static Table createCommSchedData() throws OException
```

Create a table to use for booking commodity nominations. The table created has 8 table columns (for purchases, sales, inventory_receipts, inventory_deliveries, transit_receipts, transit_deliveries). Table will have one row with an empty table in each column. GUI: Trading Manager -> Blotters->Commodity Scheduling->Nomination Creation Screen At the end of a script that uses this function, Destroy should be used. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** NOM_BookingCreateCommSchedData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table; int delivery_id = 20138; int contract = 20211; int param_seq_num = 1; int location = 20311; double avail_quantity = 1000.0; double selected_quantity = 500.0; int tran_num = 23944; int deal_tracking_num = 23944; int version_number = 8; int retval = 0; Table status_table = Table.tableNew(); Nomination nomCheck = Nomination.create(); booking_table = NomCreate.createCommSchedData(); NomCreate.addInventoryDeliveryRow (booking_table, contract, param_seq_num, location, avail_quantity, selected_quantity, tran_num, deal_tracking_num, version_number); NomCreate.addSaleRow (booking_table, 29613, 1, 40019, 37314, 37314, 29613, 35805, 8300); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); OConsole.oprint ("Retval \n" + retval); if (nom == nomCheck){ retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); } NomCreate.Destroy(booking_table); } }

### `addInventoryReceiptRow`

```java
public static int addInventoryReceiptRow( Table booking_table, int contract, int param_seq_num, int location, double avail_quantity, double selected_quantity, int tran_num, int deal_tracking_num, int version_number) throws OException
```

Adds a row to the inventory receipt sub table in the booking_table and fills in the values. The first argument of the function booking_table is a table of sub tables, and the psi receipt sub table is one of the sub tables on column BOOKING_PSI_RECEIPTS_COL. The function adds a new row to the psi receipt sub table, and fills in all columns for the new row with values passed in from the argument list: contract, param_seq_num, location, avail_quantity, selected_quantity, type, tran_num, deal_tracking_num and version_number. GUI: Trading Manager > Blotters > Gas Scheduling > Nom Creation MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- booking_table - The booking_table is the main table that holds all of the sub-tables that are used to schedule to and from on the nom creation screen. There are a total of six tables: Purchases, Sales, Interconnect Receipts, Interconnect Deliveries, Pools/Storage/Imbalance Receipts, and Pools/Storage/Imbalance Deliveries. PSI stands for Pools/Storage/Imbalance and represents the two tables (receipt and delivery) that are displayed on the nom creation screen.
- contract - service provider contract
- param_seq_num - physical side
- location - deal location of the physical side
- avail_quantity - available quantity
- selected_quantity - selected quantity
- tran_num - deal tran number
- deal_tracking_num - deal tracking number
- version_number - deal version number

**Throws**
- OException

**AvsFunction:** NOM_BookingAddInventoryReceiptRow

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, deal_num, location, quantity, version_num, contract; Transaction tran; Instrument ins; Table tblBooking; tran_num = 12345; tran = Transaction.retrieve(tran_num); ins = tran.getInsFromTran(); tblBooking = NomCreate.createData(); contract = 123; location = tran.getFieldInt(TRANF_FIELD.TRANF_LOCATION.toInt(), 0, ""); quantity = tran.getFieldInt(TRANF_FIELD.TRANF_DEAL_VOLUME.toInt(), 0, ""); deal_num = ins.getDealNum(); version_num = tran.getFieldInt(TRANF_FIELD.TRANF_VERSION_NUM.toInt(), 0, ""); NomCreate.addInventoryReceiptRow(tblBooking, contract, 0, location, quantity, quantity * .75, tran_num, deal_num, version_num); NomCreate.Destroy(tblBooking); } }

### `addInventoryDeliveryRow`

```java
public static int addInventoryDeliveryRow( Table booking_table, int contract, int param_seq_num, int location, double avail_quantity, double selected_quantity, int tran_num, int deal_tracking_num, int version_number) throws OException
```

Adds a row to the inventory delivery sub table in the booking_table and fills in the values. The first argument of the function booking_table is a table of sub tables, and the psi receipt sub table is one of the sub tables on column BOOKING_PSI_RECEIPTS_COL. The function adds a new row to the psi receipt sub table, and fills in all columns for the new row with values passed in from the argument list: contract, param_seq_num, location, avail_quantity, selected_quantity, type, tran_num, deal_tracking_num and version_number. GUI: Trading Manager > Blotters > Gas Scheduling > Nom Creation MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- booking_table - The booking_table is the main table that holds all of the sub-tables that are used to schedule to and from on the nom creation screen. There are a total of six tables: Purchases, Sales, Interconnect Receipts, Interconnect Deliveries, Pools/Storage/Imbalance Receipts, and Pools/Storage/Imbalance Deliveries. PSI stands for Pools/Storage/Imbalance and represents the two tables (receipt and delivery) that are displayed on the nom creation screen.
- contract - service provider contract
- param_seq_num - physical side
- location - deal location of the physical side
- avail_quantity - available quantity
- selected_quantity - selected quantity
- tran_num - deal tran number
- deal_tracking_num - deal tracking number
- version_number - deal version number

**Throws**
- OException

**AvsFunction:** NOM_BookingAddInventoryDeliveryRow

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table; int delivery_id = 20138; int contract = 20211; int param_seq_num = 1; int location = 20311; double avail_quantity = 1000.0; double selected_quantity = 500.0; int tran_num = 23944; int deal_tracking_num = 23944; int version_number = 8; int retval = 0; Table status_table = Table.tableNew(); Nomination nomCheck = Nomination.create(); booking_table = NomCreate.createCommSchedData(); NomCreate.addInventoryDeliveryRow (booking_table, contract, param_seq_num, location, avail_quantity, selected_quantity, tran_num, deal_tracking_num, version_number); NomCreate.addSaleRow (booking_table, 29613, 1, 40019, 37314, 37314, 29613, 35805, 8300); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); OConsole.oprint ("Retval \n" + retval); if (nom == nomCheck){ retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); } NomCreate.Destroy(booking_table); } }

### `addTransitReceiptRow`

```java
public static int addTransitReceiptRow( Table booking_table, int contract, int param_seq_num, int location, double avail_quantity, double selected_quantity, int tran_num, int deal_tracking_num, int version_number) throws OException
```

Adds a row to the transit receipt sub table in the booking_table and fills in the values. The first argument of the function booking_table is a table of sub tables, and the psi receipt sub table is one of the sub tables on column BOOKING_PSI_RECEIPTS_COL. The function adds a new row to the psi receipt sub table, and fills in all columns for the new row with values passed in from the argument list: contract, param_seq_num, location, avail_quantity, selected_quantity, type, tran_num, deal_tracking_num and version_number. GUI: Trading Manager > Blotters > Gas Scheduling > Nom Crea MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- booking_table - The booking_table is the main table that holds all of the sub-tables that are used to schedule to and from on the nom creation screen. There are a total of six tables: Purchases, Sales, Interconnect Receipts, Interconnect Deliveries, Pools/Storage/Imbalance Receipts, and Pools/Storage/Imbalance Deliveries. PSI stands for Pools/Storage/Imbalance and represents the two tables (receipt and delivery) that are displayed on the nom creation screen.
- contract - service provider contract
- param_seq_num - physical side
- location - deal location of the physical side
- avail_quantity - available quantity
- selected_quantity - selected quantity
- tran_num - deal tran number
- deal_tracking_num - deal tracking number
- version_number - deal version number

**Throws**
- OException

**AvsFunction:** NOM_BookingAddTransitReceiptRow

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table; int delivery_id = 20138; int contract = 20211; int param_seq_num = 1; int location = 20311; double avail_quantity = 1000.0; double selected_quantity = 500.0; int tran_num = 23944; int deal_tracking_num = 23944; int version_number = 8; int retval = 0; Table status_table = Table.tableNew(); Nomination nomCheck = Nomination.create(); booking_table = NomCreate.createCommSchedData(); NomCreate.addTransitReceiptRow (booking_table, contract, param_seq_num, location, avail_quantity, selected_quantity, tran_num, deal_tracking_num, version_number); NomCreate.addSaleRow (booking_table, 29613, 1, 40019, 37314, 37314, 29613, 35805, 8300); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); OConsole.oprint ("Retval \n" + retval); if (nom != nomCheck){ retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); } NomCreate.Destroy(booking_table); } }

### `addTransitDeliveryRow`

```java
public static int addTransitDeliveryRow( Table booking_table, int contract, int param_seq_num, int location, double avail_quantity, double selected_quantity, int tran_num, int deal_tracking_num, int version_number) throws OException
```

Adds a row to the transit delivery sub table in the booking_table and fills in the values. The first argument of the function booking_table is a table of sub tables, and the psi receipt sub table is one of the sub tables on column BOOKING_PSI_RECEIPTS_COL. The function adds a new row to the psi receipt sub table, and fills in all columns for the new row with values passed in from the argument list: contract, param_seq_num, location, avail_quantity, selected_quantity, type, tran_num, deal_tracking_num and version_number. GUI: Trading Manager > Blotters > Gas Scheduling > Nom Creation MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- booking_table - The booking_table is the main table that holds all of the sub-tables that are used to schedule to and from on the nom creation screen. There are a total of six tables: Purchases, Sales, Interconnect Receipts, Interconnect Deliveries, Pools/Storage/Imbalance Receipts, and Pools/Storage/Imbalance Deliveries. PSI stands for Pools/Storage/Imbalance and represents the two tables (receipt and delivery) that are displayed on the nom creation screen.
- contract - service provider contract
- param_seq_num - physical side
- location - deal location of the physical side
- avail_quantity - available quantity
- selected_quantity - selected quantity
- tran_num - deal tran number
- deal_tracking_num - deal tracking number
- version_number - deal version number

**Throws**
- OException

**AvsFunction:** NOM_BookingAddTransitDeliveryRow

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table; int delivery_id = 20138; int contract = 20211; int param_seq_num = 1; int location = 20311; double avail_quantity = 1000.0; double selected_quantity = 500.0; int tran_num = 23944; int deal_tracking_num = 23944; int version_number = 8; int retval = 0; Table status_table = Table.tableNew(); Nomination nomCheck = Nomination.create(); booking_table = NomCreate.createCommSchedData(); NomCreate.addTransitDeliveryRow (booking_table, contract, param_seq_num, location, avail_quantity, selected_quantity, tran_num, deal_tracking_num, version_number); NomCreate.addSaleRow (booking_table, 29613, 1, 40019, 37314, 37314, 29613, 35805, 8300); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); OConsole.oprint ("Retval \n" + retval); if (nom != nomCheck){ retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); } NomCreate.Destroy(booking_table); } }

### `querySchedPathIds`

```java
public static Table querySchedPathIds(int location_id, int date) throws OException
```

This is used to determine the user-defined schedule paths that available from a chosen location on a given date. @location_id - chosen receipt location. @date - chosen date. @return - Table with data from the database table sched_path which match the input criteria. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- location_id -
- date -

**Throws**
- OException

**AvsFunction:** NOM_Query_SchedPathIds

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int k, retval, row; String date_string = "5-jan-2007"; int start_date = OCalendar.strToDate(date_string); int end_date = OCalendar.strToDate(date_string); int purchase_deal1 = 21006; int purchase_tran1 = 21006; int purchase_verno1 = 18; int external_lentity = 20169; int rec_loc = 89694; int do_it = 1 ; String detailed_status; Nomination nom; Table booking_table; Table purchase_table; Table status_table = Table.tableNew(); Table sched_path_table; int sched_path_id; Nomination nomCheck = Nomination.create(); OConsole.oprint("Begin Nomination Creation Script\n"); //Initialize Nomination and Set Critical Nom Attributes //--------------------------------------------------------------------------- nom = Nomination.create(); // Start with the Page Controls nom.setField(NOMF_FIELD.NOMF_NOMINATION_PIPELINE_ID.toInt(), 0, "", "NGPL"); // Set other nomination attributes nom.setField(NOMF_FIELD.NOMF_NOMINATION_START_DATE.toInt(), 0, "", "12-Jan-2007"); //----------------------------------------------------------------------------- booking_table = NomCreate.createData(); NomCreate.addPurchaseRow (booking_table, purchase_deal1, 1, rec_loc, purchase_tran1, purchase_verno1, 500.0, 0.0, external_lentity); sched_path_table = NomCreate.querySchedPathIds(rec_loc, OCalendar.strToDate("12-Jan-2007")); sched_path_id = sched_path_table.getInt("sched_path_id", 1); NomCreate.setSchedPathIds(booking_table, "Purchases", 1, sched_path_id); // Process the Nomination retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); detailed_status = status_table.getString(2, 1); status_table.setTableTitle("describe status"); status_table.viewTable(); OConsole.oprint("Status Message: " + retval + " " + detailed_status + "\n"); if (nom == nomCheck){ retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); detailed_status = status_table.getString(2, 1); OConsole.oprint ("Status Message: " + retval + " " + detailed_status + "\n"); status_table.setTableTitle("process status"); status_table.viewTable(); } // Clean up the data created NomCreate.Destroy(booking_table); status_table.destroy(); } }

### `setSchedPathIds`

```java
public static int setSchedPathIds( Table booking_table, java.lang.String table_name, int row, int sched_path_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- booking_table -
- table_name -
- row -
- sched_path_id -

**Throws**
- OException

**AvsFunction:** NOM_BookingSetSchedPathId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int k, retval, row; String date_string = "5-jan-2007"; int start_date = OCalendar.strToDate(date_string); int end_date = OCalendar.strToDate(date_string); int purchase_deal1 = 21006; int purchase_tran1 = 21006; int purchase_verno1 = 18; int external_lentity = 20169; int rec_loc = 89694; int do_it = 1 ; String detailed_status; Nomination nom; Table booking_table; Table purchase_table; Table status_table = Table.tableNew(); Table sched_path_table; int sched_path_id; Nomination nomCheck = Nomination.create(); OConsole.oprint("Begin Nomination Creation Script\n"); //Initialize Nomination and Set Critical Nom Attributes //--------------------------------------------------------------------------- nom = Nomination.create(); // Start with the Page Controls nom.setField(NOMF_FIELD.NOMF_NOMINATION_PIPELINE_ID.toInt(), 0, "", "NGPL"); // Set other nomination attributes nom.setField(NOMF_FIELD.NOMF_NOMINATION_START_DATE.toInt(), 0, "", "12-Jan-2007"); //----------------------------------------------------------------------------- booking_table = NomCreate.createData(); NomCreate.addPurchaseRow (booking_table, purchase_deal1, 1, rec_loc, purchase_tran1, purchase_verno1, 500.0, 0.0, external_lentity); sched_path_table = NomCreate.querySchedPathIds(rec_loc, OCalendar.strToDate("12-Jan-2007")); sched_path_id = sched_path_table.getInt("sched_path_id", 1); NomCreate.setSchedPathIds(booking_table, "Purchases", 1, sched_path_id); // Process the Nomination retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); detailed_status = status_table.getString(2, 1); status_table.setTableTitle("describe status"); status_table.viewTable(); OConsole.oprint("Status Message: " + retval + " " + detailed_status + "\n"); if (nom == nomCheck){ retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); detailed_status = status_table.getString(2, 1); OConsole.oprint ("Status Message: " + retval + " " + detailed_status + "\n"); status_table.setTableTitle("process status"); status_table.viewTable(); } // Clean up the data created NomCreate.Destroy(booking_table); status_table.destroy(); } }

### `setSchedPathIds`

```java
public static int setSchedPathIds( Table booking_table, java.lang.String table_name, int row, int sched_path_id, int delivery_loc_type) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- booking_table -
- table_name -
- row -
- sched_path_id -
- delivery_loc_type -

**Throws**
- OException

**AvsFunction:** NOM_BookingSetSchedPathId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int k, retval, row; String date_string = "5-jan-2007"; int start_date = OCalendar.strToDate(date_string); int end_date = OCalendar.strToDate(date_string); int purchase_deal1 = 21006; int purchase_tran1 = 21006; int purchase_verno1 = 18; int external_lentity = 20169; int rec_loc = 89694; int do_it = 1 ; String detailed_status; Nomination nom; Table booking_table; Table purchase_table; Table status_table = Table.tableNew(); Table sched_path_table; int sched_path_id; Nomination nomCheck = Nomination.create(); int delivery_loc_type = 0; OConsole.oprint("Begin Nomination Creation Script\n"); //Initialize Nomination and Set Critical Nom Attributes //--------------------------------------------------------------------------- nom = Nomination.create(); // Start with the Page Controls nom.setField(NOMF_FIELD.NOMF_NOMINATION_PIPELINE_ID.toInt(), 0, "", "NGPL"); // Set other nomination attributes nom.setField(NOMF_FIELD.NOMF_NOMINATION_START_DATE.toInt(), 0, "", "12-Jan-2007"); //----------------------------------------------------------------------------- booking_table = NomCreate.createData(); NomCreate.addPurchaseRow (booking_table, purchase_deal1, 1, rec_loc, purchase_tran1, purchase_verno1, 500.0, 0.0, external_lentity); sched_path_table = NomCreate.querySchedPathIds(rec_loc, OCalendar.strToDate("12-Jan-2007")); sched_path_id = sched_path_table.getInt("sched_path_id", 1); NomCreate.setSchedPathIds(booking_table, "Purchases", 1, sched_path_id, delivery_loc_type); // Process the Nomination retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); detailed_status = status_table.getString(2, 1); status_table.setTableTitle("describe status"); status_table.viewTable(); OConsole.oprint("Status Message: " + retval + " " + detailed_status + "\n"); if (nom == nomCheck){ retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); detailed_status = status_table.getString(2, 1); OConsole.oprint ("Status Message: " + retval + " " + detailed_status + "\n"); status_table.setTableTitle("process status"); status_table.viewTable(); } // Clean up the data created NomCreate.Destroy(booking_table); status_table.destroy(); } }

### `setSchedPathIds`

```java
public static int setSchedPathIds( Table booking_table, java.lang.String table_name, int row, int sched_path_id, int delivery_loc_type, int ic_deal_num) throws OException
```

In order to create a nomination on a user-defined schedule path, use this function to set the needed fields in the nom booking table. @booking_table - Table created by calling NOM_BookingCreateData, and to which a row has been added as the receipt side of the nomination. @table_name - the sub-table in the booking table to be modified, eg, "Purchases", "IC_Receipts", "PSI_Receipts", "Inventory_Receipts", "Transit_Receipts". @row - The row in the sub-table to be modifed, where the sub-table was specified by trhe previous parameter. @sched_path_id - The selected sched_path_id for the nomination. @delivery_loc_type - Optional parameter to override the delivery_loc_type for the last segment of the path. @ic_deal_num - Optional parameter which, used in conjunction with the delivery_loc_type, to chose a different delivery deal number for the last segment of the path. @return 1 - on success 0 - on failure MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- booking_table -
- table_name -
- row -
- sched_path_id -
- delivery_loc_type -
- ic_deal_num -

**Throws**
- OException

**AvsFunction:** NOM_BookingSetSchedPathId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int k, retval, row; String date_string = "5-jan-2007"; int start_date = OCalendar.strToDate(date_string); int end_date = OCalendar.strToDate(date_string); int purchase_deal1 = 21006; int purchase_tran1 = 21006; int purchase_verno1 = 18; int external_lentity = 20169; int rec_loc = 89694; int do_it = 1 ; String detailed_status; Nomination nom; Table booking_table; Table purchase_table; Table status_table = Table.tableNew(); Table sched_path_table; int sched_path_id; Nomination nomCheck = Nomination.create(); int delivery_loc_type = 0; int ic_deal_num = 0; OConsole.oprint("Begin Nomination Creation Script\n"); //Initialize Nomination and Set Critical Nom Attributes //--------------------------------------------------------------------------- nom = Nomination.create(); // Start with the Page Controls nom.setField(NOMF_FIELD.NOMF_NOMINATION_PIPELINE_ID.toInt(), 0, "", "NGPL"); // Set other nomination attributes nom.setField(NOMF_FIELD.NOMF_NOMINATION_START_DATE.toInt(), 0, "", "12-Jan-2007"); //----------------------------------------------------------------------------- booking_table = NomCreate.createData(); NomCreate.addPurchaseRow (booking_table, purchase_deal1, 1, rec_loc, purchase_tran1, purchase_verno1, 500.0, 0.0, external_lentity); sched_path_table = NomCreate.querySchedPathIds(rec_loc, OCalendar.strToDate("12-Jan-2007")); sched_path_id = sched_path_table.getInt("sched_path_id", 1); NomCreate.setSchedPathIds(booking_table, "Purchases", 1, sched_path_id, delivery_loc_type, ic_deal_num); // Process the Nomination retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); detailed_status = status_table.getString(2, 1); status_table.setTableTitle("describe status"); status_table.viewTable(); OConsole.oprint("Status Message: " + retval + " " + detailed_status + "\n"); if (nom == nomCheck){ retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); detailed_status = status_table.getString(2, 1); OConsole.oprint ("Status Message: " + retval + " " + detailed_status + "\n"); status_table.setTableTitle("process status"); status_table.viewTable(); } // Clean up the data created NomCreate.Destroy(booking_table); status_table.destroy(); } }

### `addPurchaseRow`

```java
public static int addPurchaseRow( Table booking_table, int deal_tracking_num, int param_seq_num, int location, int tran_num, int version_number, double avail_quantity, double selected_quantity) throws OException
```

Adds a row to the booking table in the purchase table and fills in the values. The row will be added to the top of the table (I.e. the previous row 1 will become row 2). GUI: Trading Manager > Blotters > Gas Scheduling > Nom Creation MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- booking_table - The booking_table is the main table that holds all of the sub-tables that are used to schedule to and from on the nom creation screen. There are a total of six tables: Purchases, Sales, Interconnect Receipts, Interconnect Deliveries, Pools/Storage/Imbalance Receipts, and Pools/Storage/Imbalance Deliveries. PSI stands for Pools/Storage/Imbalance and represents the two tables (receipt and delivery) that are displayed on the nom creation screen.
- deal_tracking_num - deal tracking number (added in V70R1)
- param_seq_num - physical side
- location - deal location of the physical side
- tran_num - tran_num of the deal (added in V70R1)
- version_number - version number of deal
- avail_quantity - available quantity
- selected_quantity - selected quantity

**Throws**
- OException

**AvsFunction:** NOM_BookingAddPurchaseRow

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table; int delivery_id = 20138; int retval = 0; Table status_table = Table.tableNew(); Nomination nomCheck = Nomination.create(); booking_table = NomCreate.createData(); NomCreate.addPurchaseRow (booking_table, 29613, 1, 40019, 29613, 1, 35805, 150); NomCreate.addSaleRow (booking_table, 29614, 1, 40049, 29614, 1, 35807, 50); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); OConsole.oprint ("Retval \n" + retval); if (nom != nomCheck){ retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); } NomCreate.Destroy(booking_table); } }

### `addPurchaseRow`

```java
public static int addPurchaseRow( Table booking_table, int deal_tracking_num, int param_seq_num, int location, int tran_num, int version_number, double avail_quantity, double selected_quantity, int external_lentity) throws OException
```

Adds a row to the booking table in the purchase table and fills in the values. The row will be added to the top of the table (I.e. the previous row 1 will become row 2). GUI: Trading Manager > Blotters > Gas Scheduling > Nom Creation MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- booking_table - The booking_table is the main table that holds all of the sub-tables that are used to schedule to and from on the nom creation screen. There are a total of six tables: Purchases, Sales, Interconnect Receipts, Interconnect Deliveries, Pools/Storage/Imbalance Receipts, and Pools/Storage/Imbalance Deliveries. PSI stands for Pools/Storage/Imbalance and represents the two tables (receipt and delivery) that are displayed on the nom creation screen.
- deal_tracking_num - deal tracking number (added in V70R1)
- param_seq_num - physical side
- location - deal location of the physical side
- tran_num - tran_num of the deal (added in V70R1)
- version_number - version number of deal
- avail_quantity - available quantity
- selected_quantity - selected quantity
- external_lentity - Typically, the External Legal Entity of the Deal being added. Required for nominations using system service provider types IC Back-to-Back, Bookout, and Back-to-Back. Defaults to 0.

**Throws**
- OException

**AvsFunction:** NOM_BookingAddPurchaseRow

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table; int delivery_id = 20138; int retval = 0; int external_lentity = 0; Table status_table = Table.tableNew(); Nomination nomCheck = Nomination.create(); booking_table = NomCreate.createData(); NomCreate.addPurchaseRow (booking_table, 29613, 1, 40019, 29613, 1, 35805, 150, external_lentity); NomCreate.addSaleRow (booking_table, 29614, 1, 40049, 29614, 1, 35807, 50, external_lentity); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); OConsole.oprint ("Retval \n" + retval); if (nom != nomCheck){ retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); } NomCreate.Destroy(booking_table); } }

### `addPurchaseRow`

```java
public static int addPurchaseRow( Table booking_table, int deal_tracking_num, int param_seq_num, int location, int tran_num, int version_number, double avail_quantity, double selected_quantity, int external_lentity, int internal_lentity) throws OException
```

Adds a row to the booking table in the purchase table and fills in the values. The row will be added to the top of the table (I.e. the previous row 1 will become row 2). GUI: Trading Manager > Blotters > Gas Scheduling > Nom Creation MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- booking_table - The booking_table is the main table that holds all of the sub-tables that are used to schedule to and from on the nom creation screen. There are a total of six tables: Purchases, Sales, Interconnect Receipts, Interconnect Deliveries, Pools/Storage/Imbalance Receipts, and Pools/Storage/Imbalance Deliveries. PSI stands for Pools/Storage/Imbalance and represents the two tables (receipt and delivery) that are displayed on the nom creation screen.
- deal_tracking_num - deal tracking number (added in V70R1)
- param_seq_num - physical side
- location - deal location of the physical side
- tran_num - tran_num of the deal (added in V70R1)
- version_number - version number of deal
- avail_quantity - available quantity
- selected_quantity - selected quantity
- external_lentity - Typically, the External Legal Entity of the Deal being added. Required for nominations using system service provider types IC Back-to-Back, Bookout, and Back-to-Back. Defaults to 0.
- internal_lentity - Typically, the Internal Legal Entity of the Deal being added. Required for nominations using system service provider types IC Back-to-Back, Bookout, and Back-to-Back. Defaults to 0.

**Throws**
- OException

**AvsFunction:** NOM_BookingAddPurchaseRow

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table; int delivery_id = 20138; int retval = 0; int external_lentity = 0; int internal_lentity = 0; Table status_table = Table.tableNew(); Nomination nomCheck = Nomination.create(); booking_table = NomCreate.createData(); NomCreate.addPurchaseRow (booking_table, 29613, 1, 40019, 29613, 1, 35805, 150, external_lentity, internal_entity); NomCreate.addSaleRow (booking_table, 29614, 1, 40049, 29614, 1, 35807, 50, external_lentity, internal_entity); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); OConsole.oprint ("Retval \n" + retval); if (nom != nomCheck){ retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); } NomCreate.Destroy(booking_table); } }

### `addSaleRow`

```java
public static int addSaleRow( Table booking_table, int deal_tracking_num, int param_seq_num, int location, int tran_num, int version_number, double avail_quantity, double selected_quantity) throws OException
```

Adds a row to the booking table in the sales table and fills in the values. The row will be added to the top of the table (I.e. the previous row 1 will become row 2). GUI: Trading Manager > Blotters > Gas Scheduling > Nom Creation MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- booking_table - The booking_table is the main table that holds all of the sub-tables that are used to schedule to and from on the nom creation screen. There are a total of six tables: Purchases, Sales, Interconnect Receipts, Interconnect Deliveries, Pools/Storage/Imbalance Receipts, and Pools/Storage/Imbalance Deliveries. PSI stands for Pools/Storage/Imbalance and represents the two tables (receipt and delivery) that are displayed on the nom creation screen.
- deal_tracking_num - deal tracking number (added in V70R1)
- param_seq_num - physical side
- location - deal location of the physical side
- tran_num - tran_num of the deal (added in V70R1)
- version_number - version number of deal
- avail_quantity - available quantity
- selected_quantity - selected quantity

**Throws**
- OException

**AvsFunction:** NOM_BookingAddSaleRow

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table; int delivery_id = 20138; int retval = 0; Table status_table = Table.tableNew(); Nomination nomCheck = Nomination.create(); booking_table = NomCreate.createData(); NomCreate.addPurchaseRow (booking_table, 29613, 1, 40019, 29613, 1, 35805, 150); NomCreate.addSaleRow (booking_table, 29614, 1, 40049, 29614, 1, 35807, 50); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); OConsole.oprint ("Retval \n" + retval); if (nom != nomCheck){ retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); } NomCreate.Destroy(booking_table); } }

### `addSaleRow`

```java
public static int addSaleRow( Table booking_table, int deal_tracking_num, int param_seq_num, int location, int tran_num, int version_number, double avail_quantity, double selected_quantity, int external_lentity) throws OException
```

Adds a row to the booking table in the sales table and fills in the values. The row will be added to the top of the table (I.e. the previous row 1 will become row 2). GUI: Trading Manager > Blotters > Gas Scheduling > Nom Creation MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- booking_table - The booking_table is the main table that holds all of the sub-tables that are used to schedule to and from on the nom creation screen. There are a total of six tables: Purchases, Sales, Interconnect Receipts, Interconnect Deliveries, Pools/Storage/Imbalance Receipts, and Pools/Storage/Imbalance Deliveries. PSI stands for Pools/Storage/Imbalance and represents the two tables (receipt and delivery) that are displayed on the nom creation screen.
- deal_tracking_num - deal tracking number (added in V70R1)
- param_seq_num - physical side
- location - deal location of the physical side
- tran_num - tran_num of the deal (added in V70R1)
- version_number - version number of deal
- avail_quantity - available quantity
- selected_quantity - selected quantity
- external_lentity - Typically, the External Legal Entity of the Deal being added. Required for nominations using system service provider types IC Back-to-Back, Bookout, and Back-to-Back. Defaults to 0.

**Throws**
- OException

**AvsFunction:** NOM_BookingAddSaleRow

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table; int delivery_id = 20138; int retval = 0; int external_lentity = 0; Table status_table = Table.tableNew(); Nomination nomCheck = Nomination.create(); booking_table = NomCreate.createData(); NomCreate.addPurchaseRow (booking_table, 29613, 1, 40019, 29613, 1, 35805, 150, external_lentity); NomCreate.addSaleRow (booking_table, 29614, 1, 40049, 29614, 1, 35807, 50, external_lentity); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); OConsole.oprint ("Retval \n" + retval); if (nom != nomCheck){ retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); } NomCreate.Destroy(booking_table); } }

### `addSaleRow`

```java
public static int addSaleRow( Table booking_table, int deal_tracking_num, int param_seq_num, int location, int tran_num, int version_number, double avail_quantity, double selected_quantity, int external_lentity, int internal_lentity) throws OException
```

Adds a row to the booking table in the sales table and fills in the values. The row will be added to the top of the table (I.e. the previous row 1 will become row 2). GUI: Trading Manager > Blotters > Gas Scheduling > Nom Creation MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- booking_table - The booking_table is the main table that holds all of the sub-tables that are used to schedule to and from on the nom creation screen. There are a total of six tables: Purchases, Sales, Interconnect Receipts, Interconnect Deliveries, Pools/Storage/Imbalance Receipts, and Pools/Storage/Imbalance Deliveries. PSI stands for Pools/Storage/Imbalance and represents the two tables (receipt and delivery) that are displayed on the nom creation screen.
- deal_tracking_num - deal tracking number (added in V70R1)
- param_seq_num - physical side
- location - deal location of the physical side
- tran_num - tran_num of the deal (added in V70R1)
- version_number - version number of deal
- avail_quantity - available quantity
- selected_quantity - selected quantity
- external_lentity - Typically, the External Legal Entity of the Deal being added. Required for nominations using system service provider types IC Back-to-Back, Bookout, and Back-to-Back. Defaults to 0.
- internal_lentity - Typically, the Internal Legal Entity of the Deal being added. Required for nominations using system service provider types IC Back-to-Back, Bookout, and Back-to-Back. Defaults to 0.

**Throws**
- OException

**AvsFunction:** NOM_BookingAddSaleRow

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table; int delivery_id = 20138; int retval = 0; int external_lentity = 0; int internal_lentity = 0; Table status_table = Table.tableNew(); Nomination nomCheck = Nomination.create(); booking_table = NomCreate.createData(); NomCreate.addPurchaseRow (booking_table, 29613, 1, 40019, 29613, 1, 35805, 150, external_lentity, internal_entity); NomCreate.addSaleRow (booking_table, 29614, 1, 40049, 29614, 1, 35807, 50, external_lentity, internal_entity); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); OConsole.oprint ("Retval \n" + retval); if (nom != nomCheck){ retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); } NomCreate.Destroy(booking_table); } }

### `addDUOMPurchaseRow`

```java
public static OLF_RETURN_CODE addDUOMPurchaseRow( Table booking_table, int deal_tracking_num, int param_seq_num, int location, int tran_num, int version_number, double avail_sec_quantity, double selected_sec_quantity) throws OException
```

Add a Purchase Row to the Nom Booking table with secondary quantities for a DUOM Nom GUI: Trading Manager > Blotters > Gas Scheduling > Nom Creation MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- booking_table - The booking_table is the main table that holds all of the sub-tables that are used to schedule to and from on the nom creation screen. There are a total of six tables: Purchases, Sales, Interconnect Receipts, Interconnect Deliveries, Pools/Storage/Imbalance Receipts, and Pools/Storage/Imbalance Deliveries. PSI stands for Pools/Storage/Imbalance and represents the two tables (receipt and delivery) that are displayed on the nom creation screen.
- deal_tracking_num - deal tracking numbe
- param_seq_num - physical side
- location - deal location of the physical side
- tran_num - tran_num of the deal
- version_number - Version
- avail_sec_quantity - available secondary quantity
- selected_sec_quantity - selected secondary quantity

**Returns:** returns OLF_RETURN_SUCCEED on success and will throw exception on failure

**Throws**
- OException

**AvsFunction:** NOM_BookingAddDUOMPurchaseRow

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table; int delivery_id = 20138; int retval = 0; Table status_table = Table.tableNew(); Nomination nomCheck = Nomination.create(); booking_table = NomCreate.createData(); NomCreate.addDUOMPurchaseRow (booking_table, 29613, 1, 40019, 29613, 1, 35805, 150); NomCreate.addDUOMICDeliveryRow (booking_table, 29614, 1, 40049, 29614, 1); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); OConsole.oprint ("Retval \n" + retval); if (nom != nomCheck){ retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); } NomCreate.Destroy(booking_table); } }

### `addDUOMPurchaseRow`

```java
public static OLF_RETURN_CODE addDUOMPurchaseRow( Table booking_table, int deal_tracking_num, int param_seq_num, int location, int tran_num, int version_number, double avail_sec_quantity, double selected_sec_quantity, int external_lentity) throws OException
```

Add a Purchase Row to the Nom Booking table with secondary quantities for a DUOM Nom GUI: Trading Manager > Blotters > Gas Scheduling > Nom Creation MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- booking_table - The booking_table is the main table that holds all of the sub-tables that are used to schedule to and from on the nom creation screen. There are a total of six tables: Purchases, Sales, Interconnect Receipts, Interconnect Deliveries, Pools/Storage/Imbalance Receipts, and Pools/Storage/Imbalance Deliveries. PSI stands for Pools/Storage/Imbalance and represents the two tables (receipt and delivery) that are displayed on the nom creation screen.
- deal_tracking_num - deal tracking number
- param_seq_num - physical side
- location - deal location of the physical side
- tran_num - tran_num of the deal
- version_number - Version
- avail_sec_quantity - available secondary quantity
- selected_sec_quantity - selected secondary quantity
- external_lentity - Ext Legal Entity

**Returns:** returns OLF_RETURN_SUCCEED on success and will throw exception on failure

**Throws**
- OException

**AvsFunction:** NOM_BookingAddDUOMPurchaseRow

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table; int delivery_id = 20138; int retval = 0; int external_lentity = 0; Table status_table = Table.tableNew(); Nomination nomCheck = Nomination.create(); booking_table = NomCreate.createData(); NomCreate.addDUOMPurchaseRow (booking_table, 29613, 1, 40019, 29613, 1, 35805, 150, external_lentity); NomCreate.addDUOMICDeliveryRow (booking_table, 29614, 1, 40049, 29614, 1); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); OConsole.oprint ("Retval \n" + retval); if (nom != nomCheck){ retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); } NomCreate.Destroy(booking_table); } }

### `addDUOMSaleRow`

```java
public static OLF_RETURN_CODE addDUOMSaleRow( Table booking_table, int deal_tracking_num, int param_seq_num, int location, int tran_num, int version_number, double avail_sec_quantity, double selected_sec_quantity) throws OException
```

Add a Sale Row to the Nom Booking table with secondary quantities for a DUOM Nom GUI: Trading Manager > Blotters > Gas Scheduling > Nom Creation MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- booking_table - The booking_table is the main table that holds all of the sub-tables that are used to schedule to and from on the nom creation screen. There are a total of six tables: Purchases, Sales, Interconnect Receipts, Interconnect Deliveries, Pools/Storage/Imbalance Receipts, and Pools/Storage/Imbalance Deliveries. PSI stands for Pools/Storage/Imbalance and represents the two tables (receipt and delivery) that are displayed on the nom creation screen.
- deal_tracking_num - deal tracking num
- param_seq_num - physical side
- location - deal location of the physical side
- tran_num - tran_num of the deal
- version_number - version
- avail_sec_quantity - available secondary quantity
- selected_sec_quantity - selected secondary quantity

**Returns:** returns OLF_RETURN_SUCCEED on success and will throw exception on failure

**Throws**
- OException

**AvsFunction:** NOM_BookingAddDUOMSaleRow

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table; int delivery_id = 20138; int retval = 0; Table status_table = Table.tableNew(); Nomination nomCheck = Nomination.create(); booking_table = NomCreate.createData(); NomCreate.addDUOMSaleRow (booking_table, 29613, 1, 40019, 29613, 1, 35805, 150); NomCreate.addDUOMICReceiptRow (booking_table, 29614, 1, 40049, 29614, 1); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); OConsole.oprint ("Retval \n" + retval); if (nom != nomCheck){ retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); } NomCreate.Destroy(booking_table); } }

### `addDUOMSaleRow`

```java
public static OLF_RETURN_CODE addDUOMSaleRow( Table booking_table, int deal_tracking_num, int param_seq_num, int location, int tran_num, int version_number, double avail_sec_quantity, double selected_sec_quantity, int external_lentity) throws OException
```

Add a Sale Row to the Nom Booking table with secondary quantities for a DUOM Nom GUI: Trading Manager > Blotters > Gas Scheduling > Nom Creation MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- booking_table - The booking_table is the main table that holds all of the sub-tables that are used to schedule to and from on the nom creation screen. There are a total of six tables: Purchases, Sales, Interconnect Receipts, Interconnect Deliveries, Pools/Storage/Imbalance Receipts, and Pools/Storage/Imbalance Deliveries. PSI stands for Pools/Storage/Imbalance and represents the two tables (receipt and delivery) that are displayed on the nom creation screen.
- deal_tracking_num - deal tracking number
- param_seq_num - physical side
- location - deal location of the physical side
- tran_num - tran_num of the deal
- version_number - version
- avail_sec_quantity - available secondary quantity
- selected_sec_quantity - selected secondary quantity
- external_lentity - external lentity

**Returns:** returns OLF_RETURN_SUCCEED on success and will throw exception on failure

**Throws**
- OException

**AvsFunction:** NOM_BookingAddDUOMSaleRow

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table; int delivery_id = 20138; int retval = 0; int external_lentity = 0; Table status_table = Table.tableNew(); Nomination nomCheck = Nomination.create(); booking_table = NomCreate.createData(); NomCreate.addDUOMSaleRow (booking_table, 29613, 1, 40019, 29613, 1, 35805, 150, external_lentity); NomCreate.addDUOMICReceiptRow (booking_table, 29614, 1, 40049, 29614, 1); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); OConsole.oprint ("Retval \n" + retval); if (nom != nomCheck){ retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); } NomCreate.Destroy(booking_table); } }

### `addDUOMPSIReceiptRow`

```java
public static OLF_RETURN_CODE addDUOMPSIReceiptRow( Table booking_table, int contract, int param_seq_num, int location, double avail_sec_quantity, double selected_sec_quantity, java.lang.String type, int tran_num, int deal_tracking_num, int version_number) throws OException
```

Add a PSI Receipt Row to the Nom Booking table with secondary quantities for a DUOM Nom GUI: Trading Manager > Blotters > Gas Scheduling > Nom Creation MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- booking_table - The booking_table is the main table that holds all of the sub-tables that are used to schedule to and from on the nom creation screen. There are a total of six tables: Purchases, Sales, Interconnect Receipts, Interconnect Deliveries, Pools/Storage/Imbalance Receipts, and Pools/Storage/Imbalance Deliveries. PSI stands for Pools/Storage/Imbalance and represents the two tables (receipt and delivery) that are displayed on the nom creation screen.
- contract - service provider contract
- param_seq_num - physical side
- location - deal location of the physical side
- avail_sec_quantity - available secondary quantity
- selected_sec_quantity - selected secondary quantity
- type - values of Pool, Storage, or Imbalance
- tran_num - deal tran number
- deal_tracking_num - deal tracking number
- version_number - deal version number

**Returns:** returns OLF_RETURN_SUCCEED on success and will throw exception on failure

**Throws**
- OException

**AvsFunction:** NOM_BookingAddDUOMPSIReceiptRow

**Example:** import com.olf.openjvs.enums.*; public class NOmCreateJVSTest implements IScript { public void execute(IContainerContext context) throws OException { Table booking_table; int contract = 0; int param_seq_num = 0; int location = 0; double avail_quantity = 0; double selected_quantity = 0; String type = ""; int tran_num = 0; int deal_tracking_num = 0; int version_number = 0; int retval; booking_table = NomCreate.createData(); retval = NomCreate.addDUOMPSIReceiptRow (booking_table, contract, param_seq_num, location, avail_quantity, selected_quantity, type, tran_num, deal_tracking_num, version_number); } }

### `addDUOMPSIDeliveryRow`

```java
public static OLF_RETURN_CODE addDUOMPSIDeliveryRow( Table booking_table, int contract, int param_seq_num, int location, double avail_sec_quantity, double selected_sec_quantity, java.lang.String type, int tran_num, int deal_tracking_num, int version_number) throws OException
```

Add a PSI Delivery Row to the Nom Booking table with secondary quantities for a DUOM Nom GUI: Trading Manager > Blotters > Gas Scheduling > Nom Creation MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- booking_table - The booking_table is the main table that holds all of the sub-tables that are used to schedule to and from on the nom creation screen. There are a total of six tables: Purchases, Sales, Interconnect Receipts, Interconnect Deliveries, Pools/Storage/Imbalance Receipts, and Pools/Storage/Imbalance Deliveries. PSI stands for Pools/Storage/Imbalance and represents the two tables (receipt and delivery) that are displayed on the nom creation screen.
- contract - service provider contract
- param_seq_num - physical side
- location - deal location of the physical side
- avail_sec_quantity - available secondary quantity
- selected_sec_quantity - selected secondary quantity
- type - values of Pool, Storage, or Imbalance
- tran_num - deal tran number
- deal_tracking_num - deal tracking number
- version_number - deal version number

**Returns:** returns OLF_RETURN_SUCCEED on success and will throw exception on failure

**Throws**
- OException

**AvsFunction:** NOM_BookingAddDUOMPSIDeliveryRow

**Example:** import com.olf.openjvs.enums.*; public class NOmCreateJVSTest implements IScript { public void execute(IContainerContext context) throws OException { Table booking_table; int contract = 0; int param_seq_num = 0; int location = 0; double avail_quantity = 0; double selected_quantity = 0; String type = ""; int tran_num = 0; int deal_tracking_num = 0; int version_number = 0; int retval; booking_table = NomCreate.createData(); retval = NomCreate.addDUOMPSIDeliveryRow (booking_table, contract, param_seq_num, location, avail_quantity, selected_quantity, type, tran_num, deal_tracking_num, version_number); } }

### `addDUOMICReceiptRow`

```java
public static OLF_RETURN_CODE addDUOMICReceiptRow( Table booking_table, int contract, int receipt_side, int location, double avail_sec_quantity, double selected_sec_quantity) throws OException
```

Add a IC Receipt Row to the Nom Booking table with secondary quantities for a DUOM Nom GUI: Trading Manager > Blotters > Gas Scheduling > Nom Creation MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- booking_table - The booking_table is the main table that holds all of the sub-tables that are used to schedule to and from on the nom creation screen. There are a total of six tables: Purchases, Sales, Interconnect Receipts, Interconnect Deliveries, Pools/Storage/Imbalance Receipts, and Pools/Storage/Imbalance Deliveries. PSI stands for Pools/Storage/Imbalance and represents the two tables (receipt and delivery) that are displayed on the nom creation screen.
- contract - service provider contract
- receipt_side - the receipt side of the nomination
- location - deal location of the physical side
- avail_sec_quantity - available secondary quantity
- selected_sec_quantity - selected secondary quantity

**Returns:** returns OLF_RETURN_SUCCEED on success and will throw exception on failure

**Throws**
- OException

**AvsFunction:** NOM_BookingAddDUOMICReceiptRow

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NOmCreateJVSTest implements IScript { public void execute(IContainerContext context) throws OException { Table booking_table = NomCreate.createData(); NomCreate.addDUOMICReceiptRow (booking_table, 29613, 1, 40019, 8300, 150); } }

### `addDUOMICDeliveryRow`

```java
public static OLF_RETURN_CODE addDUOMICDeliveryRow( Table booking_table, int contract, int delivery_side, int location, double avail_sec_quantity, double selected_sec_quantity) throws OException
```

Add a IC Delvery Row to the Nom Booking table with secondary quantities for a DUOM Nom GUI: Trading Manager > Blotters > Gas Scheduling > Nom Creation MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- booking_table - The booking_table is the main table that holds all of the sub-tables that are used to schedule to and from on the nom creation screen. There are a total of six tables: Purchases, Sales, Interconnect Receipts, Interconnect Deliveries, Pools/Storage/Imbalance Receipts, and Pools/Storage/Imbalance Deliveries. PSI stands for Pools/Storage/Imbalance and represents the two tables (receipt and delivery) that are displayed on the nom creation screen.
- contract - service provider contract
- delivery_side - the delivery side of the nomination
- location - deal location of the physical side
- avail_sec_quantity - available secondary quantity
- selected_sec_quantity - selected secondary quantity

**Returns:** returns OLF_RETURN_SUCCEED on success and will throw exception on failure

**Throws**
- OException

**AvsFunction:** NOM_BookingAddDUOMICDeliveryRow

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table booking_table = NomCreate.createData(); NomCreate.addDUOMICDeliveryRow (booking_table, 29613, 1, 40019, 8300, 150); } }

### `addLngPlantDeliveryRow`

```java
@Deprecated public static OLF_RETURN_CODE addLngPlantDeliveryRow( Table booking_table, int param_seq_num, int location, double avail_quantity, double selected_quantity, int tran_num, int deal_tracking_num, int version_number) throws OException
```

Deprecated.

**Parameters**
- booking_table - This method has been deprecated. Please use addLiquefactionPlantDeliveryRow instead
- param_seq_num - physical side
- location - deal location of the physical side
- avail_quantity - available quantity
- selected_quantity - selected quantity
- tran_num - deal tran number
- deal_tracking_num - deal tracking number
- version_number - deal version number

**Returns:** returns OLF_RETURN_SUCCEED on success and will throw exception on failure

**Throws**
- OException

**AvsFunction:** NOM_BookingAddLngPlantDeliveryRow

### `addLiquefactionPlantDeliveryRow`

```java
public static OLF_RETURN_CODE addLiquefactionPlantDeliveryRow( Table booking_table, int param_seq_num, int location, double avail_quantity, double selected_quantity, int tran_num, int deal_tracking_num, int version_number) throws OException
```

Add a Liquefaction Plant Delivery Row to the Nom Booking table with quantities for a Nom GUI: Trading Manager > Blotters > Gas Scheduling > Nom Creation MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- booking_table - The booking_table is the main table that holds all of the sub-tables that are used to schedule to and from on the nom creation screen. There are a total of eight tables: Purchases, Sales, Interconnect Receipts, Interconnect Deliveries, Pools/Storage/Imbalance Receipts, Pools/Storage/Imbalance Deliveries, Liquefaction Plant Receipts, and Liquefaction Plant Deliveries. PSI stands for Pools/Storage/Imbalance and represents the two tables (receipt and delivery) that are displayed on the nom creation screen.
- param_seq_num - physical side
- location - deal location of the physical side
- avail_quantity - available quantity
- selected_quantity - selected quantity
- tran_num - deal tran number
- deal_tracking_num - deal tracking number
- version_number - deal version number

**Returns:** returns OLF_RETURN_SUCCEED on success and will throw exception on failure

**Throws**
- OException

**AvsFunction:** NOM_BookingAddLiquefactionPlantDeliveryRow

**Example:** import com.olf.openjvs.enums.*; public class NomCreateJVSTest implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.create(); Table bookingTable = NomCreate.CreateData(); Table statusTable = = Table.tableNew(); // Data pertaining to the Liquefaction Plant Transaction being added to Nomination: int param_seq_num = 0; int location = 20311; double avail_quantity = 1000.0; double selected_quantity = 500.0; int deal_tracking_num_Purchase = 23944; int deal_tracking_num_Liquefaction = 23945; int tran_num_Purchase = 23944; int tran_num_Liquefaction = 23945; int version_number = 0; int lentity = 12345; int retval; // Build Purchase to Liquefaction Nomination: // Receipt: Purchase // Pass in the values pertaining to the COMM-PHYS Buy deal being added to the Nomination NomCreate.addPurchaseRow(bookingTable, deal_tracking_num_Purchase, param_seq_num, location, tran_num_Purchase, version_number, avail_quantity, selected_quantity, lentity); // Delivery: Liquefaction Facility // Pass in the values pertaining to the Liquefaction deal being added to the Nomination NomCreate.addLiquefactionPlantDeliveryRow (bookingTable, param_seq_num, location, avail_quantity, selected_quantity, tran_num, deal_tracking_num_Liquefaction, version_number); //Book Nomination nom.process(bookingTable, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, statusTable); // Purchase to Liquefaction Facility Nomination is now created // Cleanup if(nom != null) nom.destroy(); if(bookingTable != null) bookingTable.destroy(); if(statusTable != null) statusTable.destroy(); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table booking_table = NomCreate.createData(); NomCreate.addICReceiptRow (booking_table, 29613, 1, 40019, 8300, 150); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table; int delivery_id = 20138; int contract = 20211; int param_seq_num = 1; int location = 20311; double avail_quantity = 1000.0; double selected_quantity = 500.0; int tran_num = 23944; int deal_tracking_num = 23944; int version_number = 8; int retval = 0; Table status_table = Table.tableNew(); Nomination nomCheck = Nomination.create(); booking_table = NomCreate.createCommSchedData(); NomCreate.addInventoryDeliveryRow (booking_table, contract, param_seq_num, location, avail_quantity, selected_quantity, tran_num, deal_tracking_num, version_number); NomCreate.addSaleRow (booking_table, 29613, 1, 40019, 37314, 37314, 29613, 35805, 8300); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); OConsole.oprint("Retval \n" + retval); if (nom == nomCheck){ retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); } NomCreate.Destroy(booking_table); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table booking_table = NomCreate.createData(); NomCreate.addICReceiptRow (booking_table, 29613, 1, 40019, 8300, 150); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table booking_table = NomCreate.createData(); NomCreate.addICDeliveryRow (booking_table, 29613, 1, 40019, 8300, 150); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table booking_table; int contract = 0; int param_seq_num = 0; int location = 0; double avail_quantity = 0; double selected_quantity = 0; String type = ""; int tran_num = 0; int deal_tracking_num = 0; int version_number = 0; int retval; booking_table = NomCreate.createData(); retval = NomCreate.addPSIReceiptRow (booking_table, contract, param_seq_num, location, avail_quantity, selected_quantity, type, tran_num, deal_tracking_num, version_number); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table booking_table; int contract = 0; int param_seq_num = 0; int location = 0; double avail_quantity = 0; double selected_quantity = 0; String type = ""; int tran_num = 0; int deal_tracking_num = 0; int version_number = 0; int retval; booking_table = NomCreate.createData(); retval = NomCreate.addPSIDeliveryRow (booking_table, contract, param_seq_num, location, avail_quantity, selected_quantity, type, tran_num, deal_tracking_num, version_number); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table, status_table; int delivery_id, retval; delivery_id = 20138; status_table = Table.tableNew(); booking_table = NomCreate.createData(); NomCreate.addPurchaseRow(booking_table, 29613, 1, 40019, 29613, 8300, 150, 37801); NomCreate.addPurchaseRow(booking_table, 29614, 1, 40019, 29614, 8300, 150, 37801); NomCreate.setDealGrouping(booking_table, 0, 1); NomCreate.addSaleRow(booking_table, 29613, 1, 40019, 29613, 8300, 150, 37802); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_APPROVED, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_EXISTING, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_APPROVED, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_EXISTING, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); NomCreate.Destroy(booking_table); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table results = NomCreate.NOM_Query(20005, 20009, 20005, 40005, 37257); results.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double min_display_volume = 0; Table results = NomCreate.NOM_Query(20005, 20009, 20005, 40005, 37257, min_display_volume); results.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int apply_min_display_volume_to_ip = 0; double min_display_volume = 0; Table results = NomCreate.NOM_Query(20005, 20009, 20005, 40005, 37257, min_display_volume, apply_min_display_volume_to_ip); results.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table internal_lentity_table, external_lentity_table, results; int agent_lentity = 0, service_provider = 0, gas_day = 0; int int_le1 = 0, int_le2 = 0; int ext_le1 = 0, ext_le2 = 0; // get values for all integer and double variables here. internal_lentity_table = Table.tableNew ("int_le_tbl"); internal_lentity_table.addCol("int_le", COL_TYPE_ENUM.COL_INT); internal_lentity_table.addNumRows(2); internal_lentity_table.setInt(1, 1, int_le1); internal_lentity_table.setInt(1, 2, int_le2); external_lentity_table = Table.tableNew ("ext_le_tbl"); external_lentity_table.addCol("ext_le", COL_TYPE_ENUM.COL_INT); external_lentity_table.addNumRows(2); external_lentity_table.setInt(1, 1, ext_le1); external_lentity_table.setInt(1, 2, ext_le2); results = NomCreate.NOM_Query (internal_lentity_table, external_lentity_table, agent_lentity, service_provider, gas_day); results.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table internal_lentity_table, external_lentity_table, results; int agent_lentity = 0, service_provider = 0, gas_day = 0; double min_display_volume = 0; int int_le1 = 0, int_le2 = 0; int ext_le1 = 0, ext_le2 = 0; // get values for all integer and double variables here. internal_lentity_table = Table.tableNew ("int_le_tbl"); internal_lentity_table.addCol("int_le", COL_TYPE_ENUM.COL_INT); internal_lentity_table.addNumRows(2); internal_lentity_table.setInt(1, 1, int_le1); internal_lentity_table.setInt(1, 2, int_le2); external_lentity_table = Table.tableNew ("ext_le_tbl"); external_lentity_table.addCol("ext_le", COL_TYPE_ENUM.COL_INT); external_lentity_table.addNumRows(2); external_lentity_table.setInt(1, 1, ext_le1); external_lentity_table.setInt(1, 2, ext_le2); results = NomCreate.NOM_Query (internal_lentity_table, external_lentity_table, agent_lentity, service_provider, gas_day, min_display_volume); results.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table internal_lentity_table, external_lentity_table, results; int agent_lentity = 0, service_provider = 0, gas_day = 0; double min_display_volume = 0; int apply_min_display_volume_to_ip = 0; int int_le1 = 0, int_le2 = 0; int ext_le1 = 0, ext_le2 = 0; // get values for all integer and double variables here. internal_lentity_table = Table.tableNew ("int_le_tbl"); internal_lentity_table.addCol("int_le", COL_TYPE_ENUM.COL_INT); internal_lentity_table.addNumRows(2); internal_lentity_table.setInt(1, 1, int_le1); internal_lentity_table.setInt(1, 2, int_le2); external_lentity_table = Table.tableNew ("ext_le_tbl"); external_lentity_table.addCol("ext_le", COL_TYPE_ENUM.COL_INT); external_lentity_table.addNumRows(2); external_lentity_table.setInt(1, 1, ext_le1); external_lentity_table.setInt(1, 2, ext_le2); results = NomCreate.NOM_Query (internal_lentity_table, external_lentity_table, agent_lentity, service_provider, gas_day, min_display_volume, apply_min_display_volume_to_ip); results.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table returnt = context.getReturnTable(); int k, retval, row; int delivery_id = 19000; int start_date = 37394; // May 20th 2002 int end_date = 37394; // May 20th 2002 int purchase_deal = 32301; int purchase_tran = 32301; int rec_loc = 41685; int transport_deal = 32304; int pool_loc = 40490; // Midcontinent Pool int external_lentity = 20724; String detailed_status; Nomination nom; Table booking_table; Table purchase, sale; Table status_table = Table.tableNew(); Table pathing_table; OConsole.oprint("Begin Auto Nomination Creation Script\n"); //Initialize Nomination and Set Critical Nom Attributes //--------------------------------------------------------------------------- nom = Nomination.create(); // Start with the Page Controls nom.setField(NOMF_FIELD.NOMF_NOMINATION_PIPELINE_ID.toInt(), 0, "", "NGPL"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_INTERNAL_LEGAL_ENTITY.toInt(), 0, "", "BRG HOLDINGS LP_LE"); nom.setField(NOMF_FIELD.NOMF_GLOBAL_GAS_DAY.toInt(), 0, "", "12-Feb-2004"); // Select the transport contract nom.setField(NOMF_FIELD.NOMF_NOMINATION_SERVICE_PROVIDER_CONTRACT_ID.toInt(), 0, "","jr0423"); // Set other nomination attributes nom.setField(NOMF_FIELD.NOMF_NOMINATION_END_DATE.toInt(), 0, "", "12-Feb-2004"); // Create Initial Data for Purchase to Pool Nomination //----------------------------------------------------------------------------- booking_table = NomCreate.createData(); NomCreate.addPurchaseRow (booking_table, purchase_deal, 1, rec_loc, purchase_tran, 102, 0, 0, external_lentity); pathing_table = nom.getCurrentPath(0, rec_loc, external_lentity); for (row = 2; row <= pathing_table.getNumRows(); row++){ pathing_table.delRow(row); } NomCreate.attachPathingTable(booking_table, pathing_table); // Process the Nomination retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_ADD_TO_OLD_PATH, status_table); detailed_status = status_table.getString(2, 1); OConsole.oprint ("Status Message: " + retval + " " + detailed_status + "\n"); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_ADD_TO_OLD_PATH, status_table); detailed_status = status_table.getString(2, 1); OConsole.oprint ("Status Message: " + retval + " " + detailed_status + "\n"); // Clean up the data created NomCreate.Destroy(booking_table); status_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table; int delivery_id = 20138; int contract = 20211; int param_seq_num = 1; int location = 20311; double avail_quantity = 1000.0; double selected_quantity = 500.0; int tran_num = 23944; int deal_tracking_num = 23944; int version_number = 8; int retval = 0; Table status_table = Table.tableNew(); Nomination nomCheck = Nomination.create(); booking_table = NomCreate.createCommSchedData(); NomCreate.addInventoryDeliveryRow (booking_table, contract, param_seq_num, location, avail_quantity, selected_quantity, tran_num, deal_tracking_num, version_number); NomCreate.addSaleRow (booking_table, 29613, 1, 40019, 37314, 37314, 29613, 35805, 8300); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); OConsole.oprint ("Retval \n" + retval); if (nom == nomCheck){ retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); } NomCreate.Destroy(booking_table); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, deal_num, location, quantity, version_num, contract; Transaction tran; Instrument ins; Table tblBooking; tran_num = 12345; tran = Transaction.retrieve(tran_num); ins = tran.getInsFromTran(); tblBooking = NomCreate.createData(); contract = 123; location = tran.getFieldInt(TRANF_FIELD.TRANF_LOCATION.toInt(), 0, ""); quantity = tran.getFieldInt(TRANF_FIELD.TRANF_DEAL_VOLUME.toInt(), 0, ""); deal_num = ins.getDealNum(); version_num = tran.getFieldInt(TRANF_FIELD.TRANF_VERSION_NUM.toInt(), 0, ""); NomCreate.addInventoryReceiptRow(tblBooking, contract, 0, location, quantity, quantity * .75, tran_num, deal_num, version_num); NomCreate.Destroy(tblBooking); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table; int delivery_id = 20138; int contract = 20211; int param_seq_num = 1; int location = 20311; double avail_quantity = 1000.0; double selected_quantity = 500.0; int tran_num = 23944; int deal_tracking_num = 23944; int version_number = 8; int retval = 0; Table status_table = Table.tableNew(); Nomination nomCheck = Nomination.create(); booking_table = NomCreate.createCommSchedData(); NomCreate.addTransitReceiptRow (booking_table, contract, param_seq_num, location, avail_quantity, selected_quantity, tran_num, deal_tracking_num, version_number); NomCreate.addSaleRow (booking_table, 29613, 1, 40019, 37314, 37314, 29613, 35805, 8300); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); OConsole.oprint ("Retval \n" + retval); if (nom != nomCheck){ retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); } NomCreate.Destroy(booking_table); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table; int delivery_id = 20138; int contract = 20211; int param_seq_num = 1; int location = 20311; double avail_quantity = 1000.0; double selected_quantity = 500.0; int tran_num = 23944; int deal_tracking_num = 23944; int version_number = 8; int retval = 0; Table status_table = Table.tableNew(); Nomination nomCheck = Nomination.create(); booking_table = NomCreate.createCommSchedData(); NomCreate.addTransitDeliveryRow (booking_table, contract, param_seq_num, location, avail_quantity, selected_quantity, tran_num, deal_tracking_num, version_number); NomCreate.addSaleRow (booking_table, 29613, 1, 40019, 37314, 37314, 29613, 35805, 8300); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); OConsole.oprint ("Retval \n" + retval); if (nom != nomCheck){ retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); } NomCreate.Destroy(booking_table); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int k, retval, row; String date_string = "5-jan-2007"; int start_date = OCalendar.strToDate(date_string); int end_date = OCalendar.strToDate(date_string); int purchase_deal1 = 21006; int purchase_tran1 = 21006; int purchase_verno1 = 18; int external_lentity = 20169; int rec_loc = 89694; int do_it = 1 ; String detailed_status; Nomination nom; Table booking_table; Table purchase_table; Table status_table = Table.tableNew(); Table sched_path_table; int sched_path_id; Nomination nomCheck = Nomination.create(); OConsole.oprint("Begin Nomination Creation Script\n"); //Initialize Nomination and Set Critical Nom Attributes //--------------------------------------------------------------------------- nom = Nomination.create(); // Start with the Page Controls nom.setField(NOMF_FIELD.NOMF_NOMINATION_PIPELINE_ID.toInt(), 0, "", "NGPL"); // Set other nomination attributes nom.setField(NOMF_FIELD.NOMF_NOMINATION_START_DATE.toInt(), 0, "", "12-Jan-2007"); //----------------------------------------------------------------------------- booking_table = NomCreate.createData(); NomCreate.addPurchaseRow (booking_table, purchase_deal1, 1, rec_loc, purchase_tran1, purchase_verno1, 500.0, 0.0, external_lentity); sched_path_table = NomCreate.querySchedPathIds(rec_loc, OCalendar.strToDate("12-Jan-2007")); sched_path_id = sched_path_table.getInt("sched_path_id", 1); NomCreate.setSchedPathIds(booking_table, "Purchases", 1, sched_path_id); // Process the Nomination retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); detailed_status = status_table.getString(2, 1); status_table.setTableTitle("describe status"); status_table.viewTable(); OConsole.oprint("Status Message: " + retval + " " + detailed_status + "\n"); if (nom == nomCheck){ retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); detailed_status = status_table.getString(2, 1); OConsole.oprint ("Status Message: " + retval + " " + detailed_status + "\n"); status_table.setTableTitle("process status"); status_table.viewTable(); } // Clean up the data created NomCreate.Destroy(booking_table); status_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int k, retval, row; String date_string = "5-jan-2007"; int start_date = OCalendar.strToDate(date_string); int end_date = OCalendar.strToDate(date_string); int purchase_deal1 = 21006; int purchase_tran1 = 21006; int purchase_verno1 = 18; int external_lentity = 20169; int rec_loc = 89694; int do_it = 1 ; String detailed_status; Nomination nom; Table booking_table; Table purchase_table; Table status_table = Table.tableNew(); Table sched_path_table; int sched_path_id; Nomination nomCheck = Nomination.create(); int delivery_loc_type = 0; OConsole.oprint("Begin Nomination Creation Script\n"); //Initialize Nomination and Set Critical Nom Attributes //--------------------------------------------------------------------------- nom = Nomination.create(); // Start with the Page Controls nom.setField(NOMF_FIELD.NOMF_NOMINATION_PIPELINE_ID.toInt(), 0, "", "NGPL"); // Set other nomination attributes nom.setField(NOMF_FIELD.NOMF_NOMINATION_START_DATE.toInt(), 0, "", "12-Jan-2007"); //----------------------------------------------------------------------------- booking_table = NomCreate.createData(); NomCreate.addPurchaseRow (booking_table, purchase_deal1, 1, rec_loc, purchase_tran1, purchase_verno1, 500.0, 0.0, external_lentity); sched_path_table = NomCreate.querySchedPathIds(rec_loc, OCalendar.strToDate("12-Jan-2007")); sched_path_id = sched_path_table.getInt("sched_path_id", 1); NomCreate.setSchedPathIds(booking_table, "Purchases", 1, sched_path_id, delivery_loc_type); // Process the Nomination retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); detailed_status = status_table.getString(2, 1); status_table.setTableTitle("describe status"); status_table.viewTable(); OConsole.oprint("Status Message: " + retval + " " + detailed_status + "\n"); if (nom == nomCheck){ retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); detailed_status = status_table.getString(2, 1); OConsole.oprint ("Status Message: " + retval + " " + detailed_status + "\n"); status_table.setTableTitle("process status"); status_table.viewTable(); } // Clean up the data created NomCreate.Destroy(booking_table); status_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int k, retval, row; String date_string = "5-jan-2007"; int start_date = OCalendar.strToDate(date_string); int end_date = OCalendar.strToDate(date_string); int purchase_deal1 = 21006; int purchase_tran1 = 21006; int purchase_verno1 = 18; int external_lentity = 20169; int rec_loc = 89694; int do_it = 1 ; String detailed_status; Nomination nom; Table booking_table; Table purchase_table; Table status_table = Table.tableNew(); Table sched_path_table; int sched_path_id; Nomination nomCheck = Nomination.create(); int delivery_loc_type = 0; int ic_deal_num = 0; OConsole.oprint("Begin Nomination Creation Script\n"); //Initialize Nomination and Set Critical Nom Attributes //--------------------------------------------------------------------------- nom = Nomination.create(); // Start with the Page Controls nom.setField(NOMF_FIELD.NOMF_NOMINATION_PIPELINE_ID.toInt(), 0, "", "NGPL"); // Set other nomination attributes nom.setField(NOMF_FIELD.NOMF_NOMINATION_START_DATE.toInt(), 0, "", "12-Jan-2007"); //----------------------------------------------------------------------------- booking_table = NomCreate.createData(); NomCreate.addPurchaseRow (booking_table, purchase_deal1, 1, rec_loc, purchase_tran1, purchase_verno1, 500.0, 0.0, external_lentity); sched_path_table = NomCreate.querySchedPathIds(rec_loc, OCalendar.strToDate("12-Jan-2007")); sched_path_id = sched_path_table.getInt("sched_path_id", 1); NomCreate.setSchedPathIds(booking_table, "Purchases", 1, sched_path_id, delivery_loc_type, ic_deal_num); // Process the Nomination retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); detailed_status = status_table.getString(2, 1); status_table.setTableTitle("describe status"); status_table.viewTable(); OConsole.oprint("Status Message: " + retval + " " + detailed_status + "\n"); if (nom == nomCheck){ retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, status_table); detailed_status = status_table.getString(2, 1); OConsole.oprint ("Status Message: " + retval + " " + detailed_status + "\n"); status_table.setTableTitle("process status"); status_table.viewTable(); } // Clean up the data created NomCreate.Destroy(booking_table); status_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table; int delivery_id = 20138; int retval = 0; Table status_table = Table.tableNew(); Nomination nomCheck = Nomination.create(); booking_table = NomCreate.createData(); NomCreate.addPurchaseRow (booking_table, 29613, 1, 40019, 29613, 1, 35805, 150); NomCreate.addSaleRow (booking_table, 29614, 1, 40049, 29614, 1, 35807, 50); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); OConsole.oprint ("Retval \n" + retval); if (nom != nomCheck){ retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); } NomCreate.Destroy(booking_table); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table; int delivery_id = 20138; int retval = 0; int external_lentity = 0; Table status_table = Table.tableNew(); Nomination nomCheck = Nomination.create(); booking_table = NomCreate.createData(); NomCreate.addPurchaseRow (booking_table, 29613, 1, 40019, 29613, 1, 35805, 150, external_lentity); NomCreate.addSaleRow (booking_table, 29614, 1, 40049, 29614, 1, 35807, 50, external_lentity); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); OConsole.oprint ("Retval \n" + retval); if (nom != nomCheck){ retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); } NomCreate.Destroy(booking_table); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table; int delivery_id = 20138; int retval = 0; int external_lentity = 0; int internal_lentity = 0; Table status_table = Table.tableNew(); Nomination nomCheck = Nomination.create(); booking_table = NomCreate.createData(); NomCreate.addPurchaseRow (booking_table, 29613, 1, 40019, 29613, 1, 35805, 150, external_lentity, internal_entity); NomCreate.addSaleRow (booking_table, 29614, 1, 40049, 29614, 1, 35807, 50, external_lentity, internal_entity); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); OConsole.oprint ("Retval \n" + retval); if (nom != nomCheck){ retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); } NomCreate.Destroy(booking_table); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table; int delivery_id = 20138; int retval = 0; Table status_table = Table.tableNew(); Nomination nomCheck = Nomination.create(); booking_table = NomCreate.createData(); NomCreate.addDUOMPurchaseRow (booking_table, 29613, 1, 40019, 29613, 1, 35805, 150); NomCreate.addDUOMICDeliveryRow (booking_table, 29614, 1, 40049, 29614, 1); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); OConsole.oprint ("Retval \n" + retval); if (nom != nomCheck){ retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); } NomCreate.Destroy(booking_table); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table; int delivery_id = 20138; int retval = 0; int external_lentity = 0; Table status_table = Table.tableNew(); Nomination nomCheck = Nomination.create(); booking_table = NomCreate.createData(); NomCreate.addDUOMPurchaseRow (booking_table, 29613, 1, 40019, 29613, 1, 35805, 150, external_lentity); NomCreate.addDUOMICDeliveryRow (booking_table, 29614, 1, 40049, 29614, 1); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); OConsole.oprint ("Retval \n" + retval); if (nom != nomCheck){ retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); } NomCreate.Destroy(booking_table); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table; int delivery_id = 20138; int retval = 0; Table status_table = Table.tableNew(); Nomination nomCheck = Nomination.create(); booking_table = NomCreate.createData(); NomCreate.addDUOMSaleRow (booking_table, 29613, 1, 40019, 29613, 1, 35805, 150); NomCreate.addDUOMICReceiptRow (booking_table, 29614, 1, 40049, 29614, 1); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); OConsole.oprint ("Retval \n" + retval); if (nom != nomCheck){ retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); } NomCreate.Destroy(booking_table); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table; int delivery_id = 20138; int retval = 0; int external_lentity = 0; Table status_table = Table.tableNew(); Nomination nomCheck = Nomination.create(); booking_table = NomCreate.createData(); NomCreate.addDUOMSaleRow (booking_table, 29613, 1, 40019, 29613, 1, 35805, 150, external_lentity); NomCreate.addDUOMICReceiptRow (booking_table, 29614, 1, 40049, 29614, 1); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); OConsole.oprint ("Retval \n" + retval); if (nom != nomCheck){ retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_PENDING, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_VALIDATE_CONTRACT, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); } NomCreate.Destroy(booking_table); } }
```

```java
import com.olf.openjvs.enums.*; public class NOmCreateJVSTest implements IScript { public void execute(IContainerContext context) throws OException { Table booking_table; int contract = 0; int param_seq_num = 0; int location = 0; double avail_quantity = 0; double selected_quantity = 0; String type = ""; int tran_num = 0; int deal_tracking_num = 0; int version_number = 0; int retval; booking_table = NomCreate.createData(); retval = NomCreate.addDUOMPSIReceiptRow (booking_table, contract, param_seq_num, location, avail_quantity, selected_quantity, type, tran_num, deal_tracking_num, version_number); } }
```

```java
import com.olf.openjvs.enums.*; public class NOmCreateJVSTest implements IScript { public void execute(IContainerContext context) throws OException { Table booking_table; int contract = 0; int param_seq_num = 0; int location = 0; double avail_quantity = 0; double selected_quantity = 0; String type = ""; int tran_num = 0; int deal_tracking_num = 0; int version_number = 0; int retval; booking_table = NomCreate.createData(); retval = NomCreate.addDUOMPSIDeliveryRow (booking_table, contract, param_seq_num, location, avail_quantity, selected_quantity, type, tran_num, deal_tracking_num, version_number); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NOmCreateJVSTest implements IScript { public void execute(IContainerContext context) throws OException { Table booking_table = NomCreate.createData(); NomCreate.addDUOMICReceiptRow (booking_table, 29613, 1, 40019, 8300, 150); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table booking_table = NomCreate.createData(); NomCreate.addDUOMICDeliveryRow (booking_table, 29613, 1, 40019, 8300, 150); } }
```

```java
import com.olf.openjvs.enums.*; public class NomCreateJVSTest implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.create(); Table bookingTable = NomCreate.CreateData(); Table statusTable = = Table.tableNew(); // Data pertaining to the Liquefaction Plant Transaction being added to Nomination: int param_seq_num = 0; int location = 20311; double avail_quantity = 1000.0; double selected_quantity = 500.0; int deal_tracking_num_Purchase = 23944; int deal_tracking_num_Liquefaction = 23945; int tran_num_Purchase = 23944; int tran_num_Liquefaction = 23945; int version_number = 0; int lentity = 12345; int retval; // Build Purchase to Liquefaction Nomination: // Receipt: Purchase // Pass in the values pertaining to the COMM-PHYS Buy deal being added to the Nomination NomCreate.addPurchaseRow(bookingTable, deal_tracking_num_Purchase, param_seq_num, location, tran_num_Purchase, version_number, avail_quantity, selected_quantity, lentity); // Delivery: Liquefaction Facility // Pass in the values pertaining to the Liquefaction deal being added to the Nomination NomCreate.addLiquefactionPlantDeliveryRow (bookingTable, param_seq_num, location, avail_quantity, selected_quantity, tran_num, deal_tracking_num_Liquefaction, version_number); //Book Nomination nom.process(bookingTable, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, statusTable); // Purchase to Liquefaction Facility Nomination is now created // Cleanup if(nom != null) nom.destroy(); if(bookingTable != null) bookingTable.destroy(); if(statusTable != null) statusTable.destroy(); } }
```

## Provenance

Embedded pages: `NomCreate.html`, `NomCreate_1.html`
