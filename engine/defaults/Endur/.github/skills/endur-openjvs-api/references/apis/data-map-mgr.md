# DataMapMgr

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class DataMapMgr extends java.lang.Object`

Provides methods in support of the Data Map Manager module and its database tables

## Constructors

### `DataMapMgr`

```java
public DataMapMgr()
```

No description documented.

## Methods

### `getDmmConversionTypeTable`

```java
public static int getDmmConversionTypeTable( Table return_table) throws OException
```

Retrieves a copy of the cached dmm_conversion_type table. The passed in table must be valid MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- return_table - A copy of the cached dmm_conversion_type table

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** DMM_get_dmm_conversion_type_table

**Example:** import com.olf.openjvs.*; public class GetConversionTypeTable implements IScript { public void execute(IContainerContext context) throws OException { Table convTypeTable = Table.tableNew(); try { DataMapMgr.getDmmConversionTypeTable(convTypeTable); convTypeTable.viewTable(); convTypeTable.destroy(); } catch (OException ex) { convTypeTable.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } } }

### `getDmmDirectionTypeTable`

```java
public static int getDmmDirectionTypeTable( Table return_table) throws OException
```

Retrieves a copy of the cached dmm_direction_type table The passed in table must be valid MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- return_table - A copy of the cached dmm_direction_type table

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** DMM_get_dmm_direction_type_table

**Example:** import com.olf.openjvs.*; public class GetDirectionTypeTable implements IScript { public void execute(IContainerContext context) throws OException { Table directionTypeTable = Table.tableNew(); try { DataMapMgr.getDmmDirectionTypeTable(directionTypeTable); directionTypeTable.viewTable(); directionTypeTable.destroy(); } catch (OException ex) { directionTypeTable.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } } }

### `getDmmMapItemTypeTable`

```java
public static int getDmmMapItemTypeTable( Table return_table) throws OException
```

Retrieves a copy of the cached dmm_map_item_type table The passed in table must be valid MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- return_table - A copy of the cached dmm_map_item_type table

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** DMM_get_dmm_map_item_type_table

**Example:** import com.olf.openjvs.*; public class GetMapItemTypeTable implements IScript { public void execute(IContainerContext context) throws OException { Table mapItemTypeTable = Table.tableNew(); try { DataMapMgr.getDmmMapItemTypeTable(mapItemTypeTable); mapItemTypeTable.viewTable(); mapItemTypeTable.destroy(); } catch (OException ex) { mapItemTypeTable.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } } }

### `getDmmMapItemSubTypeTable`

```java
public static int getDmmMapItemSubTypeTable( Table return_table) throws OException
```

Retrieves a copy of the cached dmm_map_item_sub_type table The passed in table must be valid MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- return_table - A copy of the cached dmm_map_item_sub_type table

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** DMM_get_dmm_map_item_sub_type_table

**Example:** import com.olf.openjvs.*; public class GetMapItemSubTypeTable implements IScript { public void execute(IContainerContext context) throws OException { Table mapItemSubTypeTable = Table.tableNew(); try { DataMapMgr.getDmmMapItemSubTypeTable(mapItemSubTypeTable); mapItemSubTypeTable.viewTable(); mapItemSubTypeTable.destroy(); } catch (OException ex) { mapItemSubTypeTable.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } } }

### `getDmmMapItemTableFmt`

```java
public static int getDmmMapItemTableFmt( Table return_table) throws OException
```

Creates an empty table formatted for use as a dmm_map_item table Used for saveConfiguration() MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- return_table - An empty dmm_map_item table

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** DMM_get_dmm_map_item_table_fmt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.DMM_AUTHORIZATION_STATUS; import com.olf.openjvs.enums.DMM_CONFIGURATION_TYPE; import com.olf.openjvs.enums.DMM_CONVERSION_TYPE; import com.olf.openjvs.enums.DMM_DIRECTION_TYPE; import com.olf.openjvs.enums.DMM_MAP_ITEM_SUB_TYPE; import com.olf.openjvs.enums.DMM_MAP_ITEM_TYPE; public class SaveConfig implements IScript { public void execute(IContainerContext context) throws OException { int dmmConfigurationID = 20025; int row; String configurationName = "test_config"; Table configTable = Table.tableNew(); Table mapItemTable = Table.tableNew(); Table mapItemChildTable = Table.tableNew(); try { DataMapMgr.getDmmConfigurationTableFmt(configTable); row = configTable.addRow(); configTable.setInt ("dmm_configuration_id", row, 0); //set to 0 to create a new confi configTable.setString("configuration_name", row, configurationName); configTable.setInt ("dmm_direction_type_id", row, DMM_DIRECTION_TYPE.EXPORT_DMM_DIRECTION.toInt()); configTable.setInt ("authorization_status", row, DMM_AUTHORIZATION_STATUS.AUTHORIZED_DMM_AUTHORIZATION_STATUS.toInt()); configTable.setInt ("dmm_configuration_type_id", row, DMM_CONFIGURATION_TYPE.DMM_DMM_CONFIGURATION_TYPE.toInt()); DataMapMgr.getDmmMapItemTableFmt(mapItemTable); row = mapItemTable.addRow(); mapItemTable.setInt ("dmm_map_item_id", row, 0); mapItemTable.setInt ("dmm_configuration_id", row, 0); mapItemTable.setString("map_item_name", row, "MAP ITEM 1"); mapItemTable.setInt ("execution_order", row, 10); mapItemTable.setInt ("dmm_map_item_type_id", row, DMM_MAP_ITEM_TYPE.LEAF_DMM_MAP_ITEM_TYPE.toInt()); mapItemTable.setInt ("dmm_map_item_sub_type_id", row, DMM_MAP_ITEM_SUB_TYPE.STRING_DMM_MAP_ITEM_SUB_TYPE.toInt()); mapItemTable.setInt ("dmm_conversion_type_id", row, DMM_CONVERSION_TYPE.TRANF_DMM_CONVERSION_TYPE.toInt()); mapItemTable.setString("conversion_value", row, "TRANF_ABS_PROFILE_DEFAULT_RATE"); mapItemTable.setInt ("reference_map_id", row, 0); DataMapMgr.getDmmMapItemChildTableFmt(mapItemChildTable); row = mapItemChildTable.addRow(); mapItemChildTable.setInt ("dmm_map_item_child_id", row, 0); mapItemChildTable.setInt ("dmm_map_item_id", row, 0); mapItemChildTable.setString("map_item_name", row, "side"); mapItemChildTable.setInt ("execution_order", row, 1); mapItemChildTable.setInt ("dmm_map_item_type_id", row, DMM_MAP_ITEM_TYPE.FIELD_DMM_MAP_ITEM_TYPE.toInt()); mapItemChildTable.setInt ("dmm_map_item_sub_type_id", row, DMM_MAP_ITEM_SUB_TYPE.FIELD_SIDE_DMM_MAP_ITEM_SUB_TYPE.toInt()); mapItemChildTable.setInt ("dmm_conversion_type_id", row, DMM_CONVERSION_TYPE.CONST_DMM_CONVERSION_TYPE.toInt()); mapItemChildTable.setString("conversion_value", row, "VAL 1.1"); mapItemChildTable.setInt ("reference_map_id", row, 0); row = mapItemChildTable.addRow(); mapItemChildTable.setInt ("dmm_map_item_child_id", row, 0); mapItemChildTable.setInt ("dmm_map_item_id", row, 0); mapItemChildTable.setString("map_item_name", row, "sn2"); mapItemChildTable.setInt ("execution_order", row, 2); mapItemChildTable.setInt ("dmm_map_item_type_id", row, DMM_MAP_ITEM_TYPE.FIELD_DMM_MAP_ITEM_TYPE.toInt()); mapItemChildTable.setInt ("dmm_map_item_sub_type_id", row, DMM_MAP_ITEM_SUB_TYPE.FIELD_SIDE_DMM_MAP_ITEM_SUB_TYPE.toInt()); mapItemChildTable.setInt ("dmm_conversion_type_id", row, DMM_CONVERSION_TYPE.CONST_DMM_CONVERSION_TYPE.toInt()); mapItemChildTable.setString("conversion_value", row, "VAL 1.2"); mapItemChildTable.setInt ("reference_map_id", row, 0); DataMapMgr.setDmmMapItemChildTable(mapItemTable, mapItemChildTable, 1); DataMapMgr.setDmmConfigurationMapItemTable(configTable, mapItemTable, 1); configTable.viewTable(); DataMapMgr.saveConfiguration(configTable); configTable.destroy(); mapItemTable.destroy(); mapItemChildTable.destroy(); } catch (OException ex) { configTable.destroy(); mapItemTable.destroy(); mapItemChildTable.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } } }

### `getDmmMapItemChildTableFmt`

```java
public static int getDmmMapItemChildTableFmt( Table return_table) throws OException
```

Creates an empty table formatted for use as a dmm_map_item_child. Used for saveConfiguration() MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- return_table - An empty dmm_map_item_child table

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** DMM_get_dmm_map_item_child_table_fmt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.DMM_AUTHORIZATION_STATUS; import com.olf.openjvs.enums.DMM_CONFIGURATION_TYPE; import com.olf.openjvs.enums.DMM_CONVERSION_TYPE; import com.olf.openjvs.enums.DMM_DIRECTION_TYPE; import com.olf.openjvs.enums.DMM_MAP_ITEM_SUB_TYPE; import com.olf.openjvs.enums.DMM_MAP_ITEM_TYPE; public class SaveConfig implements IScript { public void execute(IContainerContext context) throws OException { int dmmConfigurationID = 20025; int row; String configurationName = "test_config"; Table configTable = Table.tableNew(); Table mapItemTable = Table.tableNew(); Table mapItemChildTable = Table.tableNew(); try { DataMapMgr.getDmmConfigurationTableFmt(configTable); row = configTable.addRow(); configTable.setInt ("dmm_configuration_id", row, 0); //set to 0 to create a new confi configTable.setString("configuration_name", row, configurationName); configTable.setInt ("dmm_direction_type_id", row, DMM_DIRECTION_TYPE.EXPORT_DMM_DIRECTION.toInt()); configTable.setInt ("authorization_status", row, DMM_AUTHORIZATION_STATUS.AUTHORIZED_DMM_AUTHORIZATION_STATUS.toInt()); configTable.setInt ("dmm_configuration_type_id", row, DMM_CONFIGURATION_TYPE.DMM_DMM_CONFIGURATION_TYPE.toInt()); DataMapMgr.getDmmMapItemTableFmt(mapItemTable); row = mapItemTable.addRow(); mapItemTable.setInt ("dmm_map_item_id", row, 0); mapItemTable.setInt ("dmm_configuration_id", row, 0); mapItemTable.setString("map_item_name", row, "MAP ITEM 1"); mapItemTable.setInt ("execution_order", row, 10); mapItemTable.setInt ("dmm_map_item_type_id", row, DMM_MAP_ITEM_TYPE.LEAF_DMM_MAP_ITEM_TYPE.toInt()); mapItemTable.setInt ("dmm_map_item_sub_type_id", row, DMM_MAP_ITEM_SUB_TYPE.STRING_DMM_MAP_ITEM_SUB_TYPE.toInt()); mapItemTable.setInt ("dmm_conversion_type_id", row, DMM_CONVERSION_TYPE.TRANF_DMM_CONVERSION_TYPE.toInt()); mapItemTable.setString("conversion_value", row, "TRANF_ABS_PROFILE_DEFAULT_RATE"); mapItemTable.setInt ("reference_map_id", row, 0); DataMapMgr.getDmmMapItemChildTableFmt(mapItemChildTable); row = mapItemChildTable.addRow(); mapItemChildTable.setInt ("dmm_map_item_child_id", row, 0); mapItemChildTable.setInt ("dmm_map_item_id", row, 0); mapItemChildTable.setString("map_item_name", row, "side"); mapItemChildTable.setInt ("execution_order", row, 1); mapItemChildTable.setInt ("dmm_map_item_type_id", row, DMM_MAP_ITEM_TYPE.FIELD_DMM_MAP_ITEM_TYPE.toInt()); mapItemChildTable.setInt ("dmm_map_item_sub_type_id", row, DMM_MAP_ITEM_SUB_TYPE.FIELD_SIDE_DMM_MAP_ITEM_SUB_TYPE.toInt()); mapItemChildTable.setInt ("dmm_conversion_type_id", row, DMM_CONVERSION_TYPE.CONST_DMM_CONVERSION_TYPE.toInt()); mapItemChildTable.setString("conversion_value", row, "VAL 1.1"); mapItemChildTable.setInt ("reference_map_id", row, 0); row = mapItemChildTable.addRow(); mapItemChildTable.setInt ("dmm_map_item_child_id", row, 0); mapItemChildTable.setInt ("dmm_map_item_id", row, 0); mapItemChildTable.setString("map_item_name", row, "sn2"); mapItemChildTable.setInt ("execution_order", row, 2); mapItemChildTable.setInt ("dmm_map_item_type_id", row, DMM_MAP_ITEM_TYPE.FIELD_DMM_MAP_ITEM_TYPE.toInt()); mapItemChildTable.setInt ("dmm_map_item_sub_type_id", row, DMM_MAP_ITEM_SUB_TYPE.FIELD_SIDE_DMM_MAP_ITEM_SUB_TYPE.toInt()); mapItemChildTable.setInt ("dmm_conversion_type_id", row, DMM_CONVERSION_TYPE.CONST_DMM_CONVERSION_TYPE.toInt()); mapItemChildTable.setString("conversion_value", row, "VAL 1.2"); mapItemChildTable.setInt ("reference_map_id", row, 0); DataMapMgr.setDmmMapItemChildTable(mapItemTable, mapItemChildTable, 1); DataMapMgr.setDmmConfigurationMapItemTable(configTable, mapItemTable, 1); configTable.viewTable(); DataMapMgr.saveConfiguration(configTable); configTable.destroy(); mapItemTable.destroy(); mapItemChildTable.destroy(); } catch (OException ex) { configTable.destroy(); mapItemTable.destroy(); mapItemChildTable.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } } }

### `setVifConfigurationMapItemTable`

```java
@Deprecated public static int setVifConfigurationMapItemTable( Table vif_configuration_table, Table dmm_map_item_table, int vif_configuration_table_row_num) throws OException
```

Deprecated.

**Parameters**
- vif_configuration_table - the table that receives the map item table
- dmm_map_item_table - the table that will be copied to the specifid row in configuration table
- vif_configuration_table_row_num - The row in the configuration table where the map item table will be placed The row must already exist in the parent table

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() otherwise, fail

**Throws**
- OException

**AvsFunction:** DMM_set_vif_configuration_map_item_table

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table configTable = Table.tableNew(); int vifConfigurationID = 1324; int retval = DataMapMgr.getConfiguration(configTable, vifConfigurationID); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to retrieve VIF configuration, " + vifConfigurationID + "\n"); } else { configTable.viewTable(); } Table mapItemTable = Table.tableNew(); retval = DataMapMgr.getDmmMapItemTableFmt(mapItemTable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to retrieve the dmm_map_item table format"); } else { int row = mapItemTable.addRow(); mapItemTable.setInt ("dmm_map_item_id", row, row); mapItemTable.setInt ("vif_configuration_id", row, vifConfigurationID); mapItemTable.setString("map_item_name", row, "item name 1.3"); mapItemTable.setInt ("execution_order", row, row); mapItemTable.setInt ("dmm_map_item_type_id", row, DMM_MAP_ITEM_TYPE.COMMAND_DMM_MAP_ITEM_TYPE.toInt()); mapItemTable.setInt ("dmm_map_item_sub_type_id", row, DMM_MAP_ITEM_SUB_TYPE.END_DO_DMM_MAP_ITEM_SUB_TYPE.toInt()); mapItemTable.setInt ("dmm_conversion_type_id", row, DMM_CONVERSION_TYPE.CONST_DMM_CONVERSION_TYPE.toInt()); mapItemTable.setString("conversion_value", row, "conversion value 1.3"); mapItemTable.setInt ("reference_map_id", row, 1); retval = DataMapMgr.setVifConfigurationMapItemTable(configTable, mapItemTable, 1); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Could not set the dmm_map_item table"); } } configTable.destroy(); mapItemTable.destroy(); } }

### `setDmmMapItemChildTable`

```java
public static int setDmmMapItemChildTable( Table dmm_map_item_table, Table dmm_map_item_child_table, int dmm_map_item_table_row_num) throws OException
```

Adds the child table to the specified row in the map item table. it also adds, if needed, the child_count and child_table columns to the map item table. the count column contains the number of rows in the child table A copy of the passed in child table is added. The passed in child table is unaffected. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- dmm_map_item_table - the table to receive the child table
- dmm_map_item_child_table - the child table that will be copied to the specified row in the item table
- dmm_map_item_table_row_num - the row in the map item table where the child table will be placed

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** DMM_set_dmm_map_item_child_table

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.DMM_AUTHORIZATION_STATUS; import com.olf.openjvs.enums.DMM_CONFIGURATION_TYPE; import com.olf.openjvs.enums.DMM_CONVERSION_TYPE; import com.olf.openjvs.enums.DMM_DIRECTION_TYPE; import com.olf.openjvs.enums.DMM_MAP_ITEM_SUB_TYPE; import com.olf.openjvs.enums.DMM_MAP_ITEM_TYPE; public class SaveConfig implements IScript { public void execute(IContainerContext context) throws OException { int dmmConfigurationID = 20025; int row; String configurationName = "test_config"; Table configTable = Table.tableNew(); Table mapItemTable = Table.tableNew(); Table mapItemChildTable = Table.tableNew(); try { DataMapMgr.getDmmConfigurationTableFmt(configTable); row = configTable.addRow(); configTable.setInt ("dmm_configuration_id", row, 0); //set to 0 to create a new confi configTable.setString("configuration_name", row, configurationName); configTable.setInt ("dmm_direction_type_id", row, DMM_DIRECTION_TYPE.EXPORT_DMM_DIRECTION.toInt()); configTable.setInt ("authorization_status", row, DMM_AUTHORIZATION_STATUS.AUTHORIZED_DMM_AUTHORIZATION_STATUS.toInt()); configTable.setInt ("dmm_configuration_type_id", row, DMM_CONFIGURATION_TYPE.DMM_DMM_CONFIGURATION_TYPE.toInt()); DataMapMgr.getDmmMapItemTableFmt(mapItemTable); row = mapItemTable.addRow(); mapItemTable.setInt ("dmm_map_item_id", row, 0); mapItemTable.setInt ("dmm_configuration_id", row, 0); mapItemTable.setString("map_item_name", row, "MAP ITEM 1"); mapItemTable.setInt ("execution_order", row, 10); mapItemTable.setInt ("dmm_map_item_type_id", row, DMM_MAP_ITEM_TYPE.LEAF_DMM_MAP_ITEM_TYPE.toInt()); mapItemTable.setInt ("dmm_map_item_sub_type_id", row, DMM_MAP_ITEM_SUB_TYPE.STRING_DMM_MAP_ITEM_SUB_TYPE.toInt()); mapItemTable.setInt ("dmm_conversion_type_id", row, DMM_CONVERSION_TYPE.TRANF_DMM_CONVERSION_TYPE.toInt()); mapItemTable.setString("conversion_value", row, "TRANF_ABS_PROFILE_DEFAULT_RATE"); mapItemTable.setInt ("reference_map_id", row, 0); DataMapMgr.getDmmMapItemChildTableFmt(mapItemChildTable); row = mapItemChildTable.addRow(); mapItemChildTable.setInt ("dmm_map_item_child_id", row, 0); mapItemChildTable.setInt ("dmm_map_item_id", row, 0); mapItemChildTable.setString("map_item_name", row, "side"); mapItemChildTable.setInt ("execution_order", row, 1); mapItemChildTable.setInt ("dmm_map_item_type_id", row, DMM_MAP_ITEM_TYPE.FIELD_DMM_MAP_ITEM_TYPE.toInt()); mapItemChildTable.setInt ("dmm_map_item_sub_type_id", row, DMM_MAP_ITEM_SUB_TYPE.FIELD_SIDE_DMM_MAP_ITEM_SUB_TYPE.toInt()); mapItemChildTable.setInt ("dmm_conversion_type_id", row, DMM_CONVERSION_TYPE.CONST_DMM_CONVERSION_TYPE.toInt()); mapItemChildTable.setString("conversion_value", row, "VAL 1.1"); mapItemChildTable.setInt ("reference_map_id", row, 0); row = mapItemChildTable.addRow(); mapItemChildTable.setInt ("dmm_map_item_child_id", row, 0); mapItemChildTable.setInt ("dmm_map_item_id", row, 0); mapItemChildTable.setString("map_item_name", row, "sn2"); mapItemChildTable.setInt ("execution_order", row, 2); mapItemChildTable.setInt ("dmm_map_item_type_id", row, DMM_MAP_ITEM_TYPE.FIELD_DMM_MAP_ITEM_TYPE.toInt()); mapItemChildTable.setInt ("dmm_map_item_sub_type_id", row, DMM_MAP_ITEM_SUB_TYPE.FIELD_SIDE_DMM_MAP_ITEM_SUB_TYPE.toInt()); mapItemChildTable.setInt ("dmm_conversion_type_id", row, DMM_CONVERSION_TYPE.CONST_DMM_CONVERSION_TYPE.toInt()); mapItemChildTable.setString("conversion_value", row, "VAL 1.2"); mapItemChildTable.setInt ("reference_map_id", row, 0); DataMapMgr.setDmmMapItemChildTable(mapItemTable, mapItemChildTable, 1); DataMapMgr.setDmmConfigurationMapItemTable(configTable, mapItemTable, 1); configTable.viewTable(); DataMapMgr.saveConfiguration(configTable); configTable.destroy(); mapItemTable.destroy(); mapItemChildTable.destroy(); } catch (OException ex) { configTable.destroy(); mapItemTable.destroy(); mapItemChildTable.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } } }

### `getConfiguration`

```java
public static int getConfiguration( Table return_table, int dmm_configuration_id) throws OException
```

Retrieves into a table structure the requested DMM configuration. The table structure identical to that of the saveConfiguration() method. It contains the following tables: dmm_configuration dmm_map_item. dmm_map_item may contain dmm_map_item_child in each row MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- return_table - The table that will hold the retrieved configuration. This table will have nested tables for dmm_map_item. dmm_map_item may have a nested table in each row for dmm_map_item_child.
- dmm_configuration_id - The database dmm_configuration_id of the configuration to retrieve

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** DMM_get_configuration

**Example:** import com.olf.openjvs.*; public class GetConfig implements IScript { public void execute(IContainerContext context) throws OException { int dmmConfigurationID = 20077; Table configTable = Table.tableNew(); try { DataMapMgr.getConfiguration(configTable, dmmConfigurationID); configTable.viewTable(); configTable.destroy(); } catch (OException ex) { configTable.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } } }

### `saveConfiguration`

```java
public static int saveConfiguration( Table dmm_configuration_table) throws OException
```

Saves a Data Map Manager configuration including the configuration entry, map items and map item children MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- dmm_configuration_table - A properly formatted table structure containing the dmm_configuration table, dmm_configuration_key table, dmm_configuration_plugin table, dmm_map_item table, and dmm_map_item_child table. these tables can be created with other DataMapMgr methods.

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** DMM_save_configuration

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.DMM_AUTHORIZATION_STATUS; import com.olf.openjvs.enums.DMM_CONFIGURATION_TYPE; import com.olf.openjvs.enums.DMM_CONVERSION_TYPE; import com.olf.openjvs.enums.DMM_DIRECTION_TYPE; import com.olf.openjvs.enums.DMM_MAP_ITEM_SUB_TYPE; import com.olf.openjvs.enums.DMM_MAP_ITEM_TYPE; public class SaveConfig implements IScript { public void execute(IContainerContext context) throws OException { int dmmConfigurationID = 20025; int row; String configurationName = "test_config"; Table configTable = Table.tableNew(); Table mapItemTable = Table.tableNew(); Table mapItemChildTable = Table.tableNew(); try { DataMapMgr.getDmmConfigurationTableFmt(configTable); row = configTable.addRow(); configTable.setInt ("dmm_configuration_id", row, 0); //set to 0 to create a new confi configTable.setString("configuration_name", row, configurationName); configTable.setInt ("dmm_direction_type_id", row, DMM_DIRECTION_TYPE.EXPORT_DMM_DIRECTION.toInt()); configTable.setInt ("authorization_status", row, DMM_AUTHORIZATION_STATUS.AUTHORIZED_DMM_AUTHORIZATION_STATUS.toInt()); configTable.setInt ("dmm_configuration_type_id", row, DMM_CONFIGURATION_TYPE.DMM_DMM_CONFIGURATION_TYPE.toInt()); DataMapMgr.getDmmMapItemTableFmt(mapItemTable); row = mapItemTable.addRow(); mapItemTable.setInt ("dmm_map_item_id", row, 0); mapItemTable.setInt ("dmm_configuration_id", row, 0); mapItemTable.setString("map_item_name", row, "MAP ITEM 1"); mapItemTable.setInt ("execution_order", row, 10); mapItemTable.setInt ("dmm_map_item_type_id", row, DMM_MAP_ITEM_TYPE.LEAF_DMM_MAP_ITEM_TYPE.toInt()); mapItemTable.setInt ("dmm_map_item_sub_type_id", row, DMM_MAP_ITEM_SUB_TYPE.STRING_DMM_MAP_ITEM_SUB_TYPE.toInt()); mapItemTable.setInt ("dmm_conversion_type_id", row, DMM_CONVERSION_TYPE.TRANF_DMM_CONVERSION_TYPE.toInt()); mapItemTable.setString("conversion_value", row, "TRANF_ABS_PROFILE_DEFAULT_RATE"); mapItemTable.setInt ("reference_map_id", row, 0); DataMapMgr.getDmmMapItemChildTableFmt(mapItemChildTable); row = mapItemChildTable.addRow(); mapItemChildTable.setInt ("dmm_map_item_child_id", row, 0); mapItemChildTable.setInt ("dmm_map_item_id", row, 0); mapItemChildTable.setString("map_item_name", row, "side"); mapItemChildTable.setInt ("execution_order", row, 1); mapItemChildTable.setInt ("dmm_map_item_type_id", row, DMM_MAP_ITEM_TYPE.FIELD_DMM_MAP_ITEM_TYPE.toInt()); mapItemChildTable.setInt ("dmm_map_item_sub_type_id", row, DMM_MAP_ITEM_SUB_TYPE.FIELD_SIDE_DMM_MAP_ITEM_SUB_TYPE.toInt()); mapItemChildTable.setInt ("dmm_conversion_type_id", row, DMM_CONVERSION_TYPE.CONST_DMM_CONVERSION_TYPE.toInt()); mapItemChildTable.setString("conversion_value", row, "VAL 1.1"); mapItemChildTable.setInt ("reference_map_id", row, 0); row = mapItemChildTable.addRow(); mapItemChildTable.setInt ("dmm_map_item_child_id", row, 0); mapItemChildTable.setInt ("dmm_map_item_id", row, 0); mapItemChildTable.setString("map_item_name", row, "sn2"); mapItemChildTable.setInt ("execution_order", row, 2); mapItemChildTable.setInt ("dmm_map_item_type_id", row, DMM_MAP_ITEM_TYPE.FIELD_DMM_MAP_ITEM_TYPE.toInt()); mapItemChildTable.setInt ("dmm_map_item_sub_type_id", row, DMM_MAP_ITEM_SUB_TYPE.FIELD_SIDE_DMM_MAP_ITEM_SUB_TYPE.toInt()); mapItemChildTable.setInt ("dmm_conversion_type_id", row, DMM_CONVERSION_TYPE.CONST_DMM_CONVERSION_TYPE.toInt()); mapItemChildTable.setString("conversion_value", row, "VAL 1.2"); mapItemChildTable.setInt ("reference_map_id", row, 0); DataMapMgr.setDmmMapItemChildTable(mapItemTable, mapItemChildTable, 1); DataMapMgr.setDmmConfigurationMapItemTable(configTable, mapItemTable, 1); configTable.viewTable(); DataMapMgr.saveConfiguration(configTable); configTable.destroy(); mapItemTable.destroy(); mapItemChildTable.destroy(); } catch (OException ex) { configTable.destroy(); mapItemTable.destroy(); mapItemChildTable.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } } }

### `copyConfiguration`

```java
public static int copyConfiguration(int from_configuration_id, java.lang.String to_configuration_name) throws OException
```

Make a copy of the configuration specified by dmm_configuration_id in the first parameter and give it the name as specified in the second parameter

**Parameters**
- from_configuration_id - The id of the configuration to be copied
- to_configuration_name - The name of the new configuration

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** DMM_copy_configuration

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CopyConfig implements IScript { public void execute(IContainerContext context) throws OException { int fromDmmConfigurationID = 20077; String toDmmConfiguration = "config11"; try { DataMapMgr.copyConfiguration(fromDmmConfigurationID, toDmmConfiguration); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } OConsole.oprint("DMM configuration copy successful.\n"); } }

### `deleteConfiguration`

```java
public static int deleteConfiguration(int dmm_configuration_id) throws OException
```

Deletes a DMM configuration including the map items, and map item children MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- dmm_configuration_id - The id of the configuration to delete

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** DMM_delete_configuration

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DeleteConfig implements IScript { public void execute(IContainerContext context) throws OException { int dmmConfigurationID = 20101; try { DataMapMgr.deleteConfiguration(dmmConfigurationID); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } OConsole.oprint("DMM configuration = " + dmmConfigurationID + " is deleted successfully.\n"); } }

### `getDmmMapItemTable`

```java
public static int getDmmMapItemTable( Table return_table, int dmm_configuration_id) throws OException
```

Retrieves all dmm_map_item entries belonging to dmm_configuration_id MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- return_table - A dmm_map_item table containing all map items belonging to the passed in dmm_configuration_id
- dmm_configuration_id - The dmm_configuration_id to use when retrieving dmm_map_item entries

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** DMM_get_dmm_map_item_table

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table mapItemTable = Table.tableNew(); int dmmConfigurationID = 1324; try { DataMapMgr.getDmmMapItemTable(mapItemTable, dmmConfigurationID); mapItemTable.viewTable(); mapItemTable.destroy(); } catch (OException ex) { mapItemTable.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } } }

### `getDmmMapItemChildTable`

```java
public static int getDmmMapItemChildTable( Table return_table, int dmm_configuration_id) throws OException
```

Retrieves all dmm_map_item_child entries belonging to dmm_configuration_id MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- return_table - A dmm_map_item_child table containing all map item children belonging to the passed in dmm_configuration_id
- dmm_configuration_id - The dmm_configuration_id to use when retrieving dmm_map_item entries

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** DMM_get_dmm_map_item_child_table

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table mapItemChildTable = Table.tableNew(); int dmmConfigurationID = 1324; try { DataMapMgr.getDmmMapItemChildTable(mapItemChildTable, dmmConfigurationID); mapItemChildTable.viewTable(); mapItemChildTable.destroy(); } catch (OException ex) { mapItemChildTable.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } } }

### `setDmmConfigurationMapItemTable`

```java
public static int setDmmConfigurationMapItemTable( Table dmm_configuration_table, Table dmm_map_item_table, int dmm_configuration_table_row_num) throws OException
```

Adds the map item table to the specified row in the configuration table It also adds, if necessary, the map_item_count and map_item_table columns to the configuration table The count column contains the number of rows in the map_item table A copy of the map_item table will be added. The passed in map_item table will be unaffected. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- dmm_configuration_table - the table that receives the map item table
- dmm_map_item_table - the table that will be copied to the specifid row in configuration table
- dmm_configuration_table_row_num - The row in the configuration table where the map item table will be placed The row must already exist in the parent table

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() otherwise, fail

**Throws**
- OException

**AvsFunction:** DMM_set_dmm_configuration_map_item_table

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.DMM_AUTHORIZATION_STATUS; import com.olf.openjvs.enums.DMM_CONFIGURATION_TYPE; import com.olf.openjvs.enums.DMM_CONVERSION_TYPE; import com.olf.openjvs.enums.DMM_DIRECTION_TYPE; import com.olf.openjvs.enums.DMM_MAP_ITEM_SUB_TYPE; import com.olf.openjvs.enums.DMM_MAP_ITEM_TYPE; public class SaveConfig implements IScript { public void execute(IContainerContext context) throws OException { int dmmConfigurationID = 20025; int row; String configurationName = "test_config"; Table configTable = Table.tableNew(); Table mapItemTable = Table.tableNew(); Table mapItemChildTable = Table.tableNew(); try { DataMapMgr.getDmmConfigurationTableFmt(configTable); row = configTable.addRow(); configTable.setInt ("dmm_configuration_id", row, 0); //set to 0 to create a new confi configTable.setString("configuration_name", row, configurationName); configTable.setInt ("dmm_direction_type_id", row, DMM_DIRECTION_TYPE.EXPORT_DMM_DIRECTION.toInt()); configTable.setInt ("authorization_status", row, DMM_AUTHORIZATION_STATUS.AUTHORIZED_DMM_AUTHORIZATION_STATUS.toInt()); configTable.setInt ("dmm_configuration_type_id", row, DMM_CONFIGURATION_TYPE.DMM_DMM_CONFIGURATION_TYPE.toInt()); DataMapMgr.getDmmMapItemTableFmt(mapItemTable); row = mapItemTable.addRow(); mapItemTable.setInt ("dmm_map_item_id", row, 0); mapItemTable.setInt ("dmm_configuration_id", row, 0); mapItemTable.setString("map_item_name", row, "MAP ITEM 1"); mapItemTable.setInt ("execution_order", row, 10); mapItemTable.setInt ("dmm_map_item_type_id", row, DMM_MAP_ITEM_TYPE.LEAF_DMM_MAP_ITEM_TYPE.toInt()); mapItemTable.setInt ("dmm_map_item_sub_type_id", row, DMM_MAP_ITEM_SUB_TYPE.STRING_DMM_MAP_ITEM_SUB_TYPE.toInt()); mapItemTable.setInt ("dmm_conversion_type_id", row, DMM_CONVERSION_TYPE.TRANF_DMM_CONVERSION_TYPE.toInt()); mapItemTable.setString("conversion_value", row, "TRANF_ABS_PROFILE_DEFAULT_RATE"); mapItemTable.setInt ("reference_map_id", row, 0); DataMapMgr.getDmmMapItemChildTableFmt(mapItemChildTable); row = mapItemChildTable.addRow(); mapItemChildTable.setInt ("dmm_map_item_child_id", row, 0); mapItemChildTable.setInt ("dmm_map_item_id", row, 0); mapItemChildTable.setString("map_item_name", row, "side"); mapItemChildTable.setInt ("execution_order", row, 1); mapItemChildTable.setInt ("dmm_map_item_type_id", row, DMM_MAP_ITEM_TYPE.FIELD_DMM_MAP_ITEM_TYPE.toInt()); mapItemChildTable.setInt ("dmm_map_item_sub_type_id", row, DMM_MAP_ITEM_SUB_TYPE.FIELD_SIDE_DMM_MAP_ITEM_SUB_TYPE.toInt()); mapItemChildTable.setInt ("dmm_conversion_type_id", row, DMM_CONVERSION_TYPE.CONST_DMM_CONVERSION_TYPE.toInt()); mapItemChildTable.setString("conversion_value", row, "VAL 1.1"); mapItemChildTable.setInt ("reference_map_id", row, 0); row = mapItemChildTable.addRow(); mapItemChildTable.setInt ("dmm_map_item_child_id", row, 0); mapItemChildTable.setInt ("dmm_map_item_id", row, 0); mapItemChildTable.setString("map_item_name", row, "sn2"); mapItemChildTable.setInt ("execution_order", row, 2); mapItemChildTable.setInt ("dmm_map_item_type_id", row, DMM_MAP_ITEM_TYPE.FIELD_DMM_MAP_ITEM_TYPE.toInt()); mapItemChildTable.setInt ("dmm_map_item_sub_type_id", row, DMM_MAP_ITEM_SUB_TYPE.FIELD_SIDE_DMM_MAP_ITEM_SUB_TYPE.toInt()); mapItemChildTable.setInt ("dmm_conversion_type_id", row, DMM_CONVERSION_TYPE.CONST_DMM_CONVERSION_TYPE.toInt()); mapItemChildTable.setString("conversion_value", row, "VAL 1.2"); mapItemChildTable.setInt ("reference_map_id", row, 0); DataMapMgr.setDmmMapItemChildTable(mapItemTable, mapItemChildTable, 1); DataMapMgr.setDmmConfigurationMapItemTable(configTable, mapItemTable, 1); configTable.viewTable(); DataMapMgr.saveConfiguration(configTable); configTable.destroy(); mapItemTable.destroy(); mapItemChildTable.destroy(); } catch (OException ex) { configTable.destroy(); mapItemTable.destroy(); mapItemChildTable.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } } }

### `getDmmConfigurationTypeTable`

```java
public static int getDmmConfigurationTypeTable( Table return_table) throws OException
```

Retrieves a copy of the cached dmm_configuration_type table The passed in table must be valid MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- return_table - A copy of the cached dmm_configuration_type table

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException

**AvsFunction:** DMM_get_dmm_configuration_type_table

**Example:** import com.olf.openjvs.*; public class GetConfigTypeTable implements IScript { public void execute(IContainerContext context) throws OException { Table typeTable = Table.tableNew(); try { DataMapMgr.getDmmConfigurationTypeTable(typeTable); typeTable.viewTable(); typeTable.destroy(); } catch (OException ex) { typeTable.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } } }

### `getDmmPluginProcessTypeTable`

```java
public static int getDmmPluginProcessTypeTable( Table return_table) throws OException
```

Retrieves a copy of the cached dmm_plugin_process_type table The passed in table must be valid MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- return_table - A copy of the cached vif_plugin_process_type table

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException

**AvsFunction:** DMM_get_dmm_plugin_process_type_table

**Example:** import com.olf.openjvs.*; public class GetPluginProcessTypeTable implements IScript { public void execute(IContainerContext context) throws OException { Table pluginProcessTypeTable = Table.tableNew(); try { DataMapMgr.getDmmPluginProcessTypeTable(pluginProcessTypeTable); pluginProcessTypeTable.viewTable(); pluginProcessTypeTable.destroy(); } catch (OException ex) { pluginProcessTypeTable.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } } }

### `getDmmConfigurationTableFmt`

```java
public static int getDmmConfigurationTableFmt( Table return_table) throws OException
```

Creates an empty table formatted for use as a dmm_configuration table Used for saveConfiguration() MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- return_table - An empty dmm_configuration table

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException

**AvsFunction:** DMM_get_dmm_configuration_table_fmt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.DMM_AUTHORIZATION_STATUS; import com.olf.openjvs.enums.DMM_CONFIGURATION_TYPE; import com.olf.openjvs.enums.DMM_CONVERSION_TYPE; import com.olf.openjvs.enums.DMM_DIRECTION_TYPE; import com.olf.openjvs.enums.DMM_MAP_ITEM_SUB_TYPE; import com.olf.openjvs.enums.DMM_MAP_ITEM_TYPE; public class SaveConfig implements IScript { public void execute(IContainerContext context) throws OException { int dmmConfigurationID = 20025; int row; String configurationName = "test_config"; Table configTable = Table.tableNew(); Table mapItemTable = Table.tableNew(); Table mapItemChildTable = Table.tableNew(); try { DataMapMgr.getDmmConfigurationTableFmt(configTable); row = configTable.addRow(); configTable.setInt ("dmm_configuration_id", row, 0); //set to 0 to create a new confi configTable.setString("configuration_name", row, configurationName); configTable.setInt ("dmm_direction_type_id", row, DMM_DIRECTION_TYPE.EXPORT_DMM_DIRECTION.toInt()); configTable.setInt ("authorization_status", row, DMM_AUTHORIZATION_STATUS.AUTHORIZED_DMM_AUTHORIZATION_STATUS.toInt()); configTable.setInt ("dmm_configuration_type_id", row, DMM_CONFIGURATION_TYPE.DMM_DMM_CONFIGURATION_TYPE.toInt()); DataMapMgr.getDmmMapItemTableFmt(mapItemTable); row = mapItemTable.addRow(); mapItemTable.setInt ("dmm_map_item_id", row, 0); mapItemTable.setInt ("dmm_configuration_id", row, 0); mapItemTable.setString("map_item_name", row, "MAP ITEM 1"); mapItemTable.setInt ("execution_order", row, 10); mapItemTable.setInt ("dmm_map_item_type_id", row, DMM_MAP_ITEM_TYPE.LEAF_DMM_MAP_ITEM_TYPE.toInt()); mapItemTable.setInt ("dmm_map_item_sub_type_id", row, DMM_MAP_ITEM_SUB_TYPE.STRING_DMM_MAP_ITEM_SUB_TYPE.toInt()); mapItemTable.setInt ("dmm_conversion_type_id", row, DMM_CONVERSION_TYPE.TRANF_DMM_CONVERSION_TYPE.toInt()); mapItemTable.setString("conversion_value", row, "TRANF_ABS_PROFILE_DEFAULT_RATE"); mapItemTable.setInt ("reference_map_id", row, 0); DataMapMgr.getDmmMapItemChildTableFmt(mapItemChildTable); row = mapItemChildTable.addRow(); mapItemChildTable.setInt ("dmm_map_item_child_id", row, 0); mapItemChildTable.setInt ("dmm_map_item_id", row, 0); mapItemChildTable.setString("map_item_name", row, "side"); mapItemChildTable.setInt ("execution_order", row, 1); mapItemChildTable.setInt ("dmm_map_item_type_id", row, DMM_MAP_ITEM_TYPE.FIELD_DMM_MAP_ITEM_TYPE.toInt()); mapItemChildTable.setInt ("dmm_map_item_sub_type_id", row, DMM_MAP_ITEM_SUB_TYPE.FIELD_SIDE_DMM_MAP_ITEM_SUB_TYPE.toInt()); mapItemChildTable.setInt ("dmm_conversion_type_id", row, DMM_CONVERSION_TYPE.CONST_DMM_CONVERSION_TYPE.toInt()); mapItemChildTable.setString("conversion_value", row, "VAL 1.1"); mapItemChildTable.setInt ("reference_map_id", row, 0); row = mapItemChildTable.addRow(); mapItemChildTable.setInt ("dmm_map_item_child_id", row, 0); mapItemChildTable.setInt ("dmm_map_item_id", row, 0); mapItemChildTable.setString("map_item_name", row, "sn2"); mapItemChildTable.setInt ("execution_order", row, 2); mapItemChildTable.setInt ("dmm_map_item_type_id", row, DMM_MAP_ITEM_TYPE.FIELD_DMM_MAP_ITEM_TYPE.toInt()); mapItemChildTable.setInt ("dmm_map_item_sub_type_id", row, DMM_MAP_ITEM_SUB_TYPE.FIELD_SIDE_DMM_MAP_ITEM_SUB_TYPE.toInt()); mapItemChildTable.setInt ("dmm_conversion_type_id", row, DMM_CONVERSION_TYPE.CONST_DMM_CONVERSION_TYPE.toInt()); mapItemChildTable.setString("conversion_value", row, "VAL 1.2"); mapItemChildTable.setInt ("reference_map_id", row, 0); DataMapMgr.setDmmMapItemChildTable(mapItemTable, mapItemChildTable, 1); DataMapMgr.setDmmConfigurationMapItemTable(configTable, mapItemTable, 1); configTable.viewTable(); DataMapMgr.saveConfiguration(configTable); configTable.destroy(); mapItemTable.destroy(); mapItemChildTable.destroy(); } catch (OException ex) { configTable.destroy(); mapItemTable.destroy(); mapItemChildTable.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } } }

### `getDmmConfigurationsByConfigurationType`

```java
public static int getDmmConfigurationsByConfigurationType( Table return_table, DMM_CONFIGURATION_TYPE dmm_configuration_type_id) throws OException
```

Retrieves a table of configurations and their attributes from the dmm_configuration table that are defined with the requested dmm_configuration_type The passed in table must be valid MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- return_table - A table of configurations based on the dmm_configuration table
- dmm_configuration_type_id - The enumerated type of configuration (i.e. DMM)

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException

**AvsFunction:** DMM_get_dmm_configurations_by_configuration_type

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class GetConfigByType implements IScript { @Override public void execute(IContainerContext context) throws OException { Table configs = Table.tableNew(); try { DataMapMgr.getDmmConfigurationsByConfigurationType(configs, DMM_CONFIGURATION_TYPE.DMM_DMM_CONFIGURATION_TYPE); } catch (OException ex) { configs.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } if (configs.getNumRows() > 0) { int dmmConfigurationID = configs.getInt("dmm_configuration_id", 1); Table getTable = Table.tableNew(); DataMapMgr.getDmmConfigurationTable(getTable, dmmConfigurationID); getTable.viewTable(); getTable.destroy(); } configs.destroy(); } }

### `dmmConfigurationIdExists`

```java
public static int dmmConfigurationIdExists(int dmm_configuration_id) throws OException
```

Finds the passed in vif_configuration_id in the database MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- dmm_configuration_id - The configuration_id to find

**Returns:** > 0 - the passed in dmm_configuration_id if it was found in the database 0 - the passed in dmm_configuration_id was not found < 0 - there was a problem with the function call

**Throws**
- OException

**AvsFunction:** DMM_configuration_id_exists_by_id

**Example:** import com.olf.openjvs.*; public class ConfigExistsById implements IScript { @Override public void execute(IContainerContext context) throws OException { int dmmConfigIDtoFind = 20098; try { if (DataMapMgr.dmmConfigurationIdExists(dmmConfigIDtoFind) > 0) OConsole.oprint("\nThe configuration id = " + + dmmConfigIDtoFind + " exists"); else OConsole.oprint("\nThe configuration id = " + + dmmConfigIDtoFind + " does not exist"); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } } }

### `dmmConfigurationIdExists`

```java
public static int dmmConfigurationIdExists(java.lang.String configuration_name) throws OException
```

Finds the configuration_name in the dmm_configuration table and returns the dmm_configuration_id MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- configuration_name - The name of the configuration to find in the dmm_configuration table

**Returns:** > 0 - the passed in dmm_configuration_id if it was found in the database 0 - the passed in dmm_configuration_id was not found < 0 - there was a problem with the function call

**Throws**
- OException

**AvsFunction:** DMM_configuration_id_exists_by_name

**Example:** import com.olf.openjvs.*; public class ConfigExistsByName implements IScript { @Override public void execute(IContainerContext context) throws OException { String dmmConfigNametoFind = "config1"; try { if (DataMapMgr.dmmConfigurationIdExists(dmmConfigNametoFind) > 0) OConsole.oprint("\nThe configuration = " + dmmConfigNametoFind + " exists"); else OConsole.oprint("\nThe configuration = " + dmmConfigNametoFind + " does not exist"); } catch (OException ex) { OConsole.oprint(ex.getMessage() ); throw ex; } } }

### `getDmmConfigurationVersion`

```java
public static int getDmmConfigurationVersion(int dmm_configuration_id) throws OException
```

Retrieves the version_number of the given dmm_configuration id MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- dmm_configuration_id - The configuration id to retrieve the version number for

**Returns:** Returns the version_number if the configuration was found in the database, < 0 if the configuration was not found or there was a problem with the function call

**Throws**
- OException

**AvsFunction:** DMM_configuration_get_version_num_by_id

**Example:** import com.olf.openjvs.*; public class GetVersionNum implements IScript { @Override public void execute(IContainerContext context) throws OException { int dmmConfigIDtoFind = 20100; try { int versionNum = DataMapMgr.getDmmConfigurationVersion(dmmConfigIDtoFind); if (versionNum > 0) OConsole.oprint("\nThe configuration id = " + + dmmConfigIDtoFind + " is in version = " + versionNum); else OConsole.oprint("\nThe configuration id = " + + dmmConfigIDtoFind + " does not exist"); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } } }

### `getDmmConfigurationTable`

```java
public static int getDmmConfigurationTable( Table return_table, int dmm_configuration_id) throws OException
```

Populates the return_table argument with data from dmm_configuration table for the given dmm_configuration_id MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- return_table - Contains the row of data retrieved using the passed in dmm_configuration_id
- dmm_configuration_id - The dmm_configuration_id to use when retrieving the configuration data

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException

**AvsFunction:** DMM_get_dmm_configuration_table

**Example:** import com.olf.openjvs.*; public class ConfigExistsById implements IScript { @Override public void execute(IContainerContext context) throws OException { int dmmConfigIDtoFind = 20098; Table configTable = Table.tableNew(); try { if (DataMapMgr.dmmConfigurationIdExists(dmmConfigIDtoFind) > 0) { OConsole.oprint("\nThe configuration id = " + dmmConfigIDtoFind + " exists"); DataMapMgr.getDmmConfigurationTable(configTable, dmmConfigIDtoFind); configTable.viewTable(); } else OConsole.oprint("\nThe configuration id = " + dmmConfigIDtoFind + " does not exist"); } catch (OException ex) { configTable.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } configTable.destroy(); } }

### `getDmmPluginDefaultTable`

```java
public static int getDmmPluginDefaultTable( Table return_table, DMM_DIRECTION_TYPE dmm_direction_type_id, DMM_CONFIGURATION_TYPE dmm_configuration_type_id) throws OException
```

Populates the return_table argument with all the data for the dmm_plugin_default rows associated with the dmm_direction_type and vif_configuration_type that is passed in. The returned data is a list of fully qualified names of default plugins for the direction type (i.e. Export, Import) and configuration type specified . In Scheduling Services/DealBridge engines, these default plugins are used when a data map configuration (i.e. DMM configuration) does not have any custom plugins. Examples are standard implementations of DMM export and import engines provided by DealBridge MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- return_table - A dmm_plugin_default table containing all entries belonging to the passed in direction and configuration type
- dmm_direction_type_id - The direction type enumeration value to use for retrieving default plugin entries
- dmm_configuration_type_id - The configuration type enumeration value to use for retrieving default plugin entries

**Returns:** Throws OException upon failure

**Throws**
- OException

**AvsFunction:** DMM_get_dmm_plugin_default_table

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.DMM_CONFIGURATION_TYPE; import com.olf.openjvs.enums.DMM_DIRECTION_TYPE; public class GetPlugins implements IScript { @Override public void execute(IContainerContext context) throws OException { Table configPluginTable = Table.tableNew(); Table configTable = Table.tableNew(); Table pluginDefaultTable = Table.tableNew(); try { int dmm_configuration_id = 20067; DataMapMgr.getDmmConfigurationPluginTable(configPluginTable, dmm_configuration_id); configPluginTable.viewTable(); if (configPluginTable.getNumRows() == 0) { // There is no custom plugins so get the default plugins //Get the direction and the configuration type of the specified configuration_id DataMapMgr.getConfiguration(configTable, dmm_configuration_id); configTable.viewTable(); int direction = configTable.getInt("dmm_direction_type_id", 1); int config_type = configTable.getInt("dmm_configuration_type_id", 1); DataMapMgr.getDmmPluginDefaultTable(pluginDefaultTable, DMM_DIRECTION_TYPE.fromInt(direction), DMM_CONFIGURATION_TYPE.fromInt(config_type)); pluginDefaultTable.viewTable(); // Add you own code here to make use of the default plugins } configPluginTable.destroy(); configTable.destroy(); pluginDefaultTable.destroy(); } catch (OException ex) { configPluginTable.destroy(); configTable.destroy(); pluginDefaultTable.destroy(); OConsole.oprint("Error trying to retrieve configuration plugins"); throw ex; } } }

### `getDmmConfigurationPluginTable`

```java
public static int getDmmConfigurationPluginTable( Table return_table, int dmm_configuration_id) throws OException
```

Populates the return_table argument with all the data for the dmm_configuration_plugin rows associated with the dmm_configuration_id that is passed in. The returned data is a list of fully qualified names of plugins for the data map configuration specified by the configuration id. In Scheduling Services/DealBridge engines,these plugins replace those defined as default during runtime. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- return_table - A dmm_configuration_plugin table containing all keys belonging to the passed in vif_configuration_id
- dmm_configuration_id - The dmm_configuration_id to use when retrieving dmm_configuration_plugin entries

**Returns:** Throws OException upon failure

**Throws**
- OException

**AvsFunction:** DMM_get_dmm_configuration_plugin_table

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.DMM_CONFIGURATION_TYPE; import com.olf.openjvs.enums.DMM_DIRECTION_TYPE; public class GetPlugins implements IScript { @Override public void execute(IContainerContext context) throws OException { Table configPluginTable = Table.tableNew(); Table configTable = Table.tableNew(); Table pluginDefaultTable = Table.tableNew(); try { int dmm_configuration_id = 20067; DataMapMgr.getDmmConfigurationPluginTable(configPluginTable, dmm_configuration_id); configPluginTable.viewTable(); if (configPluginTable.getNumRows() == 0) { // There is no custom plugins so get the default plugins //Get the direction and the configuration type of the specified configuration_id DataMapMgr.getConfiguration(configTable, dmm_configuration_id); configTable.viewTable(); int direction = configTable.getInt("dmm_direction_type_id", 1); int config_type = configTable.getInt("dmm_configuration_type_id", 1); DataMapMgr.getDmmPluginDefaultTable(pluginDefaultTable, DMM_DIRECTION_TYPE.fromInt(direction), DMM_CONFIGURATION_TYPE.fromInt(config_type)); pluginDefaultTable.viewTable(); // Add you own code here to make use of the default plugins } configPluginTable.destroy(); configTable.destroy(); pluginDefaultTable.destroy(); } catch (OException ex) { configPluginTable.destroy(); configTable.destroy(); pluginDefaultTable.destroy(); OConsole.oprint("Error trying to retrieve configuration plugins"); throw ex; } } }

## Source examples

```java
import com.olf.openjvs.*; public class GetConversionTypeTable implements IScript { public void execute(IContainerContext context) throws OException { Table convTypeTable = Table.tableNew(); try { DataMapMgr.getDmmConversionTypeTable(convTypeTable); convTypeTable.viewTable(); convTypeTable.destroy(); } catch (OException ex) { convTypeTable.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } } }
```

```java
import com.olf.openjvs.*; public class GetDirectionTypeTable implements IScript { public void execute(IContainerContext context) throws OException { Table directionTypeTable = Table.tableNew(); try { DataMapMgr.getDmmDirectionTypeTable(directionTypeTable); directionTypeTable.viewTable(); directionTypeTable.destroy(); } catch (OException ex) { directionTypeTable.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } } }
```

```java
import com.olf.openjvs.*; public class GetMapItemTypeTable implements IScript { public void execute(IContainerContext context) throws OException { Table mapItemTypeTable = Table.tableNew(); try { DataMapMgr.getDmmMapItemTypeTable(mapItemTypeTable); mapItemTypeTable.viewTable(); mapItemTypeTable.destroy(); } catch (OException ex) { mapItemTypeTable.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } } }
```

```java
import com.olf.openjvs.*; public class GetMapItemSubTypeTable implements IScript { public void execute(IContainerContext context) throws OException { Table mapItemSubTypeTable = Table.tableNew(); try { DataMapMgr.getDmmMapItemSubTypeTable(mapItemSubTypeTable); mapItemSubTypeTable.viewTable(); mapItemSubTypeTable.destroy(); } catch (OException ex) { mapItemSubTypeTable.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.DMM_AUTHORIZATION_STATUS; import com.olf.openjvs.enums.DMM_CONFIGURATION_TYPE; import com.olf.openjvs.enums.DMM_CONVERSION_TYPE; import com.olf.openjvs.enums.DMM_DIRECTION_TYPE; import com.olf.openjvs.enums.DMM_MAP_ITEM_SUB_TYPE; import com.olf.openjvs.enums.DMM_MAP_ITEM_TYPE; public class SaveConfig implements IScript { public void execute(IContainerContext context) throws OException { int dmmConfigurationID = 20025; int row; String configurationName = "test_config"; Table configTable = Table.tableNew(); Table mapItemTable = Table.tableNew(); Table mapItemChildTable = Table.tableNew(); try { DataMapMgr.getDmmConfigurationTableFmt(configTable); row = configTable.addRow(); configTable.setInt ("dmm_configuration_id", row, 0); //set to 0 to create a new confi configTable.setString("configuration_name", row, configurationName); configTable.setInt ("dmm_direction_type_id", row, DMM_DIRECTION_TYPE.EXPORT_DMM_DIRECTION.toInt()); configTable.setInt ("authorization_status", row, DMM_AUTHORIZATION_STATUS.AUTHORIZED_DMM_AUTHORIZATION_STATUS.toInt()); configTable.setInt ("dmm_configuration_type_id", row, DMM_CONFIGURATION_TYPE.DMM_DMM_CONFIGURATION_TYPE.toInt()); DataMapMgr.getDmmMapItemTableFmt(mapItemTable); row = mapItemTable.addRow(); mapItemTable.setInt ("dmm_map_item_id", row, 0); mapItemTable.setInt ("dmm_configuration_id", row, 0); mapItemTable.setString("map_item_name", row, "MAP ITEM 1"); mapItemTable.setInt ("execution_order", row, 10); mapItemTable.setInt ("dmm_map_item_type_id", row, DMM_MAP_ITEM_TYPE.LEAF_DMM_MAP_ITEM_TYPE.toInt()); mapItemTable.setInt ("dmm_map_item_sub_type_id", row, DMM_MAP_ITEM_SUB_TYPE.STRING_DMM_MAP_ITEM_SUB_TYPE.toInt()); mapItemTable.setInt ("dmm_conversion_type_id", row, DMM_CONVERSION_TYPE.TRANF_DMM_CONVERSION_TYPE.toInt()); mapItemTable.setString("conversion_value", row, "TRANF_ABS_PROFILE_DEFAULT_RATE"); mapItemTable.setInt ("reference_map_id", row, 0); DataMapMgr.getDmmMapItemChildTableFmt(mapItemChildTable); row = mapItemChildTable.addRow(); mapItemChildTable.setInt ("dmm_map_item_child_id", row, 0); mapItemChildTable.setInt ("dmm_map_item_id", row, 0); mapItemChildTable.setString("map_item_name", row, "side"); mapItemChildTable.setInt ("execution_order", row, 1); mapItemChildTable.setInt ("dmm_map_item_type_id", row, DMM_MAP_ITEM_TYPE.FIELD_DMM_MAP_ITEM_TYPE.toInt()); mapItemChildTable.setInt ("dmm_map_item_sub_type_id", row, DMM_MAP_ITEM_SUB_TYPE.FIELD_SIDE_DMM_MAP_ITEM_SUB_TYPE.toInt()); mapItemChildTable.setInt ("dmm_conversion_type_id", row, DMM_CONVERSION_TYPE.CONST_DMM_CONVERSION_TYPE.toInt()); mapItemChildTable.setString("conversion_value", row, "VAL 1.1"); mapItemChildTable.setInt ("reference_map_id", row, 0); row = mapItemChildTable.addRow(); mapItemChildTable.setInt ("dmm_map_item_child_id", row, 0); mapItemChildTable.setInt ("dmm_map_item_id", row, 0); mapItemChildTable.setString("map_item_name", row, "sn2"); mapItemChildTable.setInt ("execution_order", row, 2); mapItemChildTable.setInt ("dmm_map_item_type_id", row, DMM_MAP_ITEM_TYPE.FIELD_DMM_MAP_ITEM_TYPE.toInt()); mapItemChildTable.setInt ("dmm_map_item_sub_type_id", row, DMM_MAP_ITEM_SUB_TYPE.FIELD_SIDE_DMM_MAP_ITEM_SUB_TYPE.toInt()); mapItemChildTable.setInt ("dmm_conversion_type_id", row, DMM_CONVERSION_TYPE.CONST_DMM_CONVERSION_TYPE.toInt()); mapItemChildTable.setString("conversion_value", row, "VAL 1.2"); mapItemChildTable.setInt ("reference_map_id", row, 0); DataMapMgr.setDmmMapItemChildTable(mapItemTable, mapItemChildTable, 1); DataMapMgr.setDmmConfigurationMapItemTable(configTable, mapItemTable, 1); configTable.viewTable(); DataMapMgr.saveConfiguration(configTable); configTable.destroy(); mapItemTable.destroy(); mapItemChildTable.destroy(); } catch (OException ex) { configTable.destroy(); mapItemTable.destroy(); mapItemChildTable.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table configTable = Table.tableNew(); int vifConfigurationID = 1324; int retval = DataMapMgr.getConfiguration(configTable, vifConfigurationID); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to retrieve VIF configuration, " + vifConfigurationID + "\n"); } else { configTable.viewTable(); } Table mapItemTable = Table.tableNew(); retval = DataMapMgr.getDmmMapItemTableFmt(mapItemTable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to retrieve the dmm_map_item table format"); } else { int row = mapItemTable.addRow(); mapItemTable.setInt ("dmm_map_item_id", row, row); mapItemTable.setInt ("vif_configuration_id", row, vifConfigurationID); mapItemTable.setString("map_item_name", row, "item name 1.3"); mapItemTable.setInt ("execution_order", row, row); mapItemTable.setInt ("dmm_map_item_type_id", row, DMM_MAP_ITEM_TYPE.COMMAND_DMM_MAP_ITEM_TYPE.toInt()); mapItemTable.setInt ("dmm_map_item_sub_type_id", row, DMM_MAP_ITEM_SUB_TYPE.END_DO_DMM_MAP_ITEM_SUB_TYPE.toInt()); mapItemTable.setInt ("dmm_conversion_type_id", row, DMM_CONVERSION_TYPE.CONST_DMM_CONVERSION_TYPE.toInt()); mapItemTable.setString("conversion_value", row, "conversion value 1.3"); mapItemTable.setInt ("reference_map_id", row, 1); retval = DataMapMgr.setVifConfigurationMapItemTable(configTable, mapItemTable, 1); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Could not set the dmm_map_item table"); } } configTable.destroy(); mapItemTable.destroy(); } }
```

```java
import com.olf.openjvs.*; public class GetConfig implements IScript { public void execute(IContainerContext context) throws OException { int dmmConfigurationID = 20077; Table configTable = Table.tableNew(); try { DataMapMgr.getConfiguration(configTable, dmmConfigurationID); configTable.viewTable(); configTable.destroy(); } catch (OException ex) { configTable.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CopyConfig implements IScript { public void execute(IContainerContext context) throws OException { int fromDmmConfigurationID = 20077; String toDmmConfiguration = "config11"; try { DataMapMgr.copyConfiguration(fromDmmConfigurationID, toDmmConfiguration); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } OConsole.oprint("DMM configuration copy successful.\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DeleteConfig implements IScript { public void execute(IContainerContext context) throws OException { int dmmConfigurationID = 20101; try { DataMapMgr.deleteConfiguration(dmmConfigurationID); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } OConsole.oprint("DMM configuration = " + dmmConfigurationID + " is deleted successfully.\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table mapItemTable = Table.tableNew(); int dmmConfigurationID = 1324; try { DataMapMgr.getDmmMapItemTable(mapItemTable, dmmConfigurationID); mapItemTable.viewTable(); mapItemTable.destroy(); } catch (OException ex) { mapItemTable.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table mapItemChildTable = Table.tableNew(); int dmmConfigurationID = 1324; try { DataMapMgr.getDmmMapItemChildTable(mapItemChildTable, dmmConfigurationID); mapItemChildTable.viewTable(); mapItemChildTable.destroy(); } catch (OException ex) { mapItemChildTable.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } } }
```

```java
import com.olf.openjvs.*; public class GetConfigTypeTable implements IScript { public void execute(IContainerContext context) throws OException { Table typeTable = Table.tableNew(); try { DataMapMgr.getDmmConfigurationTypeTable(typeTable); typeTable.viewTable(); typeTable.destroy(); } catch (OException ex) { typeTable.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } } }
```

```java
import com.olf.openjvs.*; public class GetPluginProcessTypeTable implements IScript { public void execute(IContainerContext context) throws OException { Table pluginProcessTypeTable = Table.tableNew(); try { DataMapMgr.getDmmPluginProcessTypeTable(pluginProcessTypeTable); pluginProcessTypeTable.viewTable(); pluginProcessTypeTable.destroy(); } catch (OException ex) { pluginProcessTypeTable.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class GetConfigByType implements IScript { @Override public void execute(IContainerContext context) throws OException { Table configs = Table.tableNew(); try { DataMapMgr.getDmmConfigurationsByConfigurationType(configs, DMM_CONFIGURATION_TYPE.DMM_DMM_CONFIGURATION_TYPE); } catch (OException ex) { configs.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } if (configs.getNumRows() > 0) { int dmmConfigurationID = configs.getInt("dmm_configuration_id", 1); Table getTable = Table.tableNew(); DataMapMgr.getDmmConfigurationTable(getTable, dmmConfigurationID); getTable.viewTable(); getTable.destroy(); } configs.destroy(); } }
```

```java
import com.olf.openjvs.*; public class ConfigExistsById implements IScript { @Override public void execute(IContainerContext context) throws OException { int dmmConfigIDtoFind = 20098; try { if (DataMapMgr.dmmConfigurationIdExists(dmmConfigIDtoFind) > 0) OConsole.oprint("\nThe configuration id = " + + dmmConfigIDtoFind + " exists"); else OConsole.oprint("\nThe configuration id = " + + dmmConfigIDtoFind + " does not exist"); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } } }
```

```java
import com.olf.openjvs.*; public class ConfigExistsByName implements IScript { @Override public void execute(IContainerContext context) throws OException { String dmmConfigNametoFind = "config1"; try { if (DataMapMgr.dmmConfigurationIdExists(dmmConfigNametoFind) > 0) OConsole.oprint("\nThe configuration = " + dmmConfigNametoFind + " exists"); else OConsole.oprint("\nThe configuration = " + dmmConfigNametoFind + " does not exist"); } catch (OException ex) { OConsole.oprint(ex.getMessage() ); throw ex; } } }
```

```java
import com.olf.openjvs.*; public class GetVersionNum implements IScript { @Override public void execute(IContainerContext context) throws OException { int dmmConfigIDtoFind = 20100; try { int versionNum = DataMapMgr.getDmmConfigurationVersion(dmmConfigIDtoFind); if (versionNum > 0) OConsole.oprint("\nThe configuration id = " + + dmmConfigIDtoFind + " is in version = " + versionNum); else OConsole.oprint("\nThe configuration id = " + + dmmConfigIDtoFind + " does not exist"); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } } }
```

```java
import com.olf.openjvs.*; public class ConfigExistsById implements IScript { @Override public void execute(IContainerContext context) throws OException { int dmmConfigIDtoFind = 20098; Table configTable = Table.tableNew(); try { if (DataMapMgr.dmmConfigurationIdExists(dmmConfigIDtoFind) > 0) { OConsole.oprint("\nThe configuration id = " + dmmConfigIDtoFind + " exists"); DataMapMgr.getDmmConfigurationTable(configTable, dmmConfigIDtoFind); configTable.viewTable(); } else OConsole.oprint("\nThe configuration id = " + dmmConfigIDtoFind + " does not exist"); } catch (OException ex) { configTable.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } configTable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.DMM_CONFIGURATION_TYPE; import com.olf.openjvs.enums.DMM_DIRECTION_TYPE; public class GetPlugins implements IScript { @Override public void execute(IContainerContext context) throws OException { Table configPluginTable = Table.tableNew(); Table configTable = Table.tableNew(); Table pluginDefaultTable = Table.tableNew(); try { int dmm_configuration_id = 20067; DataMapMgr.getDmmConfigurationPluginTable(configPluginTable, dmm_configuration_id); configPluginTable.viewTable(); if (configPluginTable.getNumRows() == 0) { // There is no custom plugins so get the default plugins //Get the direction and the configuration type of the specified configuration_id DataMapMgr.getConfiguration(configTable, dmm_configuration_id); configTable.viewTable(); int direction = configTable.getInt("dmm_direction_type_id", 1); int config_type = configTable.getInt("dmm_configuration_type_id", 1); DataMapMgr.getDmmPluginDefaultTable(pluginDefaultTable, DMM_DIRECTION_TYPE.fromInt(direction), DMM_CONFIGURATION_TYPE.fromInt(config_type)); pluginDefaultTable.viewTable(); // Add you own code here to make use of the default plugins } configPluginTable.destroy(); configTable.destroy(); pluginDefaultTable.destroy(); } catch (OException ex) { configPluginTable.destroy(); configTable.destroy(); pluginDefaultTable.destroy(); OConsole.oprint("Error trying to retrieve configuration plugins"); throw ex; } } }
```

## Provenance

Embedded pages: `DataMapMgr.html`, `DataMapMgr_1.html`
