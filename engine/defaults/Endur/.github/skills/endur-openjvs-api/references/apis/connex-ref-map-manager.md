# ConnexRefMapManager

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class ConnexRefMapManager extends java.lang.Object`

Class containing Connex helper functions to manage the Reference Mapping function.

## Constructors

### `ConnexRefMapManager`

```java
public ConnexRefMapManager()
```

No description documented.

## Methods

### `deleteExternalReferenceData`

```java
public static int deleteExternalReferenceData(int oc_component_id) throws OException
```

Allows the user to delete any external system reference data previously saved for a configured Connex component(oc_component_id). Either the external_ref_type_id or external_ref_type_name must be supplied to identify a previously saved external reference data definition (name and id). An error will be generated if both are provided with default values. External Reference Data definitions are found in the oc_ext_ref_data_defn table and the external reference data is saved in the oc_ext_ref_data table. Prerequisites: Components must be configured to run under the Connex framework. Context: Supports Connex Functionality.

**Parameters**
- oc_component_id - integer - A valid id of a component configured to run under the open connect framework.

**Returns:** Returns a 1 for success or LE 0 for a failure. In the event of failure the xstring variable will contain an error string, detailing the problem area.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_DeleteExternalReferenceData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; String tableName, errMsg; int retval; errXstring = Str.xstringNew(); tableName = "ICE CtrPty"; retval = ConnexRefMapManager.deleteExternalReferenceData(9); //oc_component_id if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }

### `deleteExternalReferenceData`

```java
public static int deleteExternalReferenceData(int oc_component_id, int ext_ref_type_id) throws OException
```

Allows the user to delete any external system reference data previously saved for a configured Connex component(oc_component_id). Either the external_ref_type_id or external_ref_type_name must be supplied to identify a previously saved external reference data definition (name and id). An error will be generated if both are provided with default values. External Reference Data definitions are found in the oc_ext_ref_data_defn table and the external reference data is saved in the oc_ext_ref_data table. Prerequisites: Components must be configured to run under the Connex framework. Context: Supports Connex Functionality.

**Parameters**
- oc_component_id - integer - A valid id of a component configured to run under the open connect framework.
- ext_ref_type_id - integer - a valid id for a previously saved ext reference data definition (name and id of an external reference data table).

**Returns:** Returns a 1 for success or LE 0 for a failure. In the event of failure the xstring variable will contain an error string, detailing the problem area.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_DeleteExternalReferenceData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; String tableName, errMsg; int retval; errXstring = Str.xstringNew(); tableName = "ICE CtrPty"; retval = ConnexRefMapManager.deleteExternalReferenceData(9, //oc_component_id -1); //ext_ref_type_id if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }

### `deleteExternalReferenceData`

```java
public static int deleteExternalReferenceData(int oc_component_id, int ext_ref_type_id, java.lang.String ext_ref_type_name) throws OException
```

Allows the user to delete any external system reference data previously saved for a configured Connex component(oc_component_id). Either the external_ref_type_id or external_ref_type_name must be supplied to identify a previously saved external reference data definition (name and id). An error will be generated if both are provided with default values. External Reference Data definitions are found in the oc_ext_ref_data_defn table and the external reference data is saved in the oc_ext_ref_data table. Prerequisites: Components must be configured to run under the Connex framework. Context: Supports Connex Functionality.

**Parameters**
- oc_component_id - integer - A valid id of a component configured to run under the open connect framework.
- ext_ref_type_id - integer - a valid id for a previously saved ext reference data definition (name and id of an external reference data table).
- ext_ref_type_name - string - a valid name for a previously saved external reference data definition(ie Counterparties).

**Returns:** Returns a 1 for success or LE 0 for a failure. In the event of failure the xstring variable will contain an error string, detailing the problem area.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_DeleteExternalReferenceData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; String tableName, errMsg; int retval; errXstring = Str.xstringNew(); tableName = "ICE CtrPty"; retval = ConnexRefMapManager.deleteExternalReferenceData(9, //oc_component_id -1, //ext_ref_type_id tableName); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }

### `deleteExternalReferenceData`

```java
public static int deleteExternalReferenceData(int oc_component_id, int ext_ref_type_id, java.lang.String ext_ref_type_name, XString err_xstring) throws OException
```

Allows the user to delete any external system reference data previously saved for a configured Connex component(oc_component_id). Either the external_ref_type_id or external_ref_type_name must be supplied to identify a previously saved external reference data definition (name and id). An error will be generated if both are provided with default values. External Reference Data definitions are found in the oc_ext_ref_data_defn table and the external reference data is saved in the oc_ext_ref_data table. Prerequisites: Components must be configured to run under the Connex framework. Context: Supports Connex Functionality.

**Parameters**
- oc_component_id - integer - A valid id of a component configured to run under the open connect framework.
- ext_ref_type_id - integer - a valid id for a previously saved ext reference data definition (name and id of an external reference data table).
- ext_ref_type_name - string - a valid name for a previously saved external reference data definition(ie Counterparties).
- err_xstring - A xstring pointer used to return an error string upon failure to import the data.

**Returns:** Returns a 1 for success or LE 0 for a failure. In the event of failure the xstring variable will contain an error string, detailing the problem area.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_DeleteExternalReferenceData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; String tableName, errMsg; int retval; errXstring = Str.xstringNew(); tableName = "ICE CtrPty"; retval = ConnexRefMapManager.deleteExternalReferenceData(9, //oc_component_id -1, //ext_ref_type_id tableName, errXstring); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }

### `deleteInternalReferenceData`

```java
public static int deleteInternalReferenceData() throws OException
```

Allows the user to delete any custom internal reference data previously saved. Either the internal_ref_type_id or internal_ref_type_name must be supplied to identify a previously saved internal reference data definition (name and id). An error will be generated if both are provided with default values. Internal Reference Data definitions are found in the oc_int_ref_data_defn table and the internal reference data is saved in the oc_int_ref_data table. GUI: Connex Reference Map Manager -> Manage Internal reference Data menu item on the File menu.

**Returns:** Returns a 1 for success or LE 0 for a failure. In the event of failure the xstring variable will contain an error string, detailing the problem area.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_DeleteInternalReferenceData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; String tableName, errMsg; int retval; errXstring = Str.xstringNew(); tableName = "ICE CtrPty"; retval = ConnexRefMapManager.deleteInternalReferenceData(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }

### `deleteInternalReferenceData`

```java
public static int deleteInternalReferenceData(int int_ref_type_id) throws OException
```

Allows the user to delete any custom internal reference data previously saved. Either the internal_ref_type_id or internal_ref_type_name must be supplied to identify a previously saved internal reference data definition (name and id). An error will be generated if both are provided with default values. Internal Reference Data definitions are found in the oc_int_ref_data_defn table and the internal reference data is saved in the oc_int_ref_data table. GUI: Connex Reference Map Manager -> Manage Internal reference Data menu item on the File menu.

**Parameters**
- int_ref_type_id - integer - a valid id for a previously saved int reference data definition (name and id of an internal reference data table).

**Returns:** Returns a 1 for success or LE 0 for a failure. In the event of failure the xstring variable will contain an error string, detailing the problem area.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_DeleteInternalReferenceData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; String tableName, errMsg; int retval; errXstring = Str.xstringNew(); tableName = "ICE CtrPty"; retval = ConnexRefMapManager.deleteInternalReferenceData(-1); //ext_ref_type_id if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }

### `deleteInternalReferenceData`

```java
public static int deleteInternalReferenceData(int int_ref_type_id, java.lang.String int_ref_type_name) throws OException
```

Allows the user to delete any custom internal reference data previously saved. Either the internal_ref_type_id or internal_ref_type_name must be supplied to identify a previously saved internal reference data definition (name and id). An error will be generated if both are provided with default values. Internal Reference Data definitions are found in the oc_int_ref_data_defn table and the internal reference data is saved in the oc_int_ref_data table. GUI: Connex Reference Map Manager -> Manage Internal reference Data menu item on the File menu.

**Parameters**
- int_ref_type_id - integer - a valid id for a previously saved int reference data definition (name and id of an internal reference data table).
- int_ref_type_name - string - a valid name for a previously saved internal reference data definition(ie Counterparties).

**Returns:** Returns a 1 for success or LE 0 for a failure. In the event of failure the xstring variable will contain an error string, detailing the problem area.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_DeleteInternalReferenceData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; String tableName, errMsg; int retval; errXstring = Str.xstringNew(); tableName = "ICE CtrPty"; retval = ConnexRefMapManager.deleteInternalReferenceData(-1, //ext_ref_type_id tableName); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }

### `deleteInternalReferenceData`

```java
public static int deleteInternalReferenceData(int int_ref_type_id, java.lang.String int_ref_type_name, XString err_xstring) throws OException
```

Allows the user to delete any custom internal reference data previously saved. Either the internal_ref_type_id or internal_ref_type_name must be supplied to identify a previously saved internal reference data definition (name and id). An error will be generated if both are provided with default values. Internal Reference Data definitions are found in the oc_int_ref_data_defn table and the internal reference data is saved in the oc_int_ref_data table. GUI: Connex Reference Map Manager -> Manage Internal reference Data menu item on the File menu.

**Parameters**
- int_ref_type_id - integer - a valid id for a previously saved int reference data definition (name and id of an internal reference data table).
- int_ref_type_name - string - a valid name for a previously saved internal reference data definition(ie Counterparties).
- err_xstring - A xstring pointer used to return an error string upon failure to import the data.

**Returns:** Returns a 1 for success or LE 0 for a failure. In the event of failure the xstring variable will contain an error string, detailing the problem area.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_DeleteInternalReferenceData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; String tableName, errMsg; int retval; errXstring = Str.xstringNew(); tableName = "ICE CtrPty"; retval = ConnexRefMapManager.deleteInternalReferenceData(-1, //ext_ref_type_id tableName, errXstring); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }

### `saveReferenceMapDefinition`

```java
public static int saveReferenceMapDefinition(java.lang.String defn_name, int oc_component_id, int ref_map_mapping_method, int ref_map_direction, Table maps_table) throws OException
```

For use in Connex: Saves a reference map definition Function Not Supported. This is an Openlink internal function and should not be used by scripters.

**Parameters**
- defn_name - the definition name
- oc_component_id -
- ref_map_mapping_method -
- ref_map_direction -
- maps_table -

**Returns:** An integer signifying success or failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_SaveReferenceMapDefinition

**Example:** Function Not Supported. This is an Openlink internal function and should not be used by scripters.

### `saveReferenceMapDefinition`

```java
public static int saveReferenceMapDefinition(java.lang.String defn_name, int oc_component_id, int ref_map_mapping_method, int ref_map_direction, Table maps_table, XString err_xstring) throws OException
```

For use in Connex: Saves a reference map definition Function Not Supported. This is an Openlink internal function and should not be used by scripters.

**Parameters**
- defn_name - the definition name
- oc_component_id -
- ref_map_mapping_method -
- ref_map_direction -
- maps_table -
- err_xstring -

**Returns:** An integer signifying success or failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_SaveReferenceMapDefinition

**Example:** Function Not Supported. This is an Openlink internal function and should not be used by scripters.

### `deleteReferenceMapDefinition`

```java
public static int deleteReferenceMapDefinition() throws OException
```

No description documented.

**Throws**
- OException

**AvsFunction:** OC_DeleteReferenceMapDefinition

### `deleteReferenceMapDefinition`

```java
public static int deleteReferenceMapDefinition(int defn_id) throws OException
```

Deletes an Connex reference map definition. Function Not Supported. This is an Openlink internal function and should not be used by scripters

**Parameters**
- defn_id - the definition ID

**Returns:** 1 on success, 0 on failure

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_DeleteReferenceMapDefinition

**Example:** Function Not Supported. This is an Openlink internal function and should not be used by scripters

### `deleteReferenceMapDefinition`

```java
public static int deleteReferenceMapDefinition(int defn_id, java.lang.String defn_name) throws OException
```

Deletes an Connex reference map definition. Function Not Supported. This is an Openlink internal function and should not be used by scripters

**Parameters**
- defn_id - the definition ID
- defn_name - the definition name

**Returns:** 1 on success, 0 on failure

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_DeleteReferenceMapDefinition

**Example:** Function Not Supported. This is an Openlink internal function and should not be used by scripters

### `deleteReferenceMapDefinition`

```java
public static int deleteReferenceMapDefinition(int defn_id, java.lang.String defn_name, XString err_xstring) throws OException
```

Deletes an Connex reference map definition. Function Not Supported. This is an Openlink internal function and should not be used by scripters

**Parameters**
- defn_id - the definition ID
- defn_name - the definition name
- err_xstring - an xstring that will be returned with a failure message in the event of failure. Failure is indicated by a return of 0.

**Returns:** 1 on success, 0 on failure

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_DeleteReferenceMapDefinition

**Example:** Function Not Supported. This is an Openlink internal function and should not be used by scripters

### `retrieveMapDefinition`

```java
public static Table retrieveMapDefinition() throws OException
```

Retrieve a table containing a saved Connex Reference Map Manager definition, which specifies mappings of reference data between an external system and OLF Endur/Findur. Function applies to version 70R4+ Either the defn_id or defn_name must be supplied to identify a previously saved reference data definition (name and id). An error will be generated if both are provided with default (empty) values. Reference Data definitions are found in the oc_ref_map_defn table and is linked to the oc_ref_map_data table via the defn_id and ref_map_id columns. Prerequisites: A Map must be saved using the Connex Reference Map manager functionality. GUI: The function is the same as is provided by the Connex Reference Map manager when a map definition is retrieved for display purposes.

**Returns:** The function will return a valid table containing the definition details and the mapping records. This table can be used as is by other OpenJVS functions to apply the mappings (see the applyReferenceMapDefinition function). A NULL_TABLE is returned if a failure has occurred. In the event of failure the xstring variable will contain an error string, detailing the problem area.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_RetrieveMapDefinition

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table mapDefnTbl; XString err_xstring; String err_str; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinition(); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `retrieveMapDefinition`

```java
public static Table retrieveMapDefinition(int defn_id) throws OException
```

Retrieve a table containing a saved Connex Reference Map Manager definition, which specifies mappings of reference data between an external system and OLF Endur/Findur. Function applies to version 70R4+ Either the defn_id or defn_name must be supplied to identify a previously saved reference data definition (name and id). An error will be generated if both are provided with default (empty) values. Reference Data definitions are found in the oc_ref_map_defn table and is linked to the oc_ref_map_data table via the defn_id and ref_map_id columns. Prerequisites: A Map must be saved using the Connex Reference Map manager functionality. GUI: The function is the same as is provided by the Connex Reference Map manager when a map definition is retrieved for display purposes.

**Parameters**
- defn_id - The unique id of the definition.

**Returns:** The function will return a valid table containing the definition details and the mapping records. This table can be used as is by other OpenJVS functions to apply the mappings (see the applyReferenceMapDefinition function). A NULL_TABLE is returned if a failure has occurred. In the event of failure the xstring variable will contain an error string, detailing the problem area.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_RetrieveMapDefinition

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table mapDefnTbl; XString err_xstring; String err_str; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinition(-1); // Map Defn ID if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `retrieveMapDefinition`

```java
public static Table retrieveMapDefinition(int defn_id, java.lang.String defn_name) throws OException
```

Retrieve a table containing a saved Connex Reference Map Manager definition, which specifies mappings of reference data between an external system and OLF Endur/Findur. Function applies to version 70R4+ Either the defn_id or defn_name must be supplied to identify a previously saved reference data definition (name and id). An error will be generated if both are provided with default (empty) values. Reference Data definitions are found in the oc_ref_map_defn table and is linked to the oc_ref_map_data table via the defn_id and ref_map_id columns. Prerequisites: A Map must be saved using the Connex Reference Map manager functionality. GUI: The function is the same as is provided by the Connex Reference Map manager when a map definition is retrieved for display purposes.

**Parameters**
- defn_id - The unique id of the definition.
- defn_name - The unique name of the definition.

**Returns:** The function will return a valid table containing the definition details and the mapping records. This table can be used as is by other OpenJVS functions to apply the mappings (see the applyReferenceMapDefinition function). A NULL_TABLE is returned if a failure has occurred. In the event of failure the xstring variable will contain an error string, detailing the problem area.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_RetrieveMapDefinition

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table mapDefnTbl; XString err_xstring; String err_str; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinition(-1, // Map Defn ID "TestMap1"); // Map Defn Name if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `retrieveMapDefinition`

```java
public static Table retrieveMapDefinition(int defn_id, java.lang.String defn_name, int map_type_id) throws OException
```

Retrieve a table containing a saved Connex Reference Map Manager definition, which specifies mappings of reference data between an external system and OLF Endur/Findur. Function applies to version 70R4+ Either the defn_id or defn_name must be supplied to identify a previously saved reference data definition (name and id). An error will be generated if both are provided with default (empty) values. Reference Data definitions are found in the oc_ref_map_defn table and is linked to the oc_ref_map_data table via the defn_id and ref_map_id columns. Prerequisites: A Map must be saved using the Connex Reference Map manager functionality. GUI: The function is the same as is provided by the Connex Reference Map manager when a map definition is retrieved for display purposes.

**Parameters**
- defn_id - The unique id of the definition.
- defn_name - The unique name of the definition.
- map_type_id - The unique id of a mapping type to allow for filtering of maps to only include those of the specified map type

**Returns:** The function will return a valid table containing the definition details and the mapping records. This table can be used as is by other OpenJVS functions to apply the mappings (see the applyReferenceMapDefinition function). A NULL_TABLE is returned if a failure has occurred. In the event of failure the xstring variable will contain an error string, detailing the problem area.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_RetrieveMapDefinition

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table mapDefnTbl; XString err_xstring; String err_str; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinition(-1, // Map Defn ID "TestMap1", // Map Defn Name -1); // Map Type Id if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `retrieveMapDefinition`

```java
public static Table retrieveMapDefinition(int defn_id, java.lang.String defn_name, int map_type_id, java.lang.String map_type_name) throws OException
```

Retrieve a table containing a saved Connex Reference Map Manager definition, which specifies mappings of reference data between an external system and OLF Endur/Findur. Function applies to version 70R4+ Either the defn_id or defn_name must be supplied to identify a previously saved reference data definition (name and id). An error will be generated if both are provided with default (empty) values. Reference Data definitions are found in the oc_ref_map_defn table and is linked to the oc_ref_map_data table via the defn_id and ref_map_id columns. Prerequisites: A Map must be saved using the Connex Reference Map manager functionality. GUI: The function is the same as is provided by the Connex Reference Map manager when a map definition is retrieved for display purposes.

**Parameters**
- defn_id - The unique id of the definition.
- defn_name - The unique name of the definition.
- map_type_id - The unique id of a mapping type to allow for filtering of maps to only include those of the specified map type
- map_type_name - The unique name of a mapping type to allow filtering of maps to only include those of the specified map type.

**Returns:** The function will return a valid table containing the definition details and the mapping records. This table can be used as is by other OpenJVS functions to apply the mappings (see the applyReferenceMapDefinition function). A NULL_TABLE is returned if a failure has occurred. In the event of failure the xstring variable will contain an error string, detailing the problem area.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_RetrieveMapDefinition

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table mapDefnTbl; XString err_xstring; String err_str; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinition(-1, // Map Defn ID "TestMap1", // Map Defn Name -1, // Map Type Id ""); // Map Type Name if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `retrieveMapDefinition`

```java
public static Table retrieveMapDefinition(int defn_id, java.lang.String defn_name, int map_type_id, java.lang.String map_type_name, XString err_xstring) throws OException
```

Retrieve a table containing a saved Connex Reference Map Manager definition, which specifies mappings of reference data between an external system and OLF Endur/Findur. Function applies to version 70R4+ Either the defn_id or defn_name must be supplied to identify a previously saved reference data definition (name and id). An error will be generated if both are provided with default (empty) values. Reference Data definitions are found in the oc_ref_map_defn table and is linked to the oc_ref_map_data table via the defn_id and ref_map_id columns. Prerequisites: A Map must be saved using the Connex Reference Map manager functionality. GUI: The function is the same as is provided by the Connex Reference Map manager when a map definition is retrieved for display purposes.

**Parameters**
- defn_id - The unique id of the definition.
- defn_name - The unique name of the definition.
- map_type_id - The unique id of a mapping type to allow for filtering of maps to only include those of the specified map type
- map_type_name - The unique name of a mapping type to allow filtering of maps to only include those of the specified map type.
- err_xstring - A xstring pointer used to return an error string upon failure to retrieve.

**Returns:** The function will return a valid table containing the definition details and the mapping records. This table can be used as is by other OpenJVS functions to apply the mappings (see the applyReferenceMapDefinition function). A NULL_TABLE is returned if a failure has occurred. In the event of failure the xstring variable will contain an error string, detailing the problem area.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_RetrieveMapDefinition

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table mapDefnTbl; XString err_xstring; String err_str; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinition(-1, // Map Defn ID "TestMap1", // Map Defn Name -1, // Map Type Id "", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `createTokenValueTbl`

```java
public static Table createTokenValueTbl() throws OException
```

Create a table that has a particular structure to be utilized by other Connex Reference Map Manager OpenJVS functions, specifically addTokenVal , applyReferenceMapDefinition , oCRetrieveMappedID , and oCRetrieveMappedValue . This table is used to specify tokens (tag name identifiers) and values to be mapped (either ids or values). The table also contains columns that will hold values after the mapping has been applied.

**Returns:** Returns a table.

**Throws**
- OException

**AvsFunction:** OC_CreateTokenValueTbl

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `addTokenVal`

```java
public static int addTokenVal( Table TokenValueTbl, java.lang.String TokenName) throws OException
```

Add a row to a table returned by the createTokenValueTbl function as an entry of reference data to be modified by the application of an Connex Reference Map Manager Definition. The specified token must exist in a saved Connex Reference Map Manager Definition with mapping data. Prerequisites: Must call the createTokenValueTbl function prior to create the proper table for this function.

**Parameters**
- TokenValueTbl - a table pointer to a table created by the createTokenValueTbl function.
- TokenName - The name of a Tag Value that can be used to locate a mapping record.

**Returns:** Returns a 1 for success or LE 0 for a failure. In the event of failure the xstring variable will contain an error string, detailing the problem area. The only cause for failure is the usage of an TokenValueTbl that has improper structure.

**Throws**
- OException

**AvsFunction:** OC_AddTokenVal

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3"); //TokenName if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `addTokenVal`

```java
public static int addTokenVal( Table TokenValueTbl, java.lang.String TokenName, java.lang.String ValueToBeMapped) throws OException
```

Add a row to a table returned by the createTokenValueTbl function as an entry of reference data to be modified by the application of an Connex Reference Map Manager Definition. The specified token must exist in a saved Connex Reference Map Manager Definition with mapping data. Prerequisites: Must call the createTokenValueTbl function prior to create the proper table for this function.

**Parameters**
- TokenValueTbl - a table pointer to a table created by the createTokenValueTbl function.
- TokenName - The name of a Tag Value that can be used to locate a mapping record.
- ValueToBeMapped - A string value that will be mapped to a new value or id.

**Returns:** Returns a 1 for success or LE 0 for a failure. In the event of failure the xstring variable will contain an error string, detailing the problem area. The only cause for failure is the usage of an TokenValueTbl that has improper structure.

**Throws**
- OException

**AvsFunction:** OC_AddTokenVal

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName ""); //ValueToBeMapped if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `addTokenVal`

```java
public static int addTokenVal( Table TokenValueTbl, java.lang.String TokenName, java.lang.String ValueToBeMapped, int IDToBeMapped) throws OException
```

Add a row to a table returned by the createTokenValueTbl function as an entry of reference data to be modified by the application of an Connex Reference Map Manager Definition. The specified token must exist in a saved Connex Reference Map Manager Definition with mapping data. Prerequisites: Must call the createTokenValueTbl function prior to create the proper table for this function.

**Parameters**
- TokenValueTbl - a table pointer to a table created by the createTokenValueTbl function.
- TokenName - The name of a Tag Value that can be used to locate a mapping record.
- ValueToBeMapped - A string value that will be mapped to a new value or id.
- IDToBeMapped - An id that will be mapped to a new value or id.

**Returns:** Returns a 1 for success or LE 0 for a failure. In the event of failure the xstring variable will contain an error string, detailing the problem area. The only cause for failure is the usage of an TokenValueTbl that has improper structure.

**Throws**
- OException

**AvsFunction:** OC_AddTokenVal

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1); //IDToBeMapped if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `addTokenVal`

```java
public static int addTokenVal( Table TokenValueTbl, java.lang.String TokenName, java.lang.String ValueToBeMapped, int IDToBeMapped, XString err_xstring) throws OException
```

Add a row to a table returned by the createTokenValueTbl function as an entry of reference data to be modified by the application of an Connex Reference Map Manager Definition. The specified token must exist in a saved Connex Reference Map Manager Definition with mapping data. Prerequisites: Must call the createTokenValueTbl function prior to create the proper table for this function.

**Parameters**
- TokenValueTbl - a table pointer to a table created by the createTokenValueTbl function.
- TokenName - The name of a Tag Value that can be used to locate a mapping record.
- ValueToBeMapped - A string value that will be mapped to a new value or id.
- IDToBeMapped - An id that will be mapped to a new value or id.
- err_xstring - A xstring pointer used to return an error string upon failure to retrieve.

**Returns:** Returns a 1 for success or LE 0 for a failure. In the event of failure the xstring variable will contain an error string, detailing the problem area. The only cause for failure is the usage of an TokenValueTbl that has improper structure.

**Throws**
- OException

**AvsFunction:** OC_AddTokenVal

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `applyReferenceMapDefinition`

```java
public static int applyReferenceMapDefinition( Table MapDefnTbl, Table TokenValueTbl) throws OException
```

Given a Map definition table retrieved by a call to either retrieveMapDefinition or OC_RetrieveMapDefinitionByUser and given a Token Table created by createTokenValueTbl with entries specified by the addTokenVal function apply the map definition and return back mapped values for the found tokens and specified id or values. The supplied Token Table will contain the return mapped values and ids. Applies to version 70R4+ Prerequisites: A Map Definition must be retrieved and a Token Table must be created and populated.

**Parameters**
- MapDefnTbl - A table containing a Connex Reference Map Manager Definition and mapping details. This table is retrieved using the retrieveMapDefinition or OC_RetrieveMapDefinitionByUser function.
- TokenValueTbl - a table pointer to a table created by the createTokenValueTbl function with rows added by calls to the addTokenVal function

**Returns:** Returns a 1 for success or LE 0 for a failure. In the event of failure the xstring variable will contain an error string, detailing the problem area. Causes of failure are the usage of a TokenValueTbl or MapDefnTbl that have improper structure.

**Throws**
- OException

**AvsFunction:** OC_ApplyReferenceMapDefinition

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `applyReferenceMapDefinition`

```java
public static int applyReferenceMapDefinition( Table MapDefnTbl, Table TokenValueTbl, XString err_xstring) throws OException
```

Given a Map definition table retrieved by a call to either retrieveMapDefinition or OC_RetrieveMapDefinitionByUser and given a Token Table created by createTokenValueTbl with entries specified by the addTokenVal function apply the map definition and return back mapped values for the found tokens and specified id or values. The supplied Token Table will contain the return mapped values and ids. Applies to version 70R4+ Prerequisites: A Map Definition must be retrieved and a Token Table must be created and populated.

**Parameters**
- MapDefnTbl - A table containing a Connex Reference Map Manager Definition and mapping details. This table is retrieved using the retrieveMapDefinition or OC_RetrieveMapDefinitionByUser function.
- TokenValueTbl - a table pointer to a table created by the createTokenValueTbl function with rows added by calls to the addTokenVal function
- err_xstring - A xstring pointer used to return an error string upon failure to retrieve.

**Returns:** Returns a 1 for success or LE 0 for a failure. In the event of failure the xstring variable will contain an error string, detailing the problem area. Causes of failure are the usage of a TokenValueTbl or MapDefnTbl that have improper structure.

**Throws**
- OException

**AvsFunction:** OC_ApplyReferenceMapDefinition

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `oCRetrieveMappedID`

```java
public static int oCRetrieveMappedID( Table TokenValueTbl, java.lang.String TokenName) throws OException
```

After maps have been applied, retrieve back a new (mapped) id for the originally specified value or id. Applies to version 70R4+ Prerequisites: The Token Table must have been utilized in a call to the applyReferenceMapDefinition function.

**Parameters**
- TokenValueTbl - a table pointer to a table created by the createTokenValueTbl function with rows added by calls to the addTokenVal function and with mapped values from a call to the applyReferenceMapDefinition function.
- TokenName - The name of a Tag Value that can be used to locate a mapping record.

**Returns:** Returns a 1 for success or LE 0 for a failure. In the event of failure the xstring variable will contain an error string, detailing the problem area. Causes of failure are the detection of a Token Table with an invalid structure or the specification of a token that has not been mapped.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OCRetrieveMappedID

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3"); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `oCRetrieveMappedID`

```java
public static int oCRetrieveMappedID( Table TokenValueTbl, java.lang.String TokenName, XString err_xstring) throws OException
```

After maps have been applied, retrieve back a new (mapped) id for the originally specified value or id. Applies to version 70R4+ Prerequisites: The Token Table must have been utilized in a call to the applyReferenceMapDefinition function.

**Parameters**
- TokenValueTbl - a table pointer to a table created by the createTokenValueTbl function with rows added by calls to the addTokenVal function and with mapped values from a call to the applyReferenceMapDefinition function.
- TokenName - The name of a Tag Value that can be used to locate a mapping record.
- err_xstring - A xstring pointer used to return an error string upon failure to retrieve.

**Returns:** Returns a 1 for success or LE 0 for a failure. In the event of failure the xstring variable will contain an error string, detailing the problem area. Causes of failure are the detection of a Token Table with an invalid structure or the specification of a token that has not been mapped.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OCRetrieveMappedID

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `oCRetrieveMappedID`

```java
public static int oCRetrieveMappedID( Table TokenValueTbl, java.lang.String TokenName, XString err_xstring, java.lang.String int_ref_value) throws OException
```

After maps have been applied, retrieve back a new (mapped) id for the originally specified value or id. Applies to version 70R4+ Prerequisites: The Token Table must have been utilized in a call to the applyReferenceMapDefinition function.

**Parameters**
- TokenValueTbl - a table pointer to a table created by the createTokenValueTbl function with rows added by calls to the addTokenVal function and with mapped values from a call to the applyReferenceMapDefinition function.
- TokenName - The name of a Tag Value that can be used to locate a mapping record.
- err_xstring - A xstring pointer used to return an error string upon failure to retrieve.
- int_ref_value -

**Returns:** Returns a 1 for success or LE 0 for a failure. In the event of failure the xstring variable will contain an error string, detailing the problem area. Causes of failure are the detection of a Token Table with an invalid structure or the specification of a token that has not been mapped.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OCRetrieveMappedID

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring, -1); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `oCRetrieveMappedValue`

```java
public static java.lang.String oCRetrieveMappedValue( Table TokenValueTbl, java.lang.String TokenName) throws OException
```

After maps have been applied, retrieve back a new (mapped) value for the originally specified value or id. Prerequisites: The Token Table must have been utilized in a call to the applyReferenceMapDefinition function.

**Parameters**
- TokenValueTbl - a table pointer to a table created by the createTokenValueTbl function with rows added by calls to the addTokenVal function and with mapped values from a call to the applyReferenceMapDefinition function.
- TokenName - The name of a Tag Value that can be used to locate a mapping record.

**Returns:** Returns the mapped value or a null string for an invalid token. In the event of failure the xstring variable will contain an error string, detailing the problem area.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OCRetrieveMappedValue

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3"); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `oCRetrieveMappedValue`

```java
public static java.lang.String oCRetrieveMappedValue( Table TokenValueTbl, java.lang.String TokenName, XString err_xstring) throws OException
```

After maps have been applied, retrieve back a new (mapped) value for the originally specified value or id. Prerequisites: The Token Table must have been utilized in a call to the applyReferenceMapDefinition function.

**Parameters**
- TokenValueTbl - a table pointer to a table created by the createTokenValueTbl function with rows added by calls to the addTokenVal function and with mapped values from a call to the applyReferenceMapDefinition function.
- TokenName - The name of a Tag Value that can be used to locate a mapping record.
- err_xstring - A xstring pointer used to return an error string upon failure to retrieve.

**Returns:** Returns the mapped value or a null string for an invalid token. In the event of failure the xstring variable will contain an error string, detailing the problem area.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OCRetrieveMappedValue

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `oCRetrieveMappedValue`

```java
public static java.lang.String oCRetrieveMappedValue( Table TokenValueTbl, java.lang.String TokenName, XString err_xstring, java.lang.String int_ref_value) throws OException
```

After maps have been applied, retrieve back a new (mapped) value for the originally specified value or id. Prerequisites: The Token Table must have been utilized in a call to the applyReferenceMapDefinition function.

**Parameters**
- TokenValueTbl - a table pointer to a table created by the createTokenValueTbl function with rows added by calls to the addTokenVal function and with mapped values from a call to the applyReferenceMapDefinition function.
- TokenName - The name of a Tag Value that can be used to locate a mapping record.
- err_xstring - A xstring pointer used to return an error string upon failure to retrieve.
- int_ref_value -

**Returns:** Returns the mapped value or a null string for an invalid token. In the event of failure the xstring variable will contain an error string, detailing the problem area.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OCRetrieveMappedValue

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring, -1); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `applyReferenceMapInLine`

```java
public static int applyReferenceMapInLine( Table arg_table) throws OException
```

No description documented.

**Parameters**
- arg_table -

**Throws**
- OException

**AvsFunction:** OC_ApplyReferenceMapInLine

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; String err_str; Table mapDefnTbl, tokenValueTbl, argt; XString err_xstring; argt = context.getArgumentsTable(); // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } retval = ConnexRefMapManager.applyReferenceMapInLine(argt); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `applyReferenceMapInLine`

```java
public static int applyReferenceMapInLine( Table arg_table, XString err_xstring) throws OException
```

No description documented.

**Parameters**
- arg_table -
- err_xstring -

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ApplyReferenceMapInLine

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; String err_str; Table mapDefnTbl, tokenValueTbl, argt; XString err_xstring; argt = context.getArgumentsTable(); // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } retval = ConnexRefMapManager.applyReferenceMapInLine(argt, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `retrieveRefMapTokens`

```java
public static Table retrieveRefMapTokens() throws OException
```

For use in Connex: This function retrieves reference map tokens. Function Not Supported. This is an Openlink internal function and should not be used by scripters.

**Returns:** A table containing reference map tokens.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_RetrieveRefMapTokens

**Example:** Function Not Supported. This is an Openlink internal function and should not be used by scripters.

### `retrieveRefMapTokens`

```java
public static Table retrieveRefMapTokens(int ref_map_type_id) throws OException
```

For use in Connex: This function retrieves reference map tokens. Function Not Supported. This is an Openlink internal function and should not be used by scripters.

**Parameters**
- ref_map_type_id - the reference map type ID.

**Returns:** A table containing reference map tokens.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_RetrieveRefMapTokens

**Example:** Function Not Supported. This is an Openlink internal function and should not be used by scripters.

### `retrieveRefMapTokens`

```java
public static Table retrieveRefMapTokens(int ref_map_type_id, XString err_xstring) throws OException
```

For use in Connex: This function retrieves reference map tokens. Function Not Supported. This is an Openlink internal function and should not be used by scripters.

**Parameters**
- ref_map_type_id - the reference map type ID.
- err_xstring - an xstring that will be returned with a failure message in the event of failure. Failure is indicated by a return of 0.

**Returns:** A table containing reference map tokens.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_RetrieveRefMapTokens

**Example:** Function Not Supported. This is an Openlink internal function and should not be used by scripters.

### `insertRefMapEntry`

```java
public static int insertRefMapEntry(int ref_map_defn_id, int ref_map_type, int token_id, int int_ref_type_id, int ext_ref_type_id, int ext_ref_id, java.lang.String ext_ref_value, int int_ref_id) throws OException
```

This function adds a mapping entry to the existing reference mapping definition. GUI: Connex Reference Data Map Manager

**Parameters**
- ref_map_defn_id - Valid Reference Mapping Definition ID.
- ref_map_type - Reference mapping type.
- token_id - The token that the mapping applies to
- int_ref_type_id - The enumeration value for the internal reference table
- ext_ref_type_id - The enumeration value for the external reference table
- ext_ref_id - The id number of the external reference data
- ext_ref_value - The value or label of the external reference data
- int_ref_id - The id number of the internal reference data

**Returns:** Returns a 1 for success or LE 0 for a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_InsertRefMapEntry

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString err_xstring = Str.xstringNew(); ConnexRefMapManager.insertRefMapEntry(20109, 0, // tb:tradeBuilder 7, //Proj Index 5003, //SHM_USR_TABLES_ENUM.INDEX_TABLE 20012, 24, "Ext Index", 1020540); } }

### `insertRefMapEntry`

```java
public static int insertRefMapEntry(int ref_map_defn_id, int ref_map_type, int token_id, int int_ref_type_id, int ext_ref_type_id, int ext_ref_id, java.lang.String ext_ref_value, int int_ref_id, int refresh_engines) throws OException
```

This function adds a mapping entry to the existing reference mapping definition. GUI: Connex Reference Data Map Manager MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- ref_map_defn_id - Valid Reference Mapping Definition ID.
- ref_map_type - Reference mapping type.
- token_id - The token that the mapping applies to
- int_ref_type_id - The enumeration value for the internal reference table
- ext_ref_type_id - The enumeration value for the external reference table
- ext_ref_id - The id number of the external reference data
- ext_ref_value - The value or label of the external reference data
- int_ref_id - The id number of the internal reference data
- refresh_engines - Flag specifies if the XML engines should be refreshed with new setting.

**Returns:** Returns a 1 for success or LE 0 for a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_InsertRefMapEntry

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString err_xstring = Str.xstringNew(); ConnexRefMapManager.insertRefMapEntry(20109, 0, // tb:tradeBuilder 7, //Proj Index 5003, //SHM_USR_TABLES_ENUM.INDEX_TABLE 20012, 24, "Ext Index", 1020540, 1); } }

### `insertRefMapEntry`

```java
public static int insertRefMapEntry(int ref_map_defn_id, int ref_map_type, int token_id, int int_ref_type_id, int ext_ref_type_id, int ext_ref_id, java.lang.String ext_ref_value, int int_ref_id, int refresh_engines, XString err_xstring) throws OException
```

This function adds a mapping entry to the existing reference mapping definition. GUI: Connex Reference Data Map Manager MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- ref_map_defn_id - Valid Reference Mapping Definition ID.
- ref_map_type - Reference mapping type.
- token_id - The token that the mapping applies to
- int_ref_type_id - The enumeration value for the internal reference table
- ext_ref_type_id - The enumeration value for the external reference table
- ext_ref_id - The id number of the external reference data
- ext_ref_value - The value or label of the external reference data
- int_ref_id - The id number of the internal reference data
- refresh_engines - Flag specifies if the XML engines should be refreshed with new setting.
- err_xstring - an xstring that will be returned with a failure message in the event of failure.

**Returns:** Returns a 1 for success or LE 0 for a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_InsertRefMapEntry

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString err_xstring = Str.xstringNew(); ConnexRefMapManager.insertRefMapEntry(20109, 0, // tb:tradeBuilder 7, //Proj Index 5003, //SHM_USR_TABLES_ENUM.INDEX_TABLE 20012, 24, "Ext Index", 1020540, 1, err_xstring); } }

### `importExternalReferenceData`

```java
public static int importExternalReferenceData(int oc_component_id, Table data_table) throws OException
```

No description documented.

**Parameters**
- oc_component_id -
- data_table -

**Throws**
- OException

**AvsFunction:** OC_ImportExternalReferenceData_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.importExternalReferenceData(9, //oc_component_id dataTable); dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }

### `importExternalReferenceData`

```java
public static int importExternalReferenceData(int oc_component_id, Table data_table, int ext_ref_type_id) throws OException
```

No description documented.

**Parameters**
- oc_component_id -
- data_table -
- ext_ref_type_id -

**Throws**
- OException

**AvsFunction:** OC_ImportExternalReferenceData_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.importExternalReferenceData(9, //oc_component_id dataTable, -1); //int_ref_type_id dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }

### `importExternalReferenceData`

```java
public static int importExternalReferenceData(int oc_component_id, Table data_table, int ext_ref_type_id, java.lang.String ext_ref_type_name) throws OException
```

No description documented.

**Parameters**
- oc_component_id -
- data_table -
- ext_ref_type_id -
- ext_ref_type_name -

**Throws**
- OException

**AvsFunction:** OC_ImportExternalReferenceData_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.importExternalReferenceData(9, //oc_component_id dataTable, -1, //int_ref_type_id "ICE CtrPty"); //int_ref_type_name dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }

### `importExternalReferenceData`

```java
public static int importExternalReferenceData(int oc_component_id, Table data_table, int ext_ref_type_id, java.lang.String ext_ref_type_name, XString err_xstring) throws OException
```

No description documented.

**Parameters**
- oc_component_id -
- data_table -
- ext_ref_type_id -
- ext_ref_type_name -
- err_xstring -

**Throws**
- OException

**AvsFunction:** OC_ImportExternalReferenceData_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.importExternalReferenceData(9, //oc_component_id dataTable, -1, //int_ref_type_id "ICE CtrPty", //int_ref_type_name errXstring); dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }

### `importExternalReferenceData`

```java
public static int importExternalReferenceData(int oc_component_id, Table data_table, int ext_ref_type_id, java.lang.String ext_ref_type_name, XString err_xstring, int remove_and_replace) throws OException
```

No description documented.

**Parameters**
- oc_component_id -
- data_table -
- ext_ref_type_id -
- ext_ref_type_name -
- err_xstring -
- remove_and_replace -

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ImportExternalReferenceData_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.importExternalReferenceData(9, //oc_component_id dataTable, -1, //int_ref_type_id "ICE CtrPty", //int_ref_type_name errXstring, 0); dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }

### `exportExternalReferenceData`

```java
public static int exportExternalReferenceData(int oc_component_id, Table data_table) throws OException
```

No description documented.

**Parameters**
- oc_component_id -
- data_table -

**Throws**
- OException

**AvsFunction:** OC_ExportExternalReferenceData_DefaultArgs_Wrap

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.exportExternalReferenceData(9, //oc_component_id dataTable); dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }

### `exportExternalReferenceData`

```java
public static int exportExternalReferenceData(int oc_component_id, Table data_table, int ext_ref_type_id) throws OException
```

No description documented.

**Parameters**
- oc_component_id -
- data_table -
- ext_ref_type_id -

**Throws**
- OException

**AvsFunction:** OC_ExportExternalReferenceData_DefaultArgs_Wrap

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.exportExternalReferenceData(9, //oc_component_id dataTable, -1); //ext_ref_type_id dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }

### `exportExternalReferenceData`

```java
public static int exportExternalReferenceData(int oc_component_id, Table data_table, int ext_ref_type_id, java.lang.String ext_ref_type_name) throws OException
```

No description documented.

**Parameters**
- oc_component_id -
- data_table -
- ext_ref_type_id -
- ext_ref_type_name -

**Throws**
- OException

**AvsFunction:** OC_ExportExternalReferenceData_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.exportExternalReferenceData(9, //oc_component_id dataTable, -1, //ext_ref_type_id "ICE_Ctrpty"); //ext_ref_type_name dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }

### `exportExternalReferenceData`

```java
public static int exportExternalReferenceData(int oc_component_id, Table data_table, int ext_ref_type_id, java.lang.String ext_ref_type_name, XString err_xstring) throws OException
```

Either the external_ref_type_id or external_ref_type_name must be supplied to identify a previously saved external reference data definition (name and id). An error will be generated if both are provided with default values. External Reference Data definitions are found in the oc_ext_ref_data_defn table and the external reference data is saved in the oc_ext_ref_data table. Prerequisites: Components must be configured to run under the Connex framework. Context: Supports Connex Functionality.

**Parameters**
- oc_component_id -
- data_table -
- ext_ref_type_id -
- ext_ref_type_name -
- err_xstring -

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ExportExternalReferenceData_DefaultArgs_Wrap

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.exportExternalReferenceData(9, //oc_component_id dataTable, -1, //ext_ref_type_id "ICE CtrPty", //ext_ref_type_name errXstring); dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }

### `importInternalReferenceData`

```java
public static int importInternalReferenceData( Table data_table) throws OException
```

No description documented.

**Parameters**
- data_table -

**Throws**
- OException

**AvsFunction:** OC_ImportInternalReferenceData_DefaultArgs_Wrap

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.importInternalReferenceData(dataTable); dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }

### `importInternalReferenceData`

```java
public static int importInternalReferenceData( Table data_table, int int_ref_type_id) throws OException
```

No description documented.

**Parameters**
- data_table -
- int_ref_type_id -

**Throws**
- OException

**AvsFunction:** OC_ImportInternalReferenceData_DefaultArgs_Wrap

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.importInternalReferenceData(dataTable, -1); //int_ref_type_id dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }

### `importInternalReferenceData`

```java
public static int importInternalReferenceData( Table data_table, int int_ref_type_id, java.lang.String int_ref_type_name) throws OException
```

No description documented.

**Parameters**
- data_table -
- int_ref_type_id -
- int_ref_type_name -

**Throws**
- OException

**AvsFunction:** OC_ImportInternalReferenceData_DefaultArgs_Wrap

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.importInternalReferenceData(dataTable, -1, //int_ref_type_id "ICE CtrPty"); //int_ref_type_name dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }

### `importInternalReferenceData`

```java
public static int importInternalReferenceData( Table data_table, int int_ref_type_id, java.lang.String int_ref_type_name, XString err_xstring) throws OException
```

No description documented.

**Parameters**
- data_table -
- int_ref_type_id -
- int_ref_type_name -
- err_xstring -

**Throws**
- OException

**AvsFunction:** OC_ImportInternalReferenceData_DefaultArgs_Wrap

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.importInternalReferenceData(dataTable, -1, //int_ref_type_id "ICE CtrPty", //int_ref_type_name errXstring); dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }

### `importInternalReferenceData`

```java
public static int importInternalReferenceData( Table data_table, int int_ref_type_id, java.lang.String int_ref_type_name, XString err_xstring, int remove_and_replace) throws OException
```

No description documented.

**Parameters**
- data_table -
- int_ref_type_id -
- int_ref_type_name -
- err_xstring -
- remove_and_replace -

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ImportInternalReferenceData_DefaultArgs_Wrap

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.importInternalReferenceData(dataTable, -1, //int_ref_type_id "ICE CtrPty", //int_ref_type_name errXstring, 0); dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }

### `exportInternalReferenceData`

```java
public static int exportInternalReferenceData( Table data_table) throws OException
```

No description documented.

**Parameters**
- data_table -

**Throws**
- OException

**AvsFunction:** OC_ExportInternalReferenceData_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.exportInternalReferenceData(dataTable); dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }

### `exportInternalReferenceData`

```java
public static int exportInternalReferenceData( Table data_table, int int_ref_type_id) throws OException
```

No description documented.

**Parameters**
- data_table -
- int_ref_type_id -

**Throws**
- OException

**AvsFunction:** OC_ExportInternalReferenceData_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.exportInternalReferenceData(dataTable, -1); //int_ref_type_id dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }

### `exportInternalReferenceData`

```java
public static int exportInternalReferenceData( Table data_table, int int_ref_type_id, java.lang.String int_ref_type_name) throws OException
```

No description documented.

**Parameters**
- data_table -
- int_ref_type_id -
- int_ref_type_name -

**Throws**
- OException

**AvsFunction:** OC_ExportInternalReferenceData_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.exportInternalReferenceData(dataTable, -1, //int_ref_type_id "ICE CtrPty"); //int_ref_type_name dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }

### `exportInternalReferenceData`

```java
public static int exportInternalReferenceData( Table data_table, int int_ref_type_id, java.lang.String int_ref_type_name, XString err_xstring) throws OException
```

No description documented.

**Parameters**
- data_table -
- int_ref_type_id -
- int_ref_type_name -
- err_xstring -

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ExportInternalReferenceData_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.exportInternalReferenceData(dataTable, -1, //int_ref_type_id "ICE CtrPty", //int_ref_type_name errXstring); dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }

### `retrieveMapDefinitionsByUser`

```java
public static Table retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM mapping_direction_enum, OC_REF_MAP_MAPPING_METHOD_ENUM mapping_method_enum) throws OException
```

No description documented.

**Parameters**
- mapping_direction_enum -
- mapping_method_enum -

**Throws**
- OException

**AvsFunction:** OC_RetrieveMapDefinitionsByUser_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID); // The Mapping Method if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `retrieveMapDefinitionsByUser`

```java
public static Table retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM mapping_direction_enum, OC_REF_MAP_MAPPING_METHOD_ENUM mapping_method_enum, int map_user_id) throws OException
```

No description documented.

**Parameters**
- mapping_direction_enum -
- mapping_method_enum -
- map_user_id -

**Throws**
- OException

**AvsFunction:** OC_RetrieveMapDefinitionsByUser_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1); // Map User ID if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `retrieveMapDefinitionsByUser`

```java
public static Table retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM mapping_direction_enum, OC_REF_MAP_MAPPING_METHOD_ENUM mapping_method_enum, int map_user_id, java.lang.String map_user_name) throws OException
```

No description documented.

**Parameters**
- mapping_direction_enum -
- mapping_method_enum -
- map_user_id -
- map_user_name -

**Throws**
- OException

**AvsFunction:** OC_RetrieveMapDefinitionsByUser_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1"); // Map User Name if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `retrieveMapDefinitionsByUser`

```java
public static Table retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM mapping_direction_enum, OC_REF_MAP_MAPPING_METHOD_ENUM mapping_method_enum, int map_user_id, java.lang.String map_user_name, int map_type_id) throws OException
```

No description documented.

**Parameters**
- mapping_direction_enum -
- mapping_method_enum -
- map_user_id -
- map_user_name -
- map_type_id -

**Throws**
- OException

**AvsFunction:** OC_RetrieveMapDefinitionsByUser_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1); // Map Type Id if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `retrieveMapDefinitionsByUser`

```java
public static Table retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM mapping_direction_enum, OC_REF_MAP_MAPPING_METHOD_ENUM mapping_method_enum, int map_user_id, java.lang.String map_user_name, int map_type_id, java.lang.String map_type_name) throws OException
```

No description documented.

**Parameters**
- mapping_direction_enum -
- mapping_method_enum -
- map_user_id -
- map_user_name -
- map_type_id -
- map_type_name -

**Throws**
- OException

**AvsFunction:** OC_RetrieveMapDefinitionsByUser_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2"); // Map Type Name if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `retrieveMapDefinitionsByUser`

```java
public static Table retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM mapping_direction_enum, OC_REF_MAP_MAPPING_METHOD_ENUM mapping_method_enum, int map_user_id, java.lang.String map_user_name, int map_type_id, java.lang.String map_type_name, XString err_xstring) throws OException
```

No description documented.

**Parameters**
- mapping_direction_enum -
- mapping_method_enum -
- map_user_id -
- map_user_name -
- map_type_id -
- map_type_name -
- err_xstring -

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_RetrieveMapDefinitionsByUser_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `retrieveFlexMapLogicByUser`

```java
public static Table retrieveFlexMapLogicByUser(int map_user_id) throws OException
```

Retrieve a table containing the cached flexible map logic data for the specified map user. There must be an authorized definition for the map user.An exception is thrown if an error occurred.

**Parameters**
- map_user_id -

**Throws**
- OException

**AvsFunction:** OC_RetrieveFlexMapLogicByUserId

**Example:** import com.olf.openjvs.ConnexRefMapManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; public class OCRetrieveFlexMapLogicByUserId implements IScript { public void execute(IContainerContext context) throws OException { Table mapDefnTbl; try { // Retrieve a table containing the cached flexible map logic data // specified by Map User Id. mapDefnTbl = ConnexRefMapManager.retrieveFlexMapLogicByUser(20004); mapDefnTbl.viewTable(); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } mapDefnTbl.destroy(); } }

### `retrieveFlexMapLogicByUser`

```java
public static Table retrieveFlexMapLogicByUser(java.lang.String map_user_name) throws OException
```

Retrieve a table containing the cached flexible map logic data for the specified map user. There must be an authorized definition for the map user.An exception is thrown if an error occurred.

**Parameters**
- map_user_name -

**Throws**
- OException

**AvsFunction:** OC_RetrieveFlexMapLogicByUserName

**Example:** import com.olf.openjvs.ConnexRefMapManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; public class RetrieveFlexMapLogicByUserName implements IScript { public void execute(IContainerContext context) throws OException { Table mapDefnTbl; try { // Retrieve a table containing the cached flexible map logic data // specified by Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveFlexMapLogicByUser("LMEGateway"); mapDefnTbl.viewTable(); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } mapDefnTbl.destroy(); } }

### `retrieveFlexMapLogicByDefinition`

```java
public static Table retrieveFlexMapLogicByDefinition(int defn_id) throws OException
```

Retrieve a table containing the cached flexible map logic data for the specified definition. The definition must be authorized. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- defn_id -

**Returns:** Return a table on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_RetrieveFlexMapLogicByDefnId

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample3 implements IScript { public void execute(IContainerContext context) throws OException { Table tbl; Table tbl2; Table tbl3; try { //Retrieve definition by name qualified by gateway name tbl = ConnexRefMapManager.retrieveFlexMapLogicByDefinition("dfd", "JBroker"); tbl.viewTable(); //Retrieve definition by id tbl2 = ConnexRefMapManager.retrieveFlexMapLogicByDefinition(20067); tbl2.viewTable(); //Retrieve definition by name tbl3 = ConnexRefMapManager.retrieveFlexMapLogicByDefinition("dfd"); tbl3.viewTable(); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } } }

### `createFlexMapLogicTokenValTbl`

```java
public static Table createFlexMapLogicTokenValTbl() throws OException
```

Create a table that has a particular structure to be utilized by other Connex Flexible Map Logic JVS functions, specifically addFlexMapLogicTokenVal , applyFlexMapLogicByDefinition , applyFlexMapLogicByUser , retrieveFlexMapLogicMappedId and retrieveFlexMapLogicMappedValue . This table is used to specify key tokens (tag name identifiers) and values (either ids or values). The table also contains the mapped tokens and values after the logic has been applied. MINIMUM_SYSTEM_VERSION: V11

**Throws**
- OException

**AvsFunction:** OC_CreateFlexMapLogicTokenValTbl

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample implements IScript { public void execute(IContainerContext context) throws OException { int mappedID; String mappedValue; String token; Table tokenValueTbl = null; // Add a key token and value. Multiple token/value can be added for logic match lookup try { // Create a Table that allows the specification of key tokens and values. tokenValueTbl = ConnexRefMapManager.createFlexMapLogicTokenValTbl(); // Add Key token and value ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Int Contact", "administrator"); ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Proj Index", "AAD", 1); tokenValueTbl.viewTable(); // Now lets apply the flexible map logic definition to the tokenValueTbl, ConnexRefMapManager.applyFlexMapLogicByDefinition(tokenValueTbl, 20067); // Retrieve the value for the mapped token token = "Int Bunit"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Contact"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Portfolio"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); } catch (OException ex) { if (tokenValueTbl != null) tokenValueTbl.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } tokenValueTbl.destroy(); } }

### `applyFlexMapLogicByUser`

```java
public static int applyFlexMapLogicByUser( Table token_value_tbl, int map_user_id) throws OException
```

Apply the map logic for the map_user_id specified to the token_value table. The map logic definition must be authorized. The token_value_tbl must by created using createFlexMapLogicTokenValTbl function. Use addFlexMapLogicTokenVal to add token\value pair. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- token_value_tbl -
- map_user_id -

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_ApplyFlexMapLogicByUserId

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample2 implements IScript { public void execute(IContainerContext context) throws OException { int mappedID; String mappedValue; String token; Table tokenValueTbl = null; // Add a key token and value. Multiple token/value can be added for logic match lookup try { // Create a Table that allows the specification of key tokens and values. tokenValueTbl = ConnexRefMapManager.createFlexMapLogicTokenValTbl(); // Add Key token and value ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Int Contact", "administrator"); ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Proj Index", "AAD", 1); //tokenValueTbl.viewTable(); // Now lets apply the flexible map logic definition to the tokenValueTbl, ConnexRefMapManager.applyFlexMapLogicByUser(tokenValueTbl, 20056); // Retrieve the value for the mapped token token = "Int Bunit"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Contact"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Portfolio"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); } catch (OException ex) { if (tokenValueTbl != null) tokenValueTbl.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } tokenValueTbl.destroy(); } }

### `applyFlexMapLogicByUser`

```java
public static int applyFlexMapLogicByUser( Table token_value_tbl, java.lang.String map_user_name) throws OException
```

Apply the map logic for the map_user_name specified to the token_value table. The map logic definition must be authorized. The token_value_tbl must by created using createFlexMapLogicTokenValTbl function. Use addFlexMapLogicTokenVal to add token\value pair. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- token_value_tbl -
- map_user_name -

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_ApplyFlexMapLogicByUserName

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample implements IScript { public void execute(IContainerContext context) throws OException { int mappedID; String mappedValue; String token; Table tokenValueTbl = null; // Add a key token and value. Multiple token/value can be added for logic match lookup try { // Create a Table that allows the specification of key tokens and values. tokenValueTbl = ConnexRefMapManager.createFlexMapLogicTokenValTbl(); // Add Key token and value ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Int Contact", "administrator"); ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Proj Index", "AAD", 1); //tokenValueTbl.viewTable(); // Now lets apply the flexible map logic definition to the tokenValueTbl, ConnexRefMapManager.applyFlexMapLogicByUser(tokenValueTbl, "LMEGateway"); // Retrieve the value for the mapped token token = "Int Bunit"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Contact"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Portfolio"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); } catch (OException ex) { if (tokenValueTbl != null) tokenValueTbl.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } tokenValueTbl.destroy(); } }

### `applyFlexMapLogicByDefinition`

```java
public static int applyFlexMapLogicByDefinition( Table token_value_tbl, int defn_id) throws OException
```

Apply the map logic specified by the definition id to the token_value table. The definition must be authorized. It throws an exception upon error. The token_value_tbl must by created using createFlexMapLogicTokenValTbl function. Use addFlexMapLogicTokenVal to add token\value pair. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- token_value_tbl -
- defn_id -

**Throws**
- OException

**AvsFunction:** OC_ApplyFlexMapLogicByDefnId

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample implements IScript { public void execute(IContainerContext context) throws OException { int mappedID; String mappedValue; String token; Table tokenValueTbl = null; // Add a key token and value. Multiple token/value can be added for logic match lookup try { // Create a Table that allows the specification of key tokens and values. tokenValueTbl = ConnexRefMapManager.createFlexMapLogicTokenValTbl(); // Add Key token and value ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Int Contact", "administrator"); ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Proj Index", "AAD", 1); tokenValueTbl.viewTable(); // Now lets apply the flexible map logic definition to the tokenValueTbl, ConnexRefMapManager.applyFlexMapLogicByDefinition(tokenValueTbl, 20067); // Retrieve the value for the mapped token token = "Int Bunit"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Contact"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Portfolio"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); } catch (OException ex) { if (tokenValueTbl != null) tokenValueTbl.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } tokenValueTbl.destroy(); } }

### `retrieveFlexMapLogicMappedId`

```java
public static int retrieveFlexMapLogicMappedId( Table token_value_tbl, java.lang.String token_name) throws OException
```

Retrieve the id of a mapped token (specified by the token_name) after the application of a flexible map logic by applyFlexMapLogicByDefinition , applyFlexMapLogicByUser . MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- token_value_tbl -
- token_name -

**Throws**
- OException

**AvsFunction:** OC_RetrieveFlexMapLogicMappedId

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample implements IScript { public void execute(IContainerContext context) throws OException { int mappedID; String mappedValue; String token; Table tokenValueTbl = null; // Add a key token and value. Multiple token/value can be added for logic match lookup try { // Create a Table that allows the specification of key tokens and values. tokenValueTbl = ConnexRefMapManager.createFlexMapLogicTokenValTbl(); // Add Key token and value ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Int Contact", "administrator"); ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Proj Index", "AAD", 1); tokenValueTbl.viewTable(); // Now lets apply the flexible map logic definition to the tokenValueTbl, ConnexRefMapManager.applyFlexMapLogicByDefinition(tokenValueTbl, 20067); // Retrieve the value for the mapped token token = "Int Bunit"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Contact"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Portfolio"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); } catch (OException ex) { if (tokenValueTbl != null) tokenValueTbl.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } tokenValueTbl.destroy(); } }

### `retrieveFlexMapLogicMappedValue`

```java
public static java.lang.String retrieveFlexMapLogicMappedValue( Table token_value_tbl, java.lang.String token_name) throws OException
```

Retrieve the value of a mapped token (specified by the token_name) after the application of a flexible map logic by applyFlexMapLogicByDefinition , applyFlexMapLogicByUser . MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- token_value_tbl -
- token_name -

**Throws**
- OException

**AvsFunction:** OC_RetrieveFlexMapLogicMappedValue

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample implements IScript { public void execute(IContainerContext context) throws OException { int mappedID; String mappedValue; String token; Table tokenValueTbl = null; // Add a key token and value. Multiple token/value can be added for logic match lookup try { // Create a Table that allows the specification of key tokens and values. tokenValueTbl = ConnexRefMapManager.createFlexMapLogicTokenValTbl(); // Add Key token and value ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Int Contact", "administrator"); ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Proj Index", "AAD", 1); tokenValueTbl.viewTable(); // Now lets apply the flexible map logic definition to the tokenValueTbl, ConnexRefMapManager.applyFlexMapLogicByDefinition(tokenValueTbl, 20067); // Retrieve the value for the mapped token token = "Int Bunit"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Contact"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Portfolio"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); } catch (OException ex) { if (tokenValueTbl != null) tokenValueTbl.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } tokenValueTbl.destroy(); } }

### `deleteFlexMapDefinition`

```java
public static int deleteFlexMapDefinition(int defn_id) throws OException
```

Delete the map logic definition specified. It throws an exception upon error. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- defn_id -

**Throws**
- OException

**AvsFunction:** OC_DeleteFlexMapDefinitionById

**Example:** import com.olf.openjvs.*; public class DeleteFlexMapLogicByDefnId implements IScript { public void execute(IContainerContext context) throws OException { // Delete a flexible map logic definition specified by definition name. try { ConnexRefMapManager.deleteFlexMapDefinition(20002); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } } }

### `exportFlexMapLogicDefinition`

```java
public static int exportFlexMapLogicDefinition(java.lang.String export_filename, int defn_id) throws OException
```

Export the map logic definition to a csv file. It throws an exception upon error. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- export_filename -
- defn_id -

**Throws**
- OException

**AvsFunction:** OC_ExportFlexMapLogicDefinitionById

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample3 implements IScript { public void execute(IContainerContext context) throws OException { try { // Export the definition specified by the definition id ConnexRefMapManager.exportFlexMapLogicDefinition( "C:\\EndurFindur\\Root\\mainline\\userdir\\trader1\\lme_logic2_20067.csv", 20067); // Export the definition specified by the definition name ConnexRefMapManager.exportFlexMapLogicDefinition( "C:\\EndurFindur\\Root\\mainline\\userdir\\trader1\\lme_logic2_name.csv", "lme_logic2"); // Export the definition specified by the definition name ConnexRefMapManager.exportFlexMapLogicDefinition( "C:\\EndurFindur\\Root\\mainline\\userdir\\trader1\\lme_logic_gtway.csv", "lme_logic", "LMEGateway"); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } } }

### `importFlexMapLogicDefinition`

```java
public static int importFlexMapLogicDefinition(java.lang.String import_filename) throws OException
```

Import the map logic definition from the csv file specified. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- import_filename -

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_ImportFlexMapLogicDefinition

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample3 implements IScript { public void execute(IContainerContext context) throws OException { try { //Export definition ConnexRefMapManager.exportFlexMapLogicDefinition("C:\\EndurFindur\\Root\\mainline\\userdir\\trader1\\lme_logic2_name.csv","lme_logic2"); //Open the csv file and rename the definition name before import //Import the definition from the file specified ConnexRefMapManager.importFlexMapLogicDefinition("C:\\EndurFindur\\Root\\mainline\\userdir\\trader1\\lme_logic2_name.csv"); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } } }

### `insertFlexMapLogicData`

```java
public static int insertFlexMapLogicData( Table token_value_tbl, int defn_id) throws OException
```

Insert a map logic data row to the specified definition. The token_value_tbl must by created using createFlexMapLogicDataTbl function. Use addFlexMapLogicData to add value. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- token_value_tbl -
- defn_id -

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_InsertFlexMapLogicDataById

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample implements IScript { public void execute(IContainerContext context) throws OException { Table dataTbl = null; try { // Create a Table that allows the specification of tokens and values. dataTbl = ConnexRefMapManager.createFlexMapLogicDataTbl(); // Add token, value, token type (1=key, 2=mapped) and map type (optional: default to 0 for tradebuilder) ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Contact", "administrator", 1); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Proj Index", "AAD", 1); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Exchange", "IPE", 1, 20002); // auxData ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Bunit", "CORP TREASURY", 2); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Contact", "trader1", 2); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Portfolio", "Investments", 2); //dataTbl.viewTable(); // Insert the data to the definition name specified, ConnexRefMapManager.insertFlexMapLogicData(dataTbl, "lme_logic3"); // Insert the data to the definition id specified, ConnexRefMapManager.insertFlexMapLogicData(dataTbl, 20067); } catch (OException ex) { if (dataTbl != null) dataTbl.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } dataTbl.destroy(); } }

### `addFlexMapLogicTokenVal`

```java
public static int addFlexMapLogicTokenVal( Table token_value_tbl, java.lang.String token_name, java.lang.String value) throws OException
```

Add a token\value row to the token_value_tbl. Use createFlexMapLogicTokenValTbl to create the token_value_tbl. An exception is throwned if an error occurred. Restricted to tradebuilder tokens only MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- token_value_tbl - A valid table created from createFlexMapLogicTokenValTbl
- token_name - The token name eg Proj Index
- value - The token value

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_AddFlexMapLogicTokenVal

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample implements IScript { public void execute(IContainerContext context) throws OException { int mappedID; String mappedValue; String token; Table tokenValueTbl = null; // Add a key token and value. Multiple token/value can be added for logic match lookup try { // Create a Table that allows the specification of key tokens and values. tokenValueTbl = ConnexRefMapManager.createFlexMapLogicTokenValTbl(); // Add Key token and value ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Int Contact", "administrator"); ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Proj Index", "AAD", 1); tokenValueTbl.viewTable(); // Now lets apply the flexible map logic definition to the tokenValueTbl, ConnexRefMapManager.applyFlexMapLogicByDefinition(tokenValueTbl, 20067); // Retrieve the value for the mapped token token = "Int Bunit"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Contact"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Portfolio"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); } catch (OException ex) { if (tokenValueTbl != null) tokenValueTbl.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } tokenValueTbl.destroy(); } }

### `addFlexMapLogicTokenVal`

```java
public static int addFlexMapLogicTokenVal( Table token_value_tbl, java.lang.String token_name, java.lang.String value, int side) throws OException
```

Add a token\value row to the token_value_tbl. Use createFlexMapLogicTokenValTbl to create the token_value_tbl. An exception is throwned if an error occurred. Restricted to tradebuilder tokens only MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- token_value_tbl - A valid table created from createFlexMapLogicTokenValTbl
- token_name - The token name eg Proj Index
- value - The token value
- side - Default value set to 0

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_AddFlexMapLogicTokenVal

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample implements IScript { public void execute(IContainerContext context) throws OException { int mappedID; String mappedValue; String token; Table tokenValueTbl = null; // Add a key token and value. Multiple token/value can be added for logic match lookup try { // Create a Table that allows the specification of key tokens and values. tokenValueTbl = ConnexRefMapManager.createFlexMapLogicTokenValTbl(); // Add Key token and value ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Int Contact", "administrator"); ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Proj Index", "AAD", 1); tokenValueTbl.viewTable(); // Now lets apply the flexible map logic definition to the tokenValueTbl, ConnexRefMapManager.applyFlexMapLogicByDefinition(tokenValueTbl, 20067); // Retrieve the value for the mapped token token = "Int Bunit"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Contact"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Portfolio"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); } catch (OException ex) { if (tokenValueTbl != null) tokenValueTbl.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } tokenValueTbl.destroy(); } }

### `applyFlexMapLogicByDefinition`

```java
public static int applyFlexMapLogicByDefinition( Table token_value_tbl, java.lang.String defn_name) throws OException
```

Apply the map logic specified by the definition name to the token_value table. The definition must be authorized. It throws an exception upon error. The token_value_tbl must by created using createFlexMapLogicTokenValTbl function. Use addFlexMapLogicTokenVal to add token\value pair. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- token_value_tbl - A valid table created from createFlexMapLogicTokenValTbl
- defn_name - The map logic definition name

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_ApplyFlexMapLogicByDefnName

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample implements IScript { public void execute(IContainerContext context) throws OException { int mappedID; String mappedValue; String token; Table tokenValueTbl = null; // Add a key token and value. Multiple token/value can be added for logic match lookup try { // Create a Table that allows the specification of key tokens and values. tokenValueTbl = ConnexRefMapManager.createFlexMapLogicTokenValTbl(); // Add Key token and value ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Int Contact", "administrator"); ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Proj Index", "AAD", 1); tokenValueTbl.viewTable(); // Now lets apply the flexible map logic definition to the tokenValueTbl, ConnexRefMapManager.applyFlexMapLogicByDefinition(tokenValueTbl, "lme_logic2"); // Retrieve the value for the mapped token token = "Int Bunit"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Contact"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Portfolio"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); } catch (OException ex) { if (tokenValueTbl != null) tokenValueTbl.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } tokenValueTbl.destroy(); } }

### `applyFlexMapLogicByDefinition`

```java
public static int applyFlexMapLogicByDefinition( Table token_value_tbl, java.lang.String defn_name, java.lang.String map_user_name) throws OException
```

Apply the map logic specified by the definition name to the token_value table. The definition must be authorized. It throws an exception upon error. The token_value_tbl must by created using createFlexMapLogicTokenValTbl function. Use addFlexMapLogicTokenVal to add token\value pair. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- token_value_tbl - A valid table created from createFlexMapLogicTokenValTbl
- defn_name - The map logic definition name
- map_user_name - The map user name eg ICEGateway

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_ApplyFlexMapLogicByDefnName

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample implements IScript { public void execute(IContainerContext context) throws OException { int mappedID; String mappedValue; String token; Table tokenValueTbl = null; // Add a key token and value. Multiple token/value can be added for logic match lookup try { // Create a Table that allows the specification of key tokens and values. tokenValueTbl = ConnexRefMapManager.createFlexMapLogicTokenValTbl(); // Add Key token and value ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Int Contact", "administrator"); ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Proj Index", "AAD", 1); tokenValueTbl.viewTable(); // Now lets apply the flexible map logic definition to the tokenValueTbl, ConnexRefMapManager.applyFlexMapLogicByDefinition(tokenValueTbl, "lme_logic2", "LMEGateway"); // Retrieve the value for the mapped token token = "Int Bunit"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Contact"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Portfolio"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); } catch (OException ex) { if (tokenValueTbl != null) tokenValueTbl.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } tokenValueTbl.destroy(); } }

### `retrieveFlexMapLogicByDefinition`

```java
public static Table retrieveFlexMapLogicByDefinition(java.lang.String defn_name) throws OException
```

Retrieve a table containing the cached flexible map logic data for the specified definition. The definition must be authorized. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- defn_name - The map logic definition name

**Returns:** Return a table on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_RetrieveFlexMapLogicByDefnName

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample3 implements IScript { public void execute(IContainerContext context) throws OException { Table tbl; Table tbl2; Table tbl3; try { //Retrieve definition by name qualified by gateway name tbl = ConnexRefMapManager.retrieveFlexMapLogicByDefinition("dfd", "JBroker"); tbl.viewTable(); //Retrieve definition by id tbl2 = ConnexRefMapManager.retrieveFlexMapLogicByDefinition(20067); tbl2.viewTable(); //Retrieve definition by name tbl3 = ConnexRefMapManager.retrieveFlexMapLogicByDefinition("dfd"); tbl3.viewTable(); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } } }

### `retrieveFlexMapLogicByDefinition`

```java
public static Table retrieveFlexMapLogicByDefinition(java.lang.String defn_name, java.lang.String map_user_name) throws OException
```

Retrieve a table containing the cached flexible map logic data for the specified definition. The definition must be authorized. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- defn_name - The map logic definition name
- map_user_name - The map user name eg ICEGateway.

**Returns:** Return a table on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_RetrieveFlexMapLogicByDefnName

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample3 implements IScript { public void execute(IContainerContext context) throws OException { Table tbl; Table tbl2; Table tbl3; try { //Retrieve definition by name qualified by gateway name tbl = ConnexRefMapManager.retrieveFlexMapLogicByDefinition("dfd", "JBroker"); tbl.viewTable(); //Retrieve definition by id tbl2 = ConnexRefMapManager.retrieveFlexMapLogicByDefinition(20067); tbl2.viewTable(); //Retrieve definition by name tbl3 = ConnexRefMapManager.retrieveFlexMapLogicByDefinition("dfd"); tbl3.viewTable(); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } } }

### `deleteFlexMapDefinition`

```java
public static int deleteFlexMapDefinition(java.lang.String defn_name) throws OException
```

Delete the map logic definition specified. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- defn_name - The map logic definition name

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_DeleteFlexMapDefinitionByName

**Example:** import com.olf.openjvs.*; public class DeleteFlexMapLogicByDefnName implements IScript { public void execute(IContainerContext context) throws OException { // Delete a flexible map logic definition specified by definition name. try { ConnexRefMapManager.deleteFlexMapDefinition("test2"); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } } }

### `deleteFlexMapDefinition`

```java
public static int deleteFlexMapDefinition(java.lang.String defn_name, java.lang.String map_user_name) throws OException
```

Delete the map logic definition specified. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- defn_name - The map logic definition name
- map_user_name - The map user name eg ICEGateway

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_DeleteFlexMapDefinitionByName

**Example:** import com.olf.openjvs.*; public class DeleteFlexMapLogicByDefnName implements IScript { public void execute(IContainerContext context) throws OException { // Delete a flexible map logic definition specified by definition name and map user. try { ConnexRefMapManager.deleteFlexMapDefinition("test2", "EEXGateway"); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } } }

### `exportFlexMapLogicDefinition`

```java
public static int exportFlexMapLogicDefinition(java.lang.String export_filename, java.lang.String defn_name) throws OException
```

Export the map logic definition to a csv file. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- export_filename - The export filename
- defn_name - The map logic definitin name

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_ExportFlexMapLogicDefinitionByName

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample3 implements IScript { public void execute(IContainerContext context) throws OException { try { // Export the definition specified by the definition id ConnexRefMapManager.exportFlexMapLogicDefinition( "C:\\EndurFindur\\Root\\mainline\\userdir\\trader1\\lme_logic2_20067.csv", 20067); // Export the definition specified by the definition name ConnexRefMapManager.exportFlexMapLogicDefinition( "C:\\EndurFindur\\Root\\mainline\\userdir\\trader1\\lme_logic2_name.csv", "lme_logic2"); // Export the definition specified by the definition name ConnexRefMapManager.exportFlexMapLogicDefinition( "C:\\EndurFindur\\Root\\mainline\\userdir\\trader1\\lme_logic_gtway.csv", "lme_logic", "LMEGateway"); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } } }

### `exportFlexMapLogicDefinition`

```java
public static int exportFlexMapLogicDefinition(java.lang.String export_filename, java.lang.String defn_name, java.lang.String map_user_name) throws OException
```

Export the map logic definition to a csv file. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- export_filename - The export filename
- defn_name - The map logic definitin name
- map_user_name - The map user name eg ICEGateway

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_ExportFlexMapLogicDefinitionByName

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample3 implements IScript { public void execute(IContainerContext context) throws OException { try { // Export the definition specified by the definition id ConnexRefMapManager.exportFlexMapLogicDefinition( "C:\\EndurFindur\\Root\\mainline\\userdir\\trader1\\lme_logic2_20067.csv", 20067); // Export the definition specified by the definition name ConnexRefMapManager.exportFlexMapLogicDefinition( "C:\\EndurFindur\\Root\\mainline\\userdir\\trader1\\lme_logic2_name.csv", "lme_logic2"); // Export the definition specified by the definition name ConnexRefMapManager.exportFlexMapLogicDefinition( "C:\\EndurFindur\\Root\\mainline\\userdir\\trader1\\lme_logic_gtway.csv", "lme_logic", "LMEGateway"); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } } }

### `insertFlexMapLogicData`

```java
public static int insertFlexMapLogicData( Table token_value_tbl, java.lang.String defn_name) throws OException
```

Insert a map logic data row to the specified definition. The token_value_tbl must by created using createFlexMapLogicDataTbl function. Use addFlexMapLogicData to add value. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- token_value_tbl - A valid table created from createFlexMapLogicDataTbl
- defn_name - The map logic definition name

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_InsertFlexMapLogicDataByName

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample implements IScript { public void execute(IContainerContext context) throws OException { Table dataTbl = null; try { // Create a Table that allows the specification of tokens and values. dataTbl = ConnexRefMapManager.createFlexMapLogicDataTbl(); // Add token, value, token type (1=key, 2=mapped) and map type (optional: default to 0 for tradebuilder) ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Contact", "administrator", 1); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Proj Index", "AAD", 1); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Exchange", "IPE", 1, 20002); // auxData ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Bunit", "CORP TREASURY", 2); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Contact", "trader1", 2); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Portfolio", "Investments", 2); //dataTbl.viewTable(); // Insert the data to the definition name specified, ConnexRefMapManager.insertFlexMapLogicData(dataTbl, "lme_logic3"); // Insert the data to the definition id specified, ConnexRefMapManager.insertFlexMapLogicData(dataTbl, 20067); } catch (OException ex) { if (dataTbl != null) dataTbl.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } dataTbl.destroy(); } }

### `insertFlexMapLogicData`

```java
public static int insertFlexMapLogicData( Table token_value_tbl, java.lang.String defn_name, java.lang.String map_user_name) throws OException
```

Insert a map logic data row to the specified definition. The token_value_tbl must by created using createFlexMapLogicDataTbl function. Use addFlexMapLogicData to add value. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- token_value_tbl - A valid table created from createFlexMapLogicDataTbl
- defn_name - The map logic definition name
- map_user_name - The map user name eg ICEGateway

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_InsertFlexMapLogicDataByName

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample implements IScript { public void execute(IContainerContext context) throws OException { Table dataTbl = null; try { // Create a Table that allows the specification of tokens and values. dataTbl = ConnexRefMapManager.createFlexMapLogicDataTbl(); // Add token, value, token type (1=key, 2=mapped) and map type (optional: default to 0 for tradebuilder) ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Contact", "administrator", 1); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Proj Index", "AAD", 1); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Exchange", "IPE", 1, 20002); // auxData ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Bunit", "CORP TREASURY", 2); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Contact", "trader1", 2); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Portfolio", "Investments", 2); //dataTbl.viewTable(); // Insert the data to the specified definition by name qualified by gateway, ConnexRefMapManager.insertFlexMapLogicData(dataTbl, "lme_logic3", "LMEGateway"); // Insert the data to the definition id specified, ConnexRefMapManager.insertFlexMapLogicData(dataTbl, 20067); } catch (OException ex) { if (dataTbl != null) dataTbl.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } dataTbl.destroy(); } }

### `createFlexMapLogicDataTbl`

```java
public static Table createFlexMapLogicDataTbl() throws OException
```

Create a table that has a particular structure to be utilized by other Connex Flexible Map Logic JVS functions for data insertion, specifically addFlexMapLogicData and insertFlexMapLogicData . MINIMUM_SYSTEM_VERSION: V11

**Returns:** A table on success and NULL on failure

**Throws**
- OException

**AvsFunction:** OC_CreateFlexMapLogicDataTbl

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample implements IScript { public void execute(IContainerContext context) throws OException { Table dataTbl = null; try { // Create a Table that allows the specification of tokens and values. dataTbl = ConnexRefMapManager.createFlexMapLogicDataTbl(); // Add token, value, token type (1=key, 2=mapped) and map type (optional: default to 0 for tradebuilder) ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Contact", "administrator", 1); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Proj Index", "AAD", 1); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Exchange", "IPE", 1, 20002); // auxData ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Bunit", "CORP TREASURY", 2); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Contact", "trader1", 2); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Portfolio", "Investments", 2); //dataTbl.viewTable(); // Insert the data to the definition name specified, ConnexRefMapManager.insertFlexMapLogicData(dataTbl, "lme_logic3"); // Insert the data to the definition id specified, ConnexRefMapManager.insertFlexMapLogicData(dataTbl, 20067); } catch (OException ex) { if (dataTbl != null) dataTbl.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } dataTbl.destroy(); } }

### `addFlexMapLogicData`

```java
public static int addFlexMapLogicData( Table data_tbl, java.lang.String token_name, java.lang.String ref_value, int key_map) throws OException
```

Add map logic data to the table MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- data_tbl - A valid table created by createFlexMapLogicDataTbl
- token_name - The token name eg Int Contact
- ref_value - The value for the token
- key_map - Whether the token is a key token (1) or a mapped token (2)

**Returns:** Returns OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_AddFlexMapLogicData

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample implements IScript { public void execute(IContainerContext context) throws OException { Table dataTbl = null; try { // Create a Table that allows the specification of tokens and values. dataTbl = ConnexRefMapManager.createFlexMapLogicDataTbl(); // Add token, value, token type (1=key, 2=mapped) and map type (optional: default to 0 for tradebuilder) ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Contact", "administrator", 1); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Proj Index", "AAD", 1); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Exchange", "IPE", 1, 20002); // auxData ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Bunit", "CORP TREASURY", 2); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Contact", "trader1", 2); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Portfolio", "Investments", 2); //dataTbl.viewTable(); // Insert the data to the definition name specified, ConnexRefMapManager.insertFlexMapLogicData(dataTbl, "lme_logic3"); // Insert the data to the definition id specified, ConnexRefMapManager.insertFlexMapLogicData(dataTbl, 20067); } catch (OException ex) { if (dataTbl != null) dataTbl.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } dataTbl.destroy(); } }

### `addFlexMapLogicData`

```java
public static int addFlexMapLogicData( Table data_tbl, java.lang.String token_name, java.lang.String ref_value, int key_map, int map_type_id) throws OException
```

Add map logic data to the table MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- data_tbl - A valid table created by createFlexMapLogicDataTbl
- token_name - The token name eg Int Contact
- ref_value - The value for the token
- key_map - Whether the token is a key token (1) or a mapped token (2)
- map_type_id - The map type id. Default value is set to 0 ie tradebuilder

**Returns:** Returns OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_AddFlexMapLogicData

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample implements IScript { public void execute(IContainerContext context) throws OException { Table dataTbl = null; try { // Create a Table that allows the specification of tokens and values. dataTbl = ConnexRefMapManager.createFlexMapLogicDataTbl(); // Add token, value, token type (1=key, 2=mapped) and map type (optional: default to 0 for tradebuilder) ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Contact", "administrator", 1); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Proj Index", "AAD", 1); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Exchange", "IPE", 1, 20002); // auxData ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Bunit", "CORP TREASURY", 2); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Contact", "trader1", 2); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Portfolio", "Investments", 2); //dataTbl.viewTable(); // Insert the data to the definition name specified, ConnexRefMapManager.insertFlexMapLogicData(dataTbl, "lme_logic3"); // Insert the data to the definition id specified, ConnexRefMapManager.insertFlexMapLogicData(dataTbl, 20067); } catch (OException ex) { if (dataTbl != null) dataTbl.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } dataTbl.destroy(); } }

### `oCRetrieveMappedValue`

```java
public static java.lang.String oCRetrieveMappedValue( Table TokenValueTbl, java.lang.String TokenName, int int_ref_id) throws OException
```

After maps have been applied, retrieve back a new (mapped) value for the originally specified reference id. Prerequisites: The Token Table must have been utilized in a call to the applyReferenceMapDefinition function. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- TokenValueTbl - a table pointer to a table created by the createTokenValueTbl function with rows added by calls to the addTokenVal function and with mapped values from a call to the applyReferenceMapDefinition function.
- TokenName - The name of a Tag Value that can be used to locate a mapping record.eg "Int Portfolio"
- int_ref_id - The reference id to be mapped

**Returns:** Returns the mapped value on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OCRetrieveMappedValueFromId

**Example:** package com.customer.cxsample; // import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMRetrieveMappedValue implements IScript { public void execute(IContainerContext context) throws OException { int mappedID; String mappedValue; Table mapDefnTbl = null; Table tokenValueTbl = null; try { // Retrieve definition for the specified map user and map type mapDefnTbl = ConnexRefMapManager .retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // Mapping Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_ID_TO_VAL, // Mapping Method -1, // Map User Id "LMEGateway", // Map User Name -1, // Map Type Id "tb:tradeBuilder" // Map Type Name ); mapDefnTbl.viewTableForDebugging(); // Create a Table that allows the specification of a Token and In // Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens // can be added to provide a // more efficient way of mapping. The mapping method specified in // the definition retrieval // must be considered when providing the value or id to be mapped. ConnexRefMapManager.addTokenVal(tokenValueTbl, "tb:templateReference", // TokenName "", // ValueToBeMapped 10// IDToBeMapped ); ConnexRefMapManager.addTokenVal(tokenValueTbl, "Int Portfolio", // TokenName "", // ValueToBeMapped 20002// IDToBeMapped ); // Now lets apply the map given the tokenValueTbl, ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl); tokenValueTbl.viewTableForDebugging(); mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "tb:templateReference", null, "AA-17Feb10"); OConsole.oprint("\noCRetrieveMappedValue(tokenValueTbl, \"tb:templateReference\", null, \"AA-17Feb10\"): " + mappedValue); mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "tb:templateReference", 10); OConsole.oprint("\noCRetrieveMappedValue(tokenValueTbl, \"tb:templateReference\", 10): " + mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "tb:templateReference", null, "AA-17Feb10"); OConsole.oprint("\noCRetrieveMappedID(tokenValueTbl, \"tb:templateReference\", null, \"AA-17Feb10\"): " + mappedID); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "tb:templateReference", 10); OConsole.oprint("\noCRetrieveMappedID(tokenValueTbl, \"tb:templateReference\", 10): " + mappedID); } catch (OException ex) { OConsole.oprint(ex.getMessage()); if (mapDefnTbl != null) mapDefnTbl.destroy(); if (tokenValueTbl != null) tokenValueTbl.destroy(); Util.exitFail(); } if (mapDefnTbl != null) mapDefnTbl.destroy(); if (tokenValueTbl != null) tokenValueTbl.destroy(); Util.exitSucceed(); } }

### `oCRetrieveMappedID`

```java
public static int oCRetrieveMappedID( Table TokenValueTbl, java.lang.String TokenName, int int_ref_id) throws OException
```

After maps have been applied, retrieve back a new (mapped) id for the originally specified reference id. Prerequisites: The Token Table must have been utilized in a call to the applyReferenceMapDefinition function. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- TokenValueTbl - a table pointer to a table created by the createTokenValueTbl function with rows added by calls to the addTokenVal function and with mapped values from a call to the applyReferenceMapDefinition function.
- TokenName - The name of a Tag Value that can be used to locate a mapping record eg "Int Porfolio"
- int_ref_id - The reference id to be mapped

**Returns:** Return the mapped id on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OCRetrieveMappedIdFromId

**Example:** package com.customer.cxsample; // import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMRetrieveMappedValue implements IScript { public void execute(IContainerContext context) throws OException { int mappedID; String mappedValue; Table mapDefnTbl = null; Table tokenValueTbl = null; try { // Retrieve definition for the specified map user and map type mapDefnTbl = ConnexRefMapManager .retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // Mapping Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_ID_TO_VAL, // Mapping Method -1, // Map User Id "LMEGateway", // Map User Name -1, // Map Type Id "tb:tradeBuilder" // Map Type Name ); mapDefnTbl.viewTableForDebugging(); // Create a Table that allows the specification of a Token and In // Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens // can be added to provide a // more efficient way of mapping. The mapping method specified in // the definition retrieval // must be considered when providing the value or id to be mapped. ConnexRefMapManager.addTokenVal(tokenValueTbl, "tb:templateReference", // TokenName "", // ValueToBeMapped 10// IDToBeMapped ); ConnexRefMapManager.addTokenVal(tokenValueTbl, "Int Portfolio", // TokenName "", // ValueToBeMapped 20002// IDToBeMapped ); // Now lets apply the map given the tokenValueTbl, ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl); tokenValueTbl.viewTableForDebugging(); mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "tb:templateReference", null, "AA-17Feb10"); OConsole.oprint("\noCRetrieveMappedValue(tokenValueTbl, \"tb:templateReference\", null, \"AA-17Feb10\"): " + mappedValue); mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "tb:templateReference", 10); OConsole.oprint("\noCRetrieveMappedValue(tokenValueTbl, \"tb:templateReference\", 10): " + mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "tb:templateReference", null, "AA-17Feb10"); OConsole.oprint("\noCRetrieveMappedID(tokenValueTbl, \"tb:templateReference\", null, \"AA-17Feb10\"): " + mappedID); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "tb:templateReference", 10); OConsole.oprint("\noCRetrieveMappedID(tokenValueTbl, \"tb:templateReference\", 10): " + mappedID); } catch (OException ex) { OConsole.oprint(ex.getMessage()); if (mapDefnTbl != null) mapDefnTbl.destroy(); if (tokenValueTbl != null) tokenValueTbl.destroy(); Util.exitFail(); } if (mapDefnTbl != null) mapDefnTbl.destroy(); if (tokenValueTbl != null) tokenValueTbl.destroy(); Util.exitSucceed(); } }

### `createCustomMapTypeTokensTable`

```java
public static Table createCustomMapTypeTokensTable() throws OException
```

Create a table that has a particular structure to be utilized by other Connex JVS functions for data insertion, specifically addCustomMapTypeToken and importCustomReferenceMapType MINIMUM_SYSTEM_VERSION: V11

**Returns:** A table on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_CreateCustomMapTypeTokensTable

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMAddData implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub Table intRefTbl = null; Table mapTypeTokenTbl = null; int custom_int_ref_type_id; try { // Create custom internal reference: TestIntRef which has 3 rows intRefTbl = ConnexRefMapManager.createCustomIntRefTypeDataTable(); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 1, "one"); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 2, "two"); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 3, "three"); custom_int_ref_type_id = ConnexRefMapManager.importCustomInternalRefTable("TestIntRef", intRefTbl); // Create custom map type: TestMapType which has 2 tokens: // Token1 using the newly created custom internal reference // Token2 using the system table PARTY_TABLE mapTypeTokenTbl = ConnexRefMapManager.createCustomMapTypeTokensTable(); ConnexRefMapManager.addCustomMapTypeTokenWithCustomIntRefType(mapTypeTokenTbl, 100, "Token1", custom_int_ref_type_id); ConnexRefMapManager.addCustomMapTypeToken(mapTypeTokenTbl, 101, "Token2", SHM_USR_TABLES_ENUM.PARTY_TABLE.toInt()); ConnexRefMapManager.importCustomReferenceMapType("TestMapType", mapTypeTokenTbl); } catch (OException ex) { OConsole.oprint(ex.getMessage()); if (intRefTbl != null) intRefTbl.destroy(); if (mapTypeTokenTbl != null) mapTypeTokenTbl.destroy(); Util.exitFail(); } if (intRefTbl != null) intRefTbl.destroy(); if (mapTypeTokenTbl != null) mapTypeTokenTbl.destroy(); Util.exitSucceed(); } }

### `addCustomMapTypeToken`

```java
public static int addCustomMapTypeToken( Table tokens_table, int token_id, java.lang.String token_name, int int_ref_type_id_enum) throws OException
```

Add the token_id, token_name and internal reference table id to the table. The table should be created using createCustomMapTypeTokensTable MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- tokens_table - A valid table where the token_id, token_name and internal reference table id is to be inserted
- token_id - The token_id
- token_name - The token name
- int_ref_type_id_enum - The internal reference table enum

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_AddCustomMapTypeToken

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMAddData implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub Table intRefTbl = null; Table mapTypeTokenTbl = null; int custom_int_ref_type_id; try { // Create custom internal reference: TestIntRef which has 3 rows intRefTbl = ConnexRefMapManager.createCustomIntRefTypeDataTable(); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 1, "one"); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 2, "two"); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 3, "three"); custom_int_ref_type_id = ConnexRefMapManager.importCustomInternalRefTable("TestIntRef", intRefTbl); // Create custom map type: TestMapType which has 2 tokens: // Token1 using the newly created custom internal reference // Token2 using the system table PARTY_TABLE mapTypeTokenTbl = ConnexRefMapManager.createCustomMapTypeTokensTable(); ConnexRefMapManager.addCustomMapTypeTokenWithCustomIntRefType(mapTypeTokenTbl, 100, "Token1", custom_int_ref_type_id); ConnexRefMapManager.addCustomMapTypeToken(mapTypeTokenTbl, 101, "Token2", SHM_USR_TABLES_ENUM.PARTY_TABLE.toInt()); ConnexRefMapManager.importCustomReferenceMapType("TestMapType", mapTypeTokenTbl); } catch (OException ex) { OConsole.oprint(ex.getMessage()); if (intRefTbl != null) intRefTbl.destroy(); if (mapTypeTokenTbl != null) mapTypeTokenTbl.destroy(); Util.exitFail(); } if (intRefTbl != null) intRefTbl.destroy(); if (mapTypeTokenTbl != null) mapTypeTokenTbl.destroy(); Util.exitSucceed(); } }

### `addCustomMapTypeTokenWithCustomIntRefType`

```java
public static int addCustomMapTypeTokenWithCustomIntRefType( Table tokens_table, int token_id, java.lang.String token_name, int custom_int_ref_type_id) throws OException
```

Add a token_id, token_value and custom internal reference table id to the table. Use createCustomMapTypeTokensTable to create the table. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- tokens_table - A valie table where the token_id, token_value and custom internal reference table id is to be inserted into
- token_id - The token id
- token_name - The token name
- custom_int_ref_type_id - The custom internal reference table id

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_AddCustomMapTypeTokenWithCustomIntRefType

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMAddData implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub Table intRefTbl = null; Table mapTypeTokenTbl = null; int custom_int_ref_type_id; try { // Create custom internal reference: TestIntRef which has 3 rows intRefTbl = ConnexRefMapManager.createCustomIntRefTypeDataTable(); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 1, "one"); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 2, "two"); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 3, "three"); custom_int_ref_type_id = ConnexRefMapManager.importCustomInternalRefTable("TestIntRef", intRefTbl); // Create custom map type: TestMapType which has 2 tokens: // Token1 using the newly created custom internal reference // Token2 using the system table PARTY_TABLE mapTypeTokenTbl = ConnexRefMapManager.createCustomMapTypeTokensTable(); ConnexRefMapManager.addCustomMapTypeTokenWithCustomIntRefType(mapTypeTokenTbl, 100, "Token1", custom_int_ref_type_id); ConnexRefMapManager.addCustomMapTypeToken(mapTypeTokenTbl, 101, "Token2", SHM_USR_TABLES_ENUM.PARTY_TABLE.toInt()); ConnexRefMapManager.importCustomReferenceMapType("TestMapType", mapTypeTokenTbl); } catch (OException ex) { OConsole.oprint(ex.getMessage()); if (intRefTbl != null) intRefTbl.destroy(); if (mapTypeTokenTbl != null) mapTypeTokenTbl.destroy(); Util.exitFail(); } if (intRefTbl != null) intRefTbl.destroy(); if (mapTypeTokenTbl != null) mapTypeTokenTbl.destroy(); Util.exitSucceed(); } }

### `importCustomReferenceMapType`

```java
public static int importCustomReferenceMapType(int map_type_id, Table map_type_tokens_tbl) throws OException
```

Update the map_type withthe map_type_token table specified. Update is not allowed if any of the map_type's tokens is used in either Reference Data Mapping or Flex Map Mapping. Use createCustomMapTypeTokensTable and addCustomMapTypeToken or addCustomMapTypeTokenWithCustomIntRefType to build the map_type_token table. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- map_type_id - A valid custom map type id
- map_type_tokens_tbl - A valid table containing the data to use for creating/updating the map type

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_ImportCustomReferenceMapTypeById

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMAddData implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub Table intRefTbl = null; Table mapTypeTokenTbl = null; int custom_int_ref_type_id; try { // Update custom internal reference id: 20020 intRefTbl = ConnexRefMapManager.createCustomIntRefTypeDataTable(); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 1, "one"); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 2, "two"); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 3, "three"); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 4, "four"); custom_int_ref_type_id = ConnexRefMapManager.importCustomInternalRefTable(20020, intRefTbl); // Update custom map type: 20004 with tokens: // Token1 using the newly created custom internal reference // Token2 using the system table PARTY_TABLE mapTypeTokenTbl = ConnexRefMapManager.createCustomMapTypeTokensTable(); ConnexRefMapManager.addCustomMapTypeTokenWithCustomIntRefType(mapTypeTokenTbl, 100, "Token1", custom_int_ref_type_id); ConnexRefMapManager.addCustomMapTypeToken(mapTypeTokenTbl, 101, "Token3", SHM_USR_TABLES_ENUM.PARTY_TABLE.toInt()); ConnexRefMapManager.importCustomReferenceMapType(20004, mapTypeTokenTbl); } catch (OException ex) { OConsole.oprint(ex.getMessage()); if (intRefTbl != null) intRefTbl.destroy(); if (mapTypeTokenTbl != null) mapTypeTokenTbl.destroy(); Util.exitFail(); } if (intRefTbl != null) intRefTbl.destroy(); if (mapTypeTokenTbl != null) mapTypeTokenTbl.destroy(); Util.exitSucceed(); } }

### `importCustomReferenceMapType`

```java
public static int importCustomReferenceMapType(java.lang.String map_type_name, Table map_type_tokens_tbl) throws OException
```

Update the map_type with the map_type_token table specified. If the map type name already exist then the map type is updated otherwise a new map type is created. Update is not allowed if any of the map_type's tokens is used in either Reference Data Mapping or Flex Map Mapping. Use createCustomMapTypeTokensTable and addCustomMapTypeToken or addCustomMapTypeTokenWithCustomIntRefType to build the map_type_token table. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- map_type_name - The custom map type name
- map_type_tokens_tbl - A valid table containing the data to use for creating/updating the map type

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_ImportCustomReferenceMapTypeByName

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMAddData implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub Table intRefTbl = null; Table mapTypeTokenTbl = null; int custom_int_ref_type_id; try { // Create custom internal reference: TestIntRef which has 3 rows intRefTbl = ConnexRefMapManager.createCustomIntRefTypeDataTable(); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 1, "one"); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 2, "two"); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 3, "three"); custom_int_ref_type_id = ConnexRefMapManager.importCustomInternalRefTable("TestIntRef", intRefTbl); // Create custom map type: TestMapType which has 2 tokens: // Token1 using the newly created custom internal reference // Token2 using the system table PARTY_TABLE mapTypeTokenTbl = ConnexRefMapManager.createCustomMapTypeTokensTable(); ConnexRefMapManager.addCustomMapTypeTokenWithCustomIntRefType(mapTypeTokenTbl, 100, "Token1", custom_int_ref_type_id); ConnexRefMapManager.addCustomMapTypeToken(mapTypeTokenTbl, 101, "Token2", SHM_USR_TABLES_ENUM.PARTY_TABLE.toInt()); ConnexRefMapManager.importCustomReferenceMapType("TestMapType", mapTypeTokenTbl); } catch (OException ex) { OConsole.oprint(ex.getMessage()); if (intRefTbl != null) intRefTbl.destroy(); if (mapTypeTokenTbl != null) mapTypeTokenTbl.destroy(); Util.exitFail(); } if (intRefTbl != null) intRefTbl.destroy(); if (mapTypeTokenTbl != null) mapTypeTokenTbl.destroy(); Util.exitSucceed(); } }

### `exportCustomReferenceMapType`

```java
public static int exportCustomReferenceMapType(int map_type_id, Table return_table) throws OException
```

Fill the return_table with the data of the map_type_id specified. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- map_type_id - A valid custom map type id
- return_table - A valid table

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_ExportCustomReferenceMapTypeById

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMTest_1 implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table mapTypeTokenTbl_1 = null; Table mapTypeTokenTbl_2 = null; Table tokenTbl = null; try { // Export map type using id mapTypeTokenTbl_1 = Table.tableNew(""); ConnexRefMapManager.exportCustomReferenceMapType(20004, mapTypeTokenTbl_1); mapTypeTokenTbl_1.viewTableForDebugging(); // Export map type using name mapTypeTokenTbl_2 = Table.tableNew(""); ConnexRefMapManager.exportCustomReferenceMapType("TestMapType:", mapTypeTokenTbl_2); mapTypeTokenTbl_2.viewTableForDebugging(); // Build on the map type token table and create a new map type tokenTbl = mapTypeTokenTbl_2.getTable("ref_map_type_tokens_table", 1); ConnexRefMapManager.addCustomMapTypeToken(tokenTbl, 102, "Token2", SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE.toInt()); ConnexRefMapManager.importCustomReferenceMapType("TestMapType2", tokenTbl); // Delete map type using name ConnexRefMapManager.deleteCustomReferenceMapType("TestMapType:"); // Delete map type using name ConnexRefMapManager.deleteCustomReferenceMapType(2003); } catch (OException ex) { OConsole.oprint(ex.getMessage()); if (mapTypeTokenTbl_1 != null) mapTypeTokenTbl_1.destroy(); if (mapTypeTokenTbl_2 != null) mapTypeTokenTbl_2.destroy(); Util.exitFail(); } if (mapTypeTokenTbl_1 != null) mapTypeTokenTbl_1.destroy(); if (mapTypeTokenTbl_2 != null) mapTypeTokenTbl_2.destroy(); Util.exitSucceed(); } }

### `exportCustomReferenceMapType`

```java
public static int exportCustomReferenceMapType(java.lang.String map_type_name, Table return_table) throws OException
```

Fill the return_table with the data of the map_type_name specified MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- map_type_name - A valid map_type_name
- return_table - A valid table

**Returns:** !=OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** OC_ExportCustomReferenceMapTypeByName

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMTest_1 implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table mapTypeTokenTbl_1 = null; Table mapTypeTokenTbl_2 = null; Table tokenTbl = null; try { // Export map type using id mapTypeTokenTbl_1 = Table.tableNew(""); ConnexRefMapManager.exportCustomReferenceMapType(20004, mapTypeTokenTbl_1); mapTypeTokenTbl_1.viewTableForDebugging(); // Export map type using name mapTypeTokenTbl_2 = Table.tableNew(""); ConnexRefMapManager.exportCustomReferenceMapType("TestMapType:", mapTypeTokenTbl_2); mapTypeTokenTbl_2.viewTableForDebugging(); // Build on the map type token table and create a new map type tokenTbl = mapTypeTokenTbl_2.getTable("ref_map_type_tokens_table", 1); ConnexRefMapManager.addCustomMapTypeToken(tokenTbl, 102, "Token2", SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE.toInt()); ConnexRefMapManager.importCustomReferenceMapType("TestMapType2", tokenTbl); // Delete map type using name ConnexRefMapManager.deleteCustomReferenceMapType("TestMapType:"); // Delete map type using name ConnexRefMapManager.deleteCustomReferenceMapType(2003); } catch (OException ex) { OConsole.oprint(ex.getMessage()); if (mapTypeTokenTbl_1 != null) mapTypeTokenTbl_1.destroy(); if (mapTypeTokenTbl_2 != null) mapTypeTokenTbl_2.destroy(); Util.exitFail(); } if (mapTypeTokenTbl_1 != null) mapTypeTokenTbl_1.destroy(); if (mapTypeTokenTbl_2 != null) mapTypeTokenTbl_2.destroy(); Util.exitSucceed(); } }

### `deleteCustomReferenceMapType`

```java
public static int deleteCustomReferenceMapType(int map_type_id) throws OException
```

Delete the map_type_id specified. Delete is not allowed if the map_type is used in either Reference Data Mapping or Flex Map Mapping MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- map_type_id - A valid custorm may_type_id

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_DeleteCustomReferenceMapTypeById

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMTest_1 implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table mapTypeTokenTbl_1 = null; Table mapTypeTokenTbl_2 = null; Table tokenTbl = null; try { // Export map type using id mapTypeTokenTbl_1 = Table.tableNew(""); ConnexRefMapManager.exportCustomReferenceMapType(20004, mapTypeTokenTbl_1); mapTypeTokenTbl_1.viewTableForDebugging(); // Export map type using name mapTypeTokenTbl_2 = Table.tableNew(""); ConnexRefMapManager.exportCustomReferenceMapType("TestMapType:", mapTypeTokenTbl_2); mapTypeTokenTbl_2.viewTableForDebugging(); // Build on the map type token table and create a new map type tokenTbl = mapTypeTokenTbl_2.getTable("ref_map_type_tokens_table", 1); ConnexRefMapManager.addCustomMapTypeToken(tokenTbl, 102, "Token2", SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE.toInt()); ConnexRefMapManager.importCustomReferenceMapType("TestMapType2", tokenTbl); // Delete map type using name ConnexRefMapManager.deleteCustomReferenceMapType("TestMapType:"); // Delete map type using name ConnexRefMapManager.deleteCustomReferenceMapType(2003); } catch (OException ex) { OConsole.oprint(ex.getMessage()); if (mapTypeTokenTbl_1 != null) mapTypeTokenTbl_1.destroy(); if (mapTypeTokenTbl_2 != null) mapTypeTokenTbl_2.destroy(); Util.exitFail(); } if (mapTypeTokenTbl_1 != null) mapTypeTokenTbl_1.destroy(); if (mapTypeTokenTbl_2 != null) mapTypeTokenTbl_2.destroy(); Util.exitSucceed(); } }

### `deleteCustomReferenceMapType`

```java
public static int deleteCustomReferenceMapType(java.lang.String map_type_name) throws OException
```

Delete the map_type_name specified. Delete is not allowed if the map_type is used in either Reference Data Mapping or Flex Map Mapping MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- map_type_name - A valid custom map_type_name

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_DeleteCustomReferenceMapTypeByName

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMTest_1 implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table mapTypeTokenTbl_1 = null; Table mapTypeTokenTbl_2 = null; Table tokenTbl = null; try { // Export map type using id mapTypeTokenTbl_1 = Table.tableNew(""); ConnexRefMapManager.exportCustomReferenceMapType(20004, mapTypeTokenTbl_1); mapTypeTokenTbl_1.viewTableForDebugging(); // Export map type using name mapTypeTokenTbl_2 = Table.tableNew(""); ConnexRefMapManager.exportCustomReferenceMapType("TestMapType:", mapTypeTokenTbl_2); mapTypeTokenTbl_2.viewTableForDebugging(); // Build on the map type token table and create a new map type tokenTbl = mapTypeTokenTbl_2.getTable("ref_map_type_tokens_table", 1); ConnexRefMapManager.addCustomMapTypeToken(tokenTbl, 102, "Token2", SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE.toInt()); ConnexRefMapManager.importCustomReferenceMapType("TestMapType2", tokenTbl); // Delete map type using name ConnexRefMapManager.deleteCustomReferenceMapType("TestMapType:"); // Delete map type using name ConnexRefMapManager.deleteCustomReferenceMapType(2003); } catch (OException ex) { OConsole.oprint(ex.getMessage()); if (mapTypeTokenTbl_1 != null) mapTypeTokenTbl_1.destroy(); if (mapTypeTokenTbl_2 != null) mapTypeTokenTbl_2.destroy(); Util.exitFail(); } if (mapTypeTokenTbl_1 != null) mapTypeTokenTbl_1.destroy(); if (mapTypeTokenTbl_2 != null) mapTypeTokenTbl_2.destroy(); Util.exitSucceed(); } }

### `createCustomIntRefTypeDataTable`

```java
public static Table createCustomIntRefTypeDataTable() throws OException
```

Create a table that has a particular structure to be utilized by other Connex JVS functions for internal reference data insertion, specifically addDataToCustomIntRefTypeDataTable and importCustomReferenceMapType MINIMUM_SYSTEM_VERSION: V11

**Returns:** A table on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_CreateCustomIntRefTypeDataTable

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMAddData implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub Table intRefTbl = null; Table mapTypeTokenTbl = null; int custom_int_ref_type_id; try { // Create custom internal reference: TestIntRef which has 3 rows intRefTbl = ConnexRefMapManager.createCustomIntRefTypeDataTable(); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 1, "one"); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 2, "two"); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 3, "three"); custom_int_ref_type_id = ConnexRefMapManager.importCustomInternalRefTable("TestIntRef", intRefTbl); // Create custom map type: TestMapType which has 2 tokens: // Token1 using the newly created custom internal reference // Token2 using the system table PARTY_TABLE mapTypeTokenTbl = ConnexRefMapManager.createCustomMapTypeTokensTable(); ConnexRefMapManager.addCustomMapTypeTokenWithCustomIntRefType(mapTypeTokenTbl, 100, "Token1", custom_int_ref_type_id); ConnexRefMapManager.addCustomMapTypeToken(mapTypeTokenTbl, 101, "Token2", SHM_USR_TABLES_ENUM.PARTY_TABLE.toInt()); ConnexRefMapManager.importCustomReferenceMapType("TestMapType", mapTypeTokenTbl); } catch (OException ex) { OConsole.oprint(ex.getMessage()); if (intRefTbl != null) intRefTbl.destroy(); if (mapTypeTokenTbl != null) mapTypeTokenTbl.destroy(); Util.exitFail(); } if (intRefTbl != null) intRefTbl.destroy(); if (mapTypeTokenTbl != null) mapTypeTokenTbl.destroy(); Util.exitSucceed(); } }

### `addDataToCustomIntRefTypeDataTable`

```java
public static int addDataToCustomIntRefTypeDataTable( Table data_table, int int_ref_id, java.lang.String int_ref_value) throws OException
```

Add the ref_id and ref_value to the data_table.Use createCustomIntRefTypeDataTable to create the data_table MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- data_table - A valid table
- int_ref_id - The reference id
- int_ref_value - The reference value

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_AddDataToCustomIntRefTypeDataTable

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMAddData implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub Table intRefTbl = null; Table mapTypeTokenTbl = null; int custom_int_ref_type_id; try { // Create custom internal reference: TestIntRef which has 3 rows intRefTbl = ConnexRefMapManager.createCustomIntRefTypeDataTable(); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 1, "one"); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 2, "two"); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 3, "three"); custom_int_ref_type_id = ConnexRefMapManager.importCustomInternalRefTable("TestIntRef", intRefTbl); // Create custom map type: TestMapType which has 2 tokens: // Token1 using the newly created custom internal reference // Token2 using the system table PARTY_TABLE mapTypeTokenTbl = ConnexRefMapManager.createCustomMapTypeTokensTable(); ConnexRefMapManager.addCustomMapTypeTokenWithCustomIntRefType(mapTypeTokenTbl, 100, "Token1", custom_int_ref_type_id); ConnexRefMapManager.addCustomMapTypeToken(mapTypeTokenTbl, 101, "Token2", SHM_USR_TABLES_ENUM.PARTY_TABLE.toInt()); ConnexRefMapManager.importCustomReferenceMapType("TestMapType", mapTypeTokenTbl); } catch (OException ex) { OConsole.oprint(ex.getMessage()); if (intRefTbl != null) intRefTbl.destroy(); if (mapTypeTokenTbl != null) mapTypeTokenTbl.destroy(); Util.exitFail(); } if (intRefTbl != null) intRefTbl.destroy(); if (mapTypeTokenTbl != null) mapTypeTokenTbl.destroy(); Util.exitSucceed(); } }

### `deleteCustomInternalRefTable`

```java
public static int deleteCustomInternalRefTable(int custom_int_ref_table_id) throws OException
```

Delete the custorm internal reference data specified by the int_ref_id.Delete is not allowed if any of the reference is used in either Reference Data Mapping or Flex Map Mapping. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- custom_int_ref_table_id - A valid custorm internal reference id

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_DeleteCustomInternalRefTableById

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMTest_1 implements IScript { @Override public void execute(IContainerContext arg0) throws OException { try { // Delete custom internal reference by name ConnexRefMapManager.deleteCustomInternalRefTable("CustomIntRef"); // Delete custom internal reference by id ConnexRefMapManager.deleteCustomInternalRefTable(20022); } catch (OException ex) { OConsole.oprint(ex.getMessage()); Util.exitFail(); } Util.exitSucceed(); } }

### `deleteCustomInternalRefTable`

```java
public static int deleteCustomInternalRefTable(java.lang.String custom_int_ref_table_name) throws OException
```

Delete the custom internal reference data specified by the int_type_name. Delete is not allowed if any of the reference is used in either Reference Data Mapping or Flex Map Mapping MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- custom_int_ref_table_name - A valid custom internal reference name

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_DeleteCustomInternalRefTableByName

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMTest_1 implements IScript { @Override public void execute(IContainerContext arg0) throws OException { try { // Delete custom internal reference by name ConnexRefMapManager.deleteCustomInternalRefTable("CustomIntRef"); // Delete custom internal reference by id ConnexRefMapManager.deleteCustomInternalRefTable(20022); } catch (OException ex) { OConsole.oprint(ex.getMessage()); Util.exitFail(); } Util.exitSucceed(); } }

### `importCustomInternalRefTable`

```java
public static int importCustomInternalRefTable(int custom_int_ref_table_id, Table int_ref_table) throws OException
```

Update the specified int_ref_type_id with the int_ref_table. Update is not allowed if any of the internal reference is used in either Reference Data Mapping or Flex Map Mapping. Use createCustomIntRefTypeDataTable and addDataToCustomIntRefTypeDataTable to build the int_ref_table. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- custom_int_ref_table_id - A valid custom internal reference table id
- int_ref_table - A valid table with internal reference data

**Returns:** Return custom internal reference id on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_ImportCustomInternalRefTableById

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMAddData implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub Table intRefTbl = null; Table mapTypeTokenTbl = null; int custom_int_ref_type_id; try { // Update custom internal reference id: 20020 intRefTbl = ConnexRefMapManager.createCustomIntRefTypeDataTable(); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 1, "one"); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 2, "two"); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 3, "three"); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 4, "four"); custom_int_ref_type_id = ConnexRefMapManager.importCustomInternalRefTable(20020, intRefTbl); // Update custom map type: 20004 with tokens: // Token1 using the newly created custom internal reference // Token2 using the system table PARTY_TABLE mapTypeTokenTbl = ConnexRefMapManager.createCustomMapTypeTokensTable(); ConnexRefMapManager.addCustomMapTypeTokenWithCustomIntRefType(mapTypeTokenTbl, 100, "Token1", custom_int_ref_type_id); ConnexRefMapManager.addCustomMapTypeToken(mapTypeTokenTbl, 101, "Token3", SHM_USR_TABLES_ENUM.PARTY_TABLE.toInt()); ConnexRefMapManager.importCustomReferenceMapType(20004, mapTypeTokenTbl); } catch (OException ex) { OConsole.oprint(ex.getMessage()); if (intRefTbl != null) intRefTbl.destroy(); if (mapTypeTokenTbl != null) mapTypeTokenTbl.destroy(); Util.exitFail(); } if (intRefTbl != null) intRefTbl.destroy(); if (mapTypeTokenTbl != null) mapTypeTokenTbl.destroy(); Util.exitSucceed(); } }

### `importCustomInternalRefTable`

```java
public static int importCustomInternalRefTable(java.lang.String custom_int_ref_table_name, Table int_ref_table) throws OException
```

Save the specified int_ref_type_name with the int_ref_table. Use createCustomIntRefTypeDataTable and addDataToCustomIntRefTypeDataTable to build the int_ref_table. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- custom_int_ref_table_name - The custorm internal reference table name
- int_ref_table - A valid table containing the internal reference table

**Returns:** Return custom internal reference id on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_ImportCustomInternalRefTableByName

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMAddData implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub Table intRefTbl = null; Table mapTypeTokenTbl = null; int custom_int_ref_type_id; try { // Create custom internal reference: TestIntRef which has 3 rows intRefTbl = ConnexRefMapManager.createCustomIntRefTypeDataTable(); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 1, "one"); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 2, "two"); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 3, "three"); custom_int_ref_type_id = ConnexRefMapManager.importCustomInternalRefTable("TestIntRef", intRefTbl); // Create custom map type: TestMapType which has 2 tokens: // Token1 using the newly created custom internal reference // Token2 using the system table PARTY_TABLE mapTypeTokenTbl = ConnexRefMapManager.createCustomMapTypeTokensTable(); ConnexRefMapManager.addCustomMapTypeTokenWithCustomIntRefType(mapTypeTokenTbl, 100, "Token1", custom_int_ref_type_id); ConnexRefMapManager.addCustomMapTypeToken(mapTypeTokenTbl, 101, "Token2", SHM_USR_TABLES_ENUM.PARTY_TABLE.toInt()); ConnexRefMapManager.importCustomReferenceMapType("TestMapType", mapTypeTokenTbl); } catch (OException ex) { OConsole.oprint(ex.getMessage()); if (intRefTbl != null) intRefTbl.destroy(); if (mapTypeTokenTbl != null) mapTypeTokenTbl.destroy(); Util.exitFail(); } if (intRefTbl != null) intRefTbl.destroy(); if (mapTypeTokenTbl != null) mapTypeTokenTbl.destroy(); Util.exitSucceed(); } }

### `isTokenMapped`

```java
public static int isTokenMapped( Table TokenValueTbl, java.lang.String TokenName, int idToBeMapped) throws OException
```

Check if the passed in token and value is mapped MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- TokenValueTbl - a table pointer to a table created by the createTokenValueTbl function with rows added by calls to the addTokenVal function and with mapped values from a call to the applyReferenceMapDefinition function.
- TokenName - The name of a Tag Value that can be used to locate a mapping record eg "Int Porfolio"
- idToBeMapped - The reference id to be mapped

**Returns:** Returns 1 if the token and token value is mapped, 0 otherwise.

**Throws**
- OException

**AvsFunction:** OC_IsTokenIdMapped

**Example:** package com.customer.cxsample; // import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMIsTokeMapped implements IScript { public void execute(IContainerContext context) throws OException { int mappedID; String mappedValue; Table mapDefnTbl = null; Table tokenValueTbl = null; try { // Retrieve definition for the specified map user and map type mapDefnTbl = ConnexRefMapManager .retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // Mapping Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_ID_TO_VAL, // Mapping Method -1, // Map User Id "LMEGateway", // Map User Name -1, // Map Type Id "tb:tradeBuilder" // Map Type Name ); mapDefnTbl.viewTableForDebugging(); // Create a Table that allows the specification of a Token and In // Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens // can be added to provide a // more efficient way of mapping. The mapping method specified in // the definition retrieval // must be considered when providing the value or id to be mapped. String token2 = "Int Portfolio"; ConnexRefMapManager.addTokenVal(tokenValueTbl, token2, // TokenName "", // ValueToBeMapped 20002// IDToBeMapped ); ConnexRefMapManager.addTokenVal(tokenValueTbl, token2, // TokenName "", // ValueToBeMapped 20004// IDToBeMapped ); // Now lets apply the map given the tokenValueTbl, ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl); tokenValueTbl.viewTableForDebugging(); int isMapped = -1; isMapped = ConnexRefMapManager.isTokenMapped(tokenValueTbl, token2, 20002); OConsole.oprint("\nConnexRefMapManager.isTokenMapped(tokenValueTbl, token2, 20002) = " + isMapped); isMapped = ConnexRefMapManager.isTokenMapped(tokenValueTbl, token2, 20004); OConsole.oprint("\nConnexRefMapManager.isTokenMapped(tokenValueTbl, token2, 20004) = " + isMapped); isMapped = ConnexRefMapManager.isTokenMapped(tokenValueTbl, token2, "BLB"); OConsole.oprint("\nConnexRefMapManager.isTokenMapped(tokenValueTbl, token2, \"BLB\") = " + isMapped); isMapped = ConnexRefMapManager.isTokenMapped(tokenValueTbl, token2, "EnBW"); OConsole.oprint("\nConnexRefMapManager.isTokenMapped(tokenValueTbl, token2, \"EnBW\") = " + isMapped); } catch (OException ex) { OConsole.oprint(ex.getMessage()); if (mapDefnTbl != null) mapDefnTbl.destroy(); if (tokenValueTbl != null) tokenValueTbl.destroy(); Util.exitFail(); } if (mapDefnTbl != null) mapDefnTbl.destroy(); if (tokenValueTbl != null) tokenValueTbl.destroy(); Util.exitSucceed(); } }

### `isTokenMapped`

```java
public static int isTokenMapped( Table TokenValueTbl, java.lang.String TokenName, java.lang.String valueToBeMapped) throws OException
```

Check if the passed in token and value is mapped MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- TokenValueTbl - a table pointer to a table created by the createTokenValueTbl function with rows added by calls to the addTokenVal function and with mapped values from a call to the applyReferenceMapDefinition function.
- TokenName - The name of a Tag Value that can be used to locate a mapping record eg "Int Porfolio"
- valueToBeMapped - The value to be mapped

**Returns:** Returns 1if the token and token value is mapped, 0 otherwise

**Throws**
- OException

**AvsFunction:** OC_IsTokenValueMapped

**Example:** package com.customer.cxsample; // import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMIsTokeMapped implements IScript { public void execute(IContainerContext context) throws OException { int mappedID; String mappedValue; Table mapDefnTbl = null; Table tokenValueTbl = null; try { // Retrieve definition for the specified map user and map type mapDefnTbl = ConnexRefMapManager .retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // Mapping Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_ID_TO_VAL, // Mapping Method -1, // Map User Id "LMEGateway", // Map User Name -1, // Map Type Id "tb:tradeBuilder" // Map Type Name ); mapDefnTbl.viewTableForDebugging(); // Create a Table that allows the specification of a Token and In // Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens // can be added to provide a // more efficient way of mapping. The mapping method specified in // the definition retrieval // must be considered when providing the value or id to be mapped. String token2 = "Int Portfolio"; ConnexRefMapManager.addTokenVal(tokenValueTbl, token2, // TokenName "", // ValueToBeMapped 20002// IDToBeMapped ); ConnexRefMapManager.addTokenVal(tokenValueTbl, token2, // TokenName "", // ValueToBeMapped 20004// IDToBeMapped ); // Now lets apply the map given the tokenValueTbl, ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl); tokenValueTbl.viewTableForDebugging(); int isMapped = -1; isMapped = ConnexRefMapManager.isTokenMapped(tokenValueTbl, token2, 20002); OConsole.oprint("\nConnexRefMapManager.isTokenMapped(tokenValueTbl, token2, 20002) = " + isMapped); isMapped = ConnexRefMapManager.isTokenMapped(tokenValueTbl, token2, 20004); OConsole.oprint("\nConnexRefMapManager.isTokenMapped(tokenValueTbl, token2, 20004) = " + isMapped); isMapped = ConnexRefMapManager.isTokenMapped(tokenValueTbl, token2, "BLB"); OConsole.oprint("\nConnexRefMapManager.isTokenMapped(tokenValueTbl, token2, \"BLB\") = " + isMapped); isMapped = ConnexRefMapManager.isTokenMapped(tokenValueTbl, token2, "EnBW"); OConsole.oprint("\nConnexRefMapManager.isTokenMapped(tokenValueTbl, token2, \"EnBW\") = " + isMapped); } catch (OException ex) { OConsole.oprint(ex.getMessage()); if (mapDefnTbl != null) mapDefnTbl.destroy(); if (tokenValueTbl != null) tokenValueTbl.destroy(); Util.exitFail(); } if (mapDefnTbl != null) mapDefnTbl.destroy(); if (tokenValueTbl != null) tokenValueTbl.destroy(); Util.exitSucceed(); } }

### `getRefDataId`

```java
public static int getRefDataId(int int_ext, int ref_type_id, java.lang.String ref_value) throws OException
```

Returns the reference id of the given ref_type_id and ref_value. The ref_type_id can be an internal (only custom type) or external type. get_next_id can be set to 1 to get the next available id if a match is not found. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- int_ext - 0 for external reference type and 1 for internal
- ref_type_id - The reference type id
- ref_value - The reference value

**Returns:** Returns the reference id on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_GetRefDataId

**Example:** package com.customer.cxsample; // import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMGetRefId implements IScript { public void execute(IContainerContext context) throws OException { try { String refName = "ICE HSC/Waha"; OConsole.oprint("\n" +refName + " = " + ConnexRefMapManager.getRefDataId(0, 20002, refName)); refName = "xx"; OConsole.oprint("\n" +refName + " = " + ConnexRefMapManager.getRefDataId(0, 20002, refName, 1)); } catch (OException ex) { OConsole.oprint(ex.getMessage()); Util.exitFail(); } Util.exitSucceed(); } }

### `getRefDataId`

```java
public static int getRefDataId(int int_ext, int ref_type_id, java.lang.String ref_value, int get_next_id) throws OException
```

Returns the reference id of the given ref_type_id and ref_value. The ref_type_id can be an internal (only custom type) or external type. get_next_id can be set to 1 to get the next available id if a match is not found. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- int_ext - 0 for external reference type and 1 for internal
- ref_type_id - The reference type id
- ref_value - The reference value
- get_next_id - Set to 1 if you want the next reference id to be returned in case the reference id is not found. Set to 0 otherwise

**Returns:** Returns the reference id on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_GetRefDataId

**Example:** package com.customer.cxsample; // import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMGetRefId implements IScript { public void execute(IContainerContext context) throws OException { try { String refName = "ICE HSC/Waha"; OConsole.oprint("\n" +refName + " = " + ConnexRefMapManager.getRefDataId(0, 20002, refName)); refName = "xx"; OConsole.oprint("\n" +refName + " = " + ConnexRefMapManager.getRefDataId(0, 20002, refName, 1)); } catch (OException ex) { OConsole.oprint(ex.getMessage()); Util.exitFail(); } Util.exitSucceed(); } }

### `insertRefMapIntExtDataEntry`

```java
public static int insertRefMapIntExtDataEntry(int ref_map_defn_id, int ref_map_type, int token_id, int ext_ref_type_id, int ext_ref_id, java.lang.String ext_ref_value, int int_ref_type_id, int int_ref_id, java.lang.String int_ref_value) throws OException
```

Knowledge of Reference Data Map Manager is required in order to use this function. This function adds a mapping entry and internal and external ref data to the existing reference mapping definition. Note that internal ref data can be added only for custom internal ref type. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- ref_map_defn_id - Valid Reference Mapping Definition ID.
- ref_map_type - Reference mapping type id ie 0 for tb:tradebuilder and id greater than 20000 for custom map type. Custom type can be seen in Custom Ref Map Type Management screen
- token_id - The token of the map type that the mapping applies to. For tb:tradebuilder, the token id is a tranf field id. Token for custom map type can be seen in Custom Ref Map Type Management screen
- ext_ref_type_id - The id number of the external reference table. This can be seen in Custom Ext Ref Data Management screen
- ext_ref_id - The id number of the external reference data. This can be seen in Custom Ext Ref Data Management screen
- ext_ref_value - The value or label of the external reference data This can be seen in Custom Ext Ref Data Management screen
- int_ref_type_id - The id number of the internal reference table. This id can been a custom id as seen in Custom Int Ref Data Management or a SHM_USR_TABLES_ENUM enum depending on the token used.
- int_ref_id - The id number of the internal reference data. For custom internal ref type, the id can be seen in Custom Int Ref Data Management
- int_ref_value - The value or label of the internal reference data. For custom internal ref type, the id can be seen in Custom Int Ref Data Management.

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_InsertRefMapIntExtRefDataEntry

**Example:** package com.customer.cxsample; // import com.olf.openjvs.*; import com.olf.openjvs.enums.TRANF_FIELD; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class RDMMInsertREfMapIntExtEntry implements IScript { public void execute(IContainerContext context) throws OException { try { // Insert a mapping using custom map type and custom internal reference data ConnexRefMapManager.insertRefMapIntExtDataEntry(20157, // Reference Mapping Defintion Id 20004, // Custom map type 100, // Token id from the specified map type 20018, // External ref type id 2, // External ref id of the specified external ref type "two", // External ref value of the specified external ref type 20020, // Custom Internal ref type id 4, // Internal ref id of the specified internal ref type "four" // Internal ref value of the specified internal ref type ); // Insert a mapping using tb:tradeBuilder map type ConnexRefMapManager.insertRefMapIntExtDataEntry(20157, // Reference Mapping Defintion Id 0, // tb:tradeBuilder TRANF_FIELD.TRANF_PROJ_INDEX.toInt(), // Proj Index 20018, // External ref type id 2, // External ref id of the specified external ref type "two", // External ref value of the specified external ref type SHM_USR_TABLES_ENUM.INDEX_TABLE.toInt(), // Internal ref type id 1021756, // Internal ref id of the specified internal ref type "AHD" // Internal ref value of the specified internal ref type ); } catch (OException ex) { OConsole.oprint(ex.getMessage()); Util.exitFail(); } Util.exitSucceed(); } }

### `insertRefMapIntExtDataEntry`

```java
public static int insertRefMapIntExtDataEntry(int ref_map_defn_id, int ref_map_type, int token_id, int ext_ref_type_id, int ext_ref_id, java.lang.String ext_ref_value, int int_ref_type_id, int int_ref_id, java.lang.String int_ref_value, int refresh_engines) throws OException
```

Knowledge of Reference Data Map Manager is required in order to use this function. This function adds a mapping entry and internal and external ref data to the existing reference mapping definition. Note that internal ref data can be added only for custom internal ref type. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ref_map_defn_id - Valid Reference Mapping Definition ID.
- ref_map_type - Reference mapping type id ie 0 for tb:tradebuilder and id greater than 20000 for custom map type. Custom type can be seen in Custom Ref Map Type Management screen
- token_id - The token of the map type that the mapping applies to. For tb:tradebuilder, the token id is a tranf field id. Token for custom map type can be seen in Custom Ref Map Type Management screen
- ext_ref_type_id - The id number of the external reference table. This can be seen in Custom Ext Ref Data Management screen
- ext_ref_id - The id number of the external reference data. This can be seen in Custom Ext Ref Data Management screen
- ext_ref_value - The value or label of the external reference data This can be seen in Custom Ext Ref Data Management screen
- int_ref_type_id - The id number of the internal reference table. This id can been a custom id as seen in Custom Int Ref Data Management or a SHM_USR_TABLES_ENUM enum depending on the token used.
- int_ref_id - The id number of the internal reference data. For custom internal ref type, the id can be seen in Custom Int Ref Data Management
- int_ref_value - The value or label of the internal reference data. For custom internal ref type, the id can be seen in Custom Int Ref Data Management.
- refresh_engines - Flag specifies if the XML engines should be refreshed with new setting.

**Returns:** Return OLF_RETURN_SUCCEED on success and throws an exception on failure

**Throws**
- OException

**AvsFunction:** OC_InsertRefMapIntExtRefDataEntry

**Example:** package com.customer.cxsample; // import com.olf.openjvs.*; import com.olf.openjvs.enums.TRANF_FIELD; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class RDMMInsertREfMapIntExtEntry implements IScript { public void execute(IContainerContext context) throws OException { try { // Insert a mapping using custom map type and custom internal reference data ConnexRefMapManager.insertRefMapIntExtDataEntry(20157, // Reference Mapping Defintion Id 20004, // Custom map type 100, // Token id from the specified map type 20018, // External ref type id 2, // External ref id of the specified external ref type "two", // External ref value of the specified external ref type 20020, // Custom Internal ref type id 4, // Internal ref id of the specified internal ref type "four" // Internal ref value of the specified internal ref type ); // Insert a mapping using tb:tradeBuilder map type ConnexRefMapManager.insertRefMapIntExtDataEntry(20157, // Reference Mapping Defintion Id 0, // tb:tradeBuilder TRANF_FIELD.TRANF_PROJ_INDEX.toInt(), // Proj Index 20018, // External ref type id 2, // External ref id of the specified external ref type "two", // External ref value of the specified external ref type SHM_USR_TABLES_ENUM.INDEX_TABLE.toInt(), // Internal ref type id 1021756, // Internal ref id of the specified internal ref type "AHD" // Internal ref value of the specified internal ref type ); } catch (OException ex) { OConsole.oprint(ex.getMessage()); Util.exitFail(); } Util.exitSucceed(); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; String tableName, errMsg; int retval; errXstring = Str.xstringNew(); tableName = "ICE CtrPty"; retval = ConnexRefMapManager.deleteExternalReferenceData(9); //oc_component_id if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; String tableName, errMsg; int retval; errXstring = Str.xstringNew(); tableName = "ICE CtrPty"; retval = ConnexRefMapManager.deleteExternalReferenceData(9, //oc_component_id -1); //ext_ref_type_id if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; String tableName, errMsg; int retval; errXstring = Str.xstringNew(); tableName = "ICE CtrPty"; retval = ConnexRefMapManager.deleteExternalReferenceData(9, //oc_component_id -1, //ext_ref_type_id tableName); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; String tableName, errMsg; int retval; errXstring = Str.xstringNew(); tableName = "ICE CtrPty"; retval = ConnexRefMapManager.deleteExternalReferenceData(9, //oc_component_id -1, //ext_ref_type_id tableName, errXstring); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; String tableName, errMsg; int retval; errXstring = Str.xstringNew(); tableName = "ICE CtrPty"; retval = ConnexRefMapManager.deleteInternalReferenceData(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; String tableName, errMsg; int retval; errXstring = Str.xstringNew(); tableName = "ICE CtrPty"; retval = ConnexRefMapManager.deleteInternalReferenceData(-1); //ext_ref_type_id if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; String tableName, errMsg; int retval; errXstring = Str.xstringNew(); tableName = "ICE CtrPty"; retval = ConnexRefMapManager.deleteInternalReferenceData(-1, //ext_ref_type_id tableName); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; String tableName, errMsg; int retval; errXstring = Str.xstringNew(); tableName = "ICE CtrPty"; retval = ConnexRefMapManager.deleteInternalReferenceData(-1, //ext_ref_type_id tableName, errXstring); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }
```

```java
Function Not Supported. This is an Openlink internal function and should not be used by scripters.
```

```java
Function Not Supported. This is an Openlink internal function and should not be used by scripters
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table mapDefnTbl; XString err_xstring; String err_str; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinition(); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table mapDefnTbl; XString err_xstring; String err_str; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinition(-1); // Map Defn ID if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table mapDefnTbl; XString err_xstring; String err_str; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinition(-1, // Map Defn ID "TestMap1"); // Map Defn Name if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table mapDefnTbl; XString err_xstring; String err_str; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinition(-1, // Map Defn ID "TestMap1", // Map Defn Name -1); // Map Type Id if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table mapDefnTbl; XString err_xstring; String err_str; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinition(-1, // Map Defn ID "TestMap1", // Map Defn Name -1, // Map Type Id ""); // Map Type Name if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table mapDefnTbl; XString err_xstring; String err_str; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinition(-1, // Map Defn ID "TestMap1", // Map Defn Name -1, // Map Type Id "", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3"); //TokenName if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName ""); //ValueToBeMapped if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1); //IDToBeMapped if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3"); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring, -1); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3"); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring, -1); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; String err_str; Table mapDefnTbl, tokenValueTbl, argt; XString err_xstring; argt = context.getArgumentsTable(); // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } retval = ConnexRefMapManager.applyReferenceMapInLine(argt); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; String err_str; Table mapDefnTbl, tokenValueTbl, argt; XString err_xstring; argt = context.getArgumentsTable(); // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2", // Map Type Name err_xstring); if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } retval = ConnexRefMapManager.applyReferenceMapInLine(argt, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString err_xstring = Str.xstringNew(); ConnexRefMapManager.insertRefMapEntry(20109, 0, // tb:tradeBuilder 7, //Proj Index 5003, //SHM_USR_TABLES_ENUM.INDEX_TABLE 20012, 24, "Ext Index", 1020540); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString err_xstring = Str.xstringNew(); ConnexRefMapManager.insertRefMapEntry(20109, 0, // tb:tradeBuilder 7, //Proj Index 5003, //SHM_USR_TABLES_ENUM.INDEX_TABLE 20012, 24, "Ext Index", 1020540, 1); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString err_xstring = Str.xstringNew(); ConnexRefMapManager.insertRefMapEntry(20109, 0, // tb:tradeBuilder 7, //Proj Index 5003, //SHM_USR_TABLES_ENUM.INDEX_TABLE 20012, 24, "Ext Index", 1020540, 1, err_xstring); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.importExternalReferenceData(9, //oc_component_id dataTable); dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.importExternalReferenceData(9, //oc_component_id dataTable, -1); //int_ref_type_id dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.importExternalReferenceData(9, //oc_component_id dataTable, -1, //int_ref_type_id "ICE CtrPty"); //int_ref_type_name dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.importExternalReferenceData(9, //oc_component_id dataTable, -1, //int_ref_type_id "ICE CtrPty", //int_ref_type_name errXstring); dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.importExternalReferenceData(9, //oc_component_id dataTable, -1, //int_ref_type_id "ICE CtrPty", //int_ref_type_name errXstring, 0); dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }
```

```java
package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.exportExternalReferenceData(9, //oc_component_id dataTable); dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }
```

```java
package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.exportExternalReferenceData(9, //oc_component_id dataTable, -1); //ext_ref_type_id dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.exportExternalReferenceData(9, //oc_component_id dataTable, -1, //ext_ref_type_id "ICE_Ctrpty"); //ext_ref_type_name dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }
```

```java
package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.exportExternalReferenceData(9, //oc_component_id dataTable, -1, //ext_ref_type_id "ICE CtrPty", //ext_ref_type_name errXstring); dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }
```

```java
package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.importInternalReferenceData(dataTable); dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }
```

```java
package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.importInternalReferenceData(dataTable, -1); //int_ref_type_id dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }
```

```java
package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.importInternalReferenceData(dataTable, -1, //int_ref_type_id "ICE CtrPty"); //int_ref_type_name dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }
```

```java
package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.importInternalReferenceData(dataTable, -1, //int_ref_type_id "ICE CtrPty", //int_ref_type_name errXstring); dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }
```

```java
package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.importInternalReferenceData(dataTable, -1, //int_ref_type_id "ICE CtrPty", //int_ref_type_name errXstring, 0); dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.exportInternalReferenceData(dataTable); dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.exportInternalReferenceData(dataTable, -1); //int_ref_type_id dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.exportInternalReferenceData(dataTable, -1, //int_ref_type_id "ICE CtrPty"); //int_ref_type_name dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString errXstring; Table dataTable; String errMsg; int retval; errXstring = Str.xstringNew(); dataTable = Table.tableNew("Counterparties"); dataTable.addCol("id", COL_TYPE_ENUM.COL_INT); dataTable.addCol("values", COL_TYPE_ENUM.COL_STRING); dataTable.addRow(); dataTable.setInt(1, 1, 17); dataTable.setString(2, 1, "My Ctrprty1"); dataTable.setInt(1, 2, 17); dataTable.setString(2, 2, "My Ctrprty2"); retval = ConnexRefMapManager.exportInternalReferenceData(dataTable, -1, //int_ref_type_id "ICE CtrPty", //int_ref_type_name errXstring); dataTable.viewTable(); dataTable.destroy(); if (retval <= 0){ errMsg = Str.xstringGetString(errXstring); Str.xstringDestroy(errXstring); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID); // The Mapping Method if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1); // Map User ID if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1"); // Map User Name if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1); // Map Type Id if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, mappedID; String err_str; String mappedValue; Table mapDefnTbl, tokenValueTbl; XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Retrieve Back a definition by either Map definition ID, Map definition Name // or by Map User ID or Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // The Map's Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_VAL_TO_ID, // The Mapping Method -1, // Map User ID "CustomComponent1", // Map User Name -1, // Map Type Id "maptype2"); // Map Type Name if (mapDefnTbl != Util.NULL_TABLE){ mapDefnTbl.viewTable(); } else { err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Create a Table that allows the specification of a Token and In Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens can be added to provide a // more efficient way of mapping. The mapping method specified in the definition retrieval // must be considered when providing the value or id to be mapped. retval = ConnexRefMapManager.addTokenVal(tokenValueTbl, "Token 3", //TokenName "", //ValueToBeMapped 1, //IDToBeMapped err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } // Now lets apply the map given the tokenValueTbl, retval = ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl, err_xstring); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "Token 3", err_xstring); if (Str.isEmpty(mappedValue) != 0){ err_str = Str.xstringGetString(err_xstring); OConsole.oprint(err_str); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitFail(); } OConsole.oprint (mappedID); mapDefnTbl.destroy(); tokenValueTbl.destroy(); Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.ConnexRefMapManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; public class OCRetrieveFlexMapLogicByUserId implements IScript { public void execute(IContainerContext context) throws OException { Table mapDefnTbl; try { // Retrieve a table containing the cached flexible map logic data // specified by Map User Id. mapDefnTbl = ConnexRefMapManager.retrieveFlexMapLogicByUser(20004); mapDefnTbl.viewTable(); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } mapDefnTbl.destroy(); } }
```

```java
import com.olf.openjvs.ConnexRefMapManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; public class RetrieveFlexMapLogicByUserName implements IScript { public void execute(IContainerContext context) throws OException { Table mapDefnTbl; try { // Retrieve a table containing the cached flexible map logic data // specified by Map User Name. mapDefnTbl = ConnexRefMapManager.retrieveFlexMapLogicByUser("LMEGateway"); mapDefnTbl.viewTable(); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } mapDefnTbl.destroy(); } }
```

```java
package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample3 implements IScript { public void execute(IContainerContext context) throws OException { Table tbl; Table tbl2; Table tbl3; try { //Retrieve definition by name qualified by gateway name tbl = ConnexRefMapManager.retrieveFlexMapLogicByDefinition("dfd", "JBroker"); tbl.viewTable(); //Retrieve definition by id tbl2 = ConnexRefMapManager.retrieveFlexMapLogicByDefinition(20067); tbl2.viewTable(); //Retrieve definition by name tbl3 = ConnexRefMapManager.retrieveFlexMapLogicByDefinition("dfd"); tbl3.viewTable(); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } } }
```

```java
package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample implements IScript { public void execute(IContainerContext context) throws OException { int mappedID; String mappedValue; String token; Table tokenValueTbl = null; // Add a key token and value. Multiple token/value can be added for logic match lookup try { // Create a Table that allows the specification of key tokens and values. tokenValueTbl = ConnexRefMapManager.createFlexMapLogicTokenValTbl(); // Add Key token and value ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Int Contact", "administrator"); ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Proj Index", "AAD", 1); tokenValueTbl.viewTable(); // Now lets apply the flexible map logic definition to the tokenValueTbl, ConnexRefMapManager.applyFlexMapLogicByDefinition(tokenValueTbl, 20067); // Retrieve the value for the mapped token token = "Int Bunit"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Contact"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Portfolio"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); } catch (OException ex) { if (tokenValueTbl != null) tokenValueTbl.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } tokenValueTbl.destroy(); } }
```

```java
package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample2 implements IScript { public void execute(IContainerContext context) throws OException { int mappedID; String mappedValue; String token; Table tokenValueTbl = null; // Add a key token and value. Multiple token/value can be added for logic match lookup try { // Create a Table that allows the specification of key tokens and values. tokenValueTbl = ConnexRefMapManager.createFlexMapLogicTokenValTbl(); // Add Key token and value ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Int Contact", "administrator"); ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Proj Index", "AAD", 1); //tokenValueTbl.viewTable(); // Now lets apply the flexible map logic definition to the tokenValueTbl, ConnexRefMapManager.applyFlexMapLogicByUser(tokenValueTbl, 20056); // Retrieve the value for the mapped token token = "Int Bunit"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Contact"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Portfolio"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); } catch (OException ex) { if (tokenValueTbl != null) tokenValueTbl.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } tokenValueTbl.destroy(); } }
```

```java
package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample implements IScript { public void execute(IContainerContext context) throws OException { int mappedID; String mappedValue; String token; Table tokenValueTbl = null; // Add a key token and value. Multiple token/value can be added for logic match lookup try { // Create a Table that allows the specification of key tokens and values. tokenValueTbl = ConnexRefMapManager.createFlexMapLogicTokenValTbl(); // Add Key token and value ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Int Contact", "administrator"); ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Proj Index", "AAD", 1); //tokenValueTbl.viewTable(); // Now lets apply the flexible map logic definition to the tokenValueTbl, ConnexRefMapManager.applyFlexMapLogicByUser(tokenValueTbl, "LMEGateway"); // Retrieve the value for the mapped token token = "Int Bunit"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Contact"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Portfolio"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); } catch (OException ex) { if (tokenValueTbl != null) tokenValueTbl.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } tokenValueTbl.destroy(); } }
```

```java
import com.olf.openjvs.*; public class DeleteFlexMapLogicByDefnId implements IScript { public void execute(IContainerContext context) throws OException { // Delete a flexible map logic definition specified by definition name. try { ConnexRefMapManager.deleteFlexMapDefinition(20002); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } } }
```

```java
package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample3 implements IScript { public void execute(IContainerContext context) throws OException { try { // Export the definition specified by the definition id ConnexRefMapManager.exportFlexMapLogicDefinition( "C:\\EndurFindur\\Root\\mainline\\userdir\\trader1\\lme_logic2_20067.csv", 20067); // Export the definition specified by the definition name ConnexRefMapManager.exportFlexMapLogicDefinition( "C:\\EndurFindur\\Root\\mainline\\userdir\\trader1\\lme_logic2_name.csv", "lme_logic2"); // Export the definition specified by the definition name ConnexRefMapManager.exportFlexMapLogicDefinition( "C:\\EndurFindur\\Root\\mainline\\userdir\\trader1\\lme_logic_gtway.csv", "lme_logic", "LMEGateway"); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } } }
```

```java
package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample3 implements IScript { public void execute(IContainerContext context) throws OException { try { //Export definition ConnexRefMapManager.exportFlexMapLogicDefinition("C:\\EndurFindur\\Root\\mainline\\userdir\\trader1\\lme_logic2_name.csv","lme_logic2"); //Open the csv file and rename the definition name before import //Import the definition from the file specified ConnexRefMapManager.importFlexMapLogicDefinition("C:\\EndurFindur\\Root\\mainline\\userdir\\trader1\\lme_logic2_name.csv"); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } } }
```

```java
package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample implements IScript { public void execute(IContainerContext context) throws OException { Table dataTbl = null; try { // Create a Table that allows the specification of tokens and values. dataTbl = ConnexRefMapManager.createFlexMapLogicDataTbl(); // Add token, value, token type (1=key, 2=mapped) and map type (optional: default to 0 for tradebuilder) ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Contact", "administrator", 1); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Proj Index", "AAD", 1); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Exchange", "IPE", 1, 20002); // auxData ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Bunit", "CORP TREASURY", 2); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Contact", "trader1", 2); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Portfolio", "Investments", 2); //dataTbl.viewTable(); // Insert the data to the definition name specified, ConnexRefMapManager.insertFlexMapLogicData(dataTbl, "lme_logic3"); // Insert the data to the definition id specified, ConnexRefMapManager.insertFlexMapLogicData(dataTbl, 20067); } catch (OException ex) { if (dataTbl != null) dataTbl.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } dataTbl.destroy(); } }
```

```java
package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample implements IScript { public void execute(IContainerContext context) throws OException { int mappedID; String mappedValue; String token; Table tokenValueTbl = null; // Add a key token and value. Multiple token/value can be added for logic match lookup try { // Create a Table that allows the specification of key tokens and values. tokenValueTbl = ConnexRefMapManager.createFlexMapLogicTokenValTbl(); // Add Key token and value ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Int Contact", "administrator"); ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Proj Index", "AAD", 1); tokenValueTbl.viewTable(); // Now lets apply the flexible map logic definition to the tokenValueTbl, ConnexRefMapManager.applyFlexMapLogicByDefinition(tokenValueTbl, "lme_logic2"); // Retrieve the value for the mapped token token = "Int Bunit"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Contact"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Portfolio"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); } catch (OException ex) { if (tokenValueTbl != null) tokenValueTbl.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } tokenValueTbl.destroy(); } }
```

```java
package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample implements IScript { public void execute(IContainerContext context) throws OException { int mappedID; String mappedValue; String token; Table tokenValueTbl = null; // Add a key token and value. Multiple token/value can be added for logic match lookup try { // Create a Table that allows the specification of key tokens and values. tokenValueTbl = ConnexRefMapManager.createFlexMapLogicTokenValTbl(); // Add Key token and value ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Int Contact", "administrator"); ConnexRefMapManager.addFlexMapLogicTokenVal(tokenValueTbl, "Proj Index", "AAD", 1); tokenValueTbl.viewTable(); // Now lets apply the flexible map logic definition to the tokenValueTbl, ConnexRefMapManager.applyFlexMapLogicByDefinition(tokenValueTbl, "lme_logic2", "LMEGateway"); // Retrieve the value for the mapped token token = "Int Bunit"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Contact"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); token = "Int Portfolio"; mappedValue = ConnexRefMapManager.retrieveFlexMapLogicMappedValue(tokenValueTbl, token); mappedID = ConnexRefMapManager.retrieveFlexMapLogicMappedId(tokenValueTbl, token); OConsole.oprint("Token: " + token + ", mapped value: " + mappedValue + ", mapped id: " + mappedID); } catch (OException ex) { if (tokenValueTbl != null) tokenValueTbl.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } tokenValueTbl.destroy(); } }
```

```java
import com.olf.openjvs.*; public class DeleteFlexMapLogicByDefnName implements IScript { public void execute(IContainerContext context) throws OException { // Delete a flexible map logic definition specified by definition name. try { ConnexRefMapManager.deleteFlexMapDefinition("test2"); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } } }
```

```java
import com.olf.openjvs.*; public class DeleteFlexMapLogicByDefnName implements IScript { public void execute(IContainerContext context) throws OException { // Delete a flexible map logic definition specified by definition name and map user. try { ConnexRefMapManager.deleteFlexMapDefinition("test2", "EEXGateway"); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } } }
```

```java
package com.customer.cxsample; import com.olf.openjvs.*; public class FlexMapSample implements IScript { public void execute(IContainerContext context) throws OException { Table dataTbl = null; try { // Create a Table that allows the specification of tokens and values. dataTbl = ConnexRefMapManager.createFlexMapLogicDataTbl(); // Add token, value, token type (1=key, 2=mapped) and map type (optional: default to 0 for tradebuilder) ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Contact", "administrator", 1); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Proj Index", "AAD", 1); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Exchange", "IPE", 1, 20002); // auxData ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Bunit", "CORP TREASURY", 2); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Contact", "trader1", 2); ConnexRefMapManager.addFlexMapLogicData(dataTbl, "Int Portfolio", "Investments", 2); //dataTbl.viewTable(); // Insert the data to the specified definition by name qualified by gateway, ConnexRefMapManager.insertFlexMapLogicData(dataTbl, "lme_logic3", "LMEGateway"); // Insert the data to the definition id specified, ConnexRefMapManager.insertFlexMapLogicData(dataTbl, 20067); } catch (OException ex) { if (dataTbl != null) dataTbl.destroy(); OConsole.oprint(ex.getMessage()); throw ex; } dataTbl.destroy(); } }
```

```java
package com.customer.cxsample; // import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMRetrieveMappedValue implements IScript { public void execute(IContainerContext context) throws OException { int mappedID; String mappedValue; Table mapDefnTbl = null; Table tokenValueTbl = null; try { // Retrieve definition for the specified map user and map type mapDefnTbl = ConnexRefMapManager .retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // Mapping Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_ID_TO_VAL, // Mapping Method -1, // Map User Id "LMEGateway", // Map User Name -1, // Map Type Id "tb:tradeBuilder" // Map Type Name ); mapDefnTbl.viewTableForDebugging(); // Create a Table that allows the specification of a Token and In // Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens // can be added to provide a // more efficient way of mapping. The mapping method specified in // the definition retrieval // must be considered when providing the value or id to be mapped. ConnexRefMapManager.addTokenVal(tokenValueTbl, "tb:templateReference", // TokenName "", // ValueToBeMapped 10// IDToBeMapped ); ConnexRefMapManager.addTokenVal(tokenValueTbl, "Int Portfolio", // TokenName "", // ValueToBeMapped 20002// IDToBeMapped ); // Now lets apply the map given the tokenValueTbl, ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl); tokenValueTbl.viewTableForDebugging(); mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "tb:templateReference", null, "AA-17Feb10"); OConsole.oprint("\noCRetrieveMappedValue(tokenValueTbl, \"tb:templateReference\", null, \"AA-17Feb10\"): " + mappedValue); mappedValue = ConnexRefMapManager.oCRetrieveMappedValue(tokenValueTbl, "tb:templateReference", 10); OConsole.oprint("\noCRetrieveMappedValue(tokenValueTbl, \"tb:templateReference\", 10): " + mappedValue); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "tb:templateReference", null, "AA-17Feb10"); OConsole.oprint("\noCRetrieveMappedID(tokenValueTbl, \"tb:templateReference\", null, \"AA-17Feb10\"): " + mappedID); mappedID = ConnexRefMapManager.oCRetrieveMappedID(tokenValueTbl, "tb:templateReference", 10); OConsole.oprint("\noCRetrieveMappedID(tokenValueTbl, \"tb:templateReference\", 10): " + mappedID); } catch (OException ex) { OConsole.oprint(ex.getMessage()); if (mapDefnTbl != null) mapDefnTbl.destroy(); if (tokenValueTbl != null) tokenValueTbl.destroy(); Util.exitFail(); } if (mapDefnTbl != null) mapDefnTbl.destroy(); if (tokenValueTbl != null) tokenValueTbl.destroy(); Util.exitSucceed(); } }
```

```java
package com.customer.cxsample; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMAddData implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub Table intRefTbl = null; Table mapTypeTokenTbl = null; int custom_int_ref_type_id; try { // Create custom internal reference: TestIntRef which has 3 rows intRefTbl = ConnexRefMapManager.createCustomIntRefTypeDataTable(); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 1, "one"); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 2, "two"); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 3, "three"); custom_int_ref_type_id = ConnexRefMapManager.importCustomInternalRefTable("TestIntRef", intRefTbl); // Create custom map type: TestMapType which has 2 tokens: // Token1 using the newly created custom internal reference // Token2 using the system table PARTY_TABLE mapTypeTokenTbl = ConnexRefMapManager.createCustomMapTypeTokensTable(); ConnexRefMapManager.addCustomMapTypeTokenWithCustomIntRefType(mapTypeTokenTbl, 100, "Token1", custom_int_ref_type_id); ConnexRefMapManager.addCustomMapTypeToken(mapTypeTokenTbl, 101, "Token2", SHM_USR_TABLES_ENUM.PARTY_TABLE.toInt()); ConnexRefMapManager.importCustomReferenceMapType("TestMapType", mapTypeTokenTbl); } catch (OException ex) { OConsole.oprint(ex.getMessage()); if (intRefTbl != null) intRefTbl.destroy(); if (mapTypeTokenTbl != null) mapTypeTokenTbl.destroy(); Util.exitFail(); } if (intRefTbl != null) intRefTbl.destroy(); if (mapTypeTokenTbl != null) mapTypeTokenTbl.destroy(); Util.exitSucceed(); } }
```

```java
package com.customer.cxsample; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMAddData implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub Table intRefTbl = null; Table mapTypeTokenTbl = null; int custom_int_ref_type_id; try { // Update custom internal reference id: 20020 intRefTbl = ConnexRefMapManager.createCustomIntRefTypeDataTable(); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 1, "one"); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 2, "two"); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 3, "three"); ConnexRefMapManager.addDataToCustomIntRefTypeDataTable(intRefTbl, 4, "four"); custom_int_ref_type_id = ConnexRefMapManager.importCustomInternalRefTable(20020, intRefTbl); // Update custom map type: 20004 with tokens: // Token1 using the newly created custom internal reference // Token2 using the system table PARTY_TABLE mapTypeTokenTbl = ConnexRefMapManager.createCustomMapTypeTokensTable(); ConnexRefMapManager.addCustomMapTypeTokenWithCustomIntRefType(mapTypeTokenTbl, 100, "Token1", custom_int_ref_type_id); ConnexRefMapManager.addCustomMapTypeToken(mapTypeTokenTbl, 101, "Token3", SHM_USR_TABLES_ENUM.PARTY_TABLE.toInt()); ConnexRefMapManager.importCustomReferenceMapType(20004, mapTypeTokenTbl); } catch (OException ex) { OConsole.oprint(ex.getMessage()); if (intRefTbl != null) intRefTbl.destroy(); if (mapTypeTokenTbl != null) mapTypeTokenTbl.destroy(); Util.exitFail(); } if (intRefTbl != null) intRefTbl.destroy(); if (mapTypeTokenTbl != null) mapTypeTokenTbl.destroy(); Util.exitSucceed(); } }
```

```java
package com.customer.cxsample; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMTest_1 implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table mapTypeTokenTbl_1 = null; Table mapTypeTokenTbl_2 = null; Table tokenTbl = null; try { // Export map type using id mapTypeTokenTbl_1 = Table.tableNew(""); ConnexRefMapManager.exportCustomReferenceMapType(20004, mapTypeTokenTbl_1); mapTypeTokenTbl_1.viewTableForDebugging(); // Export map type using name mapTypeTokenTbl_2 = Table.tableNew(""); ConnexRefMapManager.exportCustomReferenceMapType("TestMapType:", mapTypeTokenTbl_2); mapTypeTokenTbl_2.viewTableForDebugging(); // Build on the map type token table and create a new map type tokenTbl = mapTypeTokenTbl_2.getTable("ref_map_type_tokens_table", 1); ConnexRefMapManager.addCustomMapTypeToken(tokenTbl, 102, "Token2", SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE.toInt()); ConnexRefMapManager.importCustomReferenceMapType("TestMapType2", tokenTbl); // Delete map type using name ConnexRefMapManager.deleteCustomReferenceMapType("TestMapType:"); // Delete map type using name ConnexRefMapManager.deleteCustomReferenceMapType(2003); } catch (OException ex) { OConsole.oprint(ex.getMessage()); if (mapTypeTokenTbl_1 != null) mapTypeTokenTbl_1.destroy(); if (mapTypeTokenTbl_2 != null) mapTypeTokenTbl_2.destroy(); Util.exitFail(); } if (mapTypeTokenTbl_1 != null) mapTypeTokenTbl_1.destroy(); if (mapTypeTokenTbl_2 != null) mapTypeTokenTbl_2.destroy(); Util.exitSucceed(); } }
```

```java
package com.customer.cxsample; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMTest_1 implements IScript { @Override public void execute(IContainerContext arg0) throws OException { try { // Delete custom internal reference by name ConnexRefMapManager.deleteCustomInternalRefTable("CustomIntRef"); // Delete custom internal reference by id ConnexRefMapManager.deleteCustomInternalRefTable(20022); } catch (OException ex) { OConsole.oprint(ex.getMessage()); Util.exitFail(); } Util.exitSucceed(); } }
```

```java
package com.customer.cxsample; // import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMIsTokeMapped implements IScript { public void execute(IContainerContext context) throws OException { int mappedID; String mappedValue; Table mapDefnTbl = null; Table tokenValueTbl = null; try { // Retrieve definition for the specified map user and map type mapDefnTbl = ConnexRefMapManager .retrieveMapDefinitionsByUser( OC_REF_MAP_DIRECTION_ENUM.OC_REF_MGR_MAP_DIRECTION_EXT_TO_INT, // Mapping Direction OC_REF_MAP_MAPPING_METHOD_ENUM.OC_REF_MGR_MAP_METHOD_ID_TO_VAL, // Mapping Method -1, // Map User Id "LMEGateway", // Map User Name -1, // Map Type Id "tb:tradeBuilder" // Map Type Name ); mapDefnTbl.viewTableForDebugging(); // Create a Table that allows the specification of a Token and In // Values and Ids. // Other functions will fill in the Out (Mapped) Values and Ids. tokenValueTbl = ConnexRefMapManager.createTokenValueTbl(); // Add A Token and a in value or id to be mapped. Multiple tokens // can be added to provide a // more efficient way of mapping. The mapping method specified in // the definition retrieval // must be considered when providing the value or id to be mapped. String token2 = "Int Portfolio"; ConnexRefMapManager.addTokenVal(tokenValueTbl, token2, // TokenName "", // ValueToBeMapped 20002// IDToBeMapped ); ConnexRefMapManager.addTokenVal(tokenValueTbl, token2, // TokenName "", // ValueToBeMapped 20004// IDToBeMapped ); // Now lets apply the map given the tokenValueTbl, ConnexRefMapManager.applyReferenceMapDefinition(mapDefnTbl, tokenValueTbl); tokenValueTbl.viewTableForDebugging(); int isMapped = -1; isMapped = ConnexRefMapManager.isTokenMapped(tokenValueTbl, token2, 20002); OConsole.oprint("\nConnexRefMapManager.isTokenMapped(tokenValueTbl, token2, 20002) = " + isMapped); isMapped = ConnexRefMapManager.isTokenMapped(tokenValueTbl, token2, 20004); OConsole.oprint("\nConnexRefMapManager.isTokenMapped(tokenValueTbl, token2, 20004) = " + isMapped); isMapped = ConnexRefMapManager.isTokenMapped(tokenValueTbl, token2, "BLB"); OConsole.oprint("\nConnexRefMapManager.isTokenMapped(tokenValueTbl, token2, \"BLB\") = " + isMapped); isMapped = ConnexRefMapManager.isTokenMapped(tokenValueTbl, token2, "EnBW"); OConsole.oprint("\nConnexRefMapManager.isTokenMapped(tokenValueTbl, token2, \"EnBW\") = " + isMapped); } catch (OException ex) { OConsole.oprint(ex.getMessage()); if (mapDefnTbl != null) mapDefnTbl.destroy(); if (tokenValueTbl != null) tokenValueTbl.destroy(); Util.exitFail(); } if (mapDefnTbl != null) mapDefnTbl.destroy(); if (tokenValueTbl != null) tokenValueTbl.destroy(); Util.exitSucceed(); } }
```

```java
package com.customer.cxsample; // import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RDMMGetRefId implements IScript { public void execute(IContainerContext context) throws OException { try { String refName = "ICE HSC/Waha"; OConsole.oprint("\n" +refName + " = " + ConnexRefMapManager.getRefDataId(0, 20002, refName)); refName = "xx"; OConsole.oprint("\n" +refName + " = " + ConnexRefMapManager.getRefDataId(0, 20002, refName, 1)); } catch (OException ex) { OConsole.oprint(ex.getMessage()); Util.exitFail(); } Util.exitSucceed(); } }
```

```java
package com.customer.cxsample; // import com.olf.openjvs.*; import com.olf.openjvs.enums.TRANF_FIELD; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class RDMMInsertREfMapIntExtEntry implements IScript { public void execute(IContainerContext context) throws OException { try { // Insert a mapping using custom map type and custom internal reference data ConnexRefMapManager.insertRefMapIntExtDataEntry(20157, // Reference Mapping Defintion Id 20004, // Custom map type 100, // Token id from the specified map type 20018, // External ref type id 2, // External ref id of the specified external ref type "two", // External ref value of the specified external ref type 20020, // Custom Internal ref type id 4, // Internal ref id of the specified internal ref type "four" // Internal ref value of the specified internal ref type ); // Insert a mapping using tb:tradeBuilder map type ConnexRefMapManager.insertRefMapIntExtDataEntry(20157, // Reference Mapping Defintion Id 0, // tb:tradeBuilder TRANF_FIELD.TRANF_PROJ_INDEX.toInt(), // Proj Index 20018, // External ref type id 2, // External ref id of the specified external ref type "two", // External ref value of the specified external ref type SHM_USR_TABLES_ENUM.INDEX_TABLE.toInt(), // Internal ref type id 1021756, // Internal ref id of the specified internal ref type "AHD" // Internal ref value of the specified internal ref type ); } catch (OException ex) { OConsole.oprint(ex.getMessage()); Util.exitFail(); } Util.exitSucceed(); } }
```

## Provenance

Embedded pages: `ConnexRefMapManager.html`, `ConnexRefMapManager_1.html`
