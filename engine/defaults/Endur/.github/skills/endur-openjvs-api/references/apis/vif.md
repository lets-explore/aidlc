# Vif

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Vif extends java.lang.Object`

Provides methods in support of the Version Independent Framework and its database tables

## Constructors

### `Vif`

```java
public Vif()
```

No description documented.

## Methods

### `vifConfigurationDelete`

```java
public static int vifConfigurationDelete(int vif_configuration_id, VIF_CONFIGURATION_TYPE vif_configuration_type_id) throws OException
```

Deletes a VIF Configuration and optionally any child tables that use the vif_configuration_id as their parent. At a minimum, the row in the vif_configuration table is deleted as well as the child rows in the vif_configuration_key and the vif_configuration_plugin tables MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- vif_configuration_id - The configuration id to delete
- vif_configuration_type_id - This is used to delete child tables that are configuration type specific (i.e. DMM)

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException

**AvsFunction:** VIF_configuration_delete

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String configurationName = "unit test"; int configurationId = Vif.vifConfigurationIdExists(configurationName); int retval = Vif.vifConfigurationDelete(configurationId, VIF_CONFIGURATION_TYPE.DMM_VIF_CONFIGURATION_TYPE); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Delete succeeded"); } } }

### `vifConfigurationInsert`

```java
public static int vifConfigurationInsert( Table vif_configuration_table) throws OException
```

Inserts one or more VIF Configurations. All configuration inserts are within one transaction. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- vif_configuration_table - A table with the same format as VIF.getVifConfigurationTableFmt()

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException

**AvsFunction:** VIF_configuration_insert

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table configTable = Table.tableNew(); String configuration_name = "vifConfig1"; int vifConfigurationID = Vif.vifConfigurationIdExists(configuration_name); int retval = Vif.getVifConfigurationTableFmt(configTable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to retrieve the vif_configuration table format"); } else { int row = configTable.addRow(); configTable.setInt ("vif_configuration_id", row, vifConfigurationID); configTable.setString("configuration_name", row, configuration_name); configTable.setInt ("dmm_direction_type_id", row, DMM_DIRECTION_TYPE.EXPORT_DMM_DIRECTION.toInt()); configTable.setInt ("authorization_status", row, DMM_AUTHORIZATION_STATUS.AUTHORIZED_DMM_AUTHORIZATION_STATUS.toInt()); configTable.setInt ("vif_configuration_type_id", row, VIF_CONFIGURATION_TYPE.DMM_VIF_CONFIGURATION_TYPE.toInt()); retval = Vif.vifConfigurationInsert(configTable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to insert the vif_configuration table"); } } } }

### `vifConfigurationUpdate`

```java
public static int vifConfigurationUpdate( Table vif_configuration_table) throws OException
```

Updates one or more VIF Configurations. All configuration updates are within one transaction. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- vif_configuration_table - A table with the same format as VIF.getVifConfigurationTableFmt()

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException

**AvsFunction:** VIF_configuration_update

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table configTable = Table.tableNew("vif_configuration"); String configurationName = "unit test"; int configurationId = Vif.vifConfigurationIdExists(configurationName); int retval = Vif.getVifConfigurationTable(configTable, configurationId); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() && configTable.getNumRows() > 0) { configTable.setInt("vif_configuration_type_id", 1,VIF_CONFIGURATION_TYPE.DMM_VIF_CONFIGURATION_TYPE.toInt()); retval = Vif.vifConfigurationUpdate(configTable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to update the vif_configuration table"); } } } }

### `getVifConfigurationTypeTable`

```java
public static int getVifConfigurationTypeTable( Table return_table) throws OException
```

Retrieves a copy of the cached vif_configuration_type table The passed in table must be valid MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- return_table - A copy of the cached vif_configuration_type table

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException

**AvsFunction:** VIF_get_vif_configuration_type_table

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table typeTable = Table.tableNew(); int retval = Vif.getVifConfigurationTypeTable(typeTable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to retrieve the vif_configuration_type table"); } else { typeTable.viewTable(); } } }

### `getVifPluginProcessTypeTable`

```java
public static int getVifPluginProcessTypeTable( Table return_table) throws OException
```

Retrieves a copy of the cached vif_plugin_process_type table The passed in table must be valid MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- return_table - A copy of the cached vif_plugin_process_type table

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException

**AvsFunction:** VIF_get_vif_plugin_process_type_table

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table typeTable = Table.tableNew(); int retval = Vif.getVifPluginProcessTypeTable(typeTable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to retrieve the vif_plugin_process_type table"); } else { typeTable.viewTable(); } } }

### `getVifConfigurationTableFmt`

```java
public static int getVifConfigurationTableFmt( Table return_table) throws OException
```

Creates an empty table formatted for use as a vif_configuration table Used for saveConfiguration() MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- return_table - An empty vif_configuration table

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException

**AvsFunction:** VIF_get_vif_configuration_table_fmt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table configTable = Table.tableNew(); String configuration_name = "vif_config1"; int vifConfigurationID; int retval = Vif.getVifConfigurationTableFmt(configTable); vifConfigurationID = Vif.vifConfigurationIdExists(configuration_name); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to retrieve the vif_configuration table format"); } else { int row = configTable.addRow(); configTable.setInt ("vif_configuration_id", row, vifConfigurationID); configTable.setString("configuration_name", row, configuration_name); configTable.setInt ("dmm_direction_type_id", row, DMM_DIRECTION_TYPE.EXPORT_DMM_DIRECTION.toInt()); configTable.setInt ("authorization_status", row, DMM_AUTHORIZATION_STATUS.AUTHORIZED_DMM_AUTHORIZATION_STATUS.toInt()); configTable.setInt ("vif_configuration_type_id", row, VIF_CONFIGURATION_TYPE.DMM_VIF_CONFIGURATION_TYPE.toInt()); } configTable.destroy(); } }

### `getVifConfigurationKeyTableFmt`

```java
public static int getVifConfigurationKeyTableFmt( Table return_table) throws OException
```

Creates an empty table formatted for use as a vif_configuration_key table MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- return_table - An empty vif_configuration_key table

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException

**AvsFunction:** VIF_get_vif_configuration_key_table_fmt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table configKeyTable = Table.tableNew(); Table configTable = Table.tableNew(); configTable.addCols("I(vif_configuration_key_id) I(vif_configuration_id) S(key_name) S(key_value)"); configTable.addNumRows(2); int vifConfigurationID = 0; int retval = Vif.getVifConfigurationKeyTableFmt(configKeyTable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to retrieve the vif_configuration_key table format"); } else { int row = configKeyTable.addRow(); configKeyTable.setInt ("vif_configuration_key_id", row, row); configKeyTable.setInt ("vif_configuration_id", row, vifConfigurationID); configKeyTable.setString("key_name", row, "keyName-1.1"); configKeyTable.setString("key_value", row, "keyValue-1.1"); row = configKeyTable.addRow(); configKeyTable.setInt ("vif_configuration_key_id", row, row); configKeyTable.setInt ("vif_configuration_id", row, vifConfigurationID); configKeyTable.setString("key_name", row, "keyName-1.2"); configKeyTable.setString("key_value", row, "keyValue-1.2"); retval = DataMapMgr.setVifConfigurationMapItemTable(configTable, configKeyTable, 1); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Could not set the vif_configuration_key table"); } } configKeyTable.destroy(); } }

### `getVifConfigurationPluginTableFmt`

```java
public static int getVifConfigurationPluginTableFmt( Table return_table) throws OException
```

Creates an empty table formatted for use as a vif_configuration_plugin table MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- return_table - An empty vif_configuration_plugin table

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException

**AvsFunction:** VIF_get_vif_configuration_plugin_table_fmt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table configPluginTable = Table.tableNew(); Table configTable = Table.tableNew(); configTable.addCols("I(vif_configuration_plugin_id) I(vif_configuration_id) S(plugin_name) S(plugin_value)"); configTable.addNumRows(2); int vifConfigurationID = 0; int retval = Vif.getVifConfigurationPluginTableFmt(configPluginTable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to retrieve the vif_configuration_plugin table format"); } else { int row = configPluginTable.addRow(); configPluginTable.setInt ("vif_configuration_plugin_id", row, row); configPluginTable.setInt ("vif_configuration_id", row, vifConfigurationID); configPluginTable.setString("plugin_name", row, "pluginName-1.1"); configPluginTable.setString("plugin_value", row, "pluginValue-1.1"); row = configPluginTable.addRow(); configPluginTable.setInt ("vif_configuration_plugin_id", row, row); configPluginTable.setInt ("vif_configuration_id", row, vifConfigurationID); configPluginTable.setString("plugin_name", row, "pluginName-1.2"); configPluginTable.setString("plugin_value", row, "pluginValue-1.2"); retval = DataMapMgr.setVifConfigurationMapItemTable(configTable, configPluginTable, 1); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Could not set the vif_configuration_plugin table"); } } configPluginTable.destroy(); } }

### `getVifPluginDefaultTableFmt`

```java
public static int getVifPluginDefaultTableFmt( Table return_table) throws OException
```

Creates an empty table formatted for use as a vif_plugin_default table MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- return_table - An empty vif_plugin_defautl table

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException

**AvsFunction:** VIF_get_vif_plugin_default_table_fmt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table pluginDefaultTable = Table.tableNew(); Vif.getVifPluginDefaultTableFmt(pluginDefaultTable); int retval = Vif.getVifPluginDefaultTable(pluginDefaultTable, DMM_DIRECTION_TYPE.BOTH_DMM_DIRECTION, VIF_CONFIGURATION_TYPE.DMM_TEMPLATE_VIF_CONFIGURATION_TYPE); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Database failure trying to retrieve the vif_plugin_default table"); } pluginDefaultTable.viewTable(); pluginDefaultTable.destroy(); } }

### `getVifConfigurationsByConfigurationType`

```java
public static int getVifConfigurationsByConfigurationType( Table return_table, VIF_CONFIGURATION_TYPE vif_configuration_type_id) throws OException
```

Retrieves a table of configurations and their attributes from the vif_configuration table that are defined with the requested vif_configuration_type The passed in table must be valid MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- return_table - A table of configurations based on the vif_configuration table
- vif_configuration_type_id - The enumerated type of configuration (i.e. DMM)

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException

**AvsFunction:** VIF_get_vif_configurations_by_configuration_type

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table configs = Table.tableNew(); int retval = Vif.getVifConfigurationsByConfigurationType(configs, VIF_CONFIGURATION_TYPE.DMM_VIF_CONFIGURATION_TYPE); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to retrieve the list of VIF configurations"); } else { int vifConfigurationID = configs.getInt("vif_configuration_id", 1); Table getTable = Table.tableNew(); Vif.getVifConfigurationTable(getTable, vifConfigurationID); getTable.viewTable(); getTable.destroy(); } configs.destroy(); } }

### `vifConfigurationIdExists`

```java
public static int vifConfigurationIdExists(int vif_configuration_id) throws OException
```

Finds the passed in vif_configuration_id in the database MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- vif_configuration_id - The configuration id to find, if it exists

**Returns:** > 0 - the passed in vif_configuration_id if it was found in the database 0 - the passed in vif_configuration_id was not found < 0 - there was a problem with the function call

**Throws**
- OException

**AvsFunction:** VIF_configuration_id_exists_by_id

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int vifConfigIDtoFind = 312; int vifConfigDFound = Vif.vifConfigurationIdExists(vifConfigIDtoFind); if (vifConfigDFound < 0) { OConsole.oprint("There was a system problem searching for the configuration"); } else if (vifConfigDFound == 0) { OConsole.oprint("The configuration was not found"); } else { OConsole.oprint("The configuration was found"); } } }

### `vifConfigurationIdExists`

```java
public static int vifConfigurationIdExists(java.lang.String configuration_name) throws OException
```

Finds the configuration_name in the vif_configuration table and returns the vif_configuration_id MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- configuration_name - The name of the configuration to find in the vif_configuration table

**Returns:** > 0 - the passed in vif_configuration_id if it was found in the database 0 - the passed in vif_configuration_id was not found < 0 - there was a problem with the function call

**Throws**
- OException

**AvsFunction:** VIF_configuration_id_exists_by_name

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String configurationName = "Scheduling Export"; int vifConfigurationID = Vif.vifConfigurationIdExists(configurationName); if (vifConfigurationID < 0) { OConsole.oprint("There was a system problem searching for the configuration"); } else if (vifConfigurationID == 0) { OConsole.oprint("The configuration was not found"); } else { OConsole.oprint("The configuration was found as id, " + vifConfigurationID + "\n"); } } }

### `getVifConfigurationVersion`

```java
public static int getVifConfigurationVersion(int vif_configuration_id) throws OException
```

Retrieves the version_number of the configuration with the given vif_configuration id MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- vif_configuration_id - The configuration id to retrieve the version number for, if it exists

**Returns:** >= 0 - the map version_number if it was found in the database for the given vif_configuration_id < 0 - the passed in vif_configuration_id was not found or there was a problem with the function call

**Throws**
- OException

**AvsFunction:** VIF_configuration_get_version_num_by_id

**Example:** int vifConfigID = 1234; vifConfigVerNum = -1; try { int vifConfigVerNum = VIF.getVifConfigurationVersion(vifConfigID); OConsole.oprint("The configuration version = " + vifConfigVerNum + "\n"); } catch (OException e) { OConsole.oprint("ERROR: 'Vif.getVifConfigurationVersion()' threw an exception: " + e.GetMessage()); throw e; }

### `getVifConfigurationTable`

```java
public static int getVifConfigurationTable( Table return_table, int vif_configuration_id) throws OException
```

Populates the return_table argument with all the data for the vif_configuration row represented by the vif_configuration_id that is passed in. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- return_table - Contains the row of data retrieved using the passed in vif_configuration_id
- vif_configuration_id - The vif_configuration_id to use when retrieving the row of configuration data

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException

**AvsFunction:** VIF_get_vif_configuration_table

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table configTable = Table.tableNew(); String configurationName = "unit test"; int configurationId = Vif.vifConfigurationIdExists(configurationName); int retval = Vif.getVifConfigurationTable(configTable, configurationId); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to retrieve the vif_configuration table"); } else { configTable.viewTable(); } configTable.destroy(); } }

### `getVifConfigurationKeyTable`

```java
public static int getVifConfigurationKeyTable( Table return_table, int vif_configuration_id) throws OException
```

Populates the return_table argument with all the data for the vif_configuration_key rows associated with the vif_configuration_id that is passed in. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- return_table - A vif_configuration_key table containing all keys belonging to the passed in vif_configuration_id
- vif_configuration_id - The vif_configuration_id to use when retrieving vif_configuration_key entries

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException

**AvsFunction:** VIF_get_vif_configuration_key_table

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table configKeyTable = Table.tableNew(); int vif_config_id = 312; int retval = Vif.getVifConfigurationKeyTable(configKeyTable, vif_config_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to retrieve the vif_configuration_key table"); } configKeyTable.viewTable(); configKeyTable.destroy(); } }

### `getVifConfigurationPluginTable`

```java
public static int getVifConfigurationPluginTable( Table return_table, int vif_configuration_id) throws OException
```

Populates the return_table argument with all the data for the vif_configuration_plugin rows associated with the vif_configuration_id that is passed in. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- return_table - A vif_configuration_plugin table containing all keys belonging to the passed in vif_configuration_id
- vif_configuration_id - The vif_configuration_id to use when retrieving vif_configuration_plugin entries

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException

**AvsFunction:** VIF_get_vif_configuration_plugin_table

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int vif_configuration_id = 312; Table configPluginTable = Table.tableNew(); int retval = Vif.getVifConfigurationPluginTable(configPluginTable, vif_configuration_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to retrieve the vif_configuration_plugin table"); } configPluginTable.viewTable(); configPluginTable.destroy(); } }

### `getVifPluginDefaultTable`

```java
public static int getVifPluginDefaultTable( Table return_table, DMM_DIRECTION_TYPE dmm_direction_type_id, VIF_CONFIGURATION_TYPE vif_configuration_type_id) throws OException
```

Populates the return_table argument with all the data for the vif_plugin_default rows associated with the dmm_direction_type and vif_configuration_type that is passed in. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- return_table - A vif_plugin_default table containing all entries belonging to the passed in direction and configuration type
- dmm_direction_type_id - The direction type enumeration value to use for retrieving default plugin entries
- vif_configuration_type_id - The configuration type enumeration value to use for retrieving default plugin entries

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException

**AvsFunction:** VIF_get_vif_plugin_default_table

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table pluginDefaultTable = Table.tableNew(); Vif.getVifPluginDefaultTableFmt(pluginDefaultTable); int retval = Vif.getVifPluginDefaultTable(pluginDefaultTable, DMM_DIRECTION_TYPE.BOTH_DMM_DIRECTION, VIF_CONFIGURATION_TYPE.DMM_TEMPLATE_VIF_CONFIGURATION_TYPE); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Database failure trying to retrieve the vif_plugin_default table"); } pluginDefaultTable.viewTable(); pluginDefaultTable.destroy(); } }

### `saveVifConfigurationTableUdw`

```java
public static int saveVifConfigurationTableUdw( Table data_table) throws OException
```

Takes a User Data Worksheet compliant table and saves the changes to the vif_configuration table in a manner similar to the User Data Worksheet infrastructure. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- data_table - A User Data Worksheet compatible table for saving changes to the vif_configuration table

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException

**AvsFunction:** VIF_save_vif_configuration_table_udw

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table configTable = Table.tableNew(); int retval = Vif.getVifConfigurationTable(configTable, 123); // do some UDW work retval = Vif.saveVifConfigurationTableUdw(configTable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to save the vif_configuration table"); } } }

### `saveVifConfigurationKeyTableUdw`

```java
public static int saveVifConfigurationKeyTableUdw( Table data_table) throws OException
```

Takes a User Data Worksheet compliant table and saves the changes to the vif_configuration_key table in a manner similar to the User Data Worksheet infrastructure. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- data_table - A User Data Worksheet compatible table for saving changes to the vif_configuration_key table

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException

**AvsFunction:** VIF_save_vif_configuration_key_table_udw

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table configKeyTable = Table.tableNew(); int retval = Vif.getVifConfigurationKeyTable(configKeyTable, 312); // do some UDW work retval = Vif.saveVifConfigurationKeyTableUdw(configKeyTable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to save the vif_configuration_key table"); } } }

### `saveVifConfigurationPluginTableUdw`

```java
public static int saveVifConfigurationPluginTableUdw( Table data_table) throws OException
```

Takes a User Data Worksheet compliant table and saves the changes to the vif_configuration_plugin table in a manner similar to the User Data Worksheet infrastructure. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- data_table - A User Data Worksheet compatible table for saving changes to the vif_configuration_plugin table

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException

**AvsFunction:** VIF_save_vif_configuration_plugin_table_udw

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table configPluginTable = Table.tableNew(); int retval = Vif.getVifConfigurationPluginTable(configPluginTable, 123); // do some UDW work retval = Vif.saveVifConfigurationPluginTableUdw(configPluginTable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to save the vif_configuration_plugin table"); } } }

### `saveVifPluginDefaultTableUdw`

```java
public static int saveVifPluginDefaultTableUdw( Table data_table) throws OException
```

Takes a User Data Worksheet compliant table and saves the changes to the vif_plugin_default table in a manner similar to the User Data Worksheet infrastructure. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- data_table - A User Data Worksheet compatible table for saving changes to the vif_plugin_default table

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException

**AvsFunction:** VIF_save_vif_plugin_default_table_udw

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table pluginDefaultTable = Table.tableNew(); int retval = Vif.getVifPluginDefaultTable(pluginDefaultTable, DMM_DIRECTION_TYPE.BOTH_DMM_DIRECTION, VIF_CONFIGURATION_TYPE.DMM_TEMPLATE_VIF_CONFIGURATION_TYPE); // do some UDW work retval = Vif.saveVifPluginDefaultTableUdw(pluginDefaultTable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to save the vif_configuration table"); } } }

### `getDealTrackingRow`

```java
public static int getDealTrackingRow( Table return_table, java.lang.String int_deal_id_1, java.lang.String int_deal_id_2, java.lang.String int_deal_id_3) throws OException
```

Retrieves the row from the vif_deal_tracking table based on the passed in internal values. This is generalized as a string because Scheduling Services may be used in other systems that use different order identification methods. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- return_table - The table of results. Must be a valid table
- int_deal_id_1 - The internal deal tracking number as a string
- int_deal_id_2 - The internal tran number as a string
- int_deal_id_3 - The internal version number as a string

**Returns:** success = OLF_RETURN_SUCCEED and one row in the result_table failure = OLF_RETURN_APP_FAILURE and a logged error message

**Throws**
- OException

**AvsFunction:** VIF_get_deal_tracking_row

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(30204); int dealNum = tran.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); int tranNum = tran.getFieldInt(TRANF_FIELD.TRANF_TRAN_NUM.toInt()); int version = tran.getFieldInt(TRANF_FIELD.TRANF_VERSION_NUM.toInt()); Table results = Table.tableNew(); int retval = Vif.getDealTrackingRow(results, String.valueOf(dealNum), String.valueOf(tranNum), String.valueOf(version)); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { throw new OException("Bad return code retrieving deal tracking information"); } results.destroy(); } }

### `getLatestDealTrackingRow`

```java
public static int getLatestDealTrackingRow( Table return_table, java.lang.String int_deal_id_1) throws OException
```

Retrieves the most recently added row for the vif_deal_tracking table based on the passed in internal deal tracking number (as a string) and the insert date column. The insert date is automatically added in the vif_deal_tracking_ins database procedure. This is generalized as a string because Scheduling Services may be used in other systems that use different order identification methods. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- return_table - The table of results. Must be a valid table
- int_deal_id_1 - The internal deal tracking number as a string

**Returns:** success = OLF_RETURN_SUCCEED and one row in the result_table failure = OLF_RETURN_APP_FAILURE and a logged error message

**Throws**
- OException

**AvsFunction:** VIF_get_latest_deal_tracking_row

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Transaction tran; int dealNum, retval; Table results; Transaction tran = Transaction.retrieve(30204); Table results = Table.tableNew(); dealNum = tran.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); retval = Vif.getLatestDealTrackingRow(results, String.valueOf(dealNum)); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { throw new OException("Bad return code retrieving deal tracking information"); } results.destroy(); } }

### `dealTrackingInsert`

```java
public static int dealTrackingInsert(java.lang.String int_deal_id_1, java.lang.String int_deal_id_2, java.lang.String int_deal_id_3, java.lang.String ext_deal_id_1, java.lang.String ext_deal_id_2, java.lang.String ext_deal_id_3) throws OException
```

Inserts a row into the deal tracking table. Horizon date is defaulted to 0.

**Parameters**
- int_deal_id_1 -
- int_deal_id_2 -
- int_deal_id_3 -
- ext_deal_id_1 -
- ext_deal_id_2 -
- ext_deal_id_3 -

**Returns:** Success = OLF_RETURN_SUCCEED failure = OLF_RETURN_APP_FAILURE and a logged error message

**Throws**
- OException - Throws OException on error

**AvsFunction:** VIF_deal_tracking_insert

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Transaction tran = argt.getTran(1, 1); if (tran == null){ throw new OException("\nargt does not contain a valid Transaction pointer\n"); } String dealNum = tran.getField(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); String tranNum = tran.getField(TRANF_FIELD.TRANF_TRAN_NUM.toInt()); String version = tran.getField(TRANF_FIELD.TRANF_VERSION_NUM.toInt()); Table results = Table.tableNew(); try { Vif.getLatestDealTrackingRow(results, dealNum); } catch (OException e) { results.destroy(); throw new OException("\n*** Vif.getLatestDealTrackingRow() threw exception: " + e.getMessage() + "\n"); } try { Vif.dealTrackingInsert(dealNum, tranNum, version, "", "", ""); } catch (OException e) { OConsole.oprint("\n*** DealTrackingExport insert failure: " + dealNum + ", " + tranNum + ", " + version + "***\n"); } } }

### `dealTrackingInsert`

```java
public static int dealTrackingInsert(java.lang.String int_deal_id_1, java.lang.String int_deal_id_2, java.lang.String int_deal_id_3, java.lang.String ext_deal_id_1, java.lang.String ext_deal_id_2, java.lang.String ext_deal_id_3, int horizon_date) throws OException
```

Inserts a row into the deal tracking table. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- int_deal_id_1 - The internal deal tracking number as a string
- int_deal_id_2 - The internal transaction number as a string
- int_deal_id_3 - The internal version number as a string
- ext_deal_id_1 - The external deal tracking number as a string
- ext_deal_id_2 - The external transaction number as a string
- ext_deal_id_3 - The external version number as a string
- horizon_date - The julian date of the deal's next scheduling horizon start date

**Returns:** success = OLF_RETURN_SUCCEED failure = OLF_RETURN_APP_FAILURE and a logged error message

**Throws**
- OException - Throws OException on error

**AvsFunction:** VIF_deal_tracking_insert

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Transaction tran = argt.getTran(1, 1); if (tran == null){ throw new OException("\nargt does not contain a valid Transaction pointer\n"); } String dealNum = tran.getField(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); String tranNum = tran.getField(TRANF_FIELD.TRANF_TRAN_NUM.toInt()); String version = tran.getField(TRANF_FIELD.TRANF_VERSION_NUM.toInt()); Table results = Table.tableNew(); try { Vif.getLatestDealTrackingRow(results, dealNum); } catch (OException e) { results.destroy(); throw new OException("\n*** Vif.getLatestDealTrackingRow() threw exception: " + e.getMessage() + "\n"); } try { Vif.dealTrackingInsert(dealNum, tranNum, version, "", "", "", 0); } catch (OException e) { OConsole.oprint("\n*** DealTrackingExport insert failure: " + dealNum + ", " + tranNum + ", " + version + "***\n"); } } }

### `dealTrackingUpdate`

```java
public static int dealTrackingUpdate(java.lang.String int_deal_id_1, java.lang.String int_deal_id_2, java.lang.String int_deal_id_3, java.lang.String ext_deal_id_1, java.lang.String ext_deal_id_2, java.lang.String ext_deal_id_3) throws OException
```

Updates a row in the deal tracking table MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- int_deal_id_1 - The internal deal tracking number as a string
- int_deal_id_2 - The internal transaction number as a string
- int_deal_id_3 - The internal version number as a string
- ext_deal_id_1 - The external deal tracking number as a string
- ext_deal_id_2 - The external transaction number as a string
- ext_deal_id_3 - The external version number as a string

**Returns:** success = OLF_RETURN_SUCCEED failure = OLF_RETURN_APP_FAILURE and a logged error message

**Throws**
- OException

**AvsFunction:** VIF_deal_tracking_update

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt; Transaction tran; int dealNum, tranNum, version, dealNumExt, tranNumExt, versionExt, retval; argt = context.getArgumentsTable(); tran = Transaction.retrieve(30204); dealNum = tran.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); tranNum = tran.getFieldInt(TRANF_FIELD.TRANF_TRAN_NUM.toInt()); version = tran.getFieldInt(TRANF_FIELD.TRANF_VERSION_NUM.toInt()); dealNumExt = argt.getInt("extDealNum", 1); tranNumExt = argt.getInt("extTranNum", 1); versionExt = argt.getInt("extVersion", 1); retval = Vif.dealTrackingUpdate(String.valueOf(dealNum), String.valueOf(tranNum), String.valueOf(version), String.valueOf(dealNumExt), String.valueOf(tranNumExt), String.valueOf(versionExt)); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { throw new OException("Bad return code updating deal tracking information"); } } }

### `getInternalDealFromExternalDeal`

```java
public static int getInternalDealFromExternalDeal( Table return_table, java.lang.String ext_deal_id_1) throws OException
```

Retrieves rows for the vif_deal_tracking table based on the passed in external deal tracking number (as a string) and the insert date column. The insert date is automatically added in the vif_deal_tracking_ins database procedure. This is generalized as a string because Scheduling Services may be used in other systems that use different order identification methods. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- return_table - The table of results. Must be a valid table
- ext_deal_id_1 - The external deal tracking number as a string

**Returns:** success = OLF_RETURN_SUCCEED and one row in the result_table failure = OLF_RETURN_APP_FAILURE and a logged error message

**Throws**
- OException - Throws OException on error

**AvsFunction:** VIF_get_internal_deal_from_external_deal

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); String ext_deal_id_1 = argt.getString("ext_deal_id_1", 1); Table results = Table.tableNew(); try { Vif.getInternalDealFromExternalDeal(results, ext_deal_id_1); } catch (OException e) { this.processResults("ERROR: 'Vif.getInternalDealFromExternalDeal()' threw an exception: " + e.getMessage(), results); throw e; } if (results.getNumRows() == 0) { this.processResults("ERROR: 'Vif.getInternalDealFromExternalDeal()' did not return any rows", results); Util.exitFail(); } this.processResults("The internal deal number is: " + results.getString("int_deal_id_1", 1), results); Util.exitSucceed(); } private void processResults(String message, Table results) throws OException { OConsole.oprint(message); if (Table.isTableValid(results) == 1) { results.destroy(); } } }

### `getConfigCurrentHorizon`

```java
public static int getConfigCurrentHorizon(int vif_configuration_id) throws OException
```

Retrieves the julian horizon date from the vif_horizon_defn table that is associated with the passed in vif_configuration_id. if there is no vif_configuration_id entry, the vif_configuration_type_id is retrieved and used to get the horizon date from the vif_horizon_defn table. If no value is returned, the current_horizon_date value is zero. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- vif_configuration_id - The vif_configuration_id to use when retrieving a specific vif_horizon_defn

**Returns:** success = the vif_horizon_defn.current_horizon_date value (could be zero) failure = OLF_RETURN_APP_FAILURE and a logged error message

**Throws**
- OException - Throws OException on error

**AvsFunction:** vif_get_config_current_horizon

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); int vif_configuration_id_old = argt.getInt("vif_configuration_id_old", 1); int vif_configuration_id_new = argt.getInt("vif_configuration_id_new", 1); String horizon_sym_date = argt.getString("horizon_sym_date_new", 1); int deal_tracking_num = argt.getInt("deal_tracking_num", 1); int current_horizon_date = 0; ODateTime last_update = ODateTime.dtNew(); // last_update only checked on updates, not new rows Table results = Table.tableNew(); // retrieve horizon date from existing configuration try { current_horizon_date = Vif.getConfigCurrentHorizon(vif_configuration_id_old); } catch (OException e) { this.processResults("ERROR: 'Vif.getConfigCurrentHorizon()' threw an exception: " + e.getMessage(), results); throw e; } // add new configuration row with same horizon date try { Vif.setConfigCurrentHorizon(current_horizon_date, vif_configuration_id_new, last_update); } catch (OException e) { this.processResults("ERROR: 'Vif.setConfigCurrentHorizon()' threw an exception: " + e.getMessage(), results); throw e; } // also add the new horizon date as the default for any other configurations of the same type int vif_configuration_type_id = 0; try { Vif.getVifConfigurationTable(results, vif_configuration_id_new); vif_configuration_type_id = results.getInt("vif_configuration_type_id", 1); } catch (OException e) { this.processResults("ERROR: 'Vif.getVifConfigurationTable()' threw an exception: " + e.getMessage(), results); throw e; } try { Vif.setDefaultCurrentHorizon(current_horizon_date, vif_configuration_type_id, last_update); } catch (OException e) { this.processResults("ERROR: 'Vif.setDefaultCurrentHorizon()' threw an exception: " + e.getMessage(), results); throw e; } // update the horizon's symbolic date for the new configuration try { Vif.saveHorizonSymDate(horizon_sym_date, vif_configuration_type_id, vif_configuration_id_new, last_update); } catch (OException e) { this.processResults("ERROR: 'Vif.saveHorizonSymDate()' threw an exception: " + e.getMessage(), results); throw e; } // delete the old configuration now that the new one is saved try { Vif.deleteCurrentHorizon(vif_configuration_type_id, vif_configuration_id_old); } catch (OException e) { this.processResults("ERROR: 'Vif.saveHorizonSymDate()' threw an exception: " + e.getMessage(), results); throw e; } // retrieve the next starting horizon date for the requested in deal_tracking_num try { current_horizon_date = Vif.getLastProfileHorizon(deal_tracking_num); } catch (OException e) { this.processResults("ERROR: 'Vif.getLastProfileHorizon()' threw an exception: " + e.getMessage(), results); throw e; } this.processResults("All processing completed normally.", results); Util.exitSucceed(); } private void processResults(String message, Table results) throws OException { OConsole.oprint(message); if (Table.isTableValid(results) == 1) { results.destroy(); } } }

### `setConfigCurrentHorizon`

```java
public static int setConfigCurrentHorizon(int current_horizon_date, int vif_configuration_id, ODateTime last_update) throws OException
```

Updates the current horizon date in the vif_horizon_defn table. if the vif_configuration_id is not in the vif_horizon_defn table, a new row is added with the vif_configuration_id, its vif_configuration_type_id and the current_horizon_date MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- current_horizon_date - Holds the new current horizon date
- vif_configuration_id - The vif_configuration_id to use when retrieving vif_horizon_defn
- last_update - Used to ensure that the row being updated is the current row in the database

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException - Throws OException on error

**AvsFunction:** vif_set_config_current_horizon

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); int vif_configuration_id_old = argt.getInt("vif_configuration_id_old", 1); int vif_configuration_id_new = argt.getInt("vif_configuration_id_new", 1); String horizon_sym_date = argt.getString("horizon_sym_date_new", 1); int deal_tracking_num = argt.getInt("deal_tracking_num", 1); int current_horizon_date = 0; ODateTime last_update = ODateTime.dtNew(); // last_update only checked on updates, not new rows Table results = Table.tableNew(); // retrieve horizon date from existing configuration try { current_horizon_date = Vif.getConfigCurrentHorizon(vif_configuration_id_old); } catch (OException e) { this.processResults("ERROR: 'Vif.getConfigCurrentHorizon()' threw an exception: " + e.getMessage(), results); throw e; } // add new configuration row with same horizon date try { Vif.setConfigCurrentHorizon(current_horizon_date, vif_configuration_id_new, last_update); } catch (OException e) { this.processResults("ERROR: 'Vif.setConfigCurrentHorizon()' threw an exception: " + e.getMessage(), results); throw e; } // also add the new horizon date as the default for any other configurations of the same type int vif_configuration_type_id = 0; try { Vif.getVifConfigurationTable(results, vif_configuration_id_new); vif_configuration_type_id = results.getInt("vif_configuration_type_id", 1); } catch (OException e) { this.processResults("ERROR: 'Vif.getVifConfigurationTable()' threw an exception: " + e.getMessage(), results); throw e; } try { Vif.setDefaultCurrentHorizon(current_horizon_date, vif_configuration_type_id, last_update); } catch (OException e) { this.processResults("ERROR: 'Vif.setDefaultCurrentHorizon()' threw an exception: " + e.getMessage(), results); throw e; } // update the horizon's symbolic date for the new configuration try { Vif.saveHorizonSymDate(horizon_sym_date, vif_configuration_type_id, vif_configuration_id_new, last_update); } catch (OException e) { this.processResults("ERROR: 'Vif.saveHorizonSymDate()' threw an exception: " + e.getMessage(), results); throw e; } // delete the old configuration now that the new one is saved try { Vif.deleteCurrentHorizon(vif_configuration_type_id, vif_configuration_id_old); } catch (OException e) { this.processResults("ERROR: 'Vif.saveHorizonSymDate()' threw an exception: " + e.getMessage(), results); throw e; } // retrieve the next starting horizon date for the requested in deal_tracking_num try { current_horizon_date = Vif.getLastProfileHorizon(deal_tracking_num); } catch (OException e) { this.processResults("ERROR: 'Vif.getLastProfileHorizon()' threw an exception: " + e.getMessage(), results); throw e; } this.processResults("All processing completed normally.", results); Util.exitSucceed(); } private void processResults(String message, Table results) throws OException { OConsole.oprint(message); if (Table.isTableValid(results) == 1) { results.destroy(); } } }

### `setDefaultCurrentHorizon`

```java
public static int setDefaultCurrentHorizon(int current_horizon_date, int vif_configuration_type_id, ODateTime last_update) throws OException
```

Updates the current horizon date in the vif_horizon_defn table. if the vif_configuration_Type_id is not in the vif_horizon_defn table, a new row is added with the vif_configuration_id = 0, the vif_configuration_type_id and the current_horizon_date MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- current_horizon_date - Holds the new default current horizon date
- vif_configuration_type_id - The vif_configuration_id to use when retrieving vif_horizon_defn
- last_update - Used to ensure that the row being updated is the current row in the database

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException - Throws OException on error

**AvsFunction:** vif_set_default_current_horizon

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); int vif_configuration_id_old = argt.getInt("vif_configuration_id_old", 1); int vif_configuration_id_new = argt.getInt("vif_configuration_id_new", 1); String horizon_sym_date = argt.getString("horizon_sym_date_new", 1); int deal_tracking_num = argt.getInt("deal_tracking_num", 1); int current_horizon_date = 0; ODateTime last_update = ODateTime.dtNew(); // last_update only checked on updates, not new rows Table results = Table.tableNew(); // retrieve horizon date from existing configuration try { current_horizon_date = Vif.getConfigCurrentHorizon(vif_configuration_id_old); } catch (OException e) { this.processResults("ERROR: 'Vif.getConfigCurrentHorizon()' threw an exception: " + e.getMessage(), results); throw e; } // add new configuration row with same horizon date try { Vif.setConfigCurrentHorizon(current_horizon_date, vif_configuration_id_new, last_update); } catch (OException e) { this.processResults("ERROR: 'Vif.setConfigCurrentHorizon()' threw an exception: " + e.getMessage(), results); throw e; } // also add the new horizon date as the default for any other configurations of the same type int vif_configuration_type_id = 0; try { Vif.getVifConfigurationTable(results, vif_configuration_id_new); vif_configuration_type_id = results.getInt("vif_configuration_type_id", 1); } catch (OException e) { this.processResults("ERROR: 'Vif.getVifConfigurationTable()' threw an exception: " + e.getMessage(), results); throw e; } try { Vif.setDefaultCurrentHorizon(current_horizon_date, vif_configuration_type_id, last_update); } catch (OException e) { this.processResults("ERROR: 'Vif.setDefaultCurrentHorizon()' threw an exception: " + e.getMessage(), results); throw e; } // update the horizon's symbolic date for the new configuration try { Vif.saveHorizonSymDate(horizon_sym_date, vif_configuration_type_id, vif_configuration_id_new, last_update); } catch (OException e) { this.processResults("ERROR: 'Vif.saveHorizonSymDate()' threw an exception: " + e.getMessage(), results); throw e; } // delete the old configuration now that the new one is saved try { Vif.deleteCurrentHorizon(vif_configuration_type_id, vif_configuration_id_old); } catch (OException e) { this.processResults("ERROR: 'Vif.saveHorizonSymDate()' threw an exception: " + e.getMessage(), results); throw e; } // retrieve the next starting horizon date for the requested in deal_tracking_num try { current_horizon_date = Vif.getLastProfileHorizon(deal_tracking_num); } catch (OException e) { this.processResults("ERROR: 'Vif.getLastProfileHorizon()' threw an exception: " + e.getMessage(), results); throw e; } this.processResults("All processing completed normally.", results); Util.exitSucceed(); } private void processResults(String message, Table results) throws OException { OConsole.oprint(message); if (Table.isTableValid(results) == 1) { results.destroy(); } } }

### `saveHorizonSymDate`

```java
public static int saveHorizonSymDate(java.lang.String horizon_sym_date, int vif_configuration_type_id, int vif_configuration_id, ODateTime last_update) throws OException
```

Updates the horizon symbolic date in the vif_horizon_defn table. if the vif_configuration_id / vif_configuration_type_id combination does not exist, a new row is added. MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: Security Privilege 1000016 'Allow VIF Horizon SymDate update' is required to run this method.

**Parameters**
- horizon_sym_date - The new horizon symbolic date from the configuration
- vif_configuration_type_id - The vif_configuration_type_id to use when retrieving vif_horizon_defn
- vif_configuration_id - The vif_configuration_id to use when retrieving vif_horizon_defn
- last_update - Used to ensure that the row being updated is the current row in the database

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException - Throws OException on error

**AvsFunction:** vif_save_horizon_sym_date

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); int vif_configuration_id_old = argt.getInt("vif_configuration_id_old", 1); int vif_configuration_id_new = argt.getInt("vif_configuration_id_new", 1); String horizon_sym_date = argt.getString("horizon_sym_date_new", 1); int deal_tracking_num = argt.getInt("deal_tracking_num", 1); int current_horizon_date = 0; ODateTime last_update = ODateTime.dtNew(); // last_update only checked on updates, not new rows Table results = Table.tableNew(); // retrieve horizon date from existing configuration try { current_horizon_date = Vif.getConfigCurrentHorizon(vif_configuration_id_old); } catch (OException e) { this.processResults("ERROR: 'Vif.getConfigCurrentHorizon()' threw an exception: " + e.getMessage(), results); throw e; } // add new configuration row with same horizon date try { Vif.setConfigCurrentHorizon(current_horizon_date, vif_configuration_id_new, last_update); } catch (OException e) { this.processResults("ERROR: 'Vif.setConfigCurrentHorizon()' threw an exception: " + e.getMessage(), results); throw e; } // also add the new horizon date as the default for any other configurations of the same type int vif_configuration_type_id = 0; try { Vif.getVifConfigurationTable(results, vif_configuration_id_new); vif_configuration_type_id = results.getInt("vif_configuration_type_id", 1); } catch (OException e) { this.processResults("ERROR: 'Vif.getVifConfigurationTable()' threw an exception: " + e.getMessage(), results); throw e; } try { Vif.setDefaultCurrentHorizon(current_horizon_date, vif_configuration_type_id, last_update); } catch (OException e) { this.processResults("ERROR: 'Vif.setDefaultCurrentHorizon()' threw an exception: " + e.getMessage(), results); throw e; } // update the horizon's symbolic date for the new configuration try { Vif.saveHorizonSymDate(horizon_sym_date, vif_configuration_type_id, vif_configuration_id_new, last_update); } catch (OException e) { this.processResults("ERROR: 'Vif.saveHorizonSymDate()' threw an exception: " + e.getMessage(), results); throw e; } // delete the old configuration now that the new one is saved try { Vif.deleteCurrentHorizon(vif_configuration_type_id, vif_configuration_id_old); } catch (OException e) { this.processResults("ERROR: 'Vif.saveHorizonSymDate()' threw an exception: " + e.getMessage(), results); throw e; } // retrieve the next starting horizon date for the requested in deal_tracking_num try { current_horizon_date = Vif.getLastProfileHorizon(deal_tracking_num); } catch (OException e) { this.processResults("ERROR: 'Vif.getLastProfileHorizon()' threw an exception: " + e.getMessage(), results); throw e; } this.processResults("All processing completed normally.", results); Util.exitSucceed(); } private void processResults(String message, Table results) throws OException { OConsole.oprint(message); if (Table.isTableValid(results) == 1) { results.destroy(); } } }

### `deleteCurrentHorizon`

```java
public static int deleteCurrentHorizon(int vif_configuration_type_id, int vif_configuration_id) throws OException
```

Deletes a row from the vif_horizon_defn table. MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: Security Privilege 1000016 'Allow VIF Horizon SymDate update' is required to run this method.

**Parameters**
- vif_configuration_type_id - The vif_configuration_type_id to use when retrieving vif_horizon_defn
- vif_configuration_id - The vif_configuration_id to use when retrieving vif_horizon_defn

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException - Throws OException on error

**AvsFunction:** vif_delete_current_horizon

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); int vif_configuration_id_old = argt.getInt("vif_configuration_id_old", 1); int vif_configuration_id_new = argt.getInt("vif_configuration_id_new", 1); String horizon_sym_date = argt.getString("horizon_sym_date_new", 1); int deal_tracking_num = argt.getInt("deal_tracking_num", 1); int current_horizon_date = 0; ODateTime last_update = ODateTime.dtNew(); // last_update only checked on updates, not new rows Table results = Table.tableNew(); // retrieve horizon date from existing configuration try { current_horizon_date = Vif.getConfigCurrentHorizon(vif_configuration_id_old); } catch (OException e) { this.processResults("ERROR: 'Vif.getConfigCurrentHorizon()' threw an exception: " + e.getMessage(), results); throw e; } // add new configuration row with same horizon date try { Vif.setConfigCurrentHorizon(current_horizon_date, vif_configuration_id_new, last_update); } catch (OException e) { this.processResults("ERROR: 'Vif.setConfigCurrentHorizon()' threw an exception: " + e.getMessage(), results); throw e; } // also add the new horizon date as the default for any other configurations of the same type int vif_configuration_type_id = 0; try { Vif.getVifConfigurationTable(results, vif_configuration_id_new); vif_configuration_type_id = results.getInt("vif_configuration_type_id", 1); } catch (OException e) { this.processResults("ERROR: 'Vif.getVifConfigurationTable()' threw an exception: " + e.getMessage(), results); throw e; } try { Vif.setDefaultCurrentHorizon(current_horizon_date, vif_configuration_type_id, last_update); } catch (OException e) { this.processResults("ERROR: 'Vif.setDefaultCurrentHorizon()' threw an exception: " + e.getMessage(), results); throw e; } // update the horizon's symbolic date for the new configuration try { Vif.saveHorizonSymDate(horizon_sym_date, vif_configuration_type_id, vif_configuration_id_new, last_update); } catch (OException e) { this.processResults("ERROR: 'Vif.saveHorizonSymDate()' threw an exception: " + e.getMessage(), results); throw e; } // delete the old configuration now that the new one is saved try { Vif.deleteCurrentHorizon(vif_configuration_type_id, vif_configuration_id_old); } catch (OException e) { this.processResults("ERROR: 'Vif.saveHorizonSymDate()' threw an exception: " + e.getMessage(), results); throw e; } // retrieve the next starting horizon date for the requested in deal_tracking_num try { current_horizon_date = Vif.getLastProfileHorizon(deal_tracking_num); } catch (OException e) { this.processResults("ERROR: 'Vif.getLastProfileHorizon()' threw an exception: " + e.getMessage(), results); throw e; } this.processResults("All processing completed normally.", results); Util.exitSucceed(); } private void processResults(String message, Table results) throws OException { OConsole.oprint(message); if (Table.isTableValid(results) == 1) { results.destroy(); } } }

### `getLastProfileHorizon`

```java
public static int getLastProfileHorizon(int deal_tracking_num) throws OException
```

Retrieves deal's latest julian horizon_date from the vif_deal_tracking table. if the deal_tracking_num cannot be found, the returned horizon_date is zero MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- deal_tracking_num - The deal_tracking_num used to retrieve the horizon_date

**Returns:** success = the vif_deal_tracking.horizon_date (this could be zero) fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException - Throws OException on error

**AvsFunction:** vif_get_last_profile_horizon

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); int vif_configuration_id_old = argt.getInt("vif_configuration_id_old", 1); int vif_configuration_id_new = argt.getInt("vif_configuration_id_new", 1); String horizon_sym_date = argt.getString("horizon_sym_date_new", 1); int deal_tracking_num = argt.getInt("deal_tracking_num", 1); int current_horizon_date = 0; ODateTime last_update = ODateTime.dtNew(); // last_update only checked on updates, not new rows Table results = Table.tableNew(); // retrieve horizon date from existing configuration try { current_horizon_date = Vif.getConfigCurrentHorizon(vif_configuration_id_old); } catch (OException e) { this.processResults("ERROR: 'Vif.getConfigCurrentHorizon()' threw an exception: " + e.getMessage(), results); throw e; } // add new configuration row with same horizon date try { Vif.setConfigCurrentHorizon(current_horizon_date, vif_configuration_id_new, last_update); } catch (OException e) { this.processResults("ERROR: 'Vif.setConfigCurrentHorizon()' threw an exception: " + e.getMessage(), results); throw e; } // also add the new horizon date as the default for any other configurations of the same type int vif_configuration_type_id = 0; try { Vif.getVifConfigurationTable(results, vif_configuration_id_new); vif_configuration_type_id = results.getInt("vif_configuration_type_id", 1); } catch (OException e) { this.processResults("ERROR: 'Vif.getVifConfigurationTable()' threw an exception: " + e.getMessage(), results); throw e; } try { Vif.setDefaultCurrentHorizon(current_horizon_date, vif_configuration_type_id, last_update); } catch (OException e) { this.processResults("ERROR: 'Vif.setDefaultCurrentHorizon()' threw an exception: " + e.getMessage(), results); throw e; } // update the horizon's symbolic date for the new configuration try { Vif.saveHorizonSymDate(horizon_sym_date, vif_configuration_type_id, vif_configuration_id_new, last_update); } catch (OException e) { this.processResults("ERROR: 'Vif.saveHorizonSymDate()' threw an exception: " + e.getMessage(), results); throw e; } // delete the old configuration now that the new one is saved try { Vif.deleteCurrentHorizon(vif_configuration_type_id, vif_configuration_id_old); } catch (OException e) { this.processResults("ERROR: 'Vif.saveHorizonSymDate()' threw an exception: " + e.getMessage(), results); throw e; } // retrieve the next starting horizon date for the requested in deal_tracking_num try { current_horizon_date = Vif.getLastProfileHorizon(deal_tracking_num); } catch (OException e) { this.processResults("ERROR: 'Vif.getLastProfileHorizon()' threw an exception: " + e.getMessage(), results); throw e; } this.processResults("All processing completed normally.", results); Util.exitSucceed(); } private void processResults(String message, Table results) throws OException { OConsole.oprint(message); if (Table.isTableValid(results) == 1) { results.destroy(); } } }

### `saveVifHorizonDefnTableUdw`

```java
public static int saveVifHorizonDefnTableUdw( Table data_table) throws OException
```

Takes a User Data Worksheet compliant table and saves the changes to the vif_horizon_defn table in a manner similar to the User Data Worksheet infrastructure. MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: Security Privilege 1000016 'Allow VIF Horizon SymDate update' is required to run this method.

**Parameters**
- data_table - A User Data Worksheet compatible table for saving changes to the vif_horizon_defn table

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException - Throws OException on error

**AvsFunction:** VIF_save_vif_horizon_defn_table_udw

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table results = Table.tableNew(); try { Vif.getVifHorizonDefnTable(results); } catch (OException e) { this.processResults("ERROR: 'Vif.getVifHorizonDefnTable()' threw an exception: " + e.getMessage(), results); throw e; } // do some UDW work - add, modify and/or delete rows try { Vif.saveVifHorizonDefnTableUdw(results); } catch (OException e) { this.processResults("ERROR: 'Vif.saveVifHorizonDefnTableUdw()' threw an exception: " + e.getMessage(), results); throw e; } this.processResults("All processing completed normally.", results); Util.exitSucceed(); } private void processResults(String message, Table results) throws OException { OConsole.oprint(message); if (Table.isTableValid(results) == 1) { results.destroy(); } } }

### `getVifHorizonDefnTable`

```java
public static int getVifHorizonDefnTable( Table horizon_table) throws OException
```

Retrieves all data from the vif_horizon_defn table. The horizon_table parameter must be a valid table and will be replaced with the format and contents of the vif_horizon_defn table MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- horizon_table - Contains all the rows and data from the vif_horizon_defn table

**Returns:** success = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() fail = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()

**Throws**
- OException - Throws OException on error

**AvsFunction:** vif_get_vif_horizon_defn_table

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table results = Table.tableNew(); try { Vif.getVifHorizonDefnTable(results); } catch (OException e) { this.processResults("ERROR: 'Vif.getVifHorizonDefnTable()' threw an exception: " + e.getMessage(), results); throw e; } // do some UDW work - add, modify and/or delete rows try { Vif.saveVifHorizonDefnTableUdw(results); } catch (OException e) { this.processResults("ERROR: 'Vif.saveVifHorizonDefnTableUdw()' threw an exception: " + e.getMessage(), results); throw e; } this.processResults("All processing completed normally.", results); Util.exitSucceed(); } private void processResults(String message, Table results) throws OException { OConsole.oprint(message); if (Table.isTableValid(results) == 1) { results.destroy(); } } }

### `getConfigHorizonSymDate`

```java
public static java.lang.String getConfigHorizonSymDate(int vif_configuration_id) throws OException
```

Retrieves the horizon symbolic date from the vif_horizon_defn table for the vif_configuration_id. if the configuration_id can't be found, the default for the configuration_type_id will be retrieved. if that is not found, a null value will be returned MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- vif_configuration_id - The configuration_id of the horizon_sym_date to retrieve

**Returns:** the symbolic date on success. null if a symbolic date entry is not found or there is a failure.

**Throws**
- OException - Throws OException on error

**AvsFunction:** vif_get_config_horizon_sym_date

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); int vif_configuration_id = argt.getInt("vif_configuration_id", 1); String horizon_sym_date = null; int current_horizon_date = 0; // retrieve symbolic date from existing configuration try { horizon_sym_date = Vif.getConfigHorizonSymDate(vif_configuration_id); } catch (OException e) { this.processResults("ERROR: 'Vif.getConfigHorizonSymDate()' threw an exception: " + e.getMessage(), null); throw e; } if (horizon_sym_date != null && !horizon_sym_date.isEmpty()) { RecalculateHorizon rh = new RecalculateHorizon(); current_horizon_date = rh.convertSymDateToJulianDate(horizon_sym_date); } this.processResults("All processing completed normally.", null); Util.exitSucceed(); } private void processResults(String message, Table results) throws OException { OConsole.oprint(message); if (Table.isTableValid(results) == 1) { results.destroy(); } } }

### `getObjectTrackingRow`

```java
public static int getObjectTrackingRow( Table return_table, int xf_type_id, java.lang.String int_deal_id_1, java.lang.String int_deal_id_2, java.lang.String int_deal_id_3) throws OException
```

Retrieves the row from the tracking table based on the passed in internal keys. First, second and third id's describes specific object. For example, for XF_TYPE_TRANF they are deal id, transaction id and version number respectively. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- return_table - The table of results. Must be a valid table
- xf_type_id - Internal system object id (see XF_TYPE_INDEX enumuration).
- int_deal_id_1 - First Internal id. .
- int_deal_id_2 - Second internal id.
- int_deal_id_3 - Third intrenal id

**Returns:** success = OLF_RETURN_SUCCEED and one row in the result_table failure = OLF_RETURN_APP_FAILURE and a logged error message

**Throws**
- OException - OException when arguments are not valid

**AvsFunction:** VIF_get_xf_type_tracking_row

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(30204); Table results = Table.tableNew(); int retval = Vif.getObjectTrackingRow(results, XF_TYPE_INDEX.XF_TYPE_TRANF.toInt(), "deal_id_1", "deal_id_2", "deal_id_3"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { throw new OException("Bad return code retrieving deal tracking information"); } results.destroy(); } }

### `getLatestObjectTrackingRow`

```java
public static int getLatestObjectTrackingRow( Table return_table, int xf_type_id, java.lang.String int_deal_id_1) throws OException
```

Retrieves the most recently added row based on specified object type id, internal deal tracking number (as a string) and the insert date column. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- return_table - The table of results. Must be a valid table
- xf_type_id - XF enumuration value. Currently, only XF_TYPE_TRANF and XF_TYPE_NOMF are supported
- int_deal_id_1 - First Internal id

**Returns:** success = OLF_RETURN_SUCCEED and one row in the result_table failure = OLF_RETURN_APP_FAILURE and a logged error message

**Throws**
- OException - OException when arguments are not valid

**AvsFunction:** VIF_get_latest_xf_type_tracking_row

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(30204); deliveryIdStr = "20001"; Table results = Table.tableNew(); int retval = Vif.getLatestObjectTrackingRow(results, XF_TYPE_INDEX.XF_TYPE_CSDF.toInt(), deliveryIdStr); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { throw new OException("Bad return code retrieving deal tracking information"); } results.destroy(); } }

### `getInternalObjectFromExternal`

```java
public static int getInternalObjectFromExternal( Table return_table, int ext_xf_type_id, java.lang.String ext_deal_id_1) throws OException
```

Retrieves rows based on the specified external object type id, deal tracking number (string) and the insert date column. The insert date is automatically added in the vif_deal_tracking_ins database procedure. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- return_table - The table of results. Must be a valid table
- ext_xf_type_id - External object type id (See XF_TYPE_INDEX enumeration)
- ext_deal_id_1 - First external id

**Returns:** success = OLF_RETURN_SUCCEED and one row in the result_table failure = OLF_RETURN_APP_FAILURE and a logged error message

**Throws**
- OException - OException when arguments are not valid

**AvsFunction:** VIF_get_internal_xf_type_from_external

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); String ext_deal_id_1 = argt.getString("ext_deal_id_1", 1); Table results = Table.tableNew(); try { // This method will return all records pertaining to the specified ext id sorted in desc order by time stamp, // such that we can use fist raw as the latest available mapping. int rc = Vif.getInternalObjectFromExternal(return_table, XF_TYPE_INDEX.XF_TYPE_TRANF.toInt(), ext_deal_id_1); } catch (OException e) { this.processResults("ERROR: 'Vif.getInternalDealFromExternalDeal()' threw an exception: " + e.getMessage(), results); throw e; } if (results.getNumRows() == 0) { this.processResults("ERROR: 'Vif.getInternalDealFromExternalDeal()' did not return any rows", results); Util.exitFail(); } this.processResults("The internal deal number is: " + results.getString("int_deal_id_1", 1), results); Util.exitSucceed(); } private void processResults(String message, Table results) throws OException { OConsole.oprint(message); if (Table.isTableValid(results) == 1) { results.destroy(); } } }

### `insertObjectTracking`

```java
public static int insertObjectTracking(int xf_type_id, java.lang.String int_deal_id_1, java.lang.String int_deal_id_2, java.lang.String int_deal_id_3, java.lang.String ext_deal_id_1, java.lang.String ext_deal_id_2, java.lang.String ext_deal_id_3, int horizon_date) throws OException
```

Inserts a row into the tracking table. Note: this method assumes that internal and external objects have the same type. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- xf_type_id - Internal system's object type id (see XF_TYPE_INDEX enumuration).
- int_deal_id_1 - First internal id
- int_deal_id_2 - Second internal id
- int_deal_id_3 - Third internal id
- ext_deal_id_1 - First extenal id
- ext_deal_id_2 - Second external id
- ext_deal_id_3 - Third external id
- horizon_date - The julian date of the deal's next scheduling horizon start date. Make sense only for when xf_type_id is XF_TYPE_TRANF

**Returns:** success = OLF_RETURN_SUCCEED failure = OLF_RETURN_APP_FAILURE and a logged error message

**Throws**
- OException - OException when arguments are not valid or insertion failed for any reason

**AvsFunction:** VIF_xf_type_tracking_insert

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Transaction tran = argt.getTran(1, 1); if (tran == null) { throw new OException("\nargt does not contain a valid Transaction pointer\n"); } String dealNum = tran.getField(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); String tranNum = tran.getField(TRANF_FIELD.TRANF_TRAN_NUM.toInt()); String version = tran.getField(TRANF_FIELD.TRANF_VERSION_NUM.toInt()); Table results = Table.tableNew(); try { Vif.getXFTypeLatestlTrackingRow(results, XF_TYPE_INDEX.XF_TYPE_TRANF.toInt(), dealNum ); } catch (OException e) { results.destroy(); throw new OException("\n*** Vif.getXFTypeLatestlTrackingRow(results, threw exception: " + e.getMessage() + "\n"); ItemTrackingType itTracking = createItemTracking(); persistItemTrackingInfo(itTracking, 0); } } protected void persistItemTrackingInfo(ItemTrackingType itTracking, int horizonDate) throws OException { try { Vif.insertObjectTracking(Integer.parseInt(itTracking.getTypeId()), itTracking.getIntId1(), itTracking.getIntId2(), itTracking.getIntId3(), itTracking.getExtId1(), itTracking.getExtId2(), itTracking.getExtId3(), horizonDate); } catch (OException e) { OlfConsole.printError(this, String.format("Failed to persist item tracking information. Keys: typeId=%1$s, intId1=%2$s", itTracking.getTypeId(), itTracking.getIntId1())); throw e; } } }

### `insertObjectTracking`

```java
public static int insertObjectTracking(int xf_type_id, java.lang.String int_deal_id_1, java.lang.String int_deal_id_2, java.lang.String int_deal_id_3, int ext_xf_type_id, java.lang.String ext_deal_id_1, java.lang.String ext_deal_id_2, java.lang.String ext_deal_id_3, int horizon_date) throws OException
```

Inserts a row into the tracking table. This method should be used when internal and external object types are different. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- xf_type_id - Internal system's object type id (see XF_TYPE_INDEX enumuration).
- int_deal_id_1 - First internal id
- int_deal_id_2 - Second internal id
- int_deal_id_3 - Third internal id
- ext_xf_type_id - External system's object type id (see XF_TYPE_INDEX enumuration).
- ext_deal_id_1 - First extenal id
- ext_deal_id_2 - Second external id
- ext_deal_id_3 - Third external id
- horizon_date - The julian date of the deal's next scheduling horizon start date. Make sense only for when xf_type_id is XF_TYPE_TRANF

**Returns:** success = OLF_RETURN_SUCCEED failure = OLF_RETURN_APP_FAILURE and a logged error message

**Throws**
- OException - OException when arguments are not valid or insertion failed for any reason

**AvsFunction:** VIF_xf_type_tracking_insert_ext

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Transaction tran = argt.getTran(1, 1); if (tran == null) { throw new OException("\nargt does not contain a valid Transaction pointer\n"); } String dealNum = tran.getField(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); String tranNum = tran.getField(TRANF_FIELD.TRANF_TRAN_NUM.toInt()); String version = tran.getField(TRANF_FIELD.TRANF_VERSION_NUM.toInt()); Table results = Table.tableNew(); try { Vif.getXFTypeLatestlTrackingRow(results, XF_TYPE_INDEX.XF_TYPE_TRANF.toInt(), dealNum ); } catch (OException e) { results.destroy(); throw new OException("\n*** Vif.getXFTypeLatestlTrackingRow(results, threw exception: " + e.getMessage() + "\n"); ItemTrackingType itTracking = createItemTracking(); persistItemTrackingInfo(itTracking, 0); } } protected void persistItemTrackingInfo(ItemTrackingType itTracking, int horizonDate) throws OException { try { Vif.insertObjectTracking(Integer.parseInt(itTracking.getTypeId()), itTracking.getIntId1(), itTracking.getIntId2(), itTracking.getIntId3(), Integer.parseInt(itTracking.getExtTypeId()), itTracking.getExtId1(), itTracking.getExtId2(), itTracking.getExtId3(), horizonDate); } catch (OException e) { OlfConsole.printError(this, String.format("Failed to persist item tracking information. Keys: typeId=%1$s, intId1=%2$s", itTracking.getTypeId(), itTracking.getIntId1())); throw e; } } }

### `updateObjectTracking`

```java
public static int updateObjectTracking(int xf_type_id, java.lang.String int_deal_id_1, java.lang.String int_deal_id_2, java.lang.String int_deal_id_3, java.lang.String ext_deal_id_1, java.lang.String ext_deal_id_2, java.lang.String ext_deal_id_3) throws OException
```

Updates a row in the tracking table. Note: this method assumes that internal and external objects have the same type. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- xf_type_id - Internal system's object type id (see XF_TYPE_INDEX enumuration).
- int_deal_id_1 - First internal id
- int_deal_id_2 - Second internal id
- int_deal_id_3 - Third internal id
- ext_deal_id_1 - First external id
- ext_deal_id_2 - Second external id
- ext_deal_id_3 - Second external id

**Returns:** success = OLF_RETURN_SUCCEED failure = OLF_RETURN_APP_FAILURE and a logged error message

**Throws**
- OException - OException when arguments are not valid or update failed for any reason

**AvsFunction:** VIF_xf_type_tracking_update

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Transaction tran = Transaction.retrieve(30204); int dealNum = tran.getFieldInt(TRAN_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); int tranNum = tran.getFieldInt(TRAN_FIELD.TRANF_TRAN_NUM.toInt()); int version = tran.getFieldInt(TRAN_FIELD.TRANF_VERSION_NUM.toInt()); int dealNumExt = argt.getInt("extDealNum", 1); int tranNumExt = argt.getInt("extTranNum", 1); int versionExt = argt.getInt("extVersion", 1); int retval = VIF.updateObjectTracking(XF_TYPE_INDEX.XF_TYPE_TRANF.toInt(), String.valueOf(dealNum), String.valueOf(tranNum), String.valueOf(version), String.valueOf(dealNumExt), String.valueOf(tranNumExt), String.valueOf(versionExt)); if (retal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { throw new OException("Bad return code updating deal tracking information"); }

### `updateObjectTracking`

```java
public static int updateObjectTracking(int xf_type_id, java.lang.String int_deal_id_1, java.lang.String int_deal_id_2, java.lang.String int_deal_id_3, int ext_xf_type_id, java.lang.String ext_deal_id_1, java.lang.String ext_deal_id_2, java.lang.String ext_deal_id_3) throws OException
```

Updates a row in the tracking table. This method should be used when internal and external objects are of different type. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- xf_type_id - Internal system's object type id (see XF_TYPE_INDEX enumuration).
- int_deal_id_1 - First internal id
- int_deal_id_2 - Second internal id
- int_deal_id_3 - Third internal id
- ext_xf_type_id - External system's object type id (see XF_TYPE_INDEX enumuration).
- ext_deal_id_1 - First external id
- ext_deal_id_2 - Second external id
- ext_deal_id_3 - Second external id

**Returns:** success = OLF_RETURN_SUCCEED failure = OLF_RETURN_APP_FAILURE and a logged error message

**Throws**
- OException - OException when arguments are not valid or update failed for any reason

**AvsFunction:** VIF_xf_type_tracking_update_ext

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Transaction tran = Transaction.retrieve(30204); int dealNum = tran.getFieldInt(TRAN_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); int tranNum = tran.getFieldInt(TRAN_FIELD.TRANF_TRAN_NUM.toInt()); int version = tran.getFieldInt(TRAN_FIELD.TRANF_VERSION_NUM.toInt()); int dealNumExt = argt.getInt("extDealNum", 1); int tranNumExt = argt.getInt("extTranNum", 1); int versionExt = argt.getInt("extVersion", 1); int retval = VIF.updateXFTypeTracking(XF_TYPE_INDEX.XF_TYPE_TRANF.toInt(), String.valueOf(dealNum), String.valueOf(tranNum), String.valueOf(version), String.valueOf(dealNumExt), String.valueOf(tranNumExt), String.valueOf(versionExt)); if (retal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { throw new OException("Bad return code updating deal tracking information"); }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String configurationName = "unit test"; int configurationId = Vif.vifConfigurationIdExists(configurationName); int retval = Vif.vifConfigurationDelete(configurationId, VIF_CONFIGURATION_TYPE.DMM_VIF_CONFIGURATION_TYPE); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Delete succeeded"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table configTable = Table.tableNew(); String configuration_name = "vifConfig1"; int vifConfigurationID = Vif.vifConfigurationIdExists(configuration_name); int retval = Vif.getVifConfigurationTableFmt(configTable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to retrieve the vif_configuration table format"); } else { int row = configTable.addRow(); configTable.setInt ("vif_configuration_id", row, vifConfigurationID); configTable.setString("configuration_name", row, configuration_name); configTable.setInt ("dmm_direction_type_id", row, DMM_DIRECTION_TYPE.EXPORT_DMM_DIRECTION.toInt()); configTable.setInt ("authorization_status", row, DMM_AUTHORIZATION_STATUS.AUTHORIZED_DMM_AUTHORIZATION_STATUS.toInt()); configTable.setInt ("vif_configuration_type_id", row, VIF_CONFIGURATION_TYPE.DMM_VIF_CONFIGURATION_TYPE.toInt()); retval = Vif.vifConfigurationInsert(configTable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to insert the vif_configuration table"); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table configTable = Table.tableNew("vif_configuration"); String configurationName = "unit test"; int configurationId = Vif.vifConfigurationIdExists(configurationName); int retval = Vif.getVifConfigurationTable(configTable, configurationId); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() && configTable.getNumRows() > 0) { configTable.setInt("vif_configuration_type_id", 1,VIF_CONFIGURATION_TYPE.DMM_VIF_CONFIGURATION_TYPE.toInt()); retval = Vif.vifConfigurationUpdate(configTable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to update the vif_configuration table"); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table typeTable = Table.tableNew(); int retval = Vif.getVifConfigurationTypeTable(typeTable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to retrieve the vif_configuration_type table"); } else { typeTable.viewTable(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table typeTable = Table.tableNew(); int retval = Vif.getVifPluginProcessTypeTable(typeTable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to retrieve the vif_plugin_process_type table"); } else { typeTable.viewTable(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table configTable = Table.tableNew(); String configuration_name = "vif_config1"; int vifConfigurationID; int retval = Vif.getVifConfigurationTableFmt(configTable); vifConfigurationID = Vif.vifConfigurationIdExists(configuration_name); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to retrieve the vif_configuration table format"); } else { int row = configTable.addRow(); configTable.setInt ("vif_configuration_id", row, vifConfigurationID); configTable.setString("configuration_name", row, configuration_name); configTable.setInt ("dmm_direction_type_id", row, DMM_DIRECTION_TYPE.EXPORT_DMM_DIRECTION.toInt()); configTable.setInt ("authorization_status", row, DMM_AUTHORIZATION_STATUS.AUTHORIZED_DMM_AUTHORIZATION_STATUS.toInt()); configTable.setInt ("vif_configuration_type_id", row, VIF_CONFIGURATION_TYPE.DMM_VIF_CONFIGURATION_TYPE.toInt()); } configTable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table configKeyTable = Table.tableNew(); Table configTable = Table.tableNew(); configTable.addCols("I(vif_configuration_key_id) I(vif_configuration_id) S(key_name) S(key_value)"); configTable.addNumRows(2); int vifConfigurationID = 0; int retval = Vif.getVifConfigurationKeyTableFmt(configKeyTable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to retrieve the vif_configuration_key table format"); } else { int row = configKeyTable.addRow(); configKeyTable.setInt ("vif_configuration_key_id", row, row); configKeyTable.setInt ("vif_configuration_id", row, vifConfigurationID); configKeyTable.setString("key_name", row, "keyName-1.1"); configKeyTable.setString("key_value", row, "keyValue-1.1"); row = configKeyTable.addRow(); configKeyTable.setInt ("vif_configuration_key_id", row, row); configKeyTable.setInt ("vif_configuration_id", row, vifConfigurationID); configKeyTable.setString("key_name", row, "keyName-1.2"); configKeyTable.setString("key_value", row, "keyValue-1.2"); retval = DataMapMgr.setVifConfigurationMapItemTable(configTable, configKeyTable, 1); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Could not set the vif_configuration_key table"); } } configKeyTable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table configPluginTable = Table.tableNew(); Table configTable = Table.tableNew(); configTable.addCols("I(vif_configuration_plugin_id) I(vif_configuration_id) S(plugin_name) S(plugin_value)"); configTable.addNumRows(2); int vifConfigurationID = 0; int retval = Vif.getVifConfigurationPluginTableFmt(configPluginTable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to retrieve the vif_configuration_plugin table format"); } else { int row = configPluginTable.addRow(); configPluginTable.setInt ("vif_configuration_plugin_id", row, row); configPluginTable.setInt ("vif_configuration_id", row, vifConfigurationID); configPluginTable.setString("plugin_name", row, "pluginName-1.1"); configPluginTable.setString("plugin_value", row, "pluginValue-1.1"); row = configPluginTable.addRow(); configPluginTable.setInt ("vif_configuration_plugin_id", row, row); configPluginTable.setInt ("vif_configuration_id", row, vifConfigurationID); configPluginTable.setString("plugin_name", row, "pluginName-1.2"); configPluginTable.setString("plugin_value", row, "pluginValue-1.2"); retval = DataMapMgr.setVifConfigurationMapItemTable(configTable, configPluginTable, 1); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Could not set the vif_configuration_plugin table"); } } configPluginTable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table pluginDefaultTable = Table.tableNew(); Vif.getVifPluginDefaultTableFmt(pluginDefaultTable); int retval = Vif.getVifPluginDefaultTable(pluginDefaultTable, DMM_DIRECTION_TYPE.BOTH_DMM_DIRECTION, VIF_CONFIGURATION_TYPE.DMM_TEMPLATE_VIF_CONFIGURATION_TYPE); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Database failure trying to retrieve the vif_plugin_default table"); } pluginDefaultTable.viewTable(); pluginDefaultTable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table configs = Table.tableNew(); int retval = Vif.getVifConfigurationsByConfigurationType(configs, VIF_CONFIGURATION_TYPE.DMM_VIF_CONFIGURATION_TYPE); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to retrieve the list of VIF configurations"); } else { int vifConfigurationID = configs.getInt("vif_configuration_id", 1); Table getTable = Table.tableNew(); Vif.getVifConfigurationTable(getTable, vifConfigurationID); getTable.viewTable(); getTable.destroy(); } configs.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int vifConfigIDtoFind = 312; int vifConfigDFound = Vif.vifConfigurationIdExists(vifConfigIDtoFind); if (vifConfigDFound < 0) { OConsole.oprint("There was a system problem searching for the configuration"); } else if (vifConfigDFound == 0) { OConsole.oprint("The configuration was not found"); } else { OConsole.oprint("The configuration was found"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String configurationName = "Scheduling Export"; int vifConfigurationID = Vif.vifConfigurationIdExists(configurationName); if (vifConfigurationID < 0) { OConsole.oprint("There was a system problem searching for the configuration"); } else if (vifConfigurationID == 0) { OConsole.oprint("The configuration was not found"); } else { OConsole.oprint("The configuration was found as id, " + vifConfigurationID + "\n"); } } }
```

```java
int vifConfigID = 1234; vifConfigVerNum = -1; try { int vifConfigVerNum = VIF.getVifConfigurationVersion(vifConfigID); OConsole.oprint("The configuration version = " + vifConfigVerNum + "\n"); } catch (OException e) { OConsole.oprint("ERROR: 'Vif.getVifConfigurationVersion()' threw an exception: " + e.GetMessage()); throw e; }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table configTable = Table.tableNew(); String configurationName = "unit test"; int configurationId = Vif.vifConfigurationIdExists(configurationName); int retval = Vif.getVifConfigurationTable(configTable, configurationId); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to retrieve the vif_configuration table"); } else { configTable.viewTable(); } configTable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table configKeyTable = Table.tableNew(); int vif_config_id = 312; int retval = Vif.getVifConfigurationKeyTable(configKeyTable, vif_config_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to retrieve the vif_configuration_key table"); } configKeyTable.viewTable(); configKeyTable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int vif_configuration_id = 312; Table configPluginTable = Table.tableNew(); int retval = Vif.getVifConfigurationPluginTable(configPluginTable, vif_configuration_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to retrieve the vif_configuration_plugin table"); } configPluginTable.viewTable(); configPluginTable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table configTable = Table.tableNew(); int retval = Vif.getVifConfigurationTable(configTable, 123); // do some UDW work retval = Vif.saveVifConfigurationTableUdw(configTable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to save the vif_configuration table"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table configKeyTable = Table.tableNew(); int retval = Vif.getVifConfigurationKeyTable(configKeyTable, 312); // do some UDW work retval = Vif.saveVifConfigurationKeyTableUdw(configKeyTable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to save the vif_configuration_key table"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table configPluginTable = Table.tableNew(); int retval = Vif.getVifConfigurationPluginTable(configPluginTable, 123); // do some UDW work retval = Vif.saveVifConfigurationPluginTableUdw(configPluginTable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to save the vif_configuration_plugin table"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table pluginDefaultTable = Table.tableNew(); int retval = Vif.getVifPluginDefaultTable(pluginDefaultTable, DMM_DIRECTION_TYPE.BOTH_DMM_DIRECTION, VIF_CONFIGURATION_TYPE.DMM_TEMPLATE_VIF_CONFIGURATION_TYPE); // do some UDW work retval = Vif.saveVifPluginDefaultTableUdw(pluginDefaultTable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Database failure trying to save the vif_configuration table"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(30204); int dealNum = tran.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); int tranNum = tran.getFieldInt(TRANF_FIELD.TRANF_TRAN_NUM.toInt()); int version = tran.getFieldInt(TRANF_FIELD.TRANF_VERSION_NUM.toInt()); Table results = Table.tableNew(); int retval = Vif.getDealTrackingRow(results, String.valueOf(dealNum), String.valueOf(tranNum), String.valueOf(version)); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { throw new OException("Bad return code retrieving deal tracking information"); } results.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Transaction tran; int dealNum, retval; Table results; Transaction tran = Transaction.retrieve(30204); Table results = Table.tableNew(); dealNum = tran.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); retval = Vif.getLatestDealTrackingRow(results, String.valueOf(dealNum)); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { throw new OException("Bad return code retrieving deal tracking information"); } results.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Transaction tran = argt.getTran(1, 1); if (tran == null){ throw new OException("\nargt does not contain a valid Transaction pointer\n"); } String dealNum = tran.getField(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); String tranNum = tran.getField(TRANF_FIELD.TRANF_TRAN_NUM.toInt()); String version = tran.getField(TRANF_FIELD.TRANF_VERSION_NUM.toInt()); Table results = Table.tableNew(); try { Vif.getLatestDealTrackingRow(results, dealNum); } catch (OException e) { results.destroy(); throw new OException("\n*** Vif.getLatestDealTrackingRow() threw exception: " + e.getMessage() + "\n"); } try { Vif.dealTrackingInsert(dealNum, tranNum, version, "", "", ""); } catch (OException e) { OConsole.oprint("\n*** DealTrackingExport insert failure: " + dealNum + ", " + tranNum + ", " + version + "***\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Transaction tran = argt.getTran(1, 1); if (tran == null){ throw new OException("\nargt does not contain a valid Transaction pointer\n"); } String dealNum = tran.getField(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); String tranNum = tran.getField(TRANF_FIELD.TRANF_TRAN_NUM.toInt()); String version = tran.getField(TRANF_FIELD.TRANF_VERSION_NUM.toInt()); Table results = Table.tableNew(); try { Vif.getLatestDealTrackingRow(results, dealNum); } catch (OException e) { results.destroy(); throw new OException("\n*** Vif.getLatestDealTrackingRow() threw exception: " + e.getMessage() + "\n"); } try { Vif.dealTrackingInsert(dealNum, tranNum, version, "", "", "", 0); } catch (OException e) { OConsole.oprint("\n*** DealTrackingExport insert failure: " + dealNum + ", " + tranNum + ", " + version + "***\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt; Transaction tran; int dealNum, tranNum, version, dealNumExt, tranNumExt, versionExt, retval; argt = context.getArgumentsTable(); tran = Transaction.retrieve(30204); dealNum = tran.getFieldInt(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); tranNum = tran.getFieldInt(TRANF_FIELD.TRANF_TRAN_NUM.toInt()); version = tran.getFieldInt(TRANF_FIELD.TRANF_VERSION_NUM.toInt()); dealNumExt = argt.getInt("extDealNum", 1); tranNumExt = argt.getInt("extTranNum", 1); versionExt = argt.getInt("extVersion", 1); retval = Vif.dealTrackingUpdate(String.valueOf(dealNum), String.valueOf(tranNum), String.valueOf(version), String.valueOf(dealNumExt), String.valueOf(tranNumExt), String.valueOf(versionExt)); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { throw new OException("Bad return code updating deal tracking information"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); String ext_deal_id_1 = argt.getString("ext_deal_id_1", 1); Table results = Table.tableNew(); try { Vif.getInternalDealFromExternalDeal(results, ext_deal_id_1); } catch (OException e) { this.processResults("ERROR: 'Vif.getInternalDealFromExternalDeal()' threw an exception: " + e.getMessage(), results); throw e; } if (results.getNumRows() == 0) { this.processResults("ERROR: 'Vif.getInternalDealFromExternalDeal()' did not return any rows", results); Util.exitFail(); } this.processResults("The internal deal number is: " + results.getString("int_deal_id_1", 1), results); Util.exitSucceed(); } private void processResults(String message, Table results) throws OException { OConsole.oprint(message); if (Table.isTableValid(results) == 1) { results.destroy(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); int vif_configuration_id_old = argt.getInt("vif_configuration_id_old", 1); int vif_configuration_id_new = argt.getInt("vif_configuration_id_new", 1); String horizon_sym_date = argt.getString("horizon_sym_date_new", 1); int deal_tracking_num = argt.getInt("deal_tracking_num", 1); int current_horizon_date = 0; ODateTime last_update = ODateTime.dtNew(); // last_update only checked on updates, not new rows Table results = Table.tableNew(); // retrieve horizon date from existing configuration try { current_horizon_date = Vif.getConfigCurrentHorizon(vif_configuration_id_old); } catch (OException e) { this.processResults("ERROR: 'Vif.getConfigCurrentHorizon()' threw an exception: " + e.getMessage(), results); throw e; } // add new configuration row with same horizon date try { Vif.setConfigCurrentHorizon(current_horizon_date, vif_configuration_id_new, last_update); } catch (OException e) { this.processResults("ERROR: 'Vif.setConfigCurrentHorizon()' threw an exception: " + e.getMessage(), results); throw e; } // also add the new horizon date as the default for any other configurations of the same type int vif_configuration_type_id = 0; try { Vif.getVifConfigurationTable(results, vif_configuration_id_new); vif_configuration_type_id = results.getInt("vif_configuration_type_id", 1); } catch (OException e) { this.processResults("ERROR: 'Vif.getVifConfigurationTable()' threw an exception: " + e.getMessage(), results); throw e; } try { Vif.setDefaultCurrentHorizon(current_horizon_date, vif_configuration_type_id, last_update); } catch (OException e) { this.processResults("ERROR: 'Vif.setDefaultCurrentHorizon()' threw an exception: " + e.getMessage(), results); throw e; } // update the horizon's symbolic date for the new configuration try { Vif.saveHorizonSymDate(horizon_sym_date, vif_configuration_type_id, vif_configuration_id_new, last_update); } catch (OException e) { this.processResults("ERROR: 'Vif.saveHorizonSymDate()' threw an exception: " + e.getMessage(), results); throw e; } // delete the old configuration now that the new one is saved try { Vif.deleteCurrentHorizon(vif_configuration_type_id, vif_configuration_id_old); } catch (OException e) { this.processResults("ERROR: 'Vif.saveHorizonSymDate()' threw an exception: " + e.getMessage(), results); throw e; } // retrieve the next starting horizon date for the requested in deal_tracking_num try { current_horizon_date = Vif.getLastProfileHorizon(deal_tracking_num); } catch (OException e) { this.processResults("ERROR: 'Vif.getLastProfileHorizon()' threw an exception: " + e.getMessage(), results); throw e; } this.processResults("All processing completed normally.", results); Util.exitSucceed(); } private void processResults(String message, Table results) throws OException { OConsole.oprint(message); if (Table.isTableValid(results) == 1) { results.destroy(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table results = Table.tableNew(); try { Vif.getVifHorizonDefnTable(results); } catch (OException e) { this.processResults("ERROR: 'Vif.getVifHorizonDefnTable()' threw an exception: " + e.getMessage(), results); throw e; } // do some UDW work - add, modify and/or delete rows try { Vif.saveVifHorizonDefnTableUdw(results); } catch (OException e) { this.processResults("ERROR: 'Vif.saveVifHorizonDefnTableUdw()' threw an exception: " + e.getMessage(), results); throw e; } this.processResults("All processing completed normally.", results); Util.exitSucceed(); } private void processResults(String message, Table results) throws OException { OConsole.oprint(message); if (Table.isTableValid(results) == 1) { results.destroy(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); int vif_configuration_id = argt.getInt("vif_configuration_id", 1); String horizon_sym_date = null; int current_horizon_date = 0; // retrieve symbolic date from existing configuration try { horizon_sym_date = Vif.getConfigHorizonSymDate(vif_configuration_id); } catch (OException e) { this.processResults("ERROR: 'Vif.getConfigHorizonSymDate()' threw an exception: " + e.getMessage(), null); throw e; } if (horizon_sym_date != null && !horizon_sym_date.isEmpty()) { RecalculateHorizon rh = new RecalculateHorizon(); current_horizon_date = rh.convertSymDateToJulianDate(horizon_sym_date); } this.processResults("All processing completed normally.", null); Util.exitSucceed(); } private void processResults(String message, Table results) throws OException { OConsole.oprint(message); if (Table.isTableValid(results) == 1) { results.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(30204); Table results = Table.tableNew(); int retval = Vif.getObjectTrackingRow(results, XF_TYPE_INDEX.XF_TYPE_TRANF.toInt(), "deal_id_1", "deal_id_2", "deal_id_3"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { throw new OException("Bad return code retrieving deal tracking information"); } results.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(30204); deliveryIdStr = "20001"; Table results = Table.tableNew(); int retval = Vif.getLatestObjectTrackingRow(results, XF_TYPE_INDEX.XF_TYPE_CSDF.toInt(), deliveryIdStr); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { throw new OException("Bad return code retrieving deal tracking information"); } results.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); String ext_deal_id_1 = argt.getString("ext_deal_id_1", 1); Table results = Table.tableNew(); try { // This method will return all records pertaining to the specified ext id sorted in desc order by time stamp, // such that we can use fist raw as the latest available mapping. int rc = Vif.getInternalObjectFromExternal(return_table, XF_TYPE_INDEX.XF_TYPE_TRANF.toInt(), ext_deal_id_1); } catch (OException e) { this.processResults("ERROR: 'Vif.getInternalDealFromExternalDeal()' threw an exception: " + e.getMessage(), results); throw e; } if (results.getNumRows() == 0) { this.processResults("ERROR: 'Vif.getInternalDealFromExternalDeal()' did not return any rows", results); Util.exitFail(); } this.processResults("The internal deal number is: " + results.getString("int_deal_id_1", 1), results); Util.exitSucceed(); } private void processResults(String message, Table results) throws OException { OConsole.oprint(message); if (Table.isTableValid(results) == 1) { results.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Transaction tran = argt.getTran(1, 1); if (tran == null) { throw new OException("\nargt does not contain a valid Transaction pointer\n"); } String dealNum = tran.getField(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); String tranNum = tran.getField(TRANF_FIELD.TRANF_TRAN_NUM.toInt()); String version = tran.getField(TRANF_FIELD.TRANF_VERSION_NUM.toInt()); Table results = Table.tableNew(); try { Vif.getXFTypeLatestlTrackingRow(results, XF_TYPE_INDEX.XF_TYPE_TRANF.toInt(), dealNum ); } catch (OException e) { results.destroy(); throw new OException("\n*** Vif.getXFTypeLatestlTrackingRow(results, threw exception: " + e.getMessage() + "\n"); ItemTrackingType itTracking = createItemTracking(); persistItemTrackingInfo(itTracking, 0); } } protected void persistItemTrackingInfo(ItemTrackingType itTracking, int horizonDate) throws OException { try { Vif.insertObjectTracking(Integer.parseInt(itTracking.getTypeId()), itTracking.getIntId1(), itTracking.getIntId2(), itTracking.getIntId3(), itTracking.getExtId1(), itTracking.getExtId2(), itTracking.getExtId3(), horizonDate); } catch (OException e) { OlfConsole.printError(this, String.format("Failed to persist item tracking information. Keys: typeId=%1$s, intId1=%2$s", itTracking.getTypeId(), itTracking.getIntId1())); throw e; } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Transaction tran = argt.getTran(1, 1); if (tran == null) { throw new OException("\nargt does not contain a valid Transaction pointer\n"); } String dealNum = tran.getField(TRANF_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); String tranNum = tran.getField(TRANF_FIELD.TRANF_TRAN_NUM.toInt()); String version = tran.getField(TRANF_FIELD.TRANF_VERSION_NUM.toInt()); Table results = Table.tableNew(); try { Vif.getXFTypeLatestlTrackingRow(results, XF_TYPE_INDEX.XF_TYPE_TRANF.toInt(), dealNum ); } catch (OException e) { results.destroy(); throw new OException("\n*** Vif.getXFTypeLatestlTrackingRow(results, threw exception: " + e.getMessage() + "\n"); ItemTrackingType itTracking = createItemTracking(); persistItemTrackingInfo(itTracking, 0); } } protected void persistItemTrackingInfo(ItemTrackingType itTracking, int horizonDate) throws OException { try { Vif.insertObjectTracking(Integer.parseInt(itTracking.getTypeId()), itTracking.getIntId1(), itTracking.getIntId2(), itTracking.getIntId3(), Integer.parseInt(itTracking.getExtTypeId()), itTracking.getExtId1(), itTracking.getExtId2(), itTracking.getExtId3(), horizonDate); } catch (OException e) { OlfConsole.printError(this, String.format("Failed to persist item tracking information. Keys: typeId=%1$s, intId1=%2$s", itTracking.getTypeId(), itTracking.getIntId1())); throw e; } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Transaction tran = Transaction.retrieve(30204); int dealNum = tran.getFieldInt(TRAN_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); int tranNum = tran.getFieldInt(TRAN_FIELD.TRANF_TRAN_NUM.toInt()); int version = tran.getFieldInt(TRAN_FIELD.TRANF_VERSION_NUM.toInt()); int dealNumExt = argt.getInt("extDealNum", 1); int tranNumExt = argt.getInt("extTranNum", 1); int versionExt = argt.getInt("extVersion", 1); int retval = VIF.updateObjectTracking(XF_TYPE_INDEX.XF_TYPE_TRANF.toInt(), String.valueOf(dealNum), String.valueOf(tranNum), String.valueOf(version), String.valueOf(dealNumExt), String.valueOf(tranNumExt), String.valueOf(versionExt)); if (retal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { throw new OException("Bad return code updating deal tracking information"); }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Transaction tran = Transaction.retrieve(30204); int dealNum = tran.getFieldInt(TRAN_FIELD.TRANF_DEAL_TRACKING_NUM.toInt()); int tranNum = tran.getFieldInt(TRAN_FIELD.TRANF_TRAN_NUM.toInt()); int version = tran.getFieldInt(TRAN_FIELD.TRANF_VERSION_NUM.toInt()); int dealNumExt = argt.getInt("extDealNum", 1); int tranNumExt = argt.getInt("extTranNum", 1); int versionExt = argt.getInt("extVersion", 1); int retval = VIF.updateXFTypeTracking(XF_TYPE_INDEX.XF_TYPE_TRANF.toInt(), String.valueOf(dealNum), String.valueOf(tranNum), String.valueOf(version), String.valueOf(dealNumExt), String.valueOf(tranNumExt), String.valueOf(versionExt)); if (retal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { throw new OException("Bad return code updating deal tracking information"); }
```

## Provenance

Embedded pages: `Vif.html`, `Vif_1.html`
