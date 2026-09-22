# ConnexUtilityBase

**Package:** `com.olf.openjvs.fnd`  
**Kind:** class  
**Declaration:** `public class ConnexUtilityBase extends java.lang.Object`

Class containing Connex helper methods to support the development of Connex method plugins.

## Constructors

### `ConnexUtilityBase`

```java
public ConnexUtilityBase()
```

No description documented.

## Methods

### `getJobXml`

```java
public static java.lang.String getJobXml(java.lang.String job_id) throws OException
```

Allows the retrieval of either the request or response XML of a completed OC Job. This XML is saved as part of the ORIEN logging functionality and is available from the database. OC allows the user to configure logging. The logging of XML can be turned-off making the XML unavailable for retrieval. Prerequisites: XML for a specific OC job must be available. The logging of job requests and responses can be disabled by an OC user.

**Parameters**
- job_id - A string that represents a valid unique identifier for a Connex job that has been processed.

**Returns:** The function will return the XML string that was retrieved back from the database.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_GetJobXml

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString x_string; String xml_string, errorStr; x_string = Str.xstringNew(); xml_string = ConnexUtilityBase.getJobXml("10234"); if (Str.len(xml_string) <= 0){ errorStr = Str.xstringGetString(x_string); if (Str.len(errorStr) <= 0){ OConsole.oprint(errorStr); } else { OConsole.oprint("no XML available for specified job."); } } } }

### `getJobXml`

```java
public static java.lang.String getJobXml(java.lang.String job_id, int request_response) throws OException
```

Allows the retrieval of either the request or response XML of a completed OC Job. This XML is saved as part of the ORIEN logging functionality and is available from the database. OC allows the user to configure logging. The logging of XML can be turned-off making the XML unavailable for retrieval. Prerequisites: XML for a specific OC job must be available. The logging of job requests and responses can be disabled by an OC user.

**Parameters**
- job_id - A string that represents a valid unique identifier for a Connex job that has been processed.
- request_response - An integer value that represents whether the request or response XML is to be retrieved. A zero value indicates that the request XML is to be retrieved, while a 1 indicates that the response XML is to be retrieved. The enumerations, OC_XML_TYPES_ENUM.REQUEST_XML and OC_XML_TYPES_ENUM.RESPONSE_XML are also available.

**Returns:** The function will return the XML string that was retrieved back from the database.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_GetJobXml

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString x_string; String xml_string, errorStr; x_string = Str.xstringNew(); xml_string = ConnexUtilityBase.getJobXml("10234", OC_XML_TYPES_ENUM.REQUEST_XML.toInt()); if (Str.len(xml_string) <= 0){ errorStr = Str.xstringGetString(x_string); if (Str.len(errorStr) <= 0){ OConsole.oprint(errorStr); } else { OConsole.oprint("no XML available for specified job."); } } } }

### `getJobXml`

```java
public static java.lang.String getJobXml(java.lang.String job_id, int request_response, XString err_xstring) throws OException
```

Allows the retrieval of either the request or response XML of a completed OC Job. This XML is saved as part of the ORIEN logging functionality and is available from the database. OC allows the user to configure logging. The logging of XML can be turned-off making the XML unavailable for retrieval. Prerequisites: XML for a specific OC job must be available. The logging of job requests and responses can be disabled by an OC user.

**Parameters**
- job_id - A string that represents a valid unique identifier for a Connex job that has been processed.
- request_response - An integer value that represents whether the request or response XML is to be retrieved. A zero value indicates that the request XML is to be retrieved, while a 1 indicates that the response XML is to be retrieved. The enumerations, OC_XML_TYPES_ENUM.REQUEST_XML and OC_XML_TYPES_ENUM.RESPONSE_XML are also available.
- err_xstring - (optional, default=0) An Xstring object that will contain a string when an error has occurred (return value is 0). This error string will provide details regarding the failure. See the xstringNew and xstringGetString functions for further details. The default value of 0, indicates that no error messages are to be returned.

**Returns:** The function will return the XML string that was retrieved back from the database.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_GetJobXml

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString x_string; String xml_string, errorStr; x_string = Str.xstringNew(); xml_string = ConnexUtilityBase.getJobXml("10234", OC_XML_TYPES_ENUM.REQUEST_XML.toInt(), x_string); if (Str.len(xml_string) <= 0){ errorStr = Str.xstringGetString(x_string); if (Str.len(errorStr) <= 0){ OConsole.oprint(errorStr); } else { OConsole.oprint("no XML available for specified job."); } } } }

### `getJobXml`

```java
public static java.lang.String getJobXml(java.lang.String job_id, int request_response, XString err_xstring, int activity_id) throws OException
```

Allows the retrieval of either the request or response XML of a completed OC Job. This XML is saved as part of the ORIEN logging functionality and is available from the database. OC allows the user to configure logging. The logging of XML can be turned-off making the XML unavailable for retrieval. Prerequisites: XML for a specific OC job must be available. The logging of job requests and responses can be disabled by an OC user.

**Parameters**
- job_id - A string that represents a valid unique identifier for a Connex job that has been processed.
- request_response - An integer value that represents whether the request or response XML is to be retrieved. A zero value indicates that the request XML is to be retrieved, while a 1 indicates that the response XML is to be retrieved. The enumerations, OC_XML_TYPES_ENUM.REQUEST_XML and OC_XML_TYPES_ENUM.RESPONSE_XML are also available.
- err_xstring - (optional, default=0) An Xstring object that will contain a string when an error has occurred (return value is 0). This error string will provide details regarding the failure. See the xstringNew and xstringGetString functions for further details. The default value of 0, indicates that no error messages are to be returned.
- activity_id - An integer value that represents the unique activity_id of the row of the oc_activity_log table that includes saved XML for the job. Specifically, this argument can be utilized to retrieve different versions of the xml that were saved under the same job_id. The default value of 0, will return the XML with the highest activity_id, that is the latest version of the XML for the specific job_id.

**Returns:** The function will return the XML string that was retrieved back from the database.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_GetJobXml

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString x_string; String xml_string, errorStr; x_string = Str.xstringNew(); xml_string = ConnexUtilityBase.getJobXml("10234", OC_XML_TYPES_ENUM.REQUEST_XML.toInt(), x_string, 0); if (Str.len(xml_string) <= 0){ errorStr = Str.xstringGetString(x_string); if (Str.len(errorStr) <= 0){ OConsole.oprint(errorStr); } else { OConsole.oprint("no XML available for specified job."); } } } }

### `getJobXmlAsTable`

```java
public static Table getJobXmlAsTable(java.lang.String job_id) throws OException
```

Allows the retrieval of either the request or response XML of a completed OC Job as it is represented in a Table Format. The Table Format is generated by calling the function xmlStringToTable given the retrieved XML for the job. This XML is saved as part of the OC logging functionality and is available from the database. OC allows the user to configure logging. The logging of XML can be turned-off making the XML unavailable for retrieval.

**Parameters**
- job_id - A string that represents a valid unique identifier for a Connex job that has been processed.

**Returns:** A table that represents the XML retrieved for the given job and XML type (request or response). The conversion of the XML to this returned table is done by an internal call to the xmlStringToTable OpenJVS function.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_GetJobXmlAsTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString xstring; Table xmlTable; String errorStr; xstring = Str.xstringNew(); xmlTable = Util.NULL_TABLE; xmlTable = ConnexUtilityBase.getJobXmlAsTable("10234"); if (xmlTable != Util.NULL_TABLE){ errorStr = Str.xstringGetString(xstring); if (Str.len(errorStr) == 0){ OConsole.oprint (errorStr); } else { OConsole.oprint ("no XML available for specified job."); } } else { xmlTable.viewTable(); xmlTable.destroy(); } } }

### `getJobXmlAsTable`

```java
public static Table getJobXmlAsTable(java.lang.String job_id, int request_response) throws OException
```

Allows the retrieval of either the request or response XML of a completed OC Job as it is represented in a Table Format. The Table Format is generated by calling the function xmlStringToTable given the retrieved XML for the job. This XML is saved as part of the OC logging functionality and is available from the database. OC allows the user to configure logging. The logging of XML can be turned-off making the XML unavailable for retrieval.

**Parameters**
- job_id - A string that represents a valid unique identifier for a Connex job that has been processed.
- request_response - An integer value that represents whether the request or response XML is to be retrieved. A zero value indicates that the request XML is to be retrieved, while a 1 indicates that the response XML is to be retrieved. The enumerations, OC_XML_TYPES_ENUM.REQUEST_XML and OC_XML_TYPES_ENUM.RESPONSE_XML are also available.

**Returns:** A table that represents the XML retrieved for the given job and XML type (request or response). The conversion of the XML to this returned table is done by an internal call to the xmlStringToTable OpenJVS function.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_GetJobXmlAsTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString xstring; Table xmlTable; String errorStr; xstring = Str.xstringNew(); xmlTable = Util.NULL_TABLE; xmlTable = ConnexUtilityBase.getJobXmlAsTable("10234", OC_XML_TYPES_ENUM.REQUEST_XML.toInt()); if (xmlTable != Util.NULL_TABLE){ errorStr = Str.xstringGetString(xstring); if (Str.len(errorStr) == 0){ OConsole.oprint (errorStr); } else { OConsole.oprint ("no XML available for specified job."); } } else { xmlTable.viewTable(); xmlTable.destroy(); } } }

### `getJobXmlAsTable`

```java
public static Table getJobXmlAsTable(java.lang.String job_id, int request_response, XString err_xstring) throws OException
```

Allows the retrieval of either the request or response XML of a completed OC Job as it is represented in a Table Format. The Table Format is generated by calling the function xmlStringToTable given the retrieved XML for the job. This XML is saved as part of the OC logging functionality and is available from the database. OC allows the user to configure logging. The logging of XML can be turned-off making the XML unavailable for retrieval.

**Parameters**
- job_id - A string that represents a valid unique identifier for a Connex job that has been processed.
- request_response - An integer value that represents whether the request or response XML is to be retrieved. A zero value indicates that the request XML is to be retrieved, while a 1 indicates that the response XML is to be retrieved. The enumerations, OC_XML_TYPES_ENUM.REQUEST_XML and OC_XML_TYPES_ENUM.RESPONSE_XML are also available.
- err_xstring - (optional, default=0) An Xstring object that will contain a string when an error has occurred (return value is 0). This error string will provide details regarding the failure. See the xstringNew and xstringGetString functions for further details. The default value of 0, indicates that no error messages are to be returned.

**Returns:** A table that represents the XML retrieved for the given job and XML type (request or response). The conversion of the XML to this returned table is done by an internal call to the xmlStringToTable OpenJVS function.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_GetJobXmlAsTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString xstring; Table xmlTable; String errorStr; xstring = Str.xstringNew(); xmlTable = Util.NULL_TABLE; xmlTable = ConnexUtilityBase.getJobXmlAsTable("10234", OC_XML_TYPES_ENUM.REQUEST_XML.toInt(), xstring); if (xmlTable != Util.NULL_TABLE){ errorStr = Str.xstringGetString(xstring); if (Str.len(errorStr) == 0){ OConsole.oprint (errorStr); } else { OConsole.oprint ("no XML available for specified job."); } } else { xmlTable.viewTable(); xmlTable.destroy(); } } }

### `getJobXmlAsTable`

```java
public static Table getJobXmlAsTable(java.lang.String job_id, int request_response, XString err_xstring, int activity_id) throws OException
```

Allows the retrieval of either the request or response XML of a completed OC Job as it is represented in a Table Format. The Table Format is generated by calling the function xmlStringToTable given the retrieved XML for the job. This XML is saved as part of the OC logging functionality and is available from the database. OC allows the user to configure logging. The logging of XML can be turned-off making the XML unavailable for retrieval.

**Parameters**
- job_id - A string that represents a valid unique identifier for a Connex job that has been processed.
- request_response - An integer value that represents whether the request or response XML is to be retrieved. A zero value indicates that the request XML is to be retrieved, while a 1 indicates that the response XML is to be retrieved. The enumerations, OC_XML_TYPES_ENUM.REQUEST_XML and OC_XML_TYPES_ENUM.RESPONSE_XML are also available.
- err_xstring - (optional, default=0) An Xstring object that will contain a string when an error has occurred (return value is 0). This error string will provide details regarding the failure. See the xstringNew and xstringGetString functions for further details. The default value of 0, indicates that no error messages are to be returned.
- activity_id - An integer value that represents the unique activity_id of the row of the oc_activity_log table that includes saved XML for the job. Specifically, this argument can be utilized to retrieve different versions of the xml that were saved under the same job_id. The default value of 0, will return the XML with the highest activity_id, that is the latest version of the XML for the specific job_id.

**Returns:** A table that represents the XML retrieved for the given job and XML type (request or response). The conversion of the XML to this returned table is done by an internal call to the xmlStringToTable OpenJVS function.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_GetJobXmlAsTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString xstring; Table xmlTable; String errorStr; xstring = Str.xstringNew(); xmlTable = Util.NULL_TABLE; xmlTable = ConnexUtilityBase.getJobXmlAsTable("10234", OC_XML_TYPES_ENUM.REQUEST_XML.toInt(), xstring, 0); if (xmlTable != Util.NULL_TABLE){ errorStr = Str.xstringGetString(xstring); if (Str.len(errorStr) == 0){ OConsole.oprint (errorStr); } else { OConsole.oprint ("no XML available for specified job."); } } else { xmlTable.viewTable(); xmlTable.destroy(); } } }

### `retrieveEngineProperties`

```java
public static Table retrieveEngineProperties(int service_group_id) throws OException
```

Function to retrieve properties for the specified engine number within a particular service group. GUI: Connex Property Fields and Values.

**Parameters**
- service_group_id - Service group id for the engine.

**Returns:** If successful, returns a properties table for the specified engine number.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_RetrieveEngineProperties

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = ConnexUtilityBase.retrieveEngineProperties(20134); property_table.viewTable(); } }

### `retrieveEngineProperties`

```java
public static Table retrieveEngineProperties(int service_group_id, int engine_num) throws OException
```

Function to retrieve properties for the specified engine number within a particular service group. GUI: Connex Property Fields and Values.

**Parameters**
- service_group_id - Service group id for the engine.
- engine_num - Engine number within the service group.

**Returns:** If successful, returns a properties table for the specified engine number.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_RetrieveEngineProperties

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = ConnexUtilityBase.retrieveEngineProperties(20134, 1); property_table.viewTable(); } }

### `sgpv`

```java
public static int sgpv(java.lang.String gateway_process_name, int instance_num, java.lang.String property_name, java.lang.String property_value) throws OException
```

Function used for OpenLink Internal Use Only.

**Parameters**
- gateway_process_name -
- instance_num -

**Returns:** Function used for OpenLink Internal Use Only.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** CX_SaveGatewayPropertyValue

**Example:** Function used for OpenLink Internal Use Only.

### `retrieveGatewayProperties`

```java
public static Table retrieveGatewayProperties(java.lang.String gateway_process_name) throws OException
```

Function to retrieve properties for the specified Connex gateway instance. GUI: Connex Property Fields and Values.

**Parameters**
- gateway_process_name - Gateway process name as specified in gateway process definition.

**Returns:** If successful, returns a properties table for the specified gateway.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_RetrieveGatewayProperties

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = ConnexUtilityBase.retrieveGatewayProperties("ICEGateway"); property_table.viewTable(); } }

### `retrieveGatewayProperties`

```java
public static Table retrieveGatewayProperties(java.lang.String gateway_process_name, int instance_num) throws OException
```

Function to retrieve properties for the specified Connex gateway instance. GUI: Connex Property Fields and Values.

**Parameters**
- gateway_process_name - Gateway process name as specified in gateway process definition.
- instance_num - Instance number of the gateway.

**Returns:** If successful, returns a properties table for the specified gateway.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_RetrieveGatewayProperties

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = ConnexUtilityBase.retrieveGatewayProperties("ICEGateway", 1); property_table.viewTable(); } }

### `validateClasspathForGateway`

```java
public static int validateClasspathForGateway(int process_mgr_id, java.lang.String classpath_var, Table details_tbl) throws OException
```

This function allows the specification of a Gateway's unique definition ID (see the process_manager_definition database table) and the current classpath environment variable for validation purposes. Prerequisites: A Gateway definition needs to be imported to the database and the gateway needs to be Java based.

**Parameters**
- process_mgr_id - The unique id given to a Gateway process definition (see the process_manager_definition database table).
- classpath_var - The name of the classpath environment variable specified on the argument line of the process definition (eg %MyClasspath%). Leveve the % signs out.
- details_tbl - Table that will hold three sub tables. The first sub table located in the "req_value" column will hold the list of required elements. The second sub table located in the "good_value" column will hold the list of validated elements.The third sub table located in the "bad_value" column will hold the list of unvalidated (could not locate) elements.

**Returns:** A return integer indicated success (1), failure (0) or failure due to an undefined classptah vriable (-1).

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ValidateClasspathForGateway

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table detailsTbl, badResultsTbl; int retVal, totalRows; detailsTbl = Table.tableNew("Classpath Details"); retVal = ConnexUtilityBase.validateClasspathForGateway(20004, "MyClasspath", detailsTbl); if (retVal <= 0){ // Obtain the bad results and publish them out.. badResultsTbl = detailsTbl.getTable("bad_value", 1); totalRows = badResultsTbl.getNumRows(); for (int row = 1; row <= totalRows; row++){ OConsole.oprint("Classpath problem: Cannot locate " + badResultsTbl.getString(1, row)); } detailsTbl.destroy(); } } }

### `scriptGetDbName`

```java
public static java.lang.String scriptGetDbName() throws OException
```

Allows the retrieval of the currently utilized database when running a Connex Method Script. Retrieves the database name without any overhead (no table estanchiation or messaging). Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns a string that contains the database name.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetDbName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String db_name; db_name = ConnexUtilityBase.scriptGetDbName(); OConsole.oprint(db_name); } }

### `scriptGetDbServerName`

```java
public static java.lang.String scriptGetDbServerName() throws OException
```

Returns the name of the database server tat is currently being utilized by the process. Returns te database server's name without any overhead (no table estanchiated or messaging). Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns a string that contains the database server's name.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetDbServerName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String db_server_name; db_server_name = ConnexUtilityBase.scriptGetDbServerName(); OConsole.oprint(db_server_name); } }

### `scriptGetClusterName`

```java
public static java.lang.String scriptGetClusterName() throws OException
```

Returns a string that contains the name of the Cluster that is being utilized to run the specific Connex Method Script Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns a string with the name of the current Connex Cluster.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetClusterName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetClusterName(); OConsole.oprint(name); } }

### `scriptGetServiceName`

```java
public static java.lang.String scriptGetServiceName() throws OException
```

Returns a string that contains the name of the Connex Service that is being utilized to run the specific Connex Method Script Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns a string with the name of the current Connex Service.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetServiceName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetServiceName(); OConsole.oprint(name); } }

### `scriptGetClusterID`

```java
public static int scriptGetClusterID() throws OException
```

Returns the unique ID of the Currently utilized Connex Cluster. Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns an integer with the value of the unique ID for the currently utilized Connex Cluster.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetClusterID

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int id; id = ConnexUtilityBase.scriptGetClusterID(); OConsole.oprint(id); } }

### `scriptGetServiceID`

```java
public static int scriptGetServiceID() throws OException
```

Returns the unique ID of the Currently utilized Connex Service. Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns an integer with the value of the unique ID for the currently utilized Connex Service.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetServiceID

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int id; id = ConnexUtilityBase.scriptGetServiceID(); OConsole.oprint(id); } }

### `scriptGetXmlEngineID`

```java
public static int scriptGetXmlEngineID() throws OException
```

Retrieves the number of the XML Engine that is currently riunning the specific OpenJVS script (eg 1, 2, 3...). Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns an integer with the value equal to the current Connex XML engine that is executing the OpenJVS Script as a method script.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetXmlEngineID

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int id; id = ConnexUtilityBase.scriptGetXmlEngineID(); OConsole.oprint(id); } }

### `scriptGetServerNodeID`

```java
public static int scriptGetServerNodeID() throws OException
```

Retrives the unique ID of the current server node that is hosting the Connex XML Engine that is running the specific OpenJVS script. Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns an integer with the unique ID of the Server Node that is hosting the partiular XML Engine that is running the specific OpenJVS script.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetServerNodeID

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int id; id = ConnexUtilityBase.scriptGetServerNodeID(); OConsole.oprint(id); } }

### `scriptGetServerNodeName`

```java
public static java.lang.String scriptGetServerNodeName() throws OException
```

Returns the name of the server node that is currently hosting the Connex XML Engine that is currently executing the specific OpenJVS script. Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns a string that is the name of the Server Node that is hosting the Connex XML Engine executing the specific script.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetServerNodeName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetServerNodeName(); OConsole.oprint(name); } }

### `scriptGetRequestStyleSheet`

```java
public static java.lang.String scriptGetRequestStyleSheet() throws OException
```

Retrieves the name of the stylesheet that was specified in the request XML to a Connex Engine (contents as specified by a <?xml-stylesheet type="text/css"?> element). Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns a string containg the name of the stylesheet (and path) as specified by the xml-stlyesheet XML element.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetRequestStyleSheet

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestStyleSheet(); OConsole.oprint(name); } }

### `scriptGetRequestJobID`

```java
public static java.lang.String scriptGetRequestJobID() throws OException
```

Rtrieves the specified job id (unique string) that was given to the particular request that is currently being serviced by the specific Connex XML Engine running the specific script. Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns a string that is th unique job id that was given the particular request being currently served by the Connex XML Engine executing the specific script.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetRequestJobID

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestJobID(); OConsole.oprint(name); } }

### `scriptGetRequestSenderName`

```java
public static java.lang.String scriptGetRequestSenderName() throws OException
```

Retrieves the name of the request sender to a Connex Cluster. If the sender was a Gateway, then the function will return the name of the Gateway. If the sender was not a Gateway, then it will return the name of the transport (RV or ECOM) that was utilized to send the request. Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns a string that is the name of the request sender to a Connex Cluster. If the sender was a Gateway, then the function will return the name of the Gateway. If the sender was not a Gateway, then it will return the name of the transport (RV or ECOM) that was utilized to send the request.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetRequestSenderName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestSenderName(); OConsole.oprint(name); } }

### `scriptGetRequestSenderID`

```java
public static int scriptGetRequestSenderID() throws OException
```

Retrieves the id of the request sender to a Connex Cluster. If the sender was a Gateway, then the function will return the id of the Gateway Graoup. If the sender was not a Gateway, then it will return a -1. Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns an integer which is the id of the request sender to a Connex Cluster. If the sender was a Gateway, then the function will return the id of the Gateway. If the sender was not a Gateway, then it will return -1.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetRequestSenderID

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int id; id = ConnexUtilityBase.scriptGetRequestSenderID(); OConsole.oprint(id); } }

### `scriptGetRequestGatewayName`

```java
public static java.lang.String scriptGetRequestGatewayName() throws OException
```

Retrieves the name of the gateway (process manager name) that sent the request to a Connex Cluster. Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns a string that is the name of the gateway (process manager name) that sent the request to a Connex Cluster.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetRequestGatewayName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestGatewayName(); //MQGateway OConsole.oprint(name); } }

### `scriptGetRequestGatewayInstanceName`

```java
public static java.lang.String scriptGetRequestGatewayInstanceName() throws OException
```

Retrieves the name of the gateway with instance number that sent the request to a Connex Cluster. Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns a string that is the name of the gateway with instance number that sent the request to a Connex Cluster.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetRequestGatewayInstanceName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestGatewayInstanceName(); //MQGateway 2 = second instance of MQGateway OConsole.oprint(name); } }

### `scriptGetRequestGatewayGroupName`

```java
public static java.lang.String scriptGetRequestGatewayGroupName() throws OException
```

Retrieves the name of the gateway group of the gateway that sent the request to a Connex Cluster. Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns a string that is the name of the gateway group of the gateway that sent the request to a Connex Cluster.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetRequestGatewayGroupName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestGatewayGroupName(); //MQGateway_1 = second gateway group OConsole.oprint(name); } }

### `scriptGetRequestUserName`

```java
public static java.lang.String scriptGetRequestUserName() throws OException
```

Retrieves the name of the user (configured Endur/Findur) user that sent the request to a Connex Cluster. Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns a string that is the name of the user (configured Endur/Findur) that sent the request to a Connex Cluster.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetRequestUserName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestUserName(); OConsole.oprint(name); } }

### `scriptGetRequestClientID`

```java
public static java.lang.String scriptGetRequestClientID() throws OException
```

Retrieves the unique ID given to the request XML by the sender of the XML. For standard Connex XML Schema this is the contents of the <si:reqTag> provided by the request XML. Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns a string with the unique ID given to the request XML by the sender of the XML. For standard Connex XML Schema this is the contents of the <si:reqTag> provided by the request XML.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetRequestClientID

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestClientID(); OConsole.oprint(name); } }

### `scriptGetRequestClientTag`

```java
public static java.lang.String scriptGetRequestClientTag() throws OException
```

Retrieves the unique Tag given to the request XML by the sender of the XML. For standard Connex XML Schema this is the contents of the <si:reqTag> provided by the request XML. Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns a string that is the unique Tag given to the request XML by the sender of the XML. For standard Connex XML Schema this is the contents of the <si:reqTag> provided by the request XML.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetRequestClientTag

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestClientTag(); OConsole.oprint(name); } }

### `scriptGetRequestMethodID`

```java
public static int scriptGetRequestMethodID() throws OException
```

Retrieve the unique ID for the particular Connex method that is currently executing the specific OpenJVS script that contains this function. Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns a string that contains the unique ID for the particular Connex method that is currently executing the specific OpenJVS script that contains this function.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetRequestMethodID

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int id; id = ConnexUtilityBase.scriptGetRequestMethodID(); OConsole.oprint(id); } }

### `scriptGetRequestMethodClassName`

```java
public static java.lang.String scriptGetRequestMethodClassName() throws OException
```

Retrieves the class (trade, util, push...) of the particular method that is currently executing in a Connex Engine that is running an OpenJVS script that contains this function. Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns a string that contains the class (trade, util, push...) of the particular method that is currently executing in a Connex Engine that is running an OpenJVS script that contains this function.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetRequestMethodClassName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestMethodClassName(); OConsole.oprint(name); } }

### `scriptGetRequestMethodName`

```java
public static java.lang.String scriptGetRequestMethodName() throws OException
```

Retrieves the name of current method that is being executed by a request to a Connex Cluster. This method is configured to run a specific OpenJVS script that contains this function. Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns a string containing the name of current method that is being executed by a request to a Connex Cluster. This method is configured to run a specific OpenJVS script that contains this function.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetRequestMethodName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestMethodName(); OConsole.oprint(name); } }

### `scriptGetRequestMethodProcessPartyCodesFlag`

```java
public static int scriptGetRequestMethodProcessPartyCodesFlag() throws OException
```

Retrieves the state of a flag that determines whether Connex functions will process party codes (eg BIC and DUNS) as the contents of party fields in the Connex tradeBuilder. The processing takes the form of mapping the BIC and DUNS codes to the appropriate party names when saving and retrieving trades. This flag is configured by the Connex method via its method configuration or it can be passed in with a specfic tag (usePartyCodes) in the tradeBuilder XML. Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns a integer (0 or 1) indicating the state of a flag that determines whether Connex functions will process party codes (eg BIC and DUNS) as the contents of party fields in the Connex tradeBuilder. The processing takes the form of mapping the BIC and DUNS codes to the appropriate party names when saving and retrieving trades. This flag is configured by the Connex method via its method configuration or it can be passed in with a specfic tag (usePartyCodes) in the tradeBuilder XML.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetRequestMethodProcessPartyCodesFlag

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int id; id = ConnexUtilityBase.scriptGetRequestMethodProcessPartyCodesFlag(); OConsole.oprint(id); } }

### `scriptGetRequestMethodDisableDatatypeFlag`

```java
public static int scriptGetRequestMethodDisableDatatypeFlag() throws OException
```

Returns the state of the disable datatype flag (0 or 1), which reflects whether Connex XML will contain attributes that detail the type of data that is contained in a XML element. The types can be either str (string), int (integer), dbl (double), dateTime, or any of the available objects supported by Connex (list, tradeBuilder...). The flag that dictates whether datatype attributes are provided can be set on individual methods through their advanced properties or the environment variable, AB_OC_DISABLE_DATATYPE_ATTRIBUTE, can be used to turn off the attribute across all methods. Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns an integer, 0 or 1, 1 representing that the datatype attribute will be suppressed.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetRequestMethodDisableDatatypeFlag

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int id; id = ConnexUtilityBase.scriptGetRequestMethodDisableDatatypeFlag(); OConsole.oprint(id); } }

### `scriptHasMethodPreProcess`

```java
public static int scriptHasMethodPreProcess() throws OException
```

During the execution of a Connex method script, this function can be utilized to determine whether a pre-process has executed prior. Context: Can only be utilzed within the context of a Connex method.

**Returns:** Returns an integer. A return value of "1" indicates that there was a pre-process executed prior. A return value of "0" indicates that there was no pre-process executed prior.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_HasMethodPreProcess

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (ConnexUtilityBase.scriptHasMethodPreProcess() != 0){ // Do something } } }

### `scriptHasMethodPostProcess`

```java
public static int scriptHasMethodPostProcess() throws OException
```

During the execution of a Connex method script, this function can be utilzed to determine if the method is configured to run a post process operation (Connex specific post process ops). Context: Can only be utilized in the context of a Connex method script.

**Returns:** Returns an integer value. A return value of "1", indicates that a post process script has been configured and will exeute upon successful completion of the Connex method script. A return value of "0", indicates that no post process script is configured.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_HasMethodPostProcess

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; int tran_num = 20001; //Retrieve A Transaction try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } if (ConnexUtilityBase.scriptHasMethodPostProcess() != 0){ // This copies the transaction and stores it for usage by the post process of this method. ConnexUtilityBase.scriptSetTran(tran); } //Destroy Retrieved A Transaction tran.destroy(); } }

### `scriptGetRequestClientMethodID`

```java
public static java.lang.String scriptGetRequestClientMethodID() throws OException
```

Returns the contents of the meth:id tag of the Connex request XML. This id is a given by the sender of the XML and can be utilized to recognize the particular method that was sent during the reciept of response data. Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns a string that contains the contents of the meth:id tag of the Connex request XML. This id is a given by the sender of the XML and can be utilized to recognize the particular method that was sent during the reciept of response data.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetRequestClientMethodID

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestClientMethodID(); OConsole.oprint(name); } }

### `scriptGetRequestClientMethodTag`

```java
public static java.lang.String scriptGetRequestClientMethodTag() throws OException
```

Returns the contents of the meth:tag element of the Connex request XML. This tag is given by the sender of the XML and can be utilized to recognize the particular method that was sent during the reciept of response data. Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns a string with the contents of the meth:tag element of the Connex request XML. This tag is given by the sender of the XML and can be utilized to recognize the particular method that was sent during the reciept of response data.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetRequestClientMethodTag

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestClientMethodTag(); OConsole.oprint(name); } }

### `scriptGetRequestMethodConnections`

```java
public static Table scriptGetRequestMethodConnections() throws OException
```

Returns a table that contains the connections that are tied to the method that is currently executing in Connex and contains this method call. Connections are parameters that detail the connection to an external system through a particular protocol (eg. FIX). These parameters detail the recipient of messages and other specifics that allow for proper communication. Connections are free formed sets of parameters that can be attached to specific Connex Methods (eg pushFXTrades) and can be utilized to direct the XML to a specific recipient through a specific protocol (eg FIX). Prerequisites: The particular Connex Method being executed needs to be configured with a connection(s). Otherwise the table returned will be empty. Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns a table that contains the connections that are tied to the method that is currently executing in Connex and contains this method call. Connections are parameters that detail the connection to an external system through a particular protocol (eg. FIX). These parameters detail the recipient of messages and other specifics that allow for proper communication.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetRequestMethodConnections

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table cnx_tbl; cnx_tbl = ConnexUtilityBase.scriptGetRequestMethodConnections(); cnx_tbl.viewTable(); cnx_tbl.destroy(); } }

### `scriptGetRequestDetailsTable`

```java
public static Table scriptGetRequestDetailsTable() throws OException
```

Returns a table with columns as shown below. The table will contain one row and the row will have values for the specific parameters regarding the XML Engine, the Request and the Method that is currently being executed and containing this particular function. There exists individaul functions that can retrieve the same parameters, see the OpenJVS glossary for more details. oc_info = tableNew ("ConnexInfo"); addCol (oc_info, "db_name" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "db_server" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "cluster_name" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "cluster_id" , COL_TYPE_ENUM.COL_INT); addCol (oc_info, "engine_number" , COL_TYPE_ENUM.COL_INT); addCol (oc_info, "server_node_id" , COL_TYPE_ENUM.COL_INT); addCol (oc_info, "server_node_name" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "job_id" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "stylesheet" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "sender_name" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "sender_id" , COL_TYPE_ENUM.COL_INT); addCol (oc_info, "user_name" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "request_id" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "request_tag" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "method_id" , COL_TYPE_ENUM.COL_INT); addCol (oc_info, "method_name" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "method_class" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "request_method_id" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "request_method_tag" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "disable_datatype_flag" , COL_TYPE_ENUM.COL_INT); addCol (oc_info, "process_party_codes_flag", COL_TYPE_ENUM.COL_INT); addCol (oc_info, "ExtConnections" , COL_TYPE_ENUM.COL_TABLE); This function allows for the same functionality that was available in pre V82 versions, whereby a table was placed in the argt table presented to Connex method scripts. The table was found in the column called ConnexInfo. Context: Must be utilized only in a script that is executing within a Connex XML Engine.

**Returns:** Returns a table with columns as shown below. The table will contain one row and the row will have values for the specific parameters regarding the XML Engine, the Request and the Method that is currently being executed and containing this particular function. There exists individaul functions that can retrieve the same parameters, see the OpenJVS Glossary for more details. oc_info = tableNew ("ConnexInfo"); addCol (oc_info, "db_name" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "db_server" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "cluster_name" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "cluster_id" , COL_TYPE_ENUM.COL_INT); addCol (oc_info, "engine_number" , COL_TYPE_ENUM.COL_INT); addCol (oc_info, "server_node_id" , COL_TYPE_ENUM.COL_INT); addCol (oc_info, "server_node_name" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "job_id" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "stylesheet" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "sender_name" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "sender_id" , COL_TYPE_ENUM.COL_INT); addCol (oc_info, "user_name" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "request_id" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "request_tag" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "method_id" , COL_TYPE_ENUM.COL_INT); addCol (oc_info, "method_name" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "method_class" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "request_method_id" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "request_method_tag" , COL_TYPE_ENUM.COL_STRING); addCol (oc_info, "disable_datatype_flag" , COL_TYPE_ENUM.COL_INT); addCol (oc_info, "process_party_codes_flag", COL_TYPE_ENUM.COL_INT); addCol (oc_info, "ExtConnections" , COL_TYPE_ENUM.COL_TABLE);

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetRequestDetailsTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table oc_info; oc_info = ConnexUtilityBase.scriptGetRequestDetailsTable(); oc_info.viewTable(); oc_info.destroy(); } }

### `scriptGetMethodExceptionTable`

```java
public static Table scriptGetMethodExceptionTable() throws OException
```

Allows the retrieval of exception information when a Connex Method Exception script is executing. The exception information can be then sent out as a notification using other OpenJVS functionality. This is outlined in a Std Method Exception script that is provided with the Connex framework. Look at the Std_Method_Exception.mls file provided by a Connex installation. Context: The retrieval of data will only work in the context of a Method Exception script as configured in the Connex method viewer. If the function is run outside of this context the return values will be zero for ints and null for strings and tables.

**Returns:** The GetMethodExceptionTable function will return a table with the following columns: addCol (exc_info, "EXC.hospitalStatus", COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.gatewayId" , COL_TYPE_ENUM.COL_INT); addCol (exc_info, "EXC.messageId" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.messageSubId" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.methodName" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.methodPhase" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.errorCode" , COL_TYPE_ENUM.COL_INT); addCol (exc_info, "EXC.errorMsg" , COL_TYPE_ENUM.COL_STRING); There is a corresponding function that will return the specific values in this table without knowledge of column names.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetMethodExceptionTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String hospitalStatusStr, messageIdStr, messageSubIdStr, methodName, methodPhaseStr, errorMessage; int gatewayId, errorCode; if (ConnexUtilityBase.scriptIsThereAMethodException() != 0){ hospitalStatusStr = ConnexUtilityBase.scriptGetMethodExceptionHospitalStatus(); gatewayId = ConnexUtilityBase.scriptGetMethodExceptionSenderId(); // Equivalent to the Request ID from the Request XML messageIdStr = ConnexUtilityBase.scriptGetMethodExceptionMessageId(); // Equivalent to the Client Method ID from the Request XML. messageSubIdStr = ConnexUtilityBase.scriptGetMethodExceptionMessageSubId(); methodName = ConnexUtilityBase.scriptGetMethodExceptionMethodName(); // Method Phase - Initialization, Pre-Process, Main, or Post-Process. methodPhaseStr = ConnexUtilityBase.scriptGetMethodExceptionMethodPhase(); errorCode = ConnexUtilityBase.scriptGetMethodExceptionErrorCode(); errorMessage = ConnexUtilityBase.scriptGetMethodExceptionErrorMessage(); } else { hospitalStatusStr = "Unknown"; gatewayId = 0; messageIdStr = "Unknown"; messageSubIdStr = "Unknown"; methodName = "Unknown"; methodPhaseStr = "Unknown"; errorCode = 0; errorMessage = "Unknown"; } } }

### `scriptGetRequestArgTable`

```java
public static Table scriptGetRequestArgTable() throws OException
```

In the context of a Connex Post Process script this function allows the retrieval of the original argument table that was built off of the request XML. This provides access to request related data ffrom a post process, which typivcally is dealing with the results of a method call. Replaces the retrieval of a table from the argument table (argt) passed to a Post process under the column name "request_argt". Prerequisites: A request to the Connex framework with a method call that takes an argument. Context: This function will only return the request table when called from within a Connex post-process script.

**Returns:** Returns a table that was created by the TABLE_XmlStringToTable() call made by the Connex framework to create an argument table for method processing.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetRequestArgTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table requestTbl; int documentId; requestTbl = ConnexUtilityBase.scriptGetRequestArgTable(); documentId = 0; if (requestTbl.getColNum("doc_id") > 0){ documentId = requestTbl.getInt("doc_id", 1); } } }

### `scriptGetRequestXml`

```java
public static java.lang.String scriptGetRequestXml() throws OException
```

No description documented.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetRequestXml

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestXml(); OConsole.oprint(name); } }

### `scriptGetRequestSrcInfoTable`

```java
public static Table scriptGetRequestSrcInfoTable() throws OException
```

This function will return the src info table from a Request. Context: Must be run within a Connex Method script.

**Returns:** Returns a tble that contains source information (e.g. user, database, server...).

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetRequestSrcInfoTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = ConnexUtilityBase.scriptGetRequestSrcInfoTable(); t.viewTable(); t.destroy(); } }

### `scriptIsThereAMethodException`

```java
public static int scriptIsThereAMethodException() throws OException
```

Allows the retrieval of exception information when a Connex Method Exception script is executing. The exception information can be then sent out as a notification using other OpenJVS functionality. This is outlined in a Std Method Exception script that is provided with the Connex framework. Look at the Std_Method_Exception.mls file provided by a Connex installation. Context: The retrieval of data will only work in the context of a Method Exception script as configured in the Connex method viewer. If the function is run outside of this context the return values will be zero for ints and null for strings and tables.

**Returns:** The GetMethodExceptionTable function will return a table with the following columns: addCol (exc_info, "EXC.hospitalStatus", COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.gatewayId" , COL_TYPE_ENUM.COL_INT); addCol (exc_info, "EXC.messageId" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.messageSubId" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.methodName" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.methodPhase" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.errorCode" , COL_TYPE_ENUM.COL_INT); addCol (exc_info, "EXC.errorMsg" , COL_TYPE_ENUM.COL_STRING); There is a corresponding function that will return the specific values in this table without knowledge of column names.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_IsThereAMethodException

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String hospitalStatusStr, messageIdStr, messageSubIdStr, methodName, methodPhaseStr, errorMessage; int gatewayId, errorCode; if (ConnexUtilityBase.scriptIsThereAMethodException() != 0){ hospitalStatusStr = ConnexUtilityBase.scriptGetMethodExceptionHospitalStatus(); gatewayId = ConnexUtilityBase.scriptGetMethodExceptionSenderId(); // Equivalent to the Request ID from the Request XML messageIdStr = ConnexUtilityBase.scriptGetMethodExceptionMessageId(); // Equivalent to the Client Method ID from the Request XML. messageSubIdStr = ConnexUtilityBase.scriptGetMethodExceptionMessageSubId(); methodName = ConnexUtilityBase.scriptGetMethodExceptionMethodName(); // Method Phase - Initialization, Pre-Process, Main, or Post-Process. methodPhaseStr = ConnexUtilityBase.scriptGetMethodExceptionMethodPhase(); errorCode = ConnexUtilityBase.scriptGetMethodExceptionErrorCode(); errorMessage = ConnexUtilityBase.scriptGetMethodExceptionErrorMessage(); } else { hospitalStatusStr = "Unknown"; gatewayId = 0; messageIdStr = "Unknown"; messageSubIdStr = "Unknown"; methodName = "Unknown"; methodPhaseStr = "Unknown"; errorCode = 0; errorMessage = "Unknown"; } } }

### `scriptGetMethodExceptionHospitalStatus`

```java
public static java.lang.String scriptGetMethodExceptionHospitalStatus() throws OException
```

Allows the retrieval of exception information when a Connex Method Exception script is executing. The exception information can be then sent out as a notification using other OpenJVS functionality. This is outlined in a Std Method Exception script that is provided with the Connex framework. Look at the Std_Method_Exception.mls file provided by a Connex installation. Context: The retrieval of data will only work in the context of a Method Exception script as configured in the Connex method viewer. If the function is run outside of this context the return values will be zero for ints and null for strings and tables.

**Returns:** The GetMethodExceptionTable function will return a table with the following columns: addCol (exc_info, "EXC.hospitalStatus", COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.gatewayId" , COL_TYPE_ENUM.COL_INT); addCol (exc_info, "EXC.messageId" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.messageSubId" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.methodName" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.methodPhase" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.errorCode" , COL_TYPE_ENUM.COL_INT); addCol (exc_info, "EXC.errorMsg" , COL_TYPE_ENUM.COL_STRING); There is a corresponding function that will return the specific values in this table without knowledge of column names.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetMethodExceptionHospitalStatus

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String hospitalStatusStr, messageIdStr, messageSubIdStr, methodName, methodPhaseStr, errorMessage; int gatewayId, errorCode; if (ConnexUtilityBase.scriptIsThereAMethodException() != 0){ hospitalStatusStr = ConnexUtilityBase.scriptGetMethodExceptionHospitalStatus(); gatewayId = ConnexUtilityBase.scriptGetMethodExceptionSenderId(); // Equivalent to the Request ID from the Request XML messageIdStr = ConnexUtilityBase.scriptGetMethodExceptionMessageId(); // Equivalent to the Client Method ID from the Request XML. messageSubIdStr = ConnexUtilityBase.scriptGetMethodExceptionMessageSubId(); methodName = ConnexUtilityBase.scriptGetMethodExceptionMethodName(); // Method Phase - Initialization, Pre-Process, Main, or Post-Process. methodPhaseStr = ConnexUtilityBase.scriptGetMethodExceptionMethodPhase(); errorCode = ConnexUtilityBase.scriptGetMethodExceptionErrorCode(); errorMessage = ConnexUtilityBase.scriptGetMethodExceptionErrorMessage(); } else { hospitalStatusStr = "Unknown"; gatewayId = 0; messageIdStr = "Unknown"; messageSubIdStr = "Unknown"; methodName = "Unknown"; methodPhaseStr = "Unknown"; errorCode = 0; errorMessage = "Unknown"; } } }

### `scriptGetMethodExceptionSenderId`

```java
public static int scriptGetMethodExceptionSenderId() throws OException
```

Allows the retrieval of exception information when a Connex Method Exception script is executing. The exception information can be then sent out as a notification using other OpenJVS functionality. This is outlined in a Std Method Exception script that is provided with the Connex framework. Look at the Std_Method_Exception.mls file provided by a Connex installation. Context: The retrieval of data will only work in the context of a Method Exception script as configured in the Connex method viewer. If the function is run outside of this context the return values will be zero for ints and null for strings and tables.

**Returns:** The GetMethodExceptionTable function will return a table with the following columns: addCol (exc_info, "EXC.hospitalStatus", COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.gatewayId" , COL_TYPE_ENUM.COL_INT); addCol (exc_info, "EXC.messageId" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.messageSubId" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.methodName" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.methodPhase" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.errorCode" , COL_TYPE_ENUM.COL_INT); addCol (exc_info, "EXC.errorMsg" , COL_TYPE_ENUM.COL_STRING); There is a corresponding function that will return the specific values in this table without knowledge of column names.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetMethodExceptionSenderId

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String hospitalStatusStr, messageIdStr, messageSubIdStr, methodName, methodPhaseStr, errorMessage; int gatewayId, errorCode; if (ConnexUtilityBase.scriptIsThereAMethodException() != 0){ hospitalStatusStr = ConnexUtilityBase.scriptGetMethodExceptionHospitalStatus(); gatewayId = ConnexUtilityBase.scriptGetMethodExceptionSenderId(); // Equivalent to the Request ID from the Request XML messageIdStr = ConnexUtilityBase.scriptGetMethodExceptionMessageId(); // Equivalent to the Client Method ID from the Request XML. messageSubIdStr = ConnexUtilityBase.scriptGetMethodExceptionMessageSubId(); methodName = ConnexUtilityBase.scriptGetMethodExceptionMethodName(); // Method Phase - Initialization, Pre-Process, Main, or Post-Process. methodPhaseStr = ConnexUtilityBase.scriptGetMethodExceptionMethodPhase(); errorCode = ConnexUtilityBase.scriptGetMethodExceptionErrorCode(); errorMessage = ConnexUtilityBase.scriptGetMethodExceptionErrorMessage(); } else { hospitalStatusStr = "Unknown"; gatewayId = 0; messageIdStr = "Unknown"; messageSubIdStr = "Unknown"; methodName = "Unknown"; methodPhaseStr = "Unknown"; errorCode = 0; errorMessage = "Unknown"; } } }

### `scriptGetMethodExceptionMessageId`

```java
public static java.lang.String scriptGetMethodExceptionMessageId() throws OException
```

Allows the retrieval of exception information when a Connex Method Exception script is executing. The exception information can be then sent out as a notification using other OpenJVS functionality. This is outlined in a Std Method Exception script that is provided with the Connex framework. Look at the Std_Method_Exception.mls file provided by a Connex installation. Context: The retrieval of data will only work in the context of a Method Exception script as configured in the Connex method viewer. If the function is run outside of this context the return values will be zero for ints and null for strings and tables.

**Returns:** The GetMethodExceptionTable function will return a table with the following columns: addCol (exc_info, "EXC.hospitalStatus", COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.gatewayId" , COL_TYPE_ENUM.COL_INT); addCol (exc_info, "EXC.messageId" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.messageSubId" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.methodName" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.methodPhase" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.errorCode" , COL_TYPE_ENUM.COL_INT); addCol (exc_info, "EXC.errorMsg" , COL_TYPE_ENUM.COL_STRING); There is a corresponding function that will return the specific values in this table without knowledge of column names.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetMethodExceptionMessageId

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String hospitalStatusStr, messageIdStr, messageSubIdStr, methodName, methodPhaseStr, errorMessage; int gatewayId, errorCode; if (ConnexUtilityBase.scriptIsThereAMethodException() != 0){ hospitalStatusStr = ConnexUtilityBase.scriptGetMethodExceptionHospitalStatus(); gatewayId = ConnexUtilityBase.scriptGetMethodExceptionSenderId(); // Equivalent to the Request ID from the Request XML messageIdStr = ConnexUtilityBase.scriptGetMethodExceptionMessageId(); // Equivalent to the Client Method ID from the Request XML. messageSubIdStr = ConnexUtilityBase.scriptGetMethodExceptionMessageSubId(); methodName = ConnexUtilityBase.scriptGetMethodExceptionMethodName(); // Method Phase - Initialization, Pre-Process, Main, or Post-Process. methodPhaseStr = ConnexUtilityBase.scriptGetMethodExceptionMethodPhase(); errorCode = ConnexUtilityBase.scriptGetMethodExceptionErrorCode(); errorMessage = ConnexUtilityBase.scriptGetMethodExceptionErrorMessage(); } else { hospitalStatusStr = "Unknown"; gatewayId = 0; messageIdStr = "Unknown"; messageSubIdStr = "Unknown"; methodName = "Unknown"; methodPhaseStr = "Unknown"; errorCode = 0; errorMessage = "Unknown"; } } }

### `scriptGetMethodExceptionMessageSubId`

```java
public static java.lang.String scriptGetMethodExceptionMessageSubId() throws OException
```

Allows the retrieval of exception information when a Connex Method Exception script is executing. The exception information can be then sent out as a notification using other OpenJVS functionality. This is outlined in a Std Method Exception script that is provided with the Connex framework. Look at the Std_Method_Exception.mls file provided by a Connex installation. Context: The retrieval of data will only work in the context of a Method Exception script as configured in the Connex method viewer. If the function is run outside of this context the return values will be zero for ints and null for strings and tables.

**Returns:** The GetMethodExceptionTable function will return a table with the following columns: addCol (exc_info, "EXC.hospitalStatus", COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.gatewayId" , COL_TYPE_ENUM.COL_INT); addCol (exc_info, "EXC.messageId" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.messageSubId" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.methodName" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.methodPhase" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.errorCode" , COL_TYPE_ENUM.COL_INT); addCol (exc_info, "EXC.errorMsg" , COL_TYPE_ENUM.COL_STRING); There is a corresponding function that will return the specific values in this table without knowledge of column names.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetMethodExceptionMessageSubId

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String hospitalStatusStr, messageIdStr, messageSubIdStr, methodName, methodPhaseStr, errorMessage; int gatewayId, errorCode; if (ConnexUtilityBase.scriptIsThereAMethodException() != 0){ hospitalStatusStr = ConnexUtilityBase.scriptGetMethodExceptionHospitalStatus(); gatewayId = ConnexUtilityBase.scriptGetMethodExceptionSenderId(); // Equivalent to the Request ID from the Request XML messageIdStr = ConnexUtilityBase.scriptGetMethodExceptionMessageId(); // Equivalent to the Client Method ID from the Request XML. messageSubIdStr = ConnexUtilityBase.scriptGetMethodExceptionMessageSubId(); methodName = ConnexUtilityBase.scriptGetMethodExceptionMethodName(); // Method Phase - Initialization, Pre-Process, Main, or Post-Process. methodPhaseStr = ConnexUtilityBase.scriptGetMethodExceptionMethodPhase(); errorCode = ConnexUtilityBase.scriptGetMethodExceptionErrorCode(); errorMessage = ConnexUtilityBase.scriptGetMethodExceptionErrorMessage(); } else { hospitalStatusStr = "Unknown"; gatewayId = 0; messageIdStr = "Unknown"; messageSubIdStr = "Unknown"; methodName = "Unknown"; methodPhaseStr = "Unknown"; errorCode = 0; errorMessage = "Unknown"; } } }

### `scriptGetMethodExceptionMethodName`

```java
public static java.lang.String scriptGetMethodExceptionMethodName() throws OException
```

Allows the retrieval of exception information when a Connex Method Exception script is executing. The exception information can be then sent out as a notification using other OpenJVS functionality. This is outlined in a Std Method Exception script that is provided with the Connex framework. Look at the Std_Method_Exception.mls file provided by a Connex installation. Context: The retrieval of data will only work in the context of a Method Exception script as configured in the Connex method viewer. If the function is run outside of this context the return values will be zero for ints and null for strings and tables.

**Returns:** The GetMethodExceptionTable function will return a table with the following columns: addCol (exc_info, "EXC.hospitalStatus", COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.gatewayId" , COL_TYPE_ENUM.COL_INT); addCol (exc_info, "EXC.messageId" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.messageSubId" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.methodName" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.methodPhase" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.errorCode" , COL_TYPE_ENUM.COL_INT); addCol (exc_info, "EXC.errorMsg" , COL_TYPE_ENUM.COL_STRING); There is a corresponding function that will return the specific values in this table without knowledge of column names.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetMethodExceptionMethodName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String hospitalStatusStr, messageIdStr, messageSubIdStr, methodName, methodPhaseStr, errorMessage; int gatewayId, errorCode; if (ConnexUtilityBase.scriptIsThereAMethodException() != 0){ hospitalStatusStr = ConnexUtilityBase.scriptGetMethodExceptionHospitalStatus(); gatewayId = ConnexUtilityBase.scriptGetMethodExceptionSenderId(); // Equivalent to the Request ID from the Request XML messageIdStr = ConnexUtilityBase.scriptGetMethodExceptionMessageId(); // Equivalent to the Client Method ID from the Request XML. messageSubIdStr = ConnexUtilityBase.scriptGetMethodExceptionMessageSubId(); methodName = ConnexUtilityBase.scriptGetMethodExceptionMethodName(); // Method Phase - Initialization, Pre-Process, Main, or Post-Process. methodPhaseStr = ConnexUtilityBase.scriptGetMethodExceptionMethodPhase(); errorCode = ConnexUtilityBase.scriptGetMethodExceptionErrorCode(); errorMessage = ConnexUtilityBase.scriptGetMethodExceptionErrorMessage(); } else { hospitalStatusStr = "Unknown"; gatewayId = 0; messageIdStr = "Unknown"; messageSubIdStr = "Unknown"; methodName = "Unknown"; methodPhaseStr = "Unknown"; errorCode = 0; errorMessage = "Unknown"; } } }

### `scriptGetMethodExceptionMethodPhase`

```java
public static java.lang.String scriptGetMethodExceptionMethodPhase() throws OException
```

Allows the retrieval of exception information when a Connex Method Exception script is executing. The exception information can be then sent out as a notification using other OpenJVS functionality. This is outlined in a Std Method Exception script that is provided with the Connex framework. Look at the Std_Method_Exception.mls file provided by a Connex installation. Context: The retrieval of data will only work in the context of a Method Exception script as configured in the Connex method viewer. If the function is run outside of this context the return values will be zero for ints and null for strings and tables.

**Returns:** The GetMethodExceptionTable function will return a table with the following columns: addCol (exc_info, "EXC.hospitalStatus", COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.gatewayId" , COL_TYPE_ENUM.COL_INT); addCol (exc_info, "EXC.messageId" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.messageSubId" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.methodName" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.methodPhase" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.errorCode" , COL_TYPE_ENUM.COL_INT); addCol (exc_info, "EXC.errorMsg" , COL_TYPE_ENUM.COL_STRING); There is a corresponding function that will return the specific values in this table without knowledge of column names.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetMethodExceptionMethodPhase

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String hospitalStatusStr, messageIdStr, messageSubIdStr, methodName, methodPhaseStr, errorMessage; int gatewayId, errorCode; if (ConnexUtilityBase.scriptIsThereAMethodException() != 0){ hospitalStatusStr = ConnexUtilityBase.scriptGetMethodExceptionHospitalStatus(); gatewayId = ConnexUtilityBase.scriptGetMethodExceptionSenderId(); // Equivalent to the Request ID from the Request XML messageIdStr = ConnexUtilityBase.scriptGetMethodExceptionMessageId(); // Equivalent to the Client Method ID from the Request XML. messageSubIdStr = ConnexUtilityBase.scriptGetMethodExceptionMessageSubId(); methodName = ConnexUtilityBase.scriptGetMethodExceptionMethodName(); // Method Phase - Initialization, Pre-Process, Main, or Post-Process. methodPhaseStr = ConnexUtilityBase.scriptGetMethodExceptionMethodPhase(); errorCode = ConnexUtilityBase.scriptGetMethodExceptionErrorCode(); errorMessage = ConnexUtilityBase.scriptGetMethodExceptionErrorMessage(); } else { hospitalStatusStr = "Unknown"; gatewayId = 0; messageIdStr = "Unknown"; messageSubIdStr = "Unknown"; methodName = "Unknown"; methodPhaseStr = "Unknown"; errorCode = 0; errorMessage = "Unknown"; } } }

### `scriptGetMethodExceptionErrorCode`

```java
public static int scriptGetMethodExceptionErrorCode() throws OException
```

Allows the retrieval of exception information when a Connex Method Exception script is executing. The exception information can be then sent out as a notification using other OpenJVS functionality. This is outlined in a Std Method Exception script that is provided with the Connex framework. Look at the Std_Method_Exception.mls file provided by a Connex installation. Context: The retrieval of data will only work in the context of a Method Exception script as configured in the Connex method viewer. If the function is run outside of this context the return values will be zero for ints and null for strings and tables.

**Returns:** The GetMethodExceptionTable function will return a table with the following columns: addCol (exc_info, "EXC.hospitalStatus", COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.gatewayId" , COL_TYPE_ENUM.COL_INT); addCol (exc_info, "EXC.messageId" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.messageSubId" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.methodName" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.methodPhase" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.errorCode" , COL_TYPE_ENUM.COL_INT); addCol (exc_info, "EXC.errorMsg" , COL_TYPE_ENUM.COL_STRING); There is a corresponding function that will return the specific values in this table without knowledge of column names.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetMethodExceptionErrorCode

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String hospitalStatusStr, messageIdStr, messageSubIdStr, methodName, methodPhaseStr, errorMessage; int gatewayId, errorCode; if (ConnexUtilityBase.scriptIsThereAMethodException() != 0){ hospitalStatusStr = ConnexUtilityBase.scriptGetMethodExceptionHospitalStatus(); gatewayId = ConnexUtilityBase.scriptGetMethodExceptionSenderId(); // Equivalent to the Request ID from the Request XML messageIdStr = ConnexUtilityBase.scriptGetMethodExceptionMessageId(); // Equivalent to the Client Method ID from the Request XML. messageSubIdStr = ConnexUtilityBase.scriptGetMethodExceptionMessageSubId(); methodName = ConnexUtilityBase.scriptGetMethodExceptionMethodName(); // Method Phase - Initialization, Pre-Process, Main, or Post-Process. methodPhaseStr = ConnexUtilityBase.scriptGetMethodExceptionMethodPhase(); errorCode = ConnexUtilityBase.scriptGetMethodExceptionErrorCode(); errorMessage = ConnexUtilityBase.scriptGetMethodExceptionErrorMessage(); } else { hospitalStatusStr = "Unknown"; gatewayId = 0; messageIdStr = "Unknown"; messageSubIdStr = "Unknown"; methodName = "Unknown"; methodPhaseStr = "Unknown"; errorCode = 0; errorMessage = "Unknown"; } } }

### `scriptGetMethodExceptionErrorMessage`

```java
public static java.lang.String scriptGetMethodExceptionErrorMessage() throws OException
```

Allows the retrieval of exception information when a Connex Method Exception script is executing. The exception information can be then sent out as a notification using other OpenJVS functionality. This is outlined in a Std Method Exception script that is provided with the Connex framework. Look at the Std_Method_Exception.mls file provided by a Connex installation. Context: The retrieval of data will only work in the context of a Method Exception script as configured in the Connex method viewer. If the function is run outside of this context the return values will be zero for ints and null for strings and tables.

**Returns:** The GetMethodExceptionTable function will return a table with the following columns: addCol (exc_info, "EXC.hospitalStatus", COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.gatewayId" , COL_TYPE_ENUM.COL_INT); addCol (exc_info, "EXC.messageId" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.messageSubId" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.methodName" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.methodPhase" , COL_TYPE_ENUM.COL_STRING); addCol (exc_info, "EXC.errorCode" , COL_TYPE_ENUM.COL_INT); addCol (exc_info, "EXC.errorMsg" , COL_TYPE_ENUM.COL_STRING); There is a corresponding function that will return the specific values in this table without knowledge of column names.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetMethodExceptionErrorMessage

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String hospitalStatusStr, messageIdStr, messageSubIdStr, methodName, methodPhaseStr, errorMessage; int gatewayId, errorCode; if (ConnexUtilityBase.scriptIsThereAMethodException() != 0){ hospitalStatusStr = ConnexUtilityBase.scriptGetMethodExceptionHospitalStatus(); gatewayId = ConnexUtilityBase.scriptGetMethodExceptionSenderId(); // Equivalent to the Request ID from the Request XML messageIdStr = ConnexUtilityBase.scriptGetMethodExceptionMessageId(); // Equivalent to the Client Method ID from the Request XML. messageSubIdStr = ConnexUtilityBase.scriptGetMethodExceptionMessageSubId(); methodName = ConnexUtilityBase.scriptGetMethodExceptionMethodName(); // Method Phase - Initialization, Pre-Process, Main, or Post-Process. methodPhaseStr = ConnexUtilityBase.scriptGetMethodExceptionMethodPhase(); errorCode = ConnexUtilityBase.scriptGetMethodExceptionErrorCode(); errorMessage = ConnexUtilityBase.scriptGetMethodExceptionErrorMessage(); } else { hospitalStatusStr = "Unknown"; gatewayId = 0; messageIdStr = "Unknown"; messageSubIdStr = "Unknown"; methodName = "Unknown"; methodPhaseStr = "Unknown"; errorCode = 0; errorMessage = "Unknown"; } } }

### `setReturnStatus`

```java
public static void setReturnStatus(int status_code, java.lang.String errmsg, Table arg) throws OException
```

Allows the specification of error information from an OC Gear. This information is returned in the response XML. OC Functions are licensed separately. You only get these if you license OC.

**Parameters**
- status_code - Any integer value.
- errmsg - An error message describing an error (No length restrictions).
- arg - A table containing additional information about the error. This table will be converted to an XHTML table and returned in the response XML.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_SetReturnStatus

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String errMsg; int errorCode; errMsg = ""; errorCode = 8; OConsole.oprint("\n" + errMsg + "\n"); ConnexUtilityBase.setReturnStatus(errorCode, errMsg, Util.NULL_TABLE); } }

### `getReturnStatusTable`

```java
public static Table getReturnStatusTable() throws OException
```

Allows the retrieval of the error status table that was saved by the setReturnStatus function. This table may have been set during "C" code operation of an OC helper function. Table is a copy and must be destroyed. First column is an integer column, called methstat:errorCode and contains the enumerated error code. Second column is an string column, called methstat:errorMsg and contains the error details. The last column is the methstat:addInfo column that contains an optional additional info table. The table contains only one row of data. Context: This function can only be utilized in an OC Gear.

**Returns:** Returns a copy of the status table saved by a call to the setReturnStatus function.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_GetReturnStatusTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Table tempTbl, argt; String errMsg; argt = context.getArgumentsTable(); // Retrieve Tran Data tran = ConnexUtilityBase.tradeBuilderToTran(argt); if (Transaction.isNull(tran) != 0){ tempTbl = ConnexUtilityBase.getReturnStatusTable(); errMsg = tempTbl.getString(2, 1); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }

### `setReturnTable`

```java
public static void setReturnTable( Table return_table_jvsgiveupownership, int datatype) throws OException
```

Allows the specification of a return object from an ORIEN gear. This table is converted to XML and is returned in the response XML. OC Functions are licensed separately. You only get these if you license OC. Available data types: OC_DATATYPES_ENUM.OC_DATATYPE_CUSTOM = 0, OC_DATATYPES_ENUM.OC_DATATYPE_LIST, OC_DATATYPES_ENUM.OC_DATATYPE_LISTNAME, OC_DATATYPES_ENUM.OC_DATATYPE_ANALYSIS, OC_DATATYPES_ENUM.OC_DATATYPE_TRADEBUILDER, OC_DATATYPES_ENUM.OC_DATATYPE_CURVE, OC_DATATYPES_ENUM.OC_DATATYPE_TRADEQUERY, OC_DATATYPES_ENUM.OC_DATATYPE_ADHOCQUERY, OC_DATATYPES_ENUM.OC_DATATYPE_HTML_REPORT, OC_DATATYPES_ENUM.OC_DATATYPE_REPORT

**Parameters**
- return_table_jvsgiveupownership - A valid table that details the return object.
- datatype - An integer enumeration describing the object returned. When specifying an OC standard object (list, curve, tradebuilder...), the function applies XML attributes to the object (i.e. namespace). When a custom object is returned, the gear must set the appropriate attributes as described within this document. See the comments below for the available data types.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_SetReturnTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table inputData = Util.NULL_TABLE, convertedInputData; // Convert the data to doubles to allow proper datatyping. // If any of the data is formatted as either 32ND, 64TH or 128TH, conversion cannot be completed. convertedInputData = convert_point_data_to_doubles(inputData); inputData.destroy(); ConnexUtilityBase.setReturnTable(convertedInputData, OC_DATATYPES_ENUM.OC_DATATYPE_CURVE.toInt()); } public Table convert_point_data_to_doubles(Table points) throws OException{ Table doubles; doubles = Table.tableNew(); // convert here return doubles; } }

### `setReturnXml`

```java
public static void setReturnXml(java.lang.String return_xml_str, Table table_to_convert) throws OException
```

No description documented.

**Parameters**
- return_xml_str -
- table_to_convert -

**Throws**
- OException

**AvsFunction:** OC_SetReturnXml

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String return_xml_str = ""; Table table_to_convert = Util.NULL_TABLE; ConnexUtilityBase.setReturnXml(return_xml_str, table_to_convert); } }

### `setReturnXml`

```java
public static void setReturnXml(java.lang.String return_xml_str, Table table_to_convert, int provide_std_wrapper) throws OException
```

No description documented.

**Parameters**
- return_xml_str -
- table_to_convert -
- provide_std_wrapper -

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_SetReturnXml

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String return_xml_str = ""; Table table_to_convert = Util.NULL_TABLE; ConnexUtilityBase.setReturnXml(return_xml_str, table_to_convert, 1); } }

### `setXMLNameSpaceOnTable`

```java
public static int setXMLNameSpaceOnTable( Table table, java.lang.String name_space) throws OException
```

Sets the name space attribute on a table. OC Functions are licensed separately. You only get these if you license OC.

**Parameters**
- table - A table that represents an object to be converted to XML.
- name_space - The name space to be set on the XML at the head element (i.e.. <pty:party xmlns:rpt="urn:or-report">) of the converted object. The string "xmlns:rpt=/urn:or-report/" is set on the table and is retrieved during the conversion to XML.

**Returns:** An integer, indicating success "1" or failure "0". A failure will occur if an empty name space string is provided or an invalid table.

**Throws**
- OException

**AvsFunction:** OC_SetXMLNameSpaceOnTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table objectTable, tempTable; String argumentTag = "", argNameSpace = "", subTableName, tag1 = "", tag1NameSpace = "", tag2NameSpace = ""; int retVal; tempTable = Table.tableNew(); objectTable = Table.tableNew(); subTableName = "subTable"; // Set the proper name on the sub table. objectTable.setTableName(argumentTag); retVal = ConnexUtilityBase.setXMLNameSpaceOnTable(objectTable, argNameSpace); if (objectTable.getColNum(subTableName) > 0){ // Sub Object supplied. If there is a sub-table, set the proper table name. if (objectTable.getColType(subTableName) == COL_TYPE_ENUM.COL_TABLE.toInt()){ tempTable = objectTable.getTable(subTableName, 1); if (tempTable != Util.NULL_TABLE){ tempTable.setTableName(subTableName); // Set the name space on the sub table. if (Str.iEqual(subTableName, tag1) == 1){ retVal = ConnexUtilityBase.setXMLNameSpaceOnTable(tempTable, tag1NameSpace); } else { retVal = ConnexUtilityBase.setXMLNameSpaceOnTable(tempTable, tag2NameSpace); } } } if (objectTable.getColType( subTableName) != COL_TYPE_ENUM.COL_TABLE.toInt() || tempTable == Util.NULL_TABLE){ // // The sub object is null (COL_TYPE_ENUM.COL_TABLE) or has no content (COL_TYPE_ENUM.COL_STRING). Set the name // space on the parent party object, to include the sub object as well. An empty // table column will be remoed from the XML output by the table-to-XML function. // if (Str.iEqual(subTableName, tag1) == 1){ retVal = ConnexUtilityBase.setXMLNameSpaceOnTable(objectTable, argNameSpace + " " + tag1NameSpace); } else { retVal = ConnexUtilityBase.setXMLNameSpaceOnTable(objectTable, argNameSpace + " " + tag2NameSpace); } } } } }

### `retrieveErrorLog`

```java
public static Table retrieveErrorLog() throws OException
```

Allows the retrieval of the OC error log, which may contain errors or warnings logged by a called OpenJVS function. OC Functions are licensed separately. You only get these if you license OC. The enumerations OC_ERRORLOG_MSG_TYPES_ENUM.OC_ERRORLOG_FAILURE (= 0), and OC_ERRORLOG_MSG_TYPES_ENUM.OC_ERRORLOG_WARNING can be used when testing the log types to determine whether an error or warning has been logged. The error log is cleared with each new OC request.

**Returns:** A copy of the error log table, which consists of two columns of data. The first column contains integer values representing the type of log, either a warning or an error. The second column contains the error or warning messages.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_RetrieveErrorLog

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table curveData = Util.NULL_TABLE, errorLog; String curveName, errMsg; int curveId, totalErrors; // Verify that the argt has a valid curve name at a minimum. curveName = curveData.getString(ConnexUtilityBase.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_CURVE_NAME_TAG.toInt()), 1); // Verify that the found name is valid. Allow for case insensitivity. curveId = ConnexCurve.getCurveId(curveName); if (curveId < 0){ // // Check for a Logged Error. // totalErrors = ConnexUtilityBase.numErrorsInErrorLog(); if (totalErrors > 0){ errorLog = ConnexUtilityBase.retrieveErrorLog(); errMsg = "CURVE PROCESS: "; for (int row = 1; row <= totalErrors; row++){ // OC error Log: Col 1(Int) = error type; Col 2(String) = error msg if (errorLog.getInt(1, row) == OC_ERRORLOG_MSG_TYPES_ENUM.OC_ERRORLOG_FAILURE.toInt()){ // ErrorLog entry = 0, WarningLog entry = 1 errMsg = errMsg + errorLog.getString(2, row); } } //error_proc(errMsg, OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); } else { //error_proc("CURVE PROCESS: Unknown curve specified!", OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); } Util.exitFail(); } } }

### `numErrorsInErrorLog`

```java
public static int numErrorsInErrorLog() throws OException
```

Retrieves a count of the number of entries in the OC Error Log. This function can be used to determine if any errors/warnings have been generated during an OpenJVS function call by testing the returned integer against zero. OC Functions are licensed separately. You only get these if you license OC.

**Returns:** An integer value representing the number of errors in the error log.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_NumErrorsInErrorLog

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String curveName, errMsg; Table curveData = Util.NULL_TABLE, errorLog; int curveId, totalErrors; // Verify that the argt has a valid curve name at a minimum. curveName = curveData.getString(ConnexUtilityBase.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_CURVE_NAME_TAG.toInt()), 1); // Verify that the found name is valid. Allow for case insensitivity. curveId = ConnexCurve.getCurveId(curveName); if (curveId < 0){ // // Check for a Logged Error. // totalErrors = ConnexUtilityBase.numErrorsInErrorLog(); if (totalErrors > 0){ errorLog = ConnexUtilityBase.retrieveErrorLog(); errMsg = "CURVE PROCESS: "; for (int row = 1; row <= totalErrors; row++){ // OC error Log: Col 1(Int) = error type; Col 2(String) = error msg if (errorLog.getInt(1, row) == OC_ERRORLOG_MSG_TYPES_ENUM.OC_ERRORLOG_FAILURE.toInt()){ // ErrorLog entry = 0, WarningLog entry = 1 errMsg = errMsg + errorLog.getString( 2, row); } } //error_proc(errMsg, OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); } else { //error_proc("CURVE PROCESS: Unknown curve specified!", OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); } Util.exitFail(); } } }

### `setObjectAuxData`

```java
public static int setObjectAuxData( Table object_tbl, Table aux_tbl, int object_type) throws OException
```

Allows the user to return any auxiliary data on any of the OC objects (i.e.. list, tradebuilder, curve...). OC Functions are licensed separately. You only get these if you license OC. This function should be used in an OC pre or post process gear to allow the transport of any desired data during the execution of an OC method. Currently only supported for the OC tradebuilder object, which is designated by an object type = OC_DATATYPES_ENUM.OC_DATATYPE_TRADEBUILDER. All other objects will return a failure ("0").

**Parameters**
- object_tbl - A properly built table, that meets the requirements of a supported OC object (i.e.. tradebuilder).
- aux_tbl - A table that contains the auxiliary (user-defined) data that is to be attached to the returned object. The aux table is converted to XHTML using the tableToHTML function and is placed in a COL_TYPE_ENUM.COL_STRING called "oad:auxData" of the object_tbl. This will result in XML returned from OC with an embedded XHTML table.
- object_type - An integer value that specifies which standard OC object the object_tbl represents.. The enumerations, OC_DATATYPES_ENUM.OC_DATATYPE_CUSTOM=0, OC_DATATYPES_ENUM.OC_DATATYPE_LIST=1, OC_DATATYPES_ENUM.OC_DATATYPE_LISTNAME=2, OC_DATATYPES_ENUM.OC_DATATYPE_ANALYSIS=3, OC_DATATYPES_ENUM.OC_DATATYPE_TRADEBUILDER=4, OC_DATATYPES_ENUM.OC_DATATYPE_CURVE=5, OC_DATATYPES_ENUM.OC_DATATYPE_TRADEQUERY=6, OC_DATATYPES_ENUM.OC_DATATYPE_ADHOCQUERY=7, OC_DATATYPES_ENUM.OC_DATATYPE_HTML_REPORT=8, or OC_DATATYPES_ENUM.OC_DATATYPE_REPORT=9, can be used.

**Returns:** An integer indicating success ("1") or failure ("0").

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_SetObjectAuxData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table aux_data, tb, retData, argt; argt = context.getArgumentsTable(); // Retrieve the resultant tradebuilder from a tradeRetrieve method call. tb = argt.getTable(1, 1); // Create an auxiliary table of data and set it into the resultant table for return. aux_data = Table.tableNew(); aux_data.addCol("time", COL_TYPE_ENUM.COL_INT); aux_data.addCol("amount", COL_TYPE_ENUM.COL_DOUBLE); aux_data.addNumRows(3); aux_data.setInt(1, 1, 1); aux_data.setInt(1, 2, 2); aux_data.setInt(1, 3, 3); aux_data.setDouble(2, 1, 10.0); aux_data.setDouble(2, 2, 100.0); aux_data.setDouble(2, 3, 1000.0); ConnexUtilityBase.setObjectAuxData(tb, aux_data, OC_DATATYPES_ENUM.OC_DATATYPE_TRADEBUILDER.toInt()); } }

### `setObjectAuxData`

```java
public static int setObjectAuxData( Table object_tbl, Table aux_tbl, int object_type, int show_hidden_cols_and_rows) throws OException
```

Allows the user to return any auxiliary data on any of the OC objects (i.e.. list, tradebuilder, curve...). OC Functions are licensed separately. You only get these if you license OC. This function should be used in an OC pre or post process gear to allow the transport of any desired data during the execution of an OC method. Currently only supported for the OC tradebuilder object, which is designated by an object type = OC_DATATYPES_ENUM.OC_DATATYPE_TRADEBUILDER. All other objects will return a failure ("0").

**Parameters**
- object_tbl - A properly built table, that meets the requirements of a supported OC object (i.e.. tradebuilder).
- aux_tbl - A table that contains the auxiliary (user-defined) data that is to be attached to the returned object. The aux table is converted to XHTML using the tableToHTML function and is placed in a COL_TYPE_ENUM.COL_STRING called "oad:auxData" of the object_tbl. This will result in XML returned from OC with an embedded XHTML table.
- object_type - An integer value that specifies which standard OC object the object_tbl represents.. The enumerations, OC_DATATYPES_ENUM.OC_DATATYPE_CUSTOM=0, OC_DATATYPES_ENUM.OC_DATATYPE_LIST=1, OC_DATATYPES_ENUM.OC_DATATYPE_LISTNAME=2, OC_DATATYPES_ENUM.OC_DATATYPE_ANALYSIS=3, OC_DATATYPES_ENUM.OC_DATATYPE_TRADEBUILDER=4, OC_DATATYPES_ENUM.OC_DATATYPE_CURVE=5, OC_DATATYPES_ENUM.OC_DATATYPE_TRADEQUERY=6, OC_DATATYPES_ENUM.OC_DATATYPE_ADHOCQUERY=7, OC_DATATYPES_ENUM.OC_DATATYPE_HTML_REPORT=8, or OC_DATATYPES_ENUM.OC_DATATYPE_REPORT=9, can be used.
- show_hidden_cols_and_rows - Integer value indicating whether columns and rows that are currently hidden ( colHide and rowHide ) are to be included in the outputted HTML. When XHTML is outputted, a "hidden" attribute is added on the TR and TH elements with a value of "yes" or "no" indicating whether they are hidden or not. The default value of 0 suppress the output of these hidden columns and rows.

**Returns:** An integer indicating success ("1") or failure ("0").

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_SetObjectAuxData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table aux_data, tb, retData, argt; argt = context.getArgumentsTable(); // Retrieve the resultant tradebuilder from a tradeRetrieve method call. tb = argt.getTable(1, 1); // Create an auxiliary table of data and set it into the resultant table for return. aux_data = Table.tableNew(); aux_data.addCol("time", COL_TYPE_ENUM.COL_INT); aux_data.addCol("amount", COL_TYPE_ENUM.COL_DOUBLE); aux_data.addNumRows(3); aux_data.setInt(1, 1, 1); aux_data.setInt(1, 2, 2); aux_data.setInt(1, 3, 3); aux_data.setDouble(2, 1, 10.0); aux_data.setDouble(2, 2, 100.0); aux_data.setDouble(2, 3, 1000.0); ConnexUtilityBase.setObjectAuxData(tb, aux_data, OC_DATATYPES_ENUM.OC_DATATYPE_TRADEBUILDER.toInt(), 1); } }

### `getObjectAuxData`

```java
public static Table getObjectAuxData( Table object_tbl, int object_type) throws OException
```

Retrieve the auxiliary data that has been set into an OC object. OC Functions are licensed separately. You only get these if you license OC. This function should be used in a OC pre or post process gear to allow the retrieval of auxiliary data transported during the execution of an OC method. Currently only supported for the OC tradebuilder object, which is designated by an object type = OC_DATATYPES_ENUM.OC_DATATYPE_TRADEBUILDER. All other objects will return a NULL_TABLE.

**Parameters**
- object_tbl - A properly built table, that meets the requirements of a supported OC object (i.e.. tradebuilder).
- object_type - An integer value that specifies which standard OC object the object_tbl represents. The enumerations, OC_DATATYPES_ENUM.OC_DATATYPE_CUSTOM=0, OC_DATATYPES_ENUM.OC_DATATYPE_LIST=1, OC_DATATYPES_ENUM.OC_DATATYPE_LISTNAME=2, OC_DATATYPES_ENUM.OC_DATATYPE_ANALYSIS=3, OC_DATATYPES_ENUM.OC_DATATYPE_TRADEBUILDER=4, OC_DATATYPES_ENUM.OC_DATATYPE_CURVE=5, OC_DATATYPES_ENUM.OC_DATATYPE_TRADEQUERY=6, OC_DATATYPES_ENUM.OC_DATATYPE_ADHOCQUERY=7, OC_DATATYPES_ENUM.OC_DATATYPE_HTML_REPORT=8, or OC_DATATYPES_ENUM.OC_DATATYPE_REPORT=9, can be used.

**Returns:** A table with the structure of either a XHTML report structure or XHTML table structure as defined for OC. Returns a NULL_TABLE if the object_tbl has no rows or columns.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_GetObjectAuxData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // ConnexUtilityBase.getObjectAuxData allow the retrieval of auxiliary data transported during the // execution of an OC method and cannot be used to retrieve auxdata set // using OC_setObjectAuxdata Table tb, aux_data, argt; argt = context.getArgumentsTable(); // Retrieve aux data from the original request argument. tb = argt.getTable( 2, 1); aux_data = ConnexUtilityBase.getObjectAuxData(tb, OC_DATATYPES_ENUM.OC_DATATYPE_TRADEBUILDER.toInt()); // This data can now be saved to the database using other available functions. aux_data.viewTable(); } }

### `getObjectAuxData`

```java
public static Table getObjectAuxData( Table object_tbl, int object_type, int return_type) throws OException
```

Retrieve the auxiliary data that has been set into an OC object. OC Functions are licensed separately. You only get these if you license OC. This function should be used in a OC pre or post process gear to allow the retrieval of auxiliary data transported during the execution of an OC method. Currently only supported for the OC tradebuilder object, which is designated by an object type = OC_DATATYPES_ENUM.OC_DATATYPE_TRADEBUILDER. All other objects will return a NULL_TABLE.

**Parameters**
- object_tbl - A properly built table, that meets the requirements of a supported OC object (i.e.. tradebuilder).
- object_type - An integer value that specifies which standard OC object the object_tbl represents. The enumerations, OC_DATATYPES_ENUM.OC_DATATYPE_CUSTOM=0, OC_DATATYPES_ENUM.OC_DATATYPE_LIST=1, OC_DATATYPES_ENUM.OC_DATATYPE_LISTNAME=2, OC_DATATYPES_ENUM.OC_DATATYPE_ANALYSIS=3, OC_DATATYPES_ENUM.OC_DATATYPE_TRADEBUILDER=4, OC_DATATYPES_ENUM.OC_DATATYPE_CURVE=5, OC_DATATYPES_ENUM.OC_DATATYPE_TRADEQUERY=6, OC_DATATYPES_ENUM.OC_DATATYPE_ADHOCQUERY=7, OC_DATATYPES_ENUM.OC_DATATYPE_HTML_REPORT=8, or OC_DATATYPES_ENUM.OC_DATATYPE_REPORT=9, can be used.
- return_type - An integer value that represents whether the entire aux data object is to be returned or whether the XHTML table layer is to be removed. The enumerations OC_AUXDATA_RETURN_TYPES_ENUM.OBJECT_RETURN_COMPLETE_AUXDATA = 0, or OC_AUXDATA_RETURN_TYPES_ENUM.OBJECT_RETURN_IMBEDDED_AUXDATA can be used. The return of a complete aux data object indicates the return of a table with the XHTML report structure as defined for OC (see the OC method documentation for further details). The return of the imbedded aux data object, performs a getTable call that retrieves the XHTML table as defined for OC.

**Returns:** A table with the structure of either a XHTML report structure or XHTML table structure as defined for OC. Returns a NULL_TABLE if the object_tbl has no rows or columns.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_GetObjectAuxData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // ConnexUtilityBase.getObjectAuxData allow the retrieval of auxiliary data transported during the // execution of an OC method and cannot be used to retrieve auxdata set // using OC_setObjectAuxdata Table tb, aux_data, argt; argt = context.getArgumentsTable(); // Retrieve aux data from the original request argument. tb = argt.getTable( 2, 1); aux_data = ConnexUtilityBase.getObjectAuxData(tb, OC_DATATYPES_ENUM.OC_DATATYPE_TRADEBUILDER.toInt(), OC_AUXDATA_RETURN_TYPES_ENUM.OBJECT_RETURN_COMPLETE_AUXDATA.toInt()); // This data can now be saved to the database using other available functions. aux_data.viewTable(); } }

### `triggerPush`

```java
public static int triggerPush(java.lang.String push_interface_name, Table push_data) throws OException
```

This function can be used to trigger a standard and configured OC push method (i.e. pushTrade, pushParty or pushCurve). The operation will use the current method configuration as is stored through OC, for the particular push method that is invoked (i.e.. auto complete, service group, certified/non-certified delivery, subject). The function implements the Operation Services Log functionality (as is ordinarily the case when utilizing OC standard push), whereby the completion of the push can be guaranteed. This is accomplished by a mechanism whereby the log maintains a status of job (i.e.. needs to run or completed) and other processes can acknowledge receipt of data or initiate the re-run in the event of failure. This function will not work unless a configured and running OC system is available. OC Functions are licensed separately. You only get these if you license OC. Prerequisites: This function requires a knowledge of OC and its operation. An OC implementation must be up an running somewhere on the network for the given database and database server. Context: This function will not work when called from an OC gear. Security: The user must have the push methods configured by the OC framework, the methods must be both enabled and licensed.

**Parameters**
- push_interface_name - The name of a configured OC interface for the desired push method.
- push_data - A table of data, like the following: FOR "pushTrade", the data table must contain a single row with a valid transaction number in a integer column called "tran_num". The following code can be used to create the proper table: tran_data = tableNew ("tran data"); addCol (tran_data, "tran_num", COL_TYPE_ENUM.COL_INT); addRow (tran_data); setInt (tran_data, 1, 1, 123456); FOR "pushCurve", the data table must contain a single row with a valid curve id in an integer column called "index_id". Furthermore the table needs to indicate whether the push of Universal or Closing data is desired. For closing data pushes a date is needed to indicate the proper saved data set. The following code can be used to create the proper table: curve_data = tableNew ("curve data"); addCol (curve_data, "index_id", COL_TYPE_ENUM.COL_INT); addCol (curve_data, "universal", COL_TYPE_ENUM.COL_INT); addCol (curve_data, "close", COL_TYPE_ENUM.COL_INT); addCol (curve_data, "date", COL_TYPE_ENUM.COL_STRING); addRow (curve_data); setInt (curve_data, 1, 1, 123456); setInt (curve_data, 2, 1, 1); setInt (curve_data, 3, 1, 0); setString (curve_data, 4, 1, ""01/01/2001"); Note that the table indicates that a push of universal data is desired because the "universal" cell contains a one, while the "close" cell contains a zero. In this case, the date cell is ignored and can be omitted. If the "close" cell contains a one and the "universal" cell contains a zero, the date column is required to properly access the desired closing data set. FOR "pushParty", the data table must contain a single row with a valid party id (legal entity or business unit) in an integer column called "party_id". The following code can be used to create the proper table: party_data = tableNew ("party data"); addCol (party_data, "party_id", COL_TYPE_ENUM.COL_INT); addRow (party_data); setInt (party_data, 1, 1, 123456);

**Returns:** In all cases, errors will be generated whenever the specified data table is not constructed properly. Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return the unique op_services_run_id that was set in the OPS Service log table.

**Throws**
- OException

**AvsFunction:** OC_TriggerPush

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id; Table push_data; String errorStr; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; push_data = Table.tableNew("Push Data"); push_data.addCol("tran_num", COL_TYPE_ENUM.COL_INT); push_data.addRow(); push_data.setInt(1, 1, tranNum); // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Trigger an existing/configured OC push method. log_id = ConnexUtilityBase.triggerPush("pushTrade", // push_interface_name push_data); push_data.destroy(); //freeing up system resources if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); OConsole.oprint("\nTESTPUSH TRADE ERROR:" + errorStr + "\n"); } Str.xstringDestroy(err_xstring); } }

### `triggerPush`

```java
public static int triggerPush(java.lang.String push_interface_name, Table push_data, int user_data1) throws OException
```

This function can be used to trigger a standard and configured OC push method (i.e. pushTrade, pushParty or pushCurve). The operation will use the current method configuration as is stored through OC, for the particular push method that is invoked (i.e.. auto complete, service group, certified/non-certified delivery, subject). The function implements the Operation Services Log functionality (as is ordinarily the case when utilizing OC standard push), whereby the completion of the push can be guaranteed. This is accomplished by a mechanism whereby the log maintains a status of job (i.e.. needs to run or completed) and other processes can acknowledge receipt of data or initiate the re-run in the event of failure. This function will not work unless a configured and running OC system is available. OC Functions are licensed separately. You only get these if you license OC. Prerequisites: This function requires a knowledge of OC and its operation. An OC implementation must be up an running somewhere on the network for the given database and database server. Context: This function will not work when called from an OC gear. Security: The user must have the push methods configured by the OC framework, the methods must be both enabled and licensed.

**Parameters**
- push_interface_name - The name of a configured OC interface for the desired push method.
- push_data - A table of data, like the following: FOR "pushTrade", the data table must contain a single row with a valid transaction number in a integer column called "tran_num". The following code can be used to create the proper table: tran_data = tableNew ("tran data"); addCol (tran_data, "tran_num", COL_TYPE_ENUM.COL_INT); addRow (tran_data); setInt (tran_data, 1, 1, 123456); FOR "pushCurve", the data table must contain a single row with a valid curve id in an integer column called "index_id". Furthermore the table needs to indicate whether the push of Universal or Closing data is desired. For closing data pushes a date is needed to indicate the proper saved data set. The following code can be used to create the proper table: curve_data = tableNew ("curve data"); addCol (curve_data, "index_id", COL_TYPE_ENUM.COL_INT); addCol (curve_data, "universal", COL_TYPE_ENUM.COL_INT); addCol (curve_data, "close", COL_TYPE_ENUM.COL_INT); addCol (curve_data, "date", COL_TYPE_ENUM.COL_STRING); addRow (curve_data); setInt (curve_data, 1, 1, 123456); setInt (curve_data, 2, 1, 1); setInt (curve_data, 3, 1, 0); setString (curve_data, 4, 1, ""01/01/2001"); Note that the table indicates that a push of universal data is desired because the "universal" cell contains a one, while the "close" cell contains a zero. In this case, the date cell is ignored and can be omitted. If the "close" cell contains a one and the "universal" cell contains a zero, the date column is required to properly access the desired closing data set. FOR "pushParty", the data table must contain a single row with a valid party id (legal entity or business unit) in an integer column called "party_id". The following code can be used to create the proper table: party_data = tableNew ("party data"); addCol (party_data, "party_id", COL_TYPE_ENUM.COL_INT); addRow (party_data); setInt (party_data, 1, 1, 123456);
- user_data1 - any integer value that will be set into the OPS Services log, within the user_data1 column of the needs to run (status = 1) record that is generated internally by this function to the ops_log_detail database table. Default is 0.

**Returns:** In all cases, errors will be generated whenever the specified data table is not constructed properly. Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return the unique op_services_run_id that was set in the OPS Service log table.

**Throws**
- OException

**AvsFunction:** OC_TriggerPush

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id; Table push_data; String errorStr; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; push_data = Table.tableNew("Push Data"); push_data.addCol("tran_num", COL_TYPE_ENUM.COL_INT); push_data.addRow(); push_data.setInt(1, 1, tranNum); // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Trigger an existing/configured OC push method. log_id = ConnexUtilityBase.triggerPush("pushTrade", // push_interface_name push_data, 13); // user_data1 push_data.destroy(); //freeing up system resources if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); OConsole.oprint("\nTESTPUSH TRADE ERROR:" + errorStr + "\n"); } Str.xstringDestroy(err_xstring); } }

### `triggerPush`

```java
public static int triggerPush(java.lang.String push_interface_name, Table push_data, int user_data1, int user_data2) throws OException
```

This function can be used to trigger a standard and configured OC push method (i.e. pushTrade, pushParty or pushCurve). The operation will use the current method configuration as is stored through OC, for the particular push method that is invoked (i.e.. auto complete, service group, certified/non-certified delivery, subject). The function implements the Operation Services Log functionality (as is ordinarily the case when utilizing OC standard push), whereby the completion of the push can be guaranteed. This is accomplished by a mechanism whereby the log maintains a status of job (i.e.. needs to run or completed) and other processes can acknowledge receipt of data or initiate the re-run in the event of failure. This function will not work unless a configured and running OC system is available. OC Functions are licensed separately. You only get these if you license OC. Prerequisites: This function requires a knowledge of OC and its operation. An OC implementation must be up an running somewhere on the network for the given database and database server. Context: This function will not work when called from an OC gear. Security: The user must have the push methods configured by the OC framework, the methods must be both enabled and licensed.

**Parameters**
- push_interface_name - The name of a configured OC interface for the desired push method.
- push_data - A table of data, like the following: FOR "pushTrade", the data table must contain a single row with a valid transaction number in a integer column called "tran_num". The following code can be used to create the proper table: tran_data = tableNew ("tran data"); addCol (tran_data, "tran_num", COL_TYPE_ENUM.COL_INT); addRow (tran_data); setInt (tran_data, 1, 1, 123456); FOR "pushCurve", the data table must contain a single row with a valid curve id in an integer column called "index_id". Furthermore the table needs to indicate whether the push of Universal or Closing data is desired. For closing data pushes a date is needed to indicate the proper saved data set. The following code can be used to create the proper table: curve_data = tableNew ("curve data"); addCol (curve_data, "index_id", COL_TYPE_ENUM.COL_INT); addCol (curve_data, "universal", COL_TYPE_ENUM.COL_INT); addCol (curve_data, "close", COL_TYPE_ENUM.COL_INT); addCol (curve_data, "date", COL_TYPE_ENUM.COL_STRING); addRow (curve_data); setInt (curve_data, 1, 1, 123456); setInt (curve_data, 2, 1, 1); setInt (curve_data, 3, 1, 0); setString (curve_data, 4, 1, ""01/01/2001"); Note that the table indicates that a push of universal data is desired because the "universal" cell contains a one, while the "close" cell contains a zero. In this case, the date cell is ignored and can be omitted. If the "close" cell contains a one and the "universal" cell contains a zero, the date column is required to properly access the desired closing data set. FOR "pushParty", the data table must contain a single row with a valid party id (legal entity or business unit) in an integer column called "party_id". The following code can be used to create the proper table: party_data = tableNew ("party data"); addCol (party_data, "party_id", COL_TYPE_ENUM.COL_INT); addRow (party_data); setInt (party_data, 1, 1, 123456);
- user_data1 - any integer value that will be set into the OPS Services log, within the user_data1 column of the needs to run (status = 1) record that is generated internally by this function to the ops_log_detail database table. Default is 0.
- user_data2 - any integer value that will be set into the OPS Services log, within the user_data2 column of the table needs to run record that is generated internally by this function to the ops_log_detail database table. Default is 0.

**Returns:** In all cases, errors will be generated whenever the specified data table is not constructed properly. Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return the unique op_services_run_id that was set in the OPS Service log table.

**Throws**
- OException

**AvsFunction:** OC_TriggerPush

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id; Table push_data; String errorStr; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; push_data = Table.tableNew("Push Data"); push_data.addCol("tran_num", COL_TYPE_ENUM.COL_INT); push_data.addRow(); push_data.setInt(1, 1, tranNum); // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Trigger an existing/configured OC push method. log_id = ConnexUtilityBase.triggerPush("pushTrade", // push_interface_name push_data, 13, // user_data1 14); // user_data2 push_data.destroy(); //freeing up system resources if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); OConsole.oprint("\nTESTPUSH TRADE ERROR:" + errorStr + "\n"); } Str.xstringDestroy(err_xstring); } }

### `triggerPush`

```java
public static int triggerPush(java.lang.String push_interface_name, Table push_data, int user_data1, int user_data2, XString err_xstring) throws OException
```

This function can be used to trigger a standard and configured OC push method (i.e. pushTrade, pushParty or pushCurve). The operation will use the current method configuration as is stored through OC, for the particular push method that is invoked (i.e.. auto complete, service group, certified/non-certified delivery, subject). The function implements the Operation Services Log functionality (as is ordinarily the case when utilizing OC standard push), whereby the completion of the push can be guaranteed. This is accomplished by a mechanism whereby the log maintains a status of job (i.e.. needs to run or completed) and other processes can acknowledge receipt of data or initiate the re-run in the event of failure. This function will not work unless a configured and running OC system is available. OC Functions are licensed separately. You only get these if you license OC. Prerequisites: This function requires a knowledge of OC and its operation. An OC implementation must be up an running somewhere on the network for the given database and database server. Context: This function will not work when called from an OC gear. Security: The user must have the push methods configured by the OC framework, the methods must be both enabled and licensed.

**Parameters**
- push_interface_name - The name of a configured OC interface for the desired push method.
- push_data - A table of data, like the following: FOR "pushTrade", the data table must contain a single row with a valid transaction number in a integer column called "tran_num". The following code can be used to create the proper table: tran_data = tableNew ("tran data"); addCol (tran_data, "tran_num", COL_TYPE_ENUM.COL_INT); addRow (tran_data); setInt (tran_data, 1, 1, 123456); FOR "pushCurve", the data table must contain a single row with a valid curve id in an integer column called "index_id". Furthermore the table needs to indicate whether the push of Universal or Closing data is desired. For closing data pushes a date is needed to indicate the proper saved data set. The following code can be used to create the proper table: curve_data = tableNew ("curve data"); addCol (curve_data, "index_id", COL_TYPE_ENUM.COL_INT); addCol (curve_data, "universal", COL_TYPE_ENUM.COL_INT); addCol (curve_data, "close", COL_TYPE_ENUM.COL_INT); addCol (curve_data, "date", COL_TYPE_ENUM.COL_STRING); addRow (curve_data); setInt (curve_data, 1, 1, 123456); setInt (curve_data, 2, 1, 1); setInt (curve_data, 3, 1, 0); setString (curve_data, 4, 1, ""01/01/2001"); Note that the table indicates that a push of universal data is desired because the "universal" cell contains a one, while the "close" cell contains a zero. In this case, the date cell is ignored and can be omitted. If the "close" cell contains a one and the "universal" cell contains a zero, the date column is required to properly access the desired closing data set. FOR "pushParty", the data table must contain a single row with a valid party id (legal entity or business unit) in an integer column called "party_id". The following code can be used to create the proper table: party_data = tableNew ("party data"); addCol (party_data, "party_id", COL_TYPE_ENUM.COL_INT); addRow (party_data); setInt (party_data, 1, 1, 123456);
- user_data1 - any integer value that will be set into the OPS Services log, within the user_data1 column of the needs to run (status = 1) record that is generated internally by this function to the ops_log_detail database table. Default is 0.
- user_data2 - any integer value that will be set into the OPS Services log, within the user_data2 column of the table needs to run record that is generated internally by this function to the ops_log_detail database table. Default is 0.
- err_xstring - a xstring that will be returned with a failure message in the event of failure. Failure is indicated by a return of 0.

**Returns:** In all cases, errors will be generated whenever the specified data table is not constructed properly. Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return the unique op_services_run_id that was set in the OPS Service log table.

**Throws**
- OException

**AvsFunction:** OC_TriggerPush

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id; Table push_data; String errorStr; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; push_data = Table.tableNew("Push Data"); push_data.addCol("tran_num", COL_TYPE_ENUM.COL_INT); push_data.addRow(); push_data.setInt(1, 1, tranNum); // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Trigger an existing/configured OC push method. log_id = ConnexUtilityBase.triggerPush("pushTrade", // push_interface_name push_data, 13, // user_data1 14, // user_data2 err_xstring); push_data.destroy(); //freeing up system resources if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); OConsole.oprint("\nTESTPUSH TRADE ERROR:" + errorStr + "\n"); } Str.xstringDestroy(err_xstring); } }

### `triggerPushNoTracking`

```java
public static int triggerPushNoTracking(java.lang.String push_interface_name, Table push_data) throws OException
```

This function can be used to trigger a standard and configured OC push method (i.e. pushTrade, pushParty or pushCurve). It bypasses the Operation Services Loggging. The OPS Services Log will not created and tracked. The operation will use the current method configuration as is stored through OC, for the particular push method that is invoked (i.e.. auto complete, service group, certified/non-certified delivery, subject). This function will not work unless a configured and running OC system is available. OC Functions are licensed separately. You only get these if you license OC. See the triggerPush function description for Prerequisites, Context and Security.

**Parameters**
- push_interface_name - The name of a configured OC interface for the desired push method.
- push_data - See the triggerPush function push_data parameter for table of data example.

**Returns:** In all cases, errors will be generated whenever the specified data table is not constructed properly. Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return the unique op_services_run_id that was set in the OPS Service log table.

**Throws**
- OException

**AvsFunction:** OC_TriggerPushNoTracking

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id; Table push_data; String errorStr; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; push_data = Table.tableNew("Push Data"); push_data.addCol("tran_num", COL_TYPE_ENUM.COL_INT); push_data.addRow(); push_data.setInt(1, 1, tranNum); // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Trigger an existing/configured OC push method. log_id = ConnexUtilityBase.triggerPushNoTracking("pushTrade", // push_interface_name push_data); push_data.destroy(); //freeing up system resources if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); OConsole.oprint("\nTESTPUSH TRADE ERROR:" + errorStr + "\n"); } Str.xstringDestroy(err_xstring); } }

### `triggerPushNoTracking`

```java
public static int triggerPushNoTracking(java.lang.String push_interface_name, Table push_data, XString err_xstring) throws OException
```

This function can be used to trigger a standard and configured OC push method (i.e. pushTrade, pushParty or pushCurve). It bypasses the Operation Services Loggging. The OPS Services Log will not created and tracked. The operation will use the current method configuration as is stored through OC, for the particular push method that is invoked (i.e.. auto complete, service group, certified/non-certified delivery, subject). This function will not work unless a configured and running OC system is available. OC Functions are licensed separately. You only get these if you license OC. See the triggerPush function description for Prerequisites, Context and Security.

**Parameters**
- push_interface_name - The name of a configured OC interface for the desired push method.
- push_data - See the triggerPush function push_data parameter for table of data example.
- err_xstring - a xstring that will be returned with a failure message in the event of failure. Failure is indicated by a return of 0.

**Returns:** In all cases, errors will be generated whenever the specified data table is not constructed properly. Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return the unique op_services_run_id that was set in the OPS Service log table.

**Throws**
- OException

**AvsFunction:** OC_TriggerPushNoTracking

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id; Table push_data; String errorStr; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; push_data = Table.tableNew("Push Data"); push_data.addCol("tran_num", COL_TYPE_ENUM.COL_INT); push_data.addRow(); push_data.setInt(1, 1, tranNum); // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Trigger an existing/configured OC push method. log_id = ConnexUtilityBase.triggerPushNoTracking("pushTrade", // push_interface_name push_data, err_xstring); push_data.destroy(); //freeing up system resources if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); OConsole.oprint("\nTESTPUSH TRADE ERROR:" + errorStr + "\n"); } Str.xstringDestroy(err_xstring); } }

### `pushXml`

```java
public static int pushXml(java.lang.String subject, java.lang.String xml_string) throws OException
```

This function can be used to push any XML using the OC Framework. The function implements the Operation Services Log functionality, whereby the completion of the push can be guaranteed. This is accomplished by a mechanism whereby the log maintains a status of job (i.e.. needs to run or completed) and other processes can acknowledge receipt of data or initiate the re-run in the event of failure. This function will not work unless a configured and running OC system is available. OC Functions are licensed separately. You only get these if you license OC. Prerequisite: Requires a knowledge of OC and its operation. OC must be configured and running on the network for a specific database and server combination. Context: Cannot be run from within an OC gear. Note that the subject, job_logging, xml_logging, service_group, certified_delivery and encryption are parameters that are applied to OC to dictate the push requirements.

**Parameters**
- subject - is the user specified subject (RV) for the pushed message (for example standard OC push uses "database.server.pushTrade").
- xml_string - The XML to be pushed. This XML will not be validated on the OC side. Rather it is the responsibility of the receiving application to perform validation. Also, this XML may not be supported by the OC Java Classes.

**Returns:** In all cases, errors will be generated whenever the specified data table is not constructed properly. Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return the unique op_services_run_id that was set in the OPS Service log table.

**Throws**
- OException

**AvsFunction:** OC_PushXml

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject &#8211; database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXml(subject, myString); if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXml(subject, oldXml); argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }

### `pushXml`

```java
public static int pushXml(java.lang.String subject, java.lang.String xml_string, int job_logging) throws OException
```

This function can be used to push any XML using the OC Framework. The function implements the Operation Services Log functionality, whereby the completion of the push can be guaranteed. This is accomplished by a mechanism whereby the log maintains a status of job (i.e.. needs to run or completed) and other processes can acknowledge receipt of data or initiate the re-run in the event of failure. This function will not work unless a configured and running OC system is available. OC Functions are licensed separately. You only get these if you license OC. Prerequisite: Requires a knowledge of OC and its operation. OC must be configured and running on the network for a specific database and server combination. Context: Cannot be run from within an OC gear. Note that the subject, job_logging, xml_logging, service_group, certified_delivery and encryption are parameters that are applied to OC to dictate the push requirements.

**Parameters**
- subject - is the user specified subject (RV) for the pushed message (for example standard OC push uses "database.server.pushTrade").
- xml_string - The XML to be pushed. This XML will not be validated on the OC side. Rather it is the responsibility of the receiving application to perform validation. Also, this XML may not be supported by the OC Java Classes.
- job_logging - an integer value of 1 or 0. When set to 1, then the OC method log will be updated with an entry. Default is 1.

**Returns:** In all cases, errors will be generated whenever the specified data table is not constructed properly. Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return the unique op_services_run_id that was set in the OPS Service log table.

**Throws**
- OException

**AvsFunction:** OC_PushXml

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject &#8211; database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXml(subject, myString, 1); // Job Logging if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXml(subject, oldXml, 1); // Job Logging argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }

### `pushXml`

```java
public static int pushXml(java.lang.String subject, java.lang.String xml_string, int job_logging, int xml_logging) throws OException
```

This function can be used to push any XML using the OC Framework. The function implements the Operation Services Log functionality, whereby the completion of the push can be guaranteed. This is accomplished by a mechanism whereby the log maintains a status of job (i.e.. needs to run or completed) and other processes can acknowledge receipt of data or initiate the re-run in the event of failure. This function will not work unless a configured and running OC system is available. OC Functions are licensed separately. You only get these if you license OC. Prerequisite: Requires a knowledge of OC and its operation. OC must be configured and running on the network for a specific database and server combination. Context: Cannot be run from within an OC gear. Note that the subject, job_logging, xml_logging, service_group, certified_delivery and encryption are parameters that are applied to OC to dictate the push requirements.

**Parameters**
- subject - is the user specified subject (RV) for the pushed message (for example standard OC push uses "database.server.pushTrade").
- xml_string - The XML to be pushed. This XML will not be validated on the OC side. Rather it is the responsibility of the receiving application to perform validation. Also, this XML may not be supported by the OC Java Classes.
- job_logging - an integer value of 1 or 0. When set to 1, then the OC method log will be updated with an entry. Default is 1.
- xml_logging - an integer value of 1 or 0. When set to 1, then the pushed XML will be looged to the OC activity log. Default is 1.

**Returns:** In all cases, errors will be generated whenever the specified data table is not constructed properly. Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return the unique op_services_run_id that was set in the OPS Service log table.

**Throws**
- OException

**AvsFunction:** OC_PushXml

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject &#8211; database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXml(subject, myString, 1, // Job Logging 1); // Xml Logging if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXml(subject, oldXml, 1, // Job Logging 1); // Xml Logging argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }

### `pushXml`

```java
public static int pushXml(java.lang.String subject, java.lang.String xml_string, int job_logging, int xml_logging, java.lang.String service_group) throws OException
```

This function can be used to push any XML using the OC Framework. The function implements the Operation Services Log functionality, whereby the completion of the push can be guaranteed. This is accomplished by a mechanism whereby the log maintains a status of job (i.e.. needs to run or completed) and other processes can acknowledge receipt of data or initiate the re-run in the event of failure. This function will not work unless a configured and running OC system is available. OC Functions are licensed separately. You only get these if you license OC. Prerequisite: Requires a knowledge of OC and its operation. OC must be configured and running on the network for a specific database and server combination. Context: Cannot be run from within an OC gear. Note that the subject, job_logging, xml_logging, service_group, certified_delivery and encryption are parameters that are applied to OC to dictate the push requirements.

**Parameters**
- subject - is the user specified subject (RV) for the pushed message (for example standard OC push uses "database.server.pushTrade").
- xml_string - The XML to be pushed. This XML will not be validated on the OC side. Rather it is the responsibility of the receiving application to perform validation. Also, this XML may not be supported by the OC Java Classes.
- job_logging - an integer value of 1 or 0. When set to 1, then the OC method log will be updated with an entry. Default is 1.
- xml_logging - an integer value of 1 or 0. When set to 1, then the pushed XML will be looged to the OC activity log. Default is 1.
- service_group - The name of a configured OC service group that will indicate which OC engines are to be utilized for the Push. The default is the OC service group called "Default".

**Returns:** In all cases, errors will be generated whenever the specified data table is not constructed properly. Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return the unique op_services_run_id that was set in the OPS Service log table.

**Throws**
- OException

**AvsFunction:** OC_PushXml

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject &#8211; database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXml(subject, myString, 1, // Job Logging 1, // Xml Logging "Default"); // Service Group if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXml(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default"); // Service Group argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }

### `pushXml`

```java
public static int pushXml(java.lang.String subject, java.lang.String xml_string, int job_logging, int xml_logging, java.lang.String service_group, int certified_delivery) throws OException
```

This function can be used to push any XML using the OC Framework. The function implements the Operation Services Log functionality, whereby the completion of the push can be guaranteed. This is accomplished by a mechanism whereby the log maintains a status of job (i.e.. needs to run or completed) and other processes can acknowledge receipt of data or initiate the re-run in the event of failure. This function will not work unless a configured and running OC system is available. OC Functions are licensed separately. You only get these if you license OC. Prerequisite: Requires a knowledge of OC and its operation. OC must be configured and running on the network for a specific database and server combination. Context: Cannot be run from within an OC gear. Note that the subject, job_logging, xml_logging, service_group, certified_delivery and encryption are parameters that are applied to OC to dictate the push requirements.

**Parameters**
- subject - is the user specified subject (RV) for the pushed message (for example standard OC push uses "database.server.pushTrade").
- xml_string - The XML to be pushed. This XML will not be validated on the OC side. Rather it is the responsibility of the receiving application to perform validation. Also, this XML may not be supported by the OC Java Classes.
- job_logging - an integer value of 1 or 0. When set to 1, then the OC method log will be updated with an entry. Default is 1.
- xml_logging - an integer value of 1 or 0. When set to 1, then the pushed XML will be looged to the OC activity log. Default is 1.
- service_group - The name of a configured OC service group that will indicate which OC engines are to be utilized for the Push. The default is the OC service group called "Default".
- certified_delivery - an integer value of 1 or 0. When set to a 1, indicates that the message will be sent using RV certfied delivery. Default is 0, indicating non-certified delivery.

**Returns:** In all cases, errors will be generated whenever the specified data table is not constructed properly. Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return the unique op_services_run_id that was set in the OPS Service log table.

**Throws**
- OException

**AvsFunction:** OC_PushXml

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject &#8211; database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXml(subject, myString, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1); // Certified Delivery if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXml(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1); // Certified Delivery argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }

### `pushXml`

```java
public static int pushXml(java.lang.String subject, java.lang.String xml_string, int job_logging, int xml_logging, java.lang.String service_group, int certified_delivery, int encryption) throws OException
```

This function can be used to push any XML using the OC Framework. The function implements the Operation Services Log functionality, whereby the completion of the push can be guaranteed. This is accomplished by a mechanism whereby the log maintains a status of job (i.e.. needs to run or completed) and other processes can acknowledge receipt of data or initiate the re-run in the event of failure. This function will not work unless a configured and running OC system is available. OC Functions are licensed separately. You only get these if you license OC. Prerequisite: Requires a knowledge of OC and its operation. OC must be configured and running on the network for a specific database and server combination. Context: Cannot be run from within an OC gear. Note that the subject, job_logging, xml_logging, service_group, certified_delivery and encryption are parameters that are applied to OC to dictate the push requirements.

**Parameters**
- subject - is the user specified subject (RV) for the pushed message (for example standard OC push uses "database.server.pushTrade").
- xml_string - The XML to be pushed. This XML will not be validated on the OC side. Rather it is the responsibility of the receiving application to perform validation. Also, this XML may not be supported by the OC Java Classes.
- job_logging - an integer value of 1 or 0. When set to 1, then the OC method log will be updated with an entry. Default is 1.
- xml_logging - an integer value of 1 or 0. When set to 1, then the pushed XML will be looged to the OC activity log. Default is 1.
- service_group - The name of a configured OC service group that will indicate which OC engines are to be utilized for the Push. The default is the OC service group called "Default".
- certified_delivery - an integer value of 1 or 0. When set to a 1, indicates that the message will be sent using RV certfied delivery. Default is 0, indicating non-certified delivery.
- encryption - an integer value of 1 or 0. When set to a 1, indicates that the XML is to be encrypted using OC encryption before being sent.

**Returns:** In all cases, errors will be generated whenever the specified data table is not constructed properly. Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return the unique op_services_run_id that was set in the OPS Service log table.

**Throws**
- OException

**AvsFunction:** OC_PushXml

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject &#8211; database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXml(subject, myString, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0); // Encryption if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXml(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0); // Encryption argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }

### `pushXml`

```java
public static int pushXml(java.lang.String subject, java.lang.String xml_string, int job_logging, int xml_logging, java.lang.String service_group, int certified_delivery, int encryption, int user_data1) throws OException
```

This function can be used to push any XML using the OC Framework. The function implements the Operation Services Log functionality, whereby the completion of the push can be guaranteed. This is accomplished by a mechanism whereby the log maintains a status of job (i.e.. needs to run or completed) and other processes can acknowledge receipt of data or initiate the re-run in the event of failure. This function will not work unless a configured and running OC system is available. OC Functions are licensed separately. You only get these if you license OC. Prerequisite: Requires a knowledge of OC and its operation. OC must be configured and running on the network for a specific database and server combination. Context: Cannot be run from within an OC gear. Note that the subject, job_logging, xml_logging, service_group, certified_delivery and encryption are parameters that are applied to OC to dictate the push requirements.

**Parameters**
- subject - is the user specified subject (RV) for the pushed message (for example standard OC push uses "database.server.pushTrade").
- xml_string - The XML to be pushed. This XML will not be validated on the OC side. Rather it is the responsibility of the receiving application to perform validation. Also, this XML may not be supported by the OC Java Classes.
- job_logging - an integer value of 1 or 0. When set to 1, then the OC method log will be updated with an entry. Default is 1.
- xml_logging - an integer value of 1 or 0. When set to 1, then the pushed XML will be looged to the OC activity log. Default is 1.
- service_group - The name of a configured OC service group that will indicate which OC engines are to be utilized for the Push. The default is the OC service group called "Default".
- certified_delivery - an integer value of 1 or 0. When set to a 1, indicates that the message will be sent using RV certfied delivery. Default is 0, indicating non-certified delivery.
- encryption - an integer value of 1 or 0. When set to a 1, indicates that the XML is to be encrypted using OC encryption before being sent.
- user_data1 - any integer value that will be set into the OPS Services log, within the user_data1 column needs to run (status = 1) record that is generated internally by this function to the ops_log_detail database table. Default is 0.

**Returns:** In all cases, errors will be generated whenever the specified data table is not constructed properly. Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return the unique op_services_run_id that was set in the OPS Service log table.

**Throws**
- OException

**AvsFunction:** OC_PushXml

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject &#8211; database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXml(subject, myString, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption 11); // User Data1 if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXml(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption 11); // User Data1 argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }

### `pushXml`

```java
public static int pushXml(java.lang.String subject, java.lang.String xml_string, int job_logging, int xml_logging, java.lang.String service_group, int certified_delivery, int encryption, int user_data1, int user_data2) throws OException
```

This function can be used to push any XML using the OC Framework. The function implements the Operation Services Log functionality, whereby the completion of the push can be guaranteed. This is accomplished by a mechanism whereby the log maintains a status of job (i.e.. needs to run or completed) and other processes can acknowledge receipt of data or initiate the re-run in the event of failure. This function will not work unless a configured and running OC system is available. OC Functions are licensed separately. You only get these if you license OC. Prerequisite: Requires a knowledge of OC and its operation. OC must be configured and running on the network for a specific database and server combination. Context: Cannot be run from within an OC gear. Note that the subject, job_logging, xml_logging, service_group, certified_delivery and encryption are parameters that are applied to OC to dictate the push requirements.

**Parameters**
- subject - is the user specified subject (RV) for the pushed message (for example standard OC push uses "database.server.pushTrade").
- xml_string - The XML to be pushed. This XML will not be validated on the OC side. Rather it is the responsibility of the receiving application to perform validation. Also, this XML may not be supported by the OC Java Classes.
- job_logging - an integer value of 1 or 0. When set to 1, then the OC method log will be updated with an entry. Default is 1.
- xml_logging - an integer value of 1 or 0. When set to 1, then the pushed XML will be looged to the OC activity log. Default is 1.
- service_group - The name of a configured OC service group that will indicate which OC engines are to be utilized for the Push. The default is the OC service group called "Default".
- certified_delivery - an integer value of 1 or 0. When set to a 1, indicates that the message will be sent using RV certfied delivery. Default is 0, indicating non-certified delivery.
- encryption - an integer value of 1 or 0. When set to a 1, indicates that the XML is to be encrypted using OC encryption before being sent.
- user_data1 - any integer value that will be set into the OPS Services log, within the user_data1 column needs to run (status = 1) record that is generated internally by this function to the ops_log_detail database table. Default is 0.
- user_data2 - any integer value that will be set into the OPS Services log, within the user_data2 column needs to run a record that is generated internally by this function to the ops_log_detail database table. Default is 0.

**Returns:** In all cases, errors will be generated whenever the specified data table is not constructed properly. Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return the unique op_services_run_id that was set in the OPS Service log table.

**Throws**
- OException

**AvsFunction:** OC_PushXml

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject &#8211; database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXml(subject, myString, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption 11, // User Data1 12); // User Data2 if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXml(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption 11, // User Data1 12); // User Data2 argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }

### `pushXml`

```java
public static int pushXml(java.lang.String subject, java.lang.String xml_string, int job_logging, int xml_logging, java.lang.String service_group, int certified_delivery, int encryption, int user_data1, int user_data2, int auto_complete) throws OException
```

This function can be used to push any XML using the OC Framework. The function implements the Operation Services Log functionality, whereby the completion of the push can be guaranteed. This is accomplished by a mechanism whereby the log maintains a status of job (i.e.. needs to run or completed) and other processes can acknowledge receipt of data or initiate the re-run in the event of failure. This function will not work unless a configured and running OC system is available. OC Functions are licensed separately. You only get these if you license OC. Prerequisite: Requires a knowledge of OC and its operation. OC must be configured and running on the network for a specific database and server combination. Context: Cannot be run from within an OC gear. Note that the subject, job_logging, xml_logging, service_group, certified_delivery and encryption are parameters that are applied to OC to dictate the push requirements.

**Parameters**
- subject - is the user specified subject (RV) for the pushed message (for example standard OC push uses "database.server.pushTrade").
- xml_string - The XML to be pushed. This XML will not be validated on the OC side. Rather it is the responsibility of the receiving application to perform validation. Also, this XML may not be supported by the OC Java Classes.
- job_logging - an integer value of 1 or 0. When set to 1, then the OC method log will be updated with an entry. Default is 1.
- xml_logging - an integer value of 1 or 0. When set to 1, then the pushed XML will be looged to the OC activity log. Default is 1.
- service_group - The name of a configured OC service group that will indicate which OC engines are to be utilized for the Push. The default is the OC service group called "Default".
- certified_delivery - an integer value of 1 or 0. When set to a 1, indicates that the message will be sent using RV certfied delivery. Default is 0, indicating non-certified delivery.
- encryption - an integer value of 1 or 0. When set to a 1, indicates that the XML is to be encrypted using OC encryption before being sent.
- user_data1 - any integer value that will be set into the OPS Services log, within the user_data1 column needs to run (status = 1) record that is generated internally by this function to the ops_log_detail database table. Default is 0.
- user_data2 - any integer value that will be set into the OPS Services log, within the user_data2 column needs to run a record that is generated internally by this function to the ops_log_detail database table. Default is 0.
- auto_complete - an integer value of 1 or 0. When set to 1, initiates an internal call to the OpService function, after the xml message has been handed off the messaging software. This call will move the needs to run; (status = 1) entry from the op_services_log_detail database table to the op_services_log_detail_history database table and then add a completed; (status = 3) entry to the history table. When set to 0, the needs to run; entry will remain in the op_servic_log_detail table, until a later call is made to the OpService setComplete setComplete function (This function takes in a string argument, which is the unique op_services_run_id, converted from integer to string, that uniquely identifies the logged record. The default is 1.

**Returns:** In all cases, errors will be generated whenever the specified data table is not constructed properly. Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return the unique op_services_run_id that was set in the OPS Service log table.

**Throws**
- OException

**AvsFunction:** OC_PushXml

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject &#8211; database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXml(subject, myString, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption 11, // User Data1 12, // User Data2 auto_complete); // auto_complete if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXml(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption 11, // User Data1 12, // User Data2 1); // auto_complete argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }

### `pushXml`

```java
public static int pushXml(java.lang.String subject, java.lang.String xml_string, int job_logging, int xml_logging, java.lang.String service_group, int certified_delivery, int encryption, int user_data1, int user_data2, int auto_complete, java.lang.String id_xml_tag) throws OException
```

This function can be used to push any XML using the OC Framework. The function implements the Operation Services Log functionality, whereby the completion of the push can be guaranteed. This is accomplished by a mechanism whereby the log maintains a status of job (i.e.. needs to run or completed) and other processes can acknowledge receipt of data or initiate the re-run in the event of failure. This function will not work unless a configured and running OC system is available. OC Functions are licensed separately. You only get these if you license OC. Prerequisite: Requires a knowledge of OC and its operation. OC must be configured and running on the network for a specific database and server combination. Context: Cannot be run from within an OC gear. Note that the subject, job_logging, xml_logging, service_group, certified_delivery and encryption are parameters that are applied to OC to dictate the push requirements.

**Parameters**
- subject - is the user specified subject (RV) for the pushed message (for example standard OC push uses "database.server.pushTrade").
- xml_string - The XML to be pushed. This XML will not be validated on the OC side. Rather it is the responsibility of the receiving application to perform validation. Also, this XML may not be supported by the OC Java Classes.
- job_logging - an integer value of 1 or 0. When set to 1, then the OC method log will be updated with an entry. Default is 1.
- xml_logging - an integer value of 1 or 0. When set to 1, then the pushed XML will be looged to the OC activity log. Default is 1.
- service_group - The name of a configured OC service group that will indicate which OC engines are to be utilized for the Push. The default is the OC service group called "Default".
- certified_delivery - an integer value of 1 or 0. When set to a 1, indicates that the message will be sent using RV certfied delivery. Default is 0, indicating non-certified delivery.
- encryption - an integer value of 1 or 0. When set to a 1, indicates that the XML is to be encrypted using OC encryption before being sent.
- user_data1 - any integer value that will be set into the OPS Services log, within the user_data1 column needs to run (status = 1) record that is generated internally by this function to the ops_log_detail database table. Default is 0.
- user_data2 - any integer value that will be set into the OPS Services log, within the user_data2 column needs to run a record that is generated internally by this function to the ops_log_detail database table. Default is 0.
- auto_complete - an integer value of 1 or 0. When set to 1, initiates an internal call to the OpService setComplete function, after the xml message has been handed off the messaging software. This call will move the needs to run; (status = 1) entry from the op_services_log_detail database table to the op_services_log_detail_history database table and then add a completed; (status = 3) entry to the history table. When set to 0, the needs to run; entry will remain in the op_servic_log_detail table, until a later call is made to the OpService setComplete function (This function takes in a string argument, which is the unique op_services_run_id, converted from integer to string, that uniquely identifies the logged record. The default is 1.
- id_xml_tag - a string that represents the name of a XML element that can be found within the string supplied by the xml_string argument. The function will then parse through the XML to find this tag and insert the op_services_run_id for the OPS Service log needs to run entry prior to the initiation of the XML push. Note that if an id_xml_tag is specified, the schema for the XML must reflect this id element. Doing this will provide the facility to come in and complete the job as described in the auto_complete argument description, when auto_complete = 0. Failure to specify an id_xml_tag (empty) or an incorrect one (one that is not in the xml), will result in no failure and the exact xml_string provided will be pushed.

**Returns:** In all cases, errors will be generated whenever the specified data table is not constructed properly. Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return the unique op_services_run_id that was set in the OPS Service log table.

**Throws**
- OException

**AvsFunction:** OC_PushXml

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject &#8211; database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXml(subject, myString, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption 11, // User Data1 12, // User Data2 auto_complete, // auto_complete "opservice_logid"); // id_xml_tag if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXml(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption 11, // User Data1 12, // User Data2 1, // auto_complete ""); // id_xml_tag argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }

### `pushXml`

```java
public static int pushXml(java.lang.String subject, java.lang.String xml_string, int job_logging, int xml_logging, java.lang.String service_group, int certified_delivery, int encryption, int user_data1, int user_data2, int auto_complete, java.lang.String id_xml_tag, int push_compaction) throws OException
```

This function can be used to push any XML using the OC Framework. The function implements the Operation Services Log functionality, whereby the completion of the push can be guaranteed. This is accomplished by a mechanism whereby the log maintains a status of job (i.e.. needs to run or completed) and other processes can acknowledge receipt of data or initiate the re-run in the event of failure. This function will not work unless a configured and running OC system is available. OC Functions are licensed separately. You only get these if you license OC. Prerequisite: Requires a knowledge of OC and its operation. OC must be configured and running on the network for a specific database and server combination. Context: Cannot be run from within an OC gear. Note that the subject, job_logging, xml_logging, service_group, certified_delivery and encryption are parameters that are applied to OC to dictate the push requirements.

**Parameters**
- subject - is the user specified subject (RV) for the pushed message (for example standard OC push uses "database.server.pushTrade").
- xml_string - The XML to be pushed. This XML will not be validated on the OC side. Rather it is the responsibility of the receiving application to perform validation. Also, this XML may not be supported by the OC Java Classes.
- job_logging - an integer value of 1 or 0. When set to 1, then the OC method log will be updated with an entry. Default is 1.
- xml_logging - an integer value of 1 or 0. When set to 1, then the pushed XML will be looged to the OC activity log. Default is 1.
- service_group - The name of a configured OC service group that will indicate which OC engines are to be utilized for the Push. The default is the OC service group called "Default".
- certified_delivery - an integer value of 1 or 0. When set to a 1, indicates that the message will be sent using RV certfied delivery. Default is 0, indicating non-certified delivery.
- encryption - an integer value of 1 or 0. When set to a 1, indicates that the XML is to be encrypted using OC encryption before being sent.
- user_data1 - any integer value that will be set into the OPS Services log, within the user_data1 column needs to run (status = 1) record that is generated internally by this function to the ops_log_detail database table. Default is 0.
- user_data2 - any integer value that will be set into the OPS Services log, within the user_data2 column needs to run a record that is generated internally by this function to the ops_log_detail database table. Default is 0.
- auto_complete - an integer value of 1 or 0. When set to 1, initiates an internal call to the OpService setComplete function, after the xml message has been handed off the messaging software. This call will move the needs to run; (status = 1) entry from the op_services_log_detail database table to the op_services_log_detail_history database table and then add a completed; (status = 3) entry to the history table. When set to 0, the needs to run; entry will remain in the op_servic_log_detail table, until a later call is made to the OpService setComplete function (This function takes in a string argument, which is the unique op_services_run_id, converted from integer to string, that uniquely identifies the logged record. The default is 1.
- id_xml_tag - a string that represents the name of a XML element that can be found within the string supplied by the xml_string argument. The function will then parse through the XML to find this tag and insert the op_services_run_id for the OPS Service log needs to run entry prior to the initiation of the XML push. Note that if an id_xml_tag is specified, the schema for the XML must reflect this id element. Doing this will provide the facility to come in and complete the job as described in the auto_complete argument description, when auto_complete = 0. Failure to specify an id_xml_tag (empty) or an incorrect one (one that is not in the xml), will result in no failure and the exact xml_string provided will be pushed.
- push_compaction - If set to a 1, then the xml will come out of OC compacted using idx_zip. It has a default setting of 0 (or no compaction).

**Returns:** In all cases, errors will be generated whenever the specified data table is not constructed properly. Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return the unique op_services_run_id that was set in the OPS Service log table.

**Throws**
- OException

**AvsFunction:** OC_PushXml

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject &#8211; database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXml(subject, myString, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption 11, // User Data1 12, // User Data2 auto_complete, // auto_complete "opservice_logid", // id_xml_tag 0); // push_compaction if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXml(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption 11, // User Data1 12, // User Data2 1, // auto_complete "", // id_xml_tag 0); // push_compaction argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }

### `pushXml`

```java
public static int pushXml(java.lang.String subject, java.lang.String xml_string, int job_logging, int xml_logging, java.lang.String service_group, int certified_delivery, int encryption, int user_data1, int user_data2, int auto_complete, java.lang.String id_xml_tag, int push_compaction, XString err_xstring) throws OException
```

This function can be used to push any XML using the OC Framework. The function implements the Operation Services Log functionality, whereby the completion of the push can be guaranteed. This is accomplished by a mechanism whereby the log maintains a status of job (i.e.. needs to run or completed) and other processes can acknowledge receipt of data or initiate the re-run in the event of failure. This function will not work unless a configured and running OC system is available. OC Functions are licensed separately. You only get these if you license OC. Prerequisite: Requires a knowledge of OC and its operation. OC must be configured and running on the network for a specific database and server combination. Context: Cannot be run from within an OC gear. Note that the subject, job_logging, xml_logging, service_group, certified_delivery and encryption are parameters that are applied to OC to dictate the push requirements.

**Parameters**
- subject - is the user specified subject (RV) for the pushed message (for example standard OC push uses "database.server.pushTrade").
- xml_string - The XML to be pushed. This XML will not be validated on the OC side. Rather it is the responsibility of the receiving application to perform validation. Also, this XML may not be supported by the OC Java Classes.
- job_logging - an integer value of 1 or 0. When set to 1, then the OC method log will be updated with an entry. Default is 1.
- xml_logging - an integer value of 1 or 0. When set to 1, then the pushed XML will be looged to the OC activity log. Default is 1.
- service_group - The name of a configured OC service group that will indicate which OC engines are to be utilized for the Push. The default is the OC service group called "Default".
- certified_delivery - an integer value of 1 or 0. When set to a 1, indicates that the message will be sent using RV certfied delivery. Default is 0, indicating non-certified delivery.
- encryption - an integer value of 1 or 0. When set to a 1, indicates that the XML is to be encrypted using OC encryption before being sent.
- user_data1 - any integer value that will be set into the OPS Services log, within the user_data1 column needs to run (status = 1) record that is generated internally by this function to the ops_log_detail database table. Default is 0.
- user_data2 - any integer value that will be set into the OPS Services log, within the user_data2 column needs to run a record that is generated internally by this function to the ops_log_detail database table. Default is 0.
- auto_complete - an integer value of 1 or 0. When set to 1, initiates an internal call to the OpService setComplete function, after the xml message has been handed off the messaging software. This call will move the needs to run; (status = 1) entry from the op_services_log_detail database table to the op_services_log_detail_history database table and then add a completed; (status = 3) entry to the history table. When set to 0, the needs to run; entry will remain in the op_servic_log_detail table, until a later call is made to the OpService setComplete function (This function takes in a string argument, which is the unique op_services_run_id, converted from integer to string, that uniquely identifies the logged record. The default is 1.
- id_xml_tag - a string that represents the name of a XML element that can be found within the string supplied by the xml_string argument. The function will then parse through the XML to find this tag and insert the op_services_run_id for the OPS Service log needs to run entry prior to the initiation of the XML push. Note that if an id_xml_tag is specified, the schema for the XML must reflect this id element. Doing this will provide the facility to come in and complete the job as described in the auto_complete argument description, when auto_complete = 0. Failure to specify an id_xml_tag (empty) or an incorrect one (one that is not in the xml), will result in no failure and the exact xml_string provided will be pushed.
- push_compaction - If set to a 1, then the xml will come out of OC compacted using idx_zip. It has a default setting of 0 (or no compaction).
- err_xstring - an xstring that will be returned with a failure message in the event of failure. Failure is indicated by a return of 0.

**Returns:** In all cases, errors will be generated whenever the specified data table is not constructed properly. Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return the unique op_services_run_id that was set in the OPS Service log table.

**Throws**
- OException

**AvsFunction:** OC_PushXml

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject &#8211; database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXml(subject, myString, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption 11, // User Data1 12, // User Data2 auto_complete, // auto_complete "opservice_logid", // id_xml_tag 0, // push_compaction err_xstring); if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXml(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption 11, // User Data1 12, // User Data2 1, // auto_complete "", // id_xml_tag 0, // push_compaction err_xstring); argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }

### `pushXmlNoTracking`

```java
public static int pushXmlNoTracking(java.lang.String subject, java.lang.String xml_string) throws OException
```

This function can be used to push any XML using the OC Framework and it bypasses the Operation Services Loggging. The OPS Services Log will not created and tracked. This function will not work unless a configured and running OC system is available. OC Functions are licensed separately. You only get these if you license OC. See the pushXml function description for Prerequisite, Context and Notes.

**Parameters**
- subject - is the user specified subject (RV) for the pushed message (for example standard OC push uses "database.server.pushTrade").
- xml_string - The XML to be pushed. This XML will not be validated on the OC side. Rather it is the responsibility of the receiving application to perform validation. Also, this XML may not be supported by the OC Java Classes.

**Returns:** In all cases, errors will be generated whenever the specified data table is not constructed properly. Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return the unique op_services_run_id that was set in the OPS Service log table.

**Throws**
- OException

**AvsFunction:** OC_PushXmlNoTracking

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject &#8211; database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXmlNoTracking(subject, myString); if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXmlNoTracking(subject, oldXml); argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }

### `pushXmlNoTracking`

```java
public static int pushXmlNoTracking(java.lang.String subject, java.lang.String xml_string, int job_logging) throws OException
```

This function can be used to push any XML using the OC Framework and it bypasses the Operation Services Loggging. The OPS Services Log will not created and tracked. This function will not work unless a configured and running OC system is available. OC Functions are licensed separately. You only get these if you license OC. See the pushXml function description for Prerequisite, Context and Notes.

**Parameters**
- subject - is the user specified subject (RV) for the pushed message (for example standard OC push uses "database.server.pushTrade").
- xml_string - The XML to be pushed. This XML will not be validated on the OC side. Rather it is the responsibility of the receiving application to perform validation. Also, this XML may not be supported by the OC Java Classes.
- job_logging - an integer value of 1 or 0. When set to 1, then the OC method log will be updated with an entry. Default is 1.

**Returns:** In all cases, errors will be generated whenever the specified data table is not constructed properly. Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return the unique op_services_run_id that was set in the OPS Service log table.

**Throws**
- OException

**AvsFunction:** OC_PushXmlNoTracking

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject &#8211; database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXmlNoTracking(subject, myString, 1); // Job Logging if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXmlNoTracking(subject, oldXml, 1); // Job Logging argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }

### `pushXmlNoTracking`

```java
public static int pushXmlNoTracking(java.lang.String subject, java.lang.String xml_string, int job_logging, int xml_logging) throws OException
```

This function can be used to push any XML using the OC Framework and it bypasses the Operation Services Loggging. The OPS Services Log will not created and tracked. This function will not work unless a configured and running OC system is available. OC Functions are licensed separately. You only get these if you license OC. See the pushXml function description for Prerequisite, Context and Notes.

**Parameters**
- subject - is the user specified subject (RV) for the pushed message (for example standard OC push uses "database.server.pushTrade").
- xml_string - The XML to be pushed. This XML will not be validated on the OC side. Rather it is the responsibility of the receiving application to perform validation. Also, this XML may not be supported by the OC Java Classes.
- job_logging - an integer value of 1 or 0. When set to 1, then the OC method log will be updated with an entry. Default is 1.
- xml_logging - an integer value of 1 or 0. When set to 1, then the pushed XML will be looged to the OC activity log. Default is 1.

**Returns:** In all cases, errors will be generated whenever the specified data table is not constructed properly. Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return the unique op_services_run_id that was set in the OPS Service log table.

**Throws**
- OException

**AvsFunction:** OC_PushXmlNoTracking

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject &#8211; database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXmlNoTracking(subject, myString, 1, // Job Logging 1); // Xml Logging if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXmlNoTracking(subject, oldXml, 1, // Job Logging 1); // Xml Logging argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }

### `pushXmlNoTracking`

```java
public static int pushXmlNoTracking(java.lang.String subject, java.lang.String xml_string, int job_logging, int xml_logging, java.lang.String service_group) throws OException
```

This function can be used to push any XML using the OC Framework and it bypasses the Operation Services Loggging. The OPS Services Log will not created and tracked. This function will not work unless a configured and running OC system is available. OC Functions are licensed separately. You only get these if you license OC. See the pushXml function description for Prerequisite, Context and Notes.

**Parameters**
- subject - is the user specified subject (RV) for the pushed message (for example standard OC push uses "database.server.pushTrade").
- xml_string - The XML to be pushed. This XML will not be validated on the OC side. Rather it is the responsibility of the receiving application to perform validation. Also, this XML may not be supported by the OC Java Classes.
- job_logging - an integer value of 1 or 0. When set to 1, then the OC method log will be updated with an entry. Default is 1.
- xml_logging - an integer value of 1 or 0. When set to 1, then the pushed XML will be looged to the OC activity log. Default is 1.
- service_group - The name of a configured OC service group that will indicate which OC engines are to be utilized for the Push. The default is the OC service group called "Default".

**Returns:** In all cases, errors will be generated whenever the specified data table is not constructed properly. Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return the unique op_services_run_id that was set in the OPS Service log table.

**Throws**
- OException

**AvsFunction:** OC_PushXmlNoTracking

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject &#8211; database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXmlNoTracking(subject, myString, 1, // Job Logging 1, // Xml Logging "Default"); // Service Group if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXmlNoTracking(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default"); // Service Group argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }

### `pushXmlNoTracking`

```java
public static int pushXmlNoTracking(java.lang.String subject, java.lang.String xml_string, int job_logging, int xml_logging, java.lang.String service_group, int certified_delivery) throws OException
```

This function can be used to push any XML using the OC Framework and it bypasses the Operation Services Loggging. The OPS Services Log will not created and tracked. This function will not work unless a configured and running OC system is available. OC Functions are licensed separately. You only get these if you license OC. Prerequisite: Requires a knowledge of OC and its operation. OC must be configured and running on the network for a specific database and server combination. Context: Cannot be run from within an OC gear. See the pushXml function description for Prerequisite, Context and Notes.

**Parameters**
- subject - is the user specified subject (RV) for the pushed message (for example standard OC push uses "database.server.pushTrade").
- xml_string - The XML to be pushed. This XML will not be validated on the OC side. Rather it is the responsibility of the receiving application to perform validation. Also, this XML may not be supported by the OC Java Classes.
- job_logging - an integer value of 1 or 0. When set to 1, then the OC method log will be updated with an entry. Default is 1.
- xml_logging - an integer value of 1 or 0. When set to 1, then the pushed XML will be looged to the OC activity log. Default is 1.
- service_group - The name of a configured OC service group that will indicate which OC engines are to be utilized for the Push. The default is the OC service group called "Default".
- certified_delivery - an integer value of 1 or 0. When set to a 1, indicates that the message will be sent using RV certfied delivery. Default is 0, indicating non-certified delivery.

**Returns:** In all cases, errors will be generated whenever the specified data table is not constructed properly. Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return the unique op_services_run_id that was set in the OPS Service log table.

**Throws**
- OException

**AvsFunction:** OC_PushXmlNoTracking

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject &#8211; database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXmlNoTracking(subject, myString, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1); // Certified Delivery if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXmlNoTracking(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1); // Certified Delivery argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }

### `pushXmlNoTracking`

```java
public static int pushXmlNoTracking(java.lang.String subject, java.lang.String xml_string, int job_logging, int xml_logging, java.lang.String service_group, int certified_delivery, int encryption) throws OException
```

This function can be used to push any XML using the OC Framework and it bypasses the Operation Services Loggging. The OPS Services Log will not created and tracked. This function will not work unless a configured and running OC system is available. OC Functions are licensed separately. You only get these if you license OC. See the pushXml function description for Prerequisite, Context and Notes.

**Parameters**
- subject - is the user specified subject (RV) for the pushed message (for example standard OC push uses "database.server.pushTrade").
- xml_string - The XML to be pushed. This XML will not be validated on the OC side. Rather it is the responsibility of the receiving application to perform validation. Also, this XML may not be supported by the OC Java Classes.
- job_logging - an integer value of 1 or 0. When set to 1, then the OC method log will be updated with an entry. Default is 1.
- xml_logging - an integer value of 1 or 0. When set to 1, then the pushed XML will be looged to the OC activity log. Default is 1.
- service_group - The name of a configured OC service group that will indicate which OC engines are to be utilized for the Push. The default is the OC service group called "Default".
- certified_delivery - an integer value of 1 or 0. When set to a 1, indicates that the message will be sent using RV certfied delivery. Default is 0, indicating non-certified delivery.
- encryption - an integer value of 1 or 0. When set to a 1, indicates that the XML is to be encrypted using OC encryption before being sent.

**Returns:** In all cases, errors will be generated whenever the specified data table is not constructed properly. Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return the unique op_services_run_id that was set in the OPS Service log table.

**Throws**
- OException

**AvsFunction:** OC_PushXmlNoTracking

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject &#8211; database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXmlNoTracking(subject, myString, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0); // Encryption if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXmlNoTracking(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0); // Encryption argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }

### `pushXmlNoTracking`

```java
public static int pushXmlNoTracking(java.lang.String subject, java.lang.String xml_string, int job_logging, int xml_logging, java.lang.String service_group, int certified_delivery, int encryption, java.lang.String id_xml_tag) throws OException
```

This function can be used to push any XML using the OC Framework and it bypasses the Operation Services Loggging. The OPS Services Log will not created and tracked. This function will not work unless a configured and running OC system is available. OC Functions are licensed separately. You only get these if you license OC. See the pushXml function description for Prerequisite, Context and Notes.

**Parameters**
- subject - is the user specified subject (RV) for the pushed message (for example standard OC push uses "database.server.pushTrade").
- xml_string - The XML to be pushed. This XML will not be validated on the OC side. Rather it is the responsibility of the receiving application to perform validation. Also, this XML may not be supported by the OC Java Classes.
- job_logging - an integer value of 1 or 0. When set to 1, then the OC method log will be updated with an entry. Default is 1.
- xml_logging - an integer value of 1 or 0. When set to 1, then the pushed XML will be looged to the OC activity log. Default is 1.
- service_group - The name of a configured OC service group that will indicate which OC engines are to be utilized for the Push. The default is the OC service group called "Default".
- certified_delivery - an integer value of 1 or 0. When set to a 1, indicates that the message will be sent using RV certfied delivery. Default is 0, indicating non-certified delivery.
- encryption - an integer value of 1 or 0. When set to a 1, indicates that the XML is to be encrypted using OC encryption before being sent.
- id_xml_tag - a string that represents the name of a XML element that can be found within the string supplied by the xml_string argument. The function will then parse through the XML to find this tag and insert the op_services_run_id for the OPS Service log needs to run entry prior to the initiation of the XML push. Note that if an id_xml_tag is specified, the schema for the XML must reflect this id element. Doing this will provide the facility to come in and complete the job as described in the auto_complete argument description, when auto_complete = 0. Failure to specify an id_xml_tag (empty) or an incorrect one (one that is not in the xml), will result in no failure and the exact xml_string provided will be pushed.

**Returns:** In all cases, errors will be generated whenever the specified data table is not constructed properly. Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return the unique op_services_run_id that was set in the OPS Service log table.

**Throws**
- OException

**AvsFunction:** OC_PushXmlNoTracking

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject &#8211; database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXmlNoTracking(subject, myString, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption "opservice_logid"); // id_xml_tag if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXmlNoTracking(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption ""); // id_xml_tag argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }

### `pushXmlNoTracking`

```java
public static int pushXmlNoTracking(java.lang.String subject, java.lang.String xml_string, int job_logging, int xml_logging, java.lang.String service_group, int certified_delivery, int encryption, java.lang.String id_xml_tag, int push_compaction) throws OException
```

This function can be used to push any XML using the OC Framework and it bypasses the Operation Services Loggging. The OPS Services Log will not created and tracked. This function will not work unless a configured and running OC system is available. OC Functions are licensed separately. You only get these if you license OC. See the pushXml function description for Prerequisite, Context and Notes.

**Parameters**
- subject - is the user specified subject (RV) for the pushed message (for example standard OC push uses "database.server.pushTrade").
- xml_string - The XML to be pushed. This XML will not be validated on the OC side. Rather it is the responsibility of the receiving application to perform validation. Also, this XML may not be supported by the OC Java Classes.
- job_logging - an integer value of 1 or 0. When set to 1, then the OC method log will be updated with an entry. Default is 1.
- xml_logging - an integer value of 1 or 0. When set to 1, then the pushed XML will be looged to the OC activity log. Default is 1.
- service_group - The name of a configured OC service group that will indicate which OC engines are to be utilized for the Push. The default is the OC service group called "Default".
- certified_delivery - an integer value of 1 or 0. When set to a 1, indicates that the message will be sent using RV certfied delivery. Default is 0, indicating non-certified delivery.
- encryption - an integer value of 1 or 0. When set to a 1, indicates that the XML is to be encrypted using OC encryption before being sent.
- id_xml_tag - a string that represents the name of a XML element that can be found within the string supplied by the xml_string argument. The function will then parse through the XML to find this tag and insert the op_services_run_id for the OPS Service log needs to run entry prior to the initiation of the XML push. Note that if an id_xml_tag is specified, the schema for the XML must reflect this id element. Doing this will provide the facility to come in and complete the job as described in the auto_complete argument description, when auto_complete = 0. Failure to specify an id_xml_tag (empty) or an incorrect one (one that is not in the xml), will result in no failure and the exact xml_string provided will be pushed.
- push_compaction - If set to a 1, then the xml will come out of OC compacted using idx_zip. It has a default setting of 0 (or no compaction).

**Returns:** In all cases, errors will be generated whenever the specified data table is not constructed properly. Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return the unique op_services_run_id that was set in the OPS Service log table.

**Throws**
- OException

**AvsFunction:** OC_PushXmlNoTracking

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject &#8211; database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXmlNoTracking(subject, myString, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption "opservice_logid", // id_xml_tag 0); // push_compaction if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXmlNoTracking(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption "", // id_xml_tag 0); // push_compaction argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }

### `pushXmlNoTracking`

```java
public static int pushXmlNoTracking(java.lang.String subject, java.lang.String xml_string, int job_logging, int xml_logging, java.lang.String service_group, int certified_delivery, int encryption, java.lang.String id_xml_tag, int push_compaction, XString err_xstring) throws OException
```

This function can be used to push any XML using the OC Framework and it bypasses the Operation Services Loggging. The OPS Services Log will not created and tracked. This function will not work unless a configured and running OC system is available. OC Functions are licensed separately. You only get these if you license OC. See the pushXml function description for Prerequisite, Context and Notes.

**Parameters**
- subject - is the user specified subject (RV) for the pushed message (for example standard OC push uses "database.server.pushTrade").
- xml_string - The XML to be pushed. This XML will not be validated on the OC side. Rather it is the responsibility of the receiving application to perform validation. Also, this XML may not be supported by the OC Java Classes.
- job_logging - an integer value of 1 or 0. When set to 1, then the OC method log will be updated with an entry. Default is 1.
- xml_logging - an integer value of 1 or 0. When set to 1, then the pushed XML will be looged to the OC activity log. Default is 1.
- service_group - The name of a configured OC service group that will indicate which OC engines are to be utilized for the Push. The default is the OC service group called "Default".
- certified_delivery - an integer value of 1 or 0. When set to a 1, indicates that the message will be sent using RV certfied delivery. Default is 0, indicating non-certified delivery.
- encryption - an integer value of 1 or 0. When set to a 1, indicates that the XML is to be encrypted using OC encryption before being sent.
- id_xml_tag - a string that represents the name of a XML element that can be found within the string supplied by the xml_string argument. The function will then parse through the XML to find this tag and insert the op_services_run_id for the OPS Service log needs to run entry prior to the initiation of the XML push. Note that if an id_xml_tag is specified, the schema for the XML must reflect this id element. Doing this will provide the facility to come in and complete the job as described in the auto_complete argument description, when auto_complete = 0. Failure to specify an id_xml_tag (empty) or an incorrect one (one that is not in the xml), will result in no failure and the exact xml_string provided will be pushed.
- push_compaction - If set to a 1, then the xml will come out of OC compacted using idx_zip. It has a default setting of 0 (or no compaction).
- err_xstring - an xstring that will be returned with a failure message in the event of failure. Failure is indicated by a return of 0.

**Returns:** In all cases, errors will be generated whenever the specified data table is not constructed properly. Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return the unique op_services_run_id that was set in the OPS Service log table.

**Throws**
- OException

**AvsFunction:** OC_PushXmlNoTracking

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject &#8211; database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXmlNoTracking(subject, myString, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption "opservice_logid", // id_xml_tag 0, // push_compaction err_xstring); if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXmlNoTracking(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption "", // id_xml_tag 0, // push_compaction err_xstring); argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }

### `triggerGateway`

```java
public static int triggerGateway(java.lang.String gateway_name, java.lang.String oc_gateway_group) throws OException
```

The triggerGateway allows the send of a message to a Gateway, with or without additional details, to initiate a specific function. For example, a gateway can be designed to process a trigger by retrieving the trigger details and putting them on a queue. This function will not work unless the specified Gateway group is running under the Connex system and it has been designed to recieve triggers of this nature. see the individual documentation for each gateway to determine applicability. Prerequisites: The Gateway Group specified must be configured and running under the Connex framework. The target Gateway(s) needs to have its "Push Listeners Enable" property set to "True". The function will publish out a message with the following subject: <db name>.<db server name>.TriggerGateway.<gateway group name>.<extension string> where <db name> is the name of the database being utilized, <db server name> is the name of the database server being utilized, <gateway group name> is the name of the gateway group as configured in Connex in the Services manager Connex services and <extension> is the specified extension string. If no extension string is specified then the message will be extended with "NoExtension". The message delivered will have a field called "TriggerGateway" that contains the published subject when no xml payload is provided or "TriggerGatewayData" when the field contains an xml payload. The function verifies that the Service (Gateway Group Name) is running.

**Parameters**
- gateway_name - The name of a configured Connex Gateway Group.
- oc_gateway_group - The name of a Connex Gateway Group of configured Connex Gateway

**Returns:** Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return a one.

**Throws**
- OException

**AvsFunction:** OC_TriggerGateway

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String xml_str, error_str; int retval; XString err_xstring; err_xstring = Str.xstringNew(); xml_str = "<tag1>data1</tag1>"; // Any XML that makes sense. retval = ConnexUtilityBase.triggerGateway("ExampleGateway", // Gateway Name ""); // Gateway Group if (retval <= 0){ error_str = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + error_str + "\n"); Util.exitFail(); } Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `triggerGateway`

```java
public static int triggerGateway(java.lang.String gateway_name, java.lang.String oc_gateway_group, java.lang.String xml_string) throws OException
```

The triggerGateway allows the send of a message to a Gateway, with or without additional details, to initiate a specific function. For example, a gateway can be designed to process a trigger by retrieving the trigger details and putting them on a queue. This function will not work unless the specified Gateway group is running under the Connex system and it has been designed to recieve triggers of this nature. see the individual documentation for each gateway to determine applicability. Prerequisites: The Gateway Group specified must be configured and running under the Connex framework. The target Gateway(s) needs to have its "Push Listeners Enable" property set to "True". The function will publish out a message with the following subject: <db name>.<db server name>.TriggerGateway.<gateway group name>.<extension string> where <db name> is the name of the database being utilized, <db server name> is the name of the database server being utilized, <gateway group name> is the name of the gateway group as configured in Connex in the Services manager Connex services and <extension> is the specified extension string. If no extension string is specified then the message will be extended with "NoExtension". The message delivered will have a field called "TriggerGateway" that contains the published subject when no xml payload is provided or "TriggerGatewayData" when the field contains an xml payload. The function verifies that the Service (Gateway Group Name) is running.

**Parameters**
- gateway_name - The name of a configured Connex Gateway Group.
- oc_gateway_group - The name of a Connex Gateway Group of configured Connex Gateway
- xml_string - A XML Payload for the message. This payload will be extracted as is for usage by the Gateway.

**Returns:** Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return a one.

**Throws**
- OException

**AvsFunction:** OC_TriggerGateway

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String xml_str, error_str; int retval; XString err_xstring; err_xstring = Str.xstringNew(); xml_str = "<tag1>data1</tag1>"; // Any XML that makes sense. retval = ConnexUtilityBase.triggerGateway("ExampleGateway", // Gateway Name "", // Gateway Group xml_str); if (retval <= 0){ error_str = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + error_str + "\n"); Util.exitFail(); } Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `triggerGateway`

```java
public static int triggerGateway(java.lang.String gateway_name, java.lang.String oc_gateway_group, java.lang.String xml_string, java.lang.String subject_extension) throws OException
```

The triggerGateway allows the send of a message to a Gateway, with or without additional details, to initiate a specific function. For example, a gateway can be designed to process a trigger by retrieving the trigger details and putting them on a queue. This function will not work unless the specified Gateway group is running under the Connex system and it has been designed to recieve triggers of this nature. see the individual documentation for each gateway to determine applicability. Prerequisites: The Gateway Group specified must be configured and running under the Connex framework. The target Gateway(s) needs to have its "Push Listeners Enable" property set to "True". The function will publish out a message with the following subject: <db name>.<db server name>.TriggerGateway.<gateway group name>.<extension string> where <db name> is the name of the database being utilized, <db server name> is the name of the database server being utilized, <gateway group name> is the name of the gateway group as configured in Connex in the Services manager Connex services and <extension> is the specified extension string. If no extension string is specified then the message will be extended with "NoExtension". The message delivered will have a field called "TriggerGateway" that contains the published subject when no xml payload is provided or "TriggerGatewayData" when the field contains an xml payload. The function verifies that the Service (Gateway Group Name) is running.

**Parameters**
- gateway_name - The name of a configured Connex Gateway Group.
- oc_gateway_group - The name of a Connex Gateway Group of configured Connex Gateway
- xml_string - A XML Payload for the message. This payload will be extracted as is for usage by the Gateway.
- subject_extension - A string that will be appended to the messaeg subject that will be published for the Gateway to recieve. Limit the characters used here to A-Z and 0-9.

**Returns:** Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return a one.

**Throws**
- OException

**AvsFunction:** OC_TriggerGateway

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String xml_str, error_str; int retval; XString err_xstring; err_xstring = Str.xstringNew(); xml_str = "<tag1>data1</tag1>"; // Any XML that makes sense. retval = ConnexUtilityBase.triggerGateway("ExampleGateway", // Gateway Name "", // Gateway Group xml_str, "extension1"); if (retval <= 0){ error_str = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + error_str + "\n"); Util.exitFail(); } Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `triggerGateway`

```java
public static int triggerGateway(java.lang.String gateway_name, java.lang.String oc_gateway_group, java.lang.String xml_string, java.lang.String subject_extension, int certified_delivery) throws OException
```

The triggerGateway allows the send of a message to a Gateway, with or without additional details, to initiate a specific function. For example, a gateway can be designed to process a trigger by retrieving the trigger details and putting them on a queue. This function will not work unless the specified Gateway group is running under the Connex system and it has been designed to recieve triggers of this nature. see the individual documentation for each gateway to determine applicability. Prerequisites: The Gateway Group specified must be configured and running under the Connex framework. The target Gateway(s) needs to have its "Push Listeners Enable" property set to "True". The function will publish out a message with the following subject: <db name>.<db server name>.TriggerGateway.<gateway group name>.<extension string> where <db name> is the name of the database being utilized, <db server name> is the name of the database server being utilized, <gateway group name> is the name of the gateway group as configured in Connex in the Services manager Connex services and <extension> is the specified extension string. If no extension string is specified then the message will be extended with "NoExtension". The message delivered will have a field called "TriggerGateway" that contains the published subject when no xml payload is provided or "TriggerGatewayData" when the field contains an xml payload. The function verifies that the Service (Gateway Group Name) is running.

**Parameters**
- gateway_name - The name of a configured Connex Gateway Group.
- oc_gateway_group - The name of a Connex Gateway Group of configured Connex Gateway
- xml_string - A XML Payload for the message. This payload will be extracted as is for usage by the Gateway.
- subject_extension - A string that will be appended to the messaeg subject that will be published for the Gateway to recieve. Limit the characters used here to A-Z and 0-9.
- certified_delivery - A flag that indicates whether certified delivery is to be employed (=1) or not (=0).

**Returns:** Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return a one.

**Throws**
- OException

**AvsFunction:** OC_TriggerGateway

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String xml_str, error_str; int retval; XString err_xstring; err_xstring = Str.xstringNew(); xml_str = "<tag1>data1</tag1>"; // Any XML that makes sense. retval = ConnexUtilityBase.triggerGateway("ExampleGateway", // Gateway Name "", // Gateway Group xml_str, "extension1", 0); //certified_delivery=0 if (retval <= 0){ error_str = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + error_str + "\n"); Util.exitFail(); } Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `triggerGateway`

```java
public static int triggerGateway(java.lang.String gateway_name, java.lang.String oc_gateway_group, java.lang.String xml_string, java.lang.String subject_extension, int certified_delivery, int write_to_log) throws OException
```

The triggerGateway allows the send of a message to a Gateway, with or without additional details, to initiate a specific function. For example, a gateway can be designed to process a trigger by retrieving the trigger details and putting them on a queue. This function will not work unless the specified Gateway group is running under the Connex system and it has been designed to recieve triggers of this nature. see the individual documentation for each gateway to determine applicability. Prerequisites: The Gateway Group specified must be configured and running under the Connex framework. The target Gateway(s) needs to have its "Push Listeners Enable" property set to "True". The function will publish out a message with the following subject: <db name>.<db server name>.TriggerGateway.<gateway group name>.<extension string> where <db name> is the name of the database being utilized, <db server name> is the name of the database server being utilized, <gateway group name> is the name of the gateway group as configured in Connex in the Services manager Connex services and <extension> is the specified extension string. If no extension string is specified then the message will be extended with "NoExtension". The message delivered will have a field called "TriggerGateway" that contains the published subject when no xml payload is provided or "TriggerGatewayData" when the field contains an xml payload. The function verifies that the Service (Gateway Group Name) is running.

**Parameters**
- gateway_name - The name of a configured Connex Gateway Group.
- oc_gateway_group - The name of a Connex Gateway Group of configured Connex Gateway
- xml_string - A XML Payload for the message. This payload will be extracted as is for usage by the Gateway.
- subject_extension - A string that will be appended to the messaeg subject that will be published for the Gateway to recieve. Limit the characters used here to A-Z and 0-9.
- certified_delivery - A flag that indicates whether certified delivery is to be employed (=1) or not (=0).
- write_to_log -

**Returns:** Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return a one.

**Throws**
- OException

**AvsFunction:** OC_TriggerGateway

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String xml_str, error_str; int retval; XString err_xstring; err_xstring = Str.xstringNew(); xml_str = "<tag1>data1</tag1>"; // Any XML that makes sense. retval = ConnexUtilityBase.triggerGateway("ExampleGateway", // Gateway Name "", // Gateway Group xml_str, "extension1", 0, //certified_delivery=0 0); //write_to_log=0 if (retval <= 0){ error_str = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + error_str + "\n"); Util.exitFail(); } Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `triggerGateway`

```java
public static int triggerGateway(java.lang.String gateway_name, java.lang.String oc_gateway_group, java.lang.String xml_string, java.lang.String subject_extension, int certified_delivery, int write_to_log, int user_data1) throws OException
```

The triggerGateway allows the send of a message to a Gateway, with or without additional details, to initiate a specific function. For example, a gateway can be designed to process a trigger by retrieving the trigger details and putting them on a queue. This function will not work unless the specified Gateway group is running under the Connex system and it has been designed to recieve triggers of this nature. see the individual documentation for each gateway to determine applicability. Prerequisites: The Gateway Group specified must be configured and running under the Connex framework. The target Gateway(s) needs to have its "Push Listeners Enable" property set to "True". The function will publish out a message with the following subject: <db name>.<db server name>.TriggerGateway.<gateway group name>.<extension string> where <db name> is the name of the database being utilized, <db server name> is the name of the database server being utilized, <gateway group name> is the name of the gateway group as configured in Connex in the Services manager Connex services and <extension> is the specified extension string. If no extension string is specified then the message will be extended with "NoExtension". The message delivered will have a field called "TriggerGateway" that contains the published subject when no xml payload is provided or "TriggerGatewayData" when the field contains an xml payload. The function verifies that the Service (Gateway Group Name) is running.

**Parameters**
- gateway_name - The name of a configured Connex Gateway Group.
- oc_gateway_group - The name of a Connex Gateway Group of configured Connex Gateway
- xml_string - A XML Payload for the message. This payload will be extracted as is for usage by the Gateway.
- subject_extension - A string that will be appended to the messaeg subject that will be published for the Gateway to recieve. Limit the characters used here to A-Z and 0-9.
- certified_delivery - A flag that indicates whether certified delivery is to be employed (=1) or not (=0).
- write_to_log -
- user_data1 -

**Returns:** Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return a one.

**Throws**
- OException

**AvsFunction:** OC_TriggerGateway

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String xml_str, error_str; int retval; XString err_xstring; err_xstring = Str.xstringNew(); xml_str = "<tag1>data1</tag1>"; // Any XML that makes sense. retval = ConnexUtilityBase.triggerGateway("ExampleGateway", // Gateway Name "", // Gateway Group xml_str, "extension1", 0, //certified_delivery=0 0, //write_to_log=0 0); //user_data1=0 if (retval <= 0){ error_str = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + error_str + "\n"); Util.exitFail(); } Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `triggerGateway`

```java
public static int triggerGateway(java.lang.String gateway_name, java.lang.String oc_gateway_group, java.lang.String xml_string, java.lang.String subject_extension, int certified_delivery, int write_to_log, int user_data1, int user_data2) throws OException
```

The triggerGateway allows the send of a message to a Gateway, with or without additional details, to initiate a specific function. For example, a gateway can be designed to process a trigger by retrieving the trigger details and putting them on a queue. This function will not work unless the specified Gateway group is running under the Connex system and it has been designed to recieve triggers of this nature. see the individual documentation for each gateway to determine applicability. Prerequisites: The Gateway Group specified must be configured and running under the Connex framework. The target Gateway(s) needs to have its "Push Listeners Enable" property set to "True". The function will publish out a message with the following subject: <db name>.<db server name>.TriggerGateway.<gateway group name>.<extension string> where <db name> is the name of the database being utilized, <db server name> is the name of the database server being utilized, <gateway group name> is the name of the gateway group as configured in Connex in the Services manager Connex services and <extension> is the specified extension string. If no extension string is specified then the message will be extended with "NoExtension". The message delivered will have a field called "TriggerGateway" that contains the published subject when no xml payload is provided or "TriggerGatewayData" when the field contains an xml payload. The function verifies that the Service (Gateway Group Name) is running.

**Parameters**
- gateway_name - The name of a configured Connex Gateway Group.
- oc_gateway_group - The name of a Connex Gateway Group of configured Connex Gateway
- xml_string - A XML Payload for the message. This payload will be extracted as is for usage by the Gateway.
- subject_extension - A string that will be appended to the messaeg subject that will be published for the Gateway to recieve. Limit the characters used here to A-Z and 0-9.
- certified_delivery - A flag that indicates whether certified delivery is to be employed (=1) or not (=0).
- write_to_log -
- user_data1 -
- user_data2 -

**Returns:** Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return a one.

**Throws**
- OException

**AvsFunction:** OC_TriggerGateway

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String xml_str, error_str; int retval; XString err_xstring; err_xstring = Str.xstringNew(); xml_str = "<tag1>data1</tag1>"; // Any XML that makes sense. retval = ConnexUtilityBase.triggerGateway("ExampleGateway", // Gateway Name "", // Gateway Group xml_str, "extension1", 0, //certified_delivery=0 0, //write_to_log=0 0, //user_data1=0 0); //user_data2=0 if (retval <= 0){ error_str = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + error_str + "\n"); Util.exitFail(); } Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `triggerGateway`

```java
public static int triggerGateway(java.lang.String gateway_name, java.lang.String oc_gateway_group, java.lang.String xml_string, java.lang.String subject_extension, int certified_delivery, int write_to_log, int user_data1, int user_data2, int auto_complete) throws OException
```

The triggerGateway allows the send of a message to a Gateway, with or without additional details, to initiate a specific function. For example, a gateway can be designed to process a trigger by retrieving the trigger details and putting them on a queue. This function will not work unless the specified Gateway group is running under the Connex system and it has been designed to recieve triggers of this nature. see the individual documentation for each gateway to determine applicability. Prerequisites: The Gateway Group specified must be configured and running under the Connex framework. The target Gateway(s) needs to have its "Push Listeners Enable" property set to "True". The function will publish out a message with the following subject: <db name>.<db server name>.TriggerGateway.<gateway group name>.<extension string> where <db name> is the name of the database being utilized, <db server name> is the name of the database server being utilized, <gateway group name> is the name of the gateway group as configured in Connex in the Services manager Connex services and <extension> is the specified extension string. If no extension string is specified then the message will be extended with "NoExtension". The message delivered will have a field called "TriggerGateway" that contains the published subject when no xml payload is provided or "TriggerGatewayData" when the field contains an xml payload. The function verifies that the Service (Gateway Group Name) is running.

**Parameters**
- gateway_name - The name of a configured Connex Gateway Group.
- oc_gateway_group - The name of a Connex Gateway Group of configured Connex Gateway
- xml_string - A XML Payload for the message. This payload will be extracted as is for usage by the Gateway.
- subject_extension - A string that will be appended to the messaeg subject that will be published for the Gateway to recieve. Limit the characters used here to A-Z and 0-9.
- certified_delivery - A flag that indicates whether certified delivery is to be employed (=1) or not (=0).
- write_to_log -
- user_data1 -
- user_data2 -
- auto_complete -

**Returns:** Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return a one.

**Throws**
- OException

**AvsFunction:** OC_TriggerGateway

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String xml_str, error_str; int retval; XString err_xstring; err_xstring = Str.xstringNew(); xml_str = "<tag1>data1</tag1>"; // Any XML that makes sense. retval = ConnexUtilityBase.triggerGateway("ExampleGateway", // Gateway Name "", // Gateway Group xml_str, "extension1", 0, //certified_delivery=0 0, //write_to_log=0 0, //user_data1=0 0, //user_data2=0 1); //auto_complete=1 if (retval <= 0){ error_str = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + error_str + "\n"); Util.exitFail(); } Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `triggerGateway`

```java
public static int triggerGateway(java.lang.String gateway_name, java.lang.String oc_gateway_group, java.lang.String xml_string, java.lang.String subject_extension, int certified_delivery, int write_to_log, int user_data1, int user_data2, int auto_complete, XString err_xstring) throws OException
```

The triggerGateway allows the send of a message to a Gateway, with or without additional details, to initiate a specific function. For example, a gateway can be designed to process a trigger by retrieving the trigger details and putting them on a queue. This function will not work unless the specified Gateway group is running under the Connex system and it has been designed to recieve triggers of this nature. see the individual documentation for each gateway to determine applicability. Prerequisites: The Gateway Group specified must be configured and running under the Connex framework. The target Gateway(s) needs to have its "Push Listeners Enable" property set to "True". The function will publish out a message with the following subject: <db name>.<db server name>.TriggerGateway.<gateway group name>.<extension string> where <db name> is the name of the database being utilized, <db server name> is the name of the database server being utilized, <gateway group name> is the name of the gateway group as configured in Connex in the Services manager Connex services and <extension> is the specified extension string. If no extension string is specified then the message will be extended with "NoExtension". The message delivered will have a field called "TriggerGateway" that contains the published subject when no xml payload is provided or "TriggerGatewayData" when the field contains an xml payload. The function verifies that the Service (Gateway Group Name) is running.

**Parameters**
- gateway_name - The name of a configured Connex Gateway Group.
- oc_gateway_group - The name of a Connex Gateway Group of configured Connex Gateway
- xml_string - A XML Payload for the message. This payload will be extracted as is for usage by the Gateway.
- subject_extension - A string that will be appended to the messaeg subject that will be published for the Gateway to recieve. Limit the characters used here to A-Z and 0-9.
- certified_delivery - A flag that indicates whether certified delivery is to be employed (=1) or not (=0).
- write_to_log -
- user_data1 -
- user_data2 -
- auto_complete -
- err_xstring - an xstring that will be returned with a failure message in the event of failure. Failure is indicated by a return of 0.

**Returns:** Error messages will be returned through the err_xstring argument. The script should check for the returned integer. If the return is a zero, then the xstring will contain an error message. In the event of success, the function will return a one.

**Throws**
- OException

**AvsFunction:** OC_TriggerGateway

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String xml_str, error_str; int retval; XString err_xstring; err_xstring = Str.xstringNew(); xml_str = "<tag1>data1</tag1>"; // Any XML that makes sense. retval = ConnexUtilityBase.triggerGateway("ExampleGateway", // Gateway Name "", // Gateway Group xml_str, "extension1", 0, //certified_delivery=0 0, //write_to_log=0 0, //user_data1=0 0, //user_data2=0 1, //auto_complete=1 err_xstring); if (retval <= 0){ error_str = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + error_str + "\n"); Util.exitFail(); } Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }

### `abortPushMethod`

```java
public static void abortPushMethod() throws OException
```

When called from within an OC Pre-Process, Method or Post Process Gear, this function will abort the execution of a Push Method. This will allow the filtering of pushed messages, resulting in no message at all. OC Functions are licensed separately. You only get these if you license OC. Only works from within the OC framework and only on Push Methods. Must be called from within an OC Pre Process, Method or Post Process gear.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_AbortPushMethod

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt; argt = context.getArgumentsTable(); // Do not push out new deals. if (Str.iEqual(argt.getString("tran_status_name", 1), "New") == 1){ ConnexUtilityBase.abortPushMethod(); Util.exitSucceed(); } } }

### `abortPushMethod`

```java
public static void abortPushMethod(int abort_silent) throws OException
```

When called from within an OC Pre-Process, Method or Post Process Gear, this function will abort the execution of a Push Method. This will allow the filtering of pushed messages, resulting in no message at all. OC Functions are licensed separately. You only get these if you license OC. Only works from within the OC framework and only on Push Methods. Must be called from within an OC Pre Process, Method or Post Process gear. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- abort_silent -

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_AbortPushMethod

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt; argt = context.getArgumentsTable(); // Do not push out new deals. if (Str.iEqual(argt.getString("tran_status_name", 1), "New") == 1){ ConnexUtilityBase.abortPushMethod(1); Util.exitSucceed(); } } }

### `returnTableAsXHTMLReport`

```java
public static int returnTableAsXHTMLReport( Table dataTbl) throws OException
```

Return a table as an XHTML report object from an OC gear. OC Functions are licensed separately. You only get these if you license OC. Calls the tableToHTML function and then the setReturnTable function. This function is used in many of the OC standard Gears.

**Parameters**
- dataTbl - A table to convert to XHTML and return as content for an OC analysis object.

**Returns:** Returns a 1 upon success. Returns a 0 when a failure has occurred. Retrieval of the error string, when the return value is zero, provides failure details.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ReturnTableAsXHTMLReport

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table returntClone; XString xErrString; int retVal; returntClone = Table.tableNew(); // Process the return. Change the table to an XHTML table and return it as such. xErrString = Str.xstringNew(); retVal = ConnexUtilityBase.returnTableAsXHTMLReport(returntClone); returntClone.destroy(); } }

### `returnTableAsXHTMLReport`

```java
public static int returnTableAsXHTMLReport( Table dataTbl, XString xstring) throws OException
```

Return a table as an XHTML report object from an OC gear. OC Functions are licensed separately. You only get these if you license OC. Calls the tableToHTML function and then the setReturnTable function. This function is used in many of the OC standard Gears.

**Parameters**
- dataTbl - A table to convert to XHTML and return as content for an OC analysis object.
- xstring - An Xstring object that will contain a string when an error has occurred (return value is 0). This error string will provide details regarding the failure. See the xstringNew and xstringGetString functions for further details. The default value of 0, indicates that no error messages are to be returned.

**Returns:** Returns a 1 upon success. Returns a 0 when a failure has occurred. Retrieval of the error string, when the return value is zero, provides failure details.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ReturnTableAsXHTMLReport

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table returntClone; XString xErrString; int retVal; returntClone = Table.tableNew(); // Process the return. Change the table to an XHTML table and return it as such. xErrString = Str.xstringNew(); retVal = ConnexUtilityBase.returnTableAsXHTMLReport(returntClone, xErrString); returntClone.destroy(); } }

### `returnTableAsXHTMLReport`

```java
public static int returnTableAsXHTMLReport( Table dataTbl, XString xstring, Table styleTbl) throws OException
```

Return a table as an XHTML report object from an OC gear. OC Functions are licensed separately. You only get these if you license OC. Calls the tableToHTML function and then the setReturnTable function. This function is used in many of the OC standard Gears.

**Parameters**
- dataTbl - A table to convert to XHTML and return as content for an OC analysis object.
- xstring - An Xstring object that will contain a string when an error has occurred (return value is 0). This error string will provide details regarding the failure. See the xstringNew and xstringGetString functions for further details. The default value of 0, indicates that no error messages are to be returned.
- styleTbl - A table specifying style tags to be located as content of a STYLE element. This is an optional argument with a NULL default value.

**Returns:** Returns a 1 upon success. Returns a 0 when a failure has occurred. Retrieval of the error string, when the return value is zero, provides failure details.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ReturnTableAsXHTMLReport

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table returntClone; XString xErrString; int retVal; returntClone = Table.tableNew(); // Process the return. Change the table to an XHTML table and return it as such. xErrString = Str.xstringNew(); retVal = ConnexUtilityBase.returnTableAsXHTMLReport(returntClone, xErrString, Util.NULL_TABLE); returntClone.destroy(); } }

### `returnTableAsXHTMLReport`

```java
public static int returnTableAsXHTMLReport( Table dataTbl, XString xstring, Table styleTbl, int show_hidden_cols_and_rows) throws OException
```

Return a table as an XHTML report object from an OC gear. OC Functions are licensed separately. You only get these if you license OC. Calls the tableToHTML function and then the setReturnTable function. This function is used in many of the OC standard Gears.

**Parameters**
- dataTbl - A table to convert to XHTML and return as content for an OC analysis object.
- xstring - An Xstring object that will contain a string when an error has occurred (return value is 0). This error string will provide details regarding the failure. See the xstringNew and xstringGetString functions for further details. The default value of 0, indicates that no error messages are to be returned.
- styleTbl - A table specifying style tags to be located as content of a STYLE element. This is an optional argument with a NULL default value.
- show_hidden_cols_and_rows - Integer value indicating whether columns and rows that are currently hidden ( colHide and rowHide ) are to be included in the outputted HTML. When XHTML is outputted, a "hidden" attribute is added on the TR and TH elements with a value of "yes" or "no" indicating whether they are hidden or not. The default value of 0 suppress the output of these hidden columns and rows.

**Returns:** Returns a 1 upon success. Returns a 0 when a failure has occurred. Retrieval of the error string, when the return value is zero, provides failure details.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ReturnTableAsXHTMLReport

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table returntClone; XString xErrString; int retVal; returntClone = Table.tableNew(); // Process the return. Change the table to an XHTML table and return it as such. xErrString = Str.xstringNew(); retVal = ConnexUtilityBase.returnTableAsXHTMLReport(returntClone, xErrString, Util.NULL_TABLE, 1); // Show hidden cols and rows returntClone.destroy(); } }

### `returnTableAsXHTMLReport`

```java
public static int returnTableAsXHTMLReport( Table dataTbl, XString xstring, Table styleTbl, int show_hidden_cols_and_rows, int toggleAmount) throws OException
```

Return a table as an XHTML report object from an OC gear. OC Functions are licensed separately. You only get these if you license OC. Calls the tableToHTML function and then the setReturnTable function. This function is used in many of the OC standard Gears.

**Parameters**
- dataTbl - A table to convert to XHTML and return as content for an OC analysis object.
- xstring - An Xstring object that will contain a string when an error has occurred (return value is 0). This error string will provide details regarding the failure. See the xstringNew and xstringGetString functions for further details. The default value of 0, indicates that no error messages are to be returned.
- styleTbl - A table specifying style tags to be located as content of a STYLE element. This is an optional argument with a NULL default value.
- show_hidden_cols_and_rows - Integer value indicating whether columns and rows that are currently hidden ( colHide and rowHide ) are to be included in the outputted HTML. When XHTML is outputted, a "hidden" attribute is added on the TR and TH elements with a value of "yes" or "no" indicating whether they are hidden or not. The default value of 0 suppress the output of these hidden columns and rows.
- toggleAmount - Integer value indicating the number of data rows to group together using the same class attribute. The data rows will be classed as either data0 or data1.

**Returns:** Returns a 1 upon success. Returns a 0 when a failure has occurred. Retrieval of the error string, when the return value is zero, provides failure details.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ReturnTableAsXHTMLReport

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table returntClone; XString xErrString; int retVal; returntClone = Table.tableNew(); // Process the return. Change the table to an XHTML table and return it as such. xErrString = Str.xstringNew(); retVal = ConnexUtilityBase.returnTableAsXHTMLReport(returntClone, xErrString, Util.NULL_TABLE, 1, // Show hidden cols and rows 1); // Toggle Amount returntClone.destroy(); } }

### `returnTableAsXHTMLReport`

```java
public static int returnTableAsXHTMLReport( Table dataTbl, XString xstring, Table styleTbl, int show_hidden_cols_and_rows, int toggleAmount, java.lang.String styleSheet) throws OException
```

Return a table as an XHTML report object from an OC gear. OC Functions are licensed separately. You only get these if you license OC. Calls the tableToHTML function and then the setReturnTable function. This function is used in many of the OC standard Gears.

**Parameters**
- dataTbl - A table to convert to XHTML and return as content for an OC analysis object.
- xstring - An Xstring object that will contain a string when an error has occurred (return value is 0). This error string will provide details regarding the failure. See the xstringNew and xstringGetString functions for further details. The default value of 0, indicates that no error messages are to be returned.
- styleTbl - A table specifying style tags to be located as content of a STYLE element. This is an optional argument with a NULL default value.
- show_hidden_cols_and_rows - Integer value indicating whether columns and rows that are currently hidden ( colHide and rowHide ) are to be included in the outputted HTML. When XHTML is outputted, a "hidden" attribute is added on the TR and TH elements with a value of "yes" or "no" indicating whether they are hidden or not. The default value of 0 suppress the output of these hidden columns and rows.
- toggleAmount - Integer value indicating the number of data rows to group together using the same class attribute. The data rows will be classed as either data0 or data1.
- styleSheet - The name of a style sheet (+ path) to be returned with a LINK element, which will be located as content within the HEAD element. Specification of a style sheet suppresses the output of the style as defined by the style_tbl argument. This is an optional argument with a null default value.

**Returns:** Returns a 1 upon success. Returns a 0 when a failure has occurred. Retrieval of the error string, when the return value is zero, provides failure details.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ReturnTableAsXHTMLReport

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table returntClone; XString xErrString; int retVal; returntClone = Table.tableNew(); // Process the return. Change the table to an XHTML table and return it as such. xErrString = Str.xstringNew(); retVal = ConnexUtilityBase.returnTableAsXHTMLReport(returntClone, xErrString, Util.NULL_TABLE, 1, // Show hidden cols and rows 1, // Toggle Amount ""); // Style sheet returntClone.destroy(); } }

### `returnTableAsXHTMLReport`

```java
public static int returnTableAsXHTMLReport( Table dataTbl, XString xstring, Table styleTbl, int show_hidden_cols_and_rows, int toggleAmount, java.lang.String styleSheet, java.lang.String image) throws OException
```

Return a table as an XHTML report object from an OC gear. OC Functions are licensed separately. You only get these if you license OC. Calls the tableToHTML function and then the setReturnTable function. This function is used in many of the OC standard Gears.

**Parameters**
- dataTbl - A table to convert to XHTML and return as content for an OC analysis object.
- xstring - An Xstring object that will contain a string when an error has occurred (return value is 0). This error string will provide details regarding the failure. See the xstringNew and xstringGetString functions for further details. The default value of 0, indicates that no error messages are to be returned.
- styleTbl - A table specifying style tags to be located as content of a STYLE element. This is an optional argument with a NULL default value.
- show_hidden_cols_and_rows - Integer value indicating whether columns and rows that are currently hidden ( colHide and rowHide ) are to be included in the outputted HTML. When XHTML is outputted, a "hidden" attribute is added on the TR and TH elements with a value of "yes" or "no" indicating whether they are hidden or not. The default value of 0 suppress the output of these hidden columns and rows.
- toggleAmount - Integer value indicating the number of data rows to group together using the same class attribute. The data rows will be classed as either data0 or data1.
- styleSheet - The name of a style sheet (+ path) to be returned with a LINK element, which will be located as content within the HEAD element. Specification of a style sheet suppresses the output of the style as defined by the style_tbl argument. This is an optional argument with a null default value.
- image - The name of an image file (i.e. image.gif) to be returned with a IMG element, which will inserted to be within the Table element content. This is an optional argument with a null default value.

**Returns:** Returns a 1 upon success. Returns a 0 when a failure has occurred. Retrieval of the error string, when the return value is zero, provides failure details.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ReturnTableAsXHTMLReport

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table returntClone; XString xErrString; int retVal; returntClone = Table.tableNew(); // Process the return. Change the table to an XHTML table and return it as such. xErrString = Str.xstringNew(); retVal = ConnexUtilityBase.returnTableAsXHTMLReport(returntClone, xErrString, Util.NULL_TABLE, 1, // Show hidden cols and rows 1, // Toggle Amount "", // Style sheet ""); // Image File returntClone.destroy(); } }

### `isMethodLicensed`

```java
public static int isMethodLicensed(java.lang.String method_name) throws OException
```

Determines whether the user has licensed a particular OC method. OC Functions are licensed separately. You only get these if you license OC. Licensing can be granted for an Individual method or by method class (trade). Contact your OLF representative regarding licensing options.

**Parameters**
- method_name - The name of a OC method configured on an OC interface definition (i.e.. TradeProcess, tradeRetrieve, ...).

**Returns:** An integer, indicating whether the method has been licensed ("1") by the user or not ("0").

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_IsMethodLicensed

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String methodName; Table allMethods; int totalMethods; allMethods = Table.tableNew("Methods"); // retrieve all method names try { DBaseTable.loadFromDbWithSQL(allMethods, "method_name", "orien_methods", "1 = 1"); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); allMethods.destroy(); Util.exitFail(); } totalMethods = allMethods.getNumRows(); for (int row = 1; row <= totalMethods; row++){ methodName = allMethods.getString("method_name", row); // check if method is licensed. if (ConnexUtilityBase.isMethodLicensed(methodName) != 0){ // Licensed Method OConsole.oprint("\n "+ methodName + " is licensed.\n"); } else { // Not Licensed Method OConsole.oprint("\n "+ methodName + " is not licensed.\n"); } } } }

### `getArgumentColName`

```java
public static java.lang.String getArgumentColName(int tag) throws OException
```

Allows the retrieval of the OC XML element name for OC standard objects given a specific enumeration. These names become the column names of the table returned by the XML to table conversion process. OC Functions are licensed separately. You only get these if you license OC. Available enumerations:OC_ARGUMENT_TAGS_ENUM.OC_ADHOCQUERY_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ADHOCQUERY_WHAT_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ADHOCQUERY_FROM_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ADHOCQUERY_WHERE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TEMPLATE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_NAME_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_SIDE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_VALUE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_LABEL_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_READONLY_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_FORMATREQUEST_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_FORMAT_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_LISTREQUEST_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_LIST_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_SEQ2_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_SEQ3_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_DATATYPE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_ACTIVEFLAG_TAG, OC_ARGUMENT_TAGS_ENUM.OC_LISTNAME_TAG, OC_ARGUMENT_TAGS_ENUM.OC_LIST_TAG, OC_ARGUMENT_TAGS_ENUM.OC_LIST_ID_TAG, OC_ARGUMENT_TAGS_ENUM.OC_LIST_NAME_TAG, OC_ARGUMENT_TAGS_ENUM.OC_LISTITEM_TAG, OC_ARGUMENT_TAGS_ENUM.OC_LISTITEM_ID_TAG, OC_ARGUMENT_TAGS_ENUM.OC_LISTITEM_VALUE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEQUERY_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEQUERY_QUERY_NAME, OC_ARGUMENT_TAGS_ENUM.OC_TRADEQUERY_QUERY_LISTS, OC_ARGUMENT_TAGS_ENUM.OC_TRADEQUERY_TRADEFIELD_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEQUERY_TRADEFIELD_NAME, OC_ARGUMENT_TAGS_ENUM.OC_TRADEQUERY_TRADEFIELD_VALUE, OC_ARGUMENT_TAGS_ENUM.OC_ANALYSIS_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ANALYSIS_NAME_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ANALYSIS_TYPE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ANALYSIS_CODE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ANALYSIS_SAVE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ANALYSIS_SAVE_PUBLIC_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ANALYSIS_OUTPUT_STYLE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ANALYSIS_ARGUMENTS_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ANALYSIS_ARGUMENTS_ARGUMENT_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ANALYSIS_ARGUMENTS_NAME_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ANALYSIS_ARGUMENTS_TYPE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ANALYSIS_ARGUMENTS_VALUES_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ANALYSIS_ARGUMENTS_VALUES_VALUE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_REPORT_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_REPORT_NAME_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_REPORT_URL_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_REPORT_TABLE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_HTML_TITLE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_HTML_IMAGE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_HTML_HEAD_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_HTML_BODY_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_HTML_STYLE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_HTML_CAPTION_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_HTML_TABLE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_HTML_TABLE_ROW_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_HTML_TABLE_HEADING_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_HTML_TABLE_DATA_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_XHTML_TITLE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_XHTML_IMAGE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_XHTML_HEAD_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_XHTML_BODY_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_XHTML_STYLE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_XHTML_CAPTION_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_XHTML_TABLE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_XHTML_TABLE_ROW_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_XHTML_TABLE_HEADING_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_XHTML_TABLE_DATA_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_TAG,OC_ARGUMENT_TAGS_ENUM.OC_CURVE_NAME_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_DATASET_TYPE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_DATASET_DATE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_FORMATREQUEST_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_FORCEREFRESH_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_ACTIVEONLYDATA_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_USEDONLYFIELDS_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_DATAPOINTS_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_DATAPOINT_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_DATAPOINT_NAME_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_DATAPOINT_STARTDATE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_DATAPOINT_ENDDATE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_DATAPOINT_CATEGORY_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_DATAPOINT_GROUP_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_DATAPOINT_CURVEDATE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_DATAPOINT_SPDTYPE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_DATAPOINT_ACTIVE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_BMO_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_DATE_SEQ_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_DATAPOINTS_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_DATAPOINT_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_DATAPOINT_NAME_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_DATAPOINT_DATE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_DATAPOINT_DISC_FACTOR_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_DATAPOINT_ANN_ZERO_RATE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_DATAPOINT_CC_ZERO_RATE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_DATAPOINT_FORWARD_RATE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_DATAPOINT_CONTRACT_MONTH_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_DATAPOINT_PRICE_BID_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_DATAPOINT_PRICE_MID_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_DATAPOINT_PRICE_OFFER_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_DATAPOINT_FIELDS_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_DATAPOINT_FIELDS_FIELD_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_DATAPOINT_FIELDS_FIELD_NAME_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_DATAPOINT_FIELDS_FIELD_VALUE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_DATAPOINT_FIELDS_FIELD_FORMAT_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_DATAPOINT_FIELDS_FIELD_PREC_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_DATAPOINT_FIELDS_FIELD_READONLY_TAG, OC_ARGUMENT_TAGS_ENUM.OC_GEAR_ARGT_COLNAME_PATHNAME, OC_ARGUMENT_TAGS_ENUM.OC_GEAR_ARGT_COLNAME_PATHTYPE, OC_ARGUMENT_TAGS_ENUM.OC_GEAR_ARGT_COLNAME_FILENAME, OC_ARGUMENT_TAGS_ENUM.OC_OBJECT_AUXDATA_TAG

**Parameters**
- tag - An integer enumeration specifying the element name desired (See comments below).

**Returns:** The XML element name (i.e. li:list) for the given enumeration (i.e. OC_ARGUMENT_TAGS_ENUM.OC_LIST_TAG). These enumerations are case sensitive.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** SCRIPT_OC_GetArgumentColName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table returntClone, drillDown; String tableName, strSubject = "", strCol = "", strRow = ""; drillDown = Table.tableNew(); // Prepare a table for conversion to XHTML returntClone = Table.tableNew(); returntClone.addCol(ConnexUtilityBase.getArgumentColName( OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_REPORT_TABLE_TAG.toInt()), COL_TYPE_ENUM.COL_TABLE); // Give the position page details a name (valid xml) - tried to // name each page the page subject, but if the page subject // contained a space, the resulting xml was non-conforming. tableName = strSubject + " C" + strCol + "R" + strRow + " - DrillDown"; drillDown.setTableName( tableName); returntClone.setTable( ConnexUtilityBase.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_REPORT_TABLE_TAG.toInt()), returntClone.addRow(), drillDown.copyTable()); drillDown.destroy(); } }

### `getProcessedNSArgumentColName`

```java
public static java.lang.String getProcessedNSArgumentColName(int tag) throws OException
```

Allows the retrieval of the OC XML element name for OC standard objects given a specific enumeration. These names become the column names of the table returned by the XML to table conversion process. OC Functions are licensed separately. You only get these if you license OC. The namespace is removed based on the Gateway enviornment build 'ignoreNamespace' properity. Available enumerations:OC_ARGUMENT_TAGS_ENUM.OC_ADHOCQUERY_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ADHOCQUERY_WHAT_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ADHOCQUERY_FROM_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ADHOCQUERY_WHERE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TEMPLATE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_NAME_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_SIDE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_VALUE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_LABEL_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_READONLY_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_FORMATREQUEST_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_FORMAT_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_LISTREQUEST_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_LIST_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_SEQ2_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_SEQ3_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_DATATYPE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_ACTIVEFLAG_TAG, OC_ARGUMENT_TAGS_ENUM.OC_LISTNAME_TAG, OC_ARGUMENT_TAGS_ENUM.OC_LIST_TAG, OC_ARGUMENT_TAGS_ENUM.OC_LIST_ID_TAG, OC_ARGUMENT_TAGS_ENUM.OC_LIST_NAME_TAG, OC_ARGUMENT_TAGS_ENUM.OC_LISTITEM_TAG, OC_ARGUMENT_TAGS_ENUM.OC_LISTITEM_ID_TAG, OC_ARGUMENT_TAGS_ENUM.OC_LISTITEM_VALUE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEQUERY_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEQUERY_QUERY_NAME, OC_ARGUMENT_TAGS_ENUM.OC_TRADEQUERY_QUERY_LISTS, OC_ARGUMENT_TAGS_ENUM.OC_TRADEQUERY_TRADEFIELD_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEQUERY_TRADEFIELD_NAME, OC_ARGUMENT_TAGS_ENUM.OC_TRADEQUERY_TRADEFIELD_VALUE, OC_ARGUMENT_TAGS_ENUM.OC_ANALYSIS_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ANALYSIS_NAME_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ANALYSIS_TYPE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ANALYSIS_CODE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ANALYSIS_SAVE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ANALYSIS_SAVE_PUBLIC_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ANALYSIS_OUTPUT_STYLE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ANALYSIS_ARGUMENTS_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ANALYSIS_ARGUMENTS_ARGUMENT_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ANALYSIS_ARGUMENTS_NAME_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ANALYSIS_ARGUMENTS_TYPE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ANALYSIS_ARGUMENTS_VALUES_TAG, OC_ARGUMENT_TAGS_ENUM.OC_ANALYSIS_ARGUMENTS_VALUES_VALUE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_REPORT_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_REPORT_NAME_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_REPORT_URL_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_REPORT_TABLE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_HTML_TITLE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_HTML_IMAGE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_HTML_HEAD_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_HTML_BODY_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_HTML_STYLE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_HTML_CAPTION_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_HTML_TABLE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_HTML_TABLE_ROW_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_HTML_TABLE_HEADING_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_HTML_TABLE_DATA_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_XHTML_TITLE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_XHTML_IMAGE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_XHTML_HEAD_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_XHTML_BODY_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_XHTML_STYLE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_XHTML_CAPTION_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_XHTML_TABLE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_XHTML_TABLE_ROW_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_XHTML_TABLE_HEADING_TAG, OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_XHTML_TABLE_DATA_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_TAG,OC_ARGUMENT_TAGS_ENUM.OC_CURVE_NAME_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_DATASET_TYPE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_DATASET_DATE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_FORMATREQUEST_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_FORCEREFRESH_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_ACTIVEONLYDATA_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_USEDONLYFIELDS_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_DATAPOINTS_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_DATAPOINT_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_DATAPOINT_NAME_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_DATAPOINT_STARTDATE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_DATAPOINT_ENDDATE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_DATAPOINT_CATEGORY_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_DATAPOINT_GROUP_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_DATAPOINT_CURVEDATE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_DATAPOINT_SPDTYPE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_INPUT_DATAPOINT_ACTIVE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_BMO_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_DATE_SEQ_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_DATAPOINTS_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_DATAPOINT_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_DATAPOINT_NAME_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_DATAPOINT_DATE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_DATAPOINT_DISC_FACTOR_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_DATAPOINT_ANN_ZERO_RATE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_DATAPOINT_CC_ZERO_RATE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_DATAPOINT_FORWARD_RATE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_DATAPOINT_CONTRACT_MONTH_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_DATAPOINT_PRICE_BID_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_DATAPOINT_PRICE_MID_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_OUTPUT_DATAPOINT_PRICE_OFFER_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_DATAPOINT_FIELDS_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_DATAPOINT_FIELDS_FIELD_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_DATAPOINT_FIELDS_FIELD_NAME_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_DATAPOINT_FIELDS_FIELD_VALUE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_DATAPOINT_FIELDS_FIELD_FORMAT_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_DATAPOINT_FIELDS_FIELD_PREC_TAG, OC_ARGUMENT_TAGS_ENUM.OC_CURVE_DATAPOINT_FIELDS_FIELD_READONLY_TAG, OC_ARGUMENT_TAGS_ENUM.OC_GEAR_ARGT_COLNAME_PATHNAME, OC_ARGUMENT_TAGS_ENUM.OC_GEAR_ARGT_COLNAME_PATHTYPE, OC_ARGUMENT_TAGS_ENUM.OC_GEAR_ARGT_COLNAME_FILENAME, OC_ARGUMENT_TAGS_ENUM.OC_OBJECT_AUXDATA_TAG

**Parameters**
- tag - An integer enumeration specifying the element name desired (See comments below).

**Returns:** The XML element name (i.e. li:list) for the given enumeration (i.e. OC_ARGUMENT_TAGS_ENUM.OC_LIST_TAG). Based on the Gateway configuration the namespace is removed . These enumerations are case sensitive.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_GetProcessedNSArgumentColName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table returntClone, drillDown; String tableName, strSubject = "", strCol = "", strRow = ""; drillDown = Table.tableNew(); // Prepare a table for conversion to XHTML returntClone = Table.tableNew(); returntClone.addCol(ConnexUtilityBase.GetProcessedNSArgumentColName( OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_REPORT_TABLE_TAG.toInt()), COL_TYPE_ENUM.COL_TABLE); // Give the position page details a name (valid xml) - tried to // name each page the page subject, but if the page subject // contained a space, the resulting xml was non-conforming. tableName = strSubject + " C" + strCol + "R" + strRow + " - DrillDown"; drillDown.setTableName( tableName); returntClone.setTable( ConnexUtilityBase.GetProcessedNSArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_REPORT_TABLE_TAG.toInt()), returntClone.addRow(), drillDown.copyTable()); drillDown.destroy(); } }

### `tableToHTML`

```java
public static java.lang.String tableToHTML( Table table) throws OException
```

Converts a table to an HTML string. This string can then be set into another table and returned within the response XML. OC Functions are licensed separately. You only get these if you license OC.

**Parameters**
- table - A table to convert to HTML or XHTML.

**Returns:** An HTML or XHTML string depending on the output_type specified.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** SCRIPT_OC_TableToHTML

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl, subTbl; String html_str, xml_str; // Define a sub table that can hold any data. subTbl = Table.tableNew("Sub Tbl"); subTbl.addCol("name", COL_TYPE_ENUM.COL_STRING); subTbl.addCol("value", COL_TYPE_ENUM.COL_INT); subTbl.addRow(); subTbl.setString("name", 1, "Mytag"); subTbl.setInt("value", 1, 7); // Define a parent table to hold the created html String reportTbl = Table.tableNew("REPORT"); reportTbl.addCol( "DATA", COL_TYPE_ENUM.COL_STRING); // Indicate that column one of the table will contain a HTML String and that // the special characters should not be converted (ie >, <). Failure to // specifiy this function will cause escape sequences (ie &gt;, &lt;, // respectively) to be created in place of the special characters. ConnexUtilityBase.disableHTMLCharConversion(reportTbl, 1); reportTbl.addRow(); // Convert the table to an HTML String. Output will look as follows: // <html:HEAD> // <html:TITLE>Sub&#160;Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub&#160;Tbl</html:CAPTION> // <html:CAPTION id="time">DATE:&#160;14-Jan-2002&#160;&#160;&#160;TIME:&#160;11:36:40 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // html_str = ConnexUtilityBase.tableToHTML(subTbl); // // Imbed the HTML as a String in a table. // reportTbl.setString( 1, 1, html_str); subTbl.destroy(); // // Convert the table to an XML String. Output will look as follows: // <?xml version="1.0"?> // <REPORT> // <DATA datatype="str"> // <html:HEAD> // <html:TITLE>Sub&#160;Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub&#160;Tbl</html:CAPTION> // <html:CAPTION id="time">DATE:&#160;14-Jan-2002&#160;&#160;&#160;TIME:&#160;11:53:04 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // </DATA> // </REPORT> xml_str = reportTbl.tableToXMLString( 0, // substitution 0, // substitution char "", // doc type "", // syle sheet 0, // doNotAllowEmptyTags 0); // skipDataTypes OConsole.oprint(xml_str); reportTbl.destroy(); } }

### `tableToHTML`

```java
public static java.lang.String tableToHTML( Table table, Table style_tbl) throws OException
```

Converts a table to an HTML string. This string can then be set into another table and returned within the response XML. OC Functions are licensed separately. You only get these if you license OC.

**Parameters**
- table - A table to convert to HTML or XHTML.
- style_tbl - A table specifying style tags to be located as content of a STYLE element. This is an optional argument with a NULL default value.

**Returns:** An HTML or XHTML string depending on the output_type specified.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** SCRIPT_OC_TableToHTML

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl, subTbl; String html_str, xml_str; // Define a sub table that can hold any data. subTbl = Table.tableNew("Sub Tbl"); subTbl.addCol("name", COL_TYPE_ENUM.COL_STRING); subTbl.addCol("value", COL_TYPE_ENUM.COL_INT); subTbl.addRow(); subTbl.setString("name", 1, "Mytag"); subTbl.setInt("value", 1, 7); // Define a parent table to hold the created html String reportTbl = Table.tableNew("REPORT"); reportTbl.addCol( "DATA", COL_TYPE_ENUM.COL_STRING); // Indicate that column one of the table will contain a HTML String and that // the special characters should not be converted (ie >, <). Failure to // specifiy this function will cause escape sequences (ie &gt;, &lt;, // respectively) to be created in place of the special characters. ConnexUtilityBase.disableHTMLCharConversion(reportTbl, 1); reportTbl.addRow(); // Convert the table to an HTML String. Output will look as follows: // <html:HEAD> // <html:TITLE>Sub&#160;Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub&#160;Tbl</html:CAPTION> // <html:CAPTION id="time">DATE:&#160;14-Jan-2002&#160;&#160;&#160;TIME:&#160;11:36:40 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // html_str = ConnexUtilityBase.tableToHTML(subTbl, Util.NULL_TABLE); // // Imbed the HTML as a String in a table. // reportTbl.setString( 1, 1, html_str); subTbl.destroy(); // // Convert the table to an XML String. Output will look as follows: // <?xml version="1.0"?> // <REPORT> // <DATA datatype="str"> // <html:HEAD> // <html:TITLE>Sub&#160;Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub&#160;Tbl</html:CAPTION> // <html:CAPTION id="time">DATE:&#160;14-Jan-2002&#160;&#160;&#160;TIME:&#160;11:53:04 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // </DATA> // </REPORT> xml_str = reportTbl.tableToXMLString( 0, // substitution 0, // substitution char "", // doc type "", // syle sheet 0, // doNotAllowEmptyTags 0); // skipDataTypes OConsole.oprint(xml_str); reportTbl.destroy(); } }

### `tableToHTML`

```java
public static java.lang.String tableToHTML( Table table, Table style_tbl, int cell_spacing) throws OException
```

Converts a table to an HTML string. This string can then be set into another table and returned within the response XML. OC Functions are licensed separately. You only get these if you license OC.

**Parameters**
- table - A table to convert to HTML or XHTML.
- style_tbl - A table specifying style tags to be located as content of a STYLE element. This is an optional argument with a NULL default value.
- cell_spacing - An integer value indicating the cell spacing to apply to all the HTML under the <Table> element. The cell spacing is an attribute of the Table element.

**Returns:** An HTML or XHTML string depending on the output_type specified.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** SCRIPT_OC_TableToHTML

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl, subTbl; String html_str, xml_str; // Define a sub table that can hold any data. subTbl = Table.tableNew("Sub Tbl"); subTbl.addCol("name", COL_TYPE_ENUM.COL_STRING); subTbl.addCol("value", COL_TYPE_ENUM.COL_INT); subTbl.addRow(); subTbl.setString("name", 1, "Mytag"); subTbl.setInt("value", 1, 7); // Define a parent table to hold the created html String reportTbl = Table.tableNew("REPORT"); reportTbl.addCol( "DATA", COL_TYPE_ENUM.COL_STRING); // Indicate that column one of the table will contain a HTML String and that // the special characters should not be converted (ie >, <). Failure to // specifiy this function will cause escape sequences (ie &gt;, &lt;, // respectively) to be created in place of the special characters. ConnexUtilityBase.disableHTMLCharConversion(reportTbl, 1); reportTbl.addRow(); // Convert the table to an HTML String. Output will look as follows: // <html:HEAD> // <html:TITLE>Sub&#160;Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub&#160;Tbl</html:CAPTION> // <html:CAPTION id="time">DATE:&#160;14-Jan-2002&#160;&#160;&#160;TIME:&#160;11:36:40 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // html_str = ConnexUtilityBase.tableToHTML(subTbl, Util.NULL_TABLE, 0); // cell spacing // // Imbed the HTML as a String in a table. // reportTbl.setString( 1, 1, html_str); subTbl.destroy(); // // Convert the table to an XML String. Output will look as follows: // <?xml version="1.0"?> // <REPORT> // <DATA datatype="str"> // <html:HEAD> // <html:TITLE>Sub&#160;Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub&#160;Tbl</html:CAPTION> // <html:CAPTION id="time">DATE:&#160;14-Jan-2002&#160;&#160;&#160;TIME:&#160;11:53:04 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // </DATA> // </REPORT> xml_str = reportTbl.tableToXMLString( 0, // substitution 0, // substitution char "", // doc type "", // syle sheet 0, // doNotAllowEmptyTags 0); // skipDataTypes OConsole.oprint(xml_str); reportTbl.destroy(); } }

### `tableToHTML`

```java
public static java.lang.String tableToHTML( Table table, Table style_tbl, int cell_spacing, int indent_offset) throws OException
```

Converts a table to an HTML string. This string can then be set into another table and returned within the response XML. OC Functions are licensed separately. You only get these if you license OC.

**Parameters**
- table - A table to convert to HTML or XHTML.
- style_tbl - A table specifying style tags to be located as content of a STYLE element. This is an optional argument with a NULL default value.
- cell_spacing - An integer value indicating the cell spacing to apply to all the HTML under the <Table> element. The cell spacing is an attribute of the Table element.
- indent_offset - An integer value equal to the number of spaces to append to the start of the returned string. This allows for a nice indented presentation of the HTML or XHTML string when returned within an OC response. This is an optional argument with a 0 default value.

**Returns:** An HTML or XHTML string depending on the output_type specified.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** SCRIPT_OC_TableToHTML

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl, subTbl; String html_str, xml_str; // Define a sub table that can hold any data. subTbl = Table.tableNew("Sub Tbl"); subTbl.addCol("name", COL_TYPE_ENUM.COL_STRING); subTbl.addCol("value", COL_TYPE_ENUM.COL_INT); subTbl.addRow(); subTbl.setString("name", 1, "Mytag"); subTbl.setInt("value", 1, 7); // Define a parent table to hold the created html String reportTbl = Table.tableNew("REPORT"); reportTbl.addCol( "DATA", COL_TYPE_ENUM.COL_STRING); // Indicate that column one of the table will contain a HTML String and that // the special characters should not be converted (ie >, <). Failure to // specifiy this function will cause escape sequences (ie &gt;, &lt;, // respectively) to be created in place of the special characters. ConnexUtilityBase.disableHTMLCharConversion(reportTbl, 1); reportTbl.addRow(); // Convert the table to an HTML String. Output will look as follows: // <html:HEAD> // <html:TITLE>Sub&#160;Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub&#160;Tbl</html:CAPTION> // <html:CAPTION id="time">DATE:&#160;14-Jan-2002&#160;&#160;&#160;TIME:&#160;11:36:40 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // html_str = ConnexUtilityBase.tableToHTML(subTbl, Util.NULL_TABLE, 0, // cell spacing 12); // indent // // Imbed the HTML as a String in a table. // reportTbl.setString( 1, 1, html_str); subTbl.destroy(); // // Convert the table to an XML String. Output will look as follows: // <?xml version="1.0"?> // <REPORT> // <DATA datatype="str"> // <html:HEAD> // <html:TITLE>Sub&#160;Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub&#160;Tbl</html:CAPTION> // <html:CAPTION id="time">DATE:&#160;14-Jan-2002&#160;&#160;&#160;TIME:&#160;11:53:04 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // </DATA> // </REPORT> xml_str = reportTbl.tableToXMLString( 0, // substitution 0, // substitution char "", // doc type "", // syle sheet 0, // doNotAllowEmptyTags 0); // skipDataTypes OConsole.oprint(xml_str); reportTbl.destroy(); } }

### `tableToHTML`

```java
public static java.lang.String tableToHTML( Table table, Table style_tbl, int cell_spacing, int indent_offset, java.lang.String style_sheet) throws OException
```

Converts a table to an HTML string. This string can then be set into another table and returned within the response XML. OC Functions are licensed separately. You only get these if you license OC.

**Parameters**
- table - A table to convert to HTML or XHTML.
- style_tbl - A table specifying style tags to be located as content of a STYLE element. This is an optional argument with a NULL default value.
- cell_spacing - An integer value indicating the cell spacing to apply to all the HTML under the <Table> element. The cell spacing is an attribute of the Table element.
- indent_offset - An integer value equal to the number of spaces to append to the start of the returned string. This allows for a nice indented presentation of the HTML or XHTML string when returned within an OC response. This is an optional argument with a 0 default value.
- style_sheet - The name of a style sheet (+ path) to be returned with a LINK element, which will be located as content within the HEAD element. Specification of a style sheet suppresses the output of the style as defined by the style_tbl argument. This is an optional argument with a null default value.

**Returns:** An HTML or XHTML string depending on the output_type specified.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** SCRIPT_OC_TableToHTML

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl, subTbl; String html_str, xml_str; // Define a sub table that can hold any data. subTbl = Table.tableNew("Sub Tbl"); subTbl.addCol("name", COL_TYPE_ENUM.COL_STRING); subTbl.addCol("value", COL_TYPE_ENUM.COL_INT); subTbl.addRow(); subTbl.setString("name", 1, "Mytag"); subTbl.setInt("value", 1, 7); // Define a parent table to hold the created html String reportTbl = Table.tableNew("REPORT"); reportTbl.addCol( "DATA", COL_TYPE_ENUM.COL_STRING); // Indicate that column one of the table will contain a HTML String and that // the special characters should not be converted (ie >, <). Failure to // specifiy this function will cause escape sequences (ie &gt;, &lt;, // respectively) to be created in place of the special characters. ConnexUtilityBase.disableHTMLCharConversion(reportTbl, 1); reportTbl.addRow(); // Convert the table to an HTML String. Output will look as follows: // <html:HEAD> // <html:TITLE>Sub&#160;Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub&#160;Tbl</html:CAPTION> // <html:CAPTION id="time">DATE:&#160;14-Jan-2002&#160;&#160;&#160;TIME:&#160;11:36:40 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // html_str = ConnexUtilityBase.tableToHTML(subTbl, Util.NULL_TABLE, 0, // cell spacing 12, // indent ""); // style sheet // // Imbed the HTML as a String in a table. // reportTbl.setString( 1, 1, html_str); subTbl.destroy(); // // Convert the table to an XML String. Output will look as follows: // <?xml version="1.0"?> // <REPORT> // <DATA datatype="str"> // <html:HEAD> // <html:TITLE>Sub&#160;Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub&#160;Tbl</html:CAPTION> // <html:CAPTION id="time">DATE:&#160;14-Jan-2002&#160;&#160;&#160;TIME:&#160;11:53:04 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // </DATA> // </REPORT> xml_str = reportTbl.tableToXMLString( 0, // substitution 0, // substitution char "", // doc type "", // syle sheet 0, // doNotAllowEmptyTags 0); // skipDataTypes OConsole.oprint(xml_str); reportTbl.destroy(); } }

### `tableToHTML`

```java
public static java.lang.String tableToHTML( Table table, Table style_tbl, int cell_spacing, int indent_offset, java.lang.String style_sheet, java.lang.String image) throws OException
```

Converts a table to an HTML string. This string can then be set into another table and returned within the response XML. OC Functions are licensed separately. You only get these if you license OC.

**Parameters**
- table - A table to convert to HTML or XHTML.
- style_tbl - A table specifying style tags to be located as content of a STYLE element. This is an optional argument with a NULL default value.
- cell_spacing - An integer value indicating the cell spacing to apply to all the HTML under the <Table> element. The cell spacing is an attribute of the Table element.
- indent_offset - An integer value equal to the number of spaces to append to the start of the returned string. This allows for a nice indented presentation of the HTML or XHTML string when returned within an OC response. This is an optional argument with a 0 default value.
- style_sheet - The name of a style sheet (+ path) to be returned with a LINK element, which will be located as content within the HEAD element. Specification of a style sheet suppresses the output of the style as defined by the style_tbl argument. This is an optional argument with a null default value.
- image - The name of an image file (i.e. image.gif) to be returned with a IMG element, which will inserted to be within the Table element content. This is an optional argument with a null default value.

**Returns:** An HTML or XHTML string depending on the output_type specified.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** SCRIPT_OC_TableToHTML

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl, subTbl; String html_str, xml_str; // Define a sub table that can hold any data. subTbl = Table.tableNew("Sub Tbl"); subTbl.addCol("name", COL_TYPE_ENUM.COL_STRING); subTbl.addCol("value", COL_TYPE_ENUM.COL_INT); subTbl.addRow(); subTbl.setString("name", 1, "Mytag"); subTbl.setInt("value", 1, 7); // Define a parent table to hold the created html String reportTbl = Table.tableNew("REPORT"); reportTbl.addCol( "DATA", COL_TYPE_ENUM.COL_STRING); // Indicate that column one of the table will contain a HTML String and that // the special characters should not be converted (ie >, <). Failure to // specifiy this function will cause escape sequences (ie &gt;, &lt;, // respectively) to be created in place of the special characters. ConnexUtilityBase.disableHTMLCharConversion(reportTbl, 1); reportTbl.addRow(); // Convert the table to an HTML String. Output will look as follows: // <html:HEAD> // <html:TITLE>Sub&#160;Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub&#160;Tbl</html:CAPTION> // <html:CAPTION id="time">DATE:&#160;14-Jan-2002&#160;&#160;&#160;TIME:&#160;11:36:40 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // html_str = ConnexUtilityBase.tableToHTML(subTbl, Util.NULL_TABLE, 0, // cell spacing 12, // indent "", // style sheet ""); // image // // Imbed the HTML as a String in a table. // reportTbl.setString( 1, 1, html_str); subTbl.destroy(); // // Convert the table to an XML String. Output will look as follows: // <?xml version="1.0"?> // <REPORT> // <DATA datatype="str"> // <html:HEAD> // <html:TITLE>Sub&#160;Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub&#160;Tbl</html:CAPTION> // <html:CAPTION id="time">DATE:&#160;14-Jan-2002&#160;&#160;&#160;TIME:&#160;11:53:04 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // </DATA> // </REPORT> xml_str = reportTbl.tableToXMLString( 0, // substitution 0, // substitution char "", // doc type "", // syle sheet 0, // doNotAllowEmptyTags 0); // skipDataTypes OConsole.oprint(xml_str); reportTbl.destroy(); } }

### `tableToHTML`

```java
public static java.lang.String tableToHTML( Table table, Table style_tbl, int cell_spacing, int indent_offset, java.lang.String style_sheet, java.lang.String image, int output_type) throws OException
```

Converts a table to an HTML string. This string can then be set into another table and returned within the response XML. OC Functions are licensed separately. You only get these if you license OC.

**Parameters**
- table - A table to convert to HTML or XHTML.
- style_tbl - A table specifying style tags to be located as content of a STYLE element. This is an optional argument with a NULL default value.
- cell_spacing - An integer value indicating the cell spacing to apply to all the HTML under the <Table> element. The cell spacing is an attribute of the Table element.
- indent_offset - An integer value equal to the number of spaces to append to the start of the returned string. This allows for a nice indented presentation of the HTML or XHTML string when returned within an OC response. This is an optional argument with a 0 default value.
- style_sheet - The name of a style sheet (+ path) to be returned with a LINK element, which will be located as content within the HEAD element. Specification of a style sheet suppresses the output of the style as defined by the style_tbl argument. This is an optional argument with a null default value.
- image - The name of an image file (i.e. image.gif) to be returned with a IMG element, which will inserted to be within the Table element content. This is an optional argument with a null default value.
- output_type - Indicates whether the conversion is to HTML or XHTML. Conversion to XHTML causes the namespace, html, to be defined for all the elements returned. Conversion to HTML means that no namespace definition is made. This is indicated by the specification of either the OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_HTML(= 0) or OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_XHTML enumeration. This is an optional argument with OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_XHTML as the default value.

**Returns:** An HTML or XHTML string depending on the output_type specified.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** SCRIPT_OC_TableToHTML

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl, subTbl; String html_str, xml_str; // Define a sub table that can hold any data. subTbl = Table.tableNew("Sub Tbl"); subTbl.addCol("name", COL_TYPE_ENUM.COL_STRING); subTbl.addCol("value", COL_TYPE_ENUM.COL_INT); subTbl.addRow(); subTbl.setString("name", 1, "Mytag"); subTbl.setInt("value", 1, 7); // Define a parent table to hold the created html String reportTbl = Table.tableNew("REPORT"); reportTbl.addCol( "DATA", COL_TYPE_ENUM.COL_STRING); // Indicate that column one of the table will contain a HTML String and that // the special characters should not be converted (ie >, <). Failure to // specifiy this function will cause escape sequences (ie &gt;, &lt;, // respectively) to be created in place of the special characters. ConnexUtilityBase.disableHTMLCharConversion(reportTbl, 1); reportTbl.addRow(); // Convert the table to an HTML String. Output will look as follows: // <html:HEAD> // <html:TITLE>Sub&#160;Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub&#160;Tbl</html:CAPTION> // <html:CAPTION id="time">DATE:&#160;14-Jan-2002&#160;&#160;&#160;TIME:&#160;11:36:40 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // html_str = ConnexUtilityBase.tableToHTML(subTbl, Util.NULL_TABLE, 0, // cell spacing 12, // indent "", // style sheet "", // image OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_XHTML.toInt()); // // Imbed the HTML as a String in a table. // reportTbl.setString( 1, 1, html_str); subTbl.destroy(); // // Convert the table to an XML String. Output will look as follows: // <?xml version="1.0"?> // <REPORT> // <DATA datatype="str"> // <html:HEAD> // <html:TITLE>Sub&#160;Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub&#160;Tbl</html:CAPTION> // <html:CAPTION id="time">DATE:&#160;14-Jan-2002&#160;&#160;&#160;TIME:&#160;11:53:04 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // </DATA> // </REPORT> xml_str = reportTbl.tableToXMLString( 0, // substitution 0, // substitution char "", // doc type "", // syle sheet 0, // doNotAllowEmptyTags 0); // skipDataTypes OConsole.oprint(xml_str); reportTbl.destroy(); } }

### `tableToHTML`

```java
public static java.lang.String tableToHTML( Table table, Table style_tbl, int cell_spacing, int indent_offset, java.lang.String style_sheet, java.lang.String image, int output_type, int convert_spaces) throws OException
```

Converts a table to an HTML string. This string can then be set into another table and returned within the response XML. OC Functions are licensed separately. You only get these if you license OC.

**Parameters**
- table - A table to convert to HTML or XHTML.
- style_tbl - A table specifying style tags to be located as content of a STYLE element. This is an optional argument with a NULL default value.
- cell_spacing - An integer value indicating the cell spacing to apply to all the HTML under the <Table> element. The cell spacing is an attribute of the Table element.
- indent_offset - An integer value equal to the number of spaces to append to the start of the returned string. This allows for a nice indented presentation of the HTML or XHTML string when returned within an OC response. This is an optional argument with a 0 default value.
- style_sheet - The name of a style sheet (+ path) to be returned with a LINK element, which will be located as content within the HEAD element. Specification of a style sheet suppresses the output of the style as defined by the style_tbl argument. This is an optional argument with a null default value.
- image - The name of an image file (i.e. image.gif) to be returned with a IMG element, which will inserted to be within the Table element content. This is an optional argument with a null default value.
- output_type - Indicates whether the conversion is to HTML or XHTML. Conversion to XHTML causes the namespace, html, to be defined for all the elements returned. Conversion to HTML means that no namespace definition is made. This is indicated by the specification of either the OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_HTML(= 0) or OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_XHTML enumeration. This is an optional argument with OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_XHTML as the default value.
- convert_spaces - Integer value indicating whether spaces found within the content are to be converted to special characters during the conversion process. When set to a on, indicates that conversion is to take place. For output_type equal to OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_XHTML, spaces are converted to the " " character sequence. For output_type equal to OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_XHTML, spaces are converted to the " " character sequence. The enumerations OC_SGML_SPACE_CONVERSION_TYPES_ENUM.SPACES_CONVERT_TO_SPECIAL_CHAR(=1), and OC_SGML_SPACE_CONVERSION_TYPES_ENUM.SPACES_CONVERT_BYPASS(= 0) can be used to specify conversion or not, respectively. This is an optional argument with OC_SGML_SPACE_CONVERSION_TYPES_ENUM.SPACES_CONVERT_BYPASS as the default value.

**Returns:** An HTML or XHTML string depending on the output_type specified.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** SCRIPT_OC_TableToHTML

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl, subTbl; String html_str, xml_str; // Define a sub table that can hold any data. subTbl = Table.tableNew("Sub Tbl"); subTbl.addCol("name", COL_TYPE_ENUM.COL_STRING); subTbl.addCol("value", COL_TYPE_ENUM.COL_INT); subTbl.addRow(); subTbl.setString("name", 1, "Mytag"); subTbl.setInt("value", 1, 7); // Define a parent table to hold the created html String reportTbl = Table.tableNew("REPORT"); reportTbl.addCol( "DATA", COL_TYPE_ENUM.COL_STRING); // Indicate that column one of the table will contain a HTML String and that // the special characters should not be converted (ie >, <). Failure to // specifiy this function will cause escape sequences (ie &gt;, &lt;, // respectively) to be created in place of the special characters. ConnexUtilityBase.disableHTMLCharConversion(reportTbl, 1); reportTbl.addRow(); // Convert the table to an HTML String. Output will look as follows: // <html:HEAD> // <html:TITLE>Sub&#160;Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub&#160;Tbl</html:CAPTION> // <html:CAPTION id="time">DATE:&#160;14-Jan-2002&#160;&#160;&#160;TIME:&#160;11:36:40 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // html_str = ConnexUtilityBase.tableToHTML(subTbl, Util.NULL_TABLE, 0, // cell spacing 12, // indent "", // style sheet "", // image OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_XHTML.toInt(), OC_SGML_SPACE_CONVERSION_TYPES_ENUM.SPACES_CONVERT_TO_SPECIAL_CHAR.toInt()); // // Imbed the HTML as a String in a table. // reportTbl.setString( 1, 1, html_str); subTbl.destroy(); // // Convert the table to an XML String. Output will look as follows: // <?xml version="1.0"?> // <REPORT> // <DATA datatype="str"> // <html:HEAD> // <html:TITLE>Sub&#160;Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub&#160;Tbl</html:CAPTION> // <html:CAPTION id="time">DATE:&#160;14-Jan-2002&#160;&#160;&#160;TIME:&#160;11:53:04 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // </DATA> // </REPORT> xml_str = reportTbl.tableToXMLString( 0, // substitution 0, // substitution char "", // doc type "", // syle sheet 0, // doNotAllowEmptyTags 0); // skipDataTypes OConsole.oprint(xml_str); reportTbl.destroy(); } }

### `tableToHTML`

```java
public static java.lang.String tableToHTML( Table table, Table style_tbl, int cell_spacing, int indent_offset, java.lang.String style_sheet, java.lang.String image, int output_type, int convert_spaces, int toggle_amount) throws OException
```

Converts a table to an HTML string. This string can then be set into another table and returned within the response XML. OC Functions are licensed separately. You only get these if you license OC.

**Parameters**
- table - A table to convert to HTML or XHTML.
- style_tbl - A table specifying style tags to be located as content of a STYLE element. This is an optional argument with a NULL default value.
- cell_spacing - An integer value indicating the cell spacing to apply to all the HTML under the <Table> element. The cell spacing is an attribute of the Table element.
- indent_offset - An integer value equal to the number of spaces to append to the start of the returned string. This allows for a nice indented presentation of the HTML or XHTML string when returned within an OC response. This is an optional argument with a 0 default value.
- style_sheet - The name of a style sheet (+ path) to be returned with a LINK element, which will be located as content within the HEAD element. Specification of a style sheet suppresses the output of the style as defined by the style_tbl argument. This is an optional argument with a null default value.
- image - The name of an image file (i.e. image.gif) to be returned with a IMG element, which will inserted to be within the Table element content. This is an optional argument with a null default value.
- output_type - Indicates whether the conversion is to HTML or XHTML. Conversion to XHTML causes the namespace, html, to be defined for all the elements returned. Conversion to HTML means that no namespace definition is made. This is indicated by the specification of either the OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_HTML(= 0) or OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_XHTML enumeration. This is an optional argument with OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_XHTML as the default value.
- convert_spaces - Integer value indicating whether spaces found within the content are to be converted to special characters during the conversion process. When set to a on, indicates that conversion is to take place. For output_type equal to OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_XHTML, spaces are converted to the " " character sequence. For output_type equal to OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_XHTML, spaces are converted to the " " character sequence. The enumerations OC_SGML_SPACE_CONVERSION_TYPES_ENUM.SPACES_CONVERT_TO_SPECIAL_CHAR(=1), and OC_SGML_SPACE_CONVERSION_TYPES_ENUM.SPACES_CONVERT_BYPASS(= 0) can be used to specify conversion or not, respectively. This is an optional argument with OC_SGML_SPACE_CONVERSION_TYPES_ENUM.SPACES_CONVERT_BYPASS as the default value.
- toggle_amount - Integer value indicating the number of data rows to group together using the same class attribute. The data rows will be classed as either data0 or data1.

**Returns:** An HTML or XHTML string depending on the output_type specified.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** SCRIPT_OC_TableToHTML

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl, subTbl; String html_str, xml_str; // Define a sub table that can hold any data. subTbl = Table.tableNew("Sub Tbl"); subTbl.addCol("name", COL_TYPE_ENUM.COL_STRING); subTbl.addCol("value", COL_TYPE_ENUM.COL_INT); subTbl.addRow(); subTbl.setString("name", 1, "Mytag"); subTbl.setInt("value", 1, 7); // Define a parent table to hold the created html String reportTbl = Table.tableNew("REPORT"); reportTbl.addCol( "DATA", COL_TYPE_ENUM.COL_STRING); // Indicate that column one of the table will contain a HTML String and that // the special characters should not be converted (ie >, <). Failure to // specifiy this function will cause escape sequences (ie &gt;, &lt;, // respectively) to be created in place of the special characters. ConnexUtilityBase.disableHTMLCharConversion(reportTbl, 1); reportTbl.addRow(); // Convert the table to an HTML String. Output will look as follows: // <html:HEAD> // <html:TITLE>Sub&#160;Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub&#160;Tbl</html:CAPTION> // <html:CAPTION id="time">DATE:&#160;14-Jan-2002&#160;&#160;&#160;TIME:&#160;11:36:40 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // html_str = ConnexUtilityBase.tableToHTML(subTbl, Util.NULL_TABLE, 0, // cell spacing 12, // indent "", // style sheet "", // image OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_XHTML.toInt(), OC_SGML_SPACE_CONVERSION_TYPES_ENUM.SPACES_CONVERT_TO_SPECIAL_CHAR.toInt(), 1); //toggle_amount // // Imbed the HTML as a String in a table. // reportTbl.setString( 1, 1, html_str); subTbl.destroy(); // // Convert the table to an XML String. Output will look as follows: // <?xml version="1.0"?> // <REPORT> // <DATA datatype="str"> // <html:HEAD> // <html:TITLE>Sub&#160;Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub&#160;Tbl</html:CAPTION> // <html:CAPTION id="time">DATE:&#160;14-Jan-2002&#160;&#160;&#160;TIME:&#160;11:53:04 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // </DATA> // </REPORT> xml_str = reportTbl.tableToXMLString( 0, // substitution 0, // substitution char "", // doc type "", // syle sheet 0, // doNotAllowEmptyTags 0); // skipDataTypes OConsole.oprint(xml_str); reportTbl.destroy(); } }

### `tableToHTML`

```java
public static java.lang.String tableToHTML( Table table, Table style_tbl, int cell_spacing, int indent_offset, java.lang.String style_sheet, java.lang.String image, int output_type, int convert_spaces, int toggle_amount, int show_hidden_cols_and_rows) throws OException
```

Converts a table to an HTML string. This string can then be set into another table and returned within the response XML. OC Functions are licensed separately. You only get these if you license OC.

**Parameters**
- table - A table to convert to HTML or XHTML.
- style_tbl - A table specifying style tags to be located as content of a STYLE element. This is an optional argument with a NULL default value.
- cell_spacing - An integer value indicating the cell spacing to apply to all the HTML under the <Table> element. The cell spacing is an attribute of the Table element.
- indent_offset - An integer value equal to the number of spaces to append to the start of the returned string. This allows for a nice indented presentation of the HTML or XHTML string when returned within an OC response. This is an optional argument with a 0 default value.
- style_sheet - The name of a style sheet (+ path) to be returned with a LINK element, which will be located as content within the HEAD element. Specification of a style sheet suppresses the output of the style as defined by the style_tbl argument. This is an optional argument with a null default value.
- image - The name of an image file (i.e. image.gif) to be returned with a IMG element, which will inserted to be within the Table element content. This is an optional argument with a null default value.
- output_type - Indicates whether the conversion is to HTML or XHTML. Conversion to XHTML causes the namespace, html, to be defined for all the elements returned. Conversion to HTML means that no namespace definition is made. This is indicated by the specification of either the OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_HTML(= 0) or OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_XHTML enumeration. This is an optional argument with OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_XHTML as the default value.
- convert_spaces - Integer value indicating whether spaces found within the content are to be converted to special characters during the conversion process. When set to a on, indicates that conversion is to take place. For output_type equal to OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_XHTML, spaces are converted to the " " character sequence. For output_type equal to OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_XHTML, spaces are converted to the " " character sequence. The enumerations OC_SGML_SPACE_CONVERSION_TYPES_ENUM.SPACES_CONVERT_TO_SPECIAL_CHAR(=1), and OC_SGML_SPACE_CONVERSION_TYPES_ENUM.SPACES_CONVERT_BYPASS(= 0) can be used to specify conversion or not, respectively. This is an optional argument with OC_SGML_SPACE_CONVERSION_TYPES_ENUM.SPACES_CONVERT_BYPASS as the default value.
- toggle_amount - Integer value indicating the number of data rows to group together using the same class attribute. The data rows will be classed as either data0 or data1.
- show_hidden_cols_and_rows - Integer value indicating whether columns and rows that are currently hidden ( colHide and rowHide ) are to be included in the outputted HTML. When XHTML is outputted, a "hidden" attribute is added on the TR and TH elements with a value of "yes" or "no" indicating whether they are hidden or not. The default value of 0 suppress the output of these hidden columns and rows.

**Returns:** An HTML or XHTML string depending on the output_type specified.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** SCRIPT_OC_TableToHTML

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl, subTbl; String html_str, xml_str; // Define a sub table that can hold any data. subTbl = Table.tableNew("Sub Tbl"); subTbl.addCol("name", COL_TYPE_ENUM.COL_STRING); subTbl.addCol("value", COL_TYPE_ENUM.COL_INT); subTbl.addRow(); subTbl.setString("name", 1, "Mytag"); subTbl.setInt("value", 1, 7); // Define a parent table to hold the created html String reportTbl = Table.tableNew("REPORT"); reportTbl.addCol( "DATA", COL_TYPE_ENUM.COL_STRING); // Indicate that column one of the table will contain a HTML String and that // the special characters should not be converted (ie >, <). Failure to // specifiy this function will cause escape sequences (ie &gt;, &lt;, // respectively) to be created in place of the special characters. ConnexUtilityBase.disableHTMLCharConversion(reportTbl, 1); reportTbl.addRow(); // Convert the table to an HTML String. Output will look as follows: // <html:HEAD> // <html:TITLE>Sub&#160;Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub&#160;Tbl</html:CAPTION> // <html:CAPTION id="time">DATE:&#160;14-Jan-2002&#160;&#160;&#160;TIME:&#160;11:36:40 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // html_str = ConnexUtilityBase.tableToHTML(subTbl, Util.NULL_TABLE, 0, // cell spacing 12, // indent "", // style sheet "", // image OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_XHTML.toInt(), OC_SGML_SPACE_CONVERSION_TYPES_ENUM.SPACES_CONVERT_TO_SPECIAL_CHAR.toInt(), 1, //toggle_amount 0); // Show hidden cols and rows // // Imbed the HTML as a String in a table. // reportTbl.setString( 1, 1, html_str); subTbl.destroy(); // // Convert the table to an XML String. Output will look as follows: // <?xml version="1.0"?> // <REPORT> // <DATA datatype="str"> // <html:HEAD> // <html:TITLE>Sub&#160;Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub&#160;Tbl</html:CAPTION> // <html:CAPTION id="time">DATE:&#160;14-Jan-2002&#160;&#160;&#160;TIME:&#160;11:53:04 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // </DATA> // </REPORT> xml_str = reportTbl.tableToXMLString( 0, // substitution 0, // substitution char "", // doc type "", // syle sheet 0, // doNotAllowEmptyTags 0); // skipDataTypes OConsole.oprint(xml_str); reportTbl.destroy(); } }

### `getSystemVirtualReportPath`

```java
public static java.lang.String getSystemVirtualReportPath() throws OException
```

Retrieves the Virtual Report Path configured for OC. This report path is the virtual path to the directory specified by the AB_OUTDIR environment variable. OC Functions are licensed separately. You only get these if you license OC. The function first looks for a virtual report path configured as part of the OC System wide configuration. Then the "/reports/yymmmdd" is appended to the path, where yymmmdd is equal to the OC current system date. Lastly, the function translates slashes to the appropriate slash for the OS platform (to / for UNIX and /for WIN). If no virtual report path is specified by the OC system wide configuration, the function returns the path specified by AB_OUTDIR + "/reports/yymmmdd", with the slashes converted for the OS.

**Returns:** The report path as a string.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** SCRIPT_OC_GetSystemVirtualReportPath

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String systemPathStr; systemPathStr = ConnexUtilityBase.getSystemVirtualReportPath(); OConsole.oprint("\n Virtual Report Path " + systemPathStr + "\n"); } }

### `reportPathToURL`

```java
public static java.lang.String reportPathToURL(java.lang.String path) throws OException
```

Creates a URL for a report saved to the file system. OC Functions are licensed separately. You only get these if you license OC. With a null filename specified, the function returns only the path with slash translation. With a non-null filename, the function adds a slash between the path and the filename, then performs slash translation.

**Parameters**
- path - The path to the directory that contains the report (i.e. http://jupiter2/outdir/reports/yymmmdd)

**Returns:** A string that contains the concatenation of path and filename with slashes converted for the OS.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** SCRIPT_OC_ReportPathToURL

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String urlStr, pathStr, filenameStr; // Build a url (or path) to a file // // Some location. pathStr = "http://www.olf.com"; // The name of a file that can be found at the specified location. // Optional. filenameStr = "test.xml"; // Build a url from the path and filename (if supplied). urlStr = ConnexUtilityBase.reportPathToURL(pathStr); // urlStr = http://www.olf.com/test.xml OConsole.oprint(urlStr); // Some path. pathStr = "d://abacus//olf"; // The name of a file that can be found in a directory specified by the path. // Optional. filenameStr = "test.mls"; urlStr = ConnexUtilityBase.reportPathToURL(pathStr); // if running on Windows, urlStr = d:\abacus\olf\test.mls, because the // OC_PATH_SLASH_CONVERSION_OPTIONS_ENUM.CONVERT_SLASHES_FOR_OS enum was specified. } }

### `reportPathToURL`

```java
public static java.lang.String reportPathToURL(java.lang.String path, int translate_slashes) throws OException
```

Creates a URL for a report saved to the file system. OC Functions are licensed separately. You only get these if you license OC. With a null filename specified, the function returns only the path with slash translation. With a non-null filename, the function adds a slash between the path and the filename, then performs slash translation.

**Parameters**
- path - The path to the directory that contains the report (i.e. http://jupiter2/outdir/reports/yymmmdd)
- translate_slashes - An integer flag that indicates whether slashes are to be translated to the appropriate slash for the OS platform (to / for UNIX and /for WIN). The enumerations, OC_PATH_SLASH_CONVERSION_OPTIONS_ENUM.CONVERT_SLASHES_FOR_OS(=1), or OC_PATH_SLASH_CONVERSION_OPTIONS_ENUM.CONVERT_SLASHES_BYPASS (=0) can be used to specify translation or not, respectively. This is an optional argument with OC_PATH_SLASH_CONVERSION_OPTIONS_ENUM.CONVERT_SLASHES_BYPASS as the default value.

**Returns:** A string that contains the concatenation of path and filename with slashes converted for the OS.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** SCRIPT_OC_ReportPathToURL

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String urlStr, pathStr, filenameStr; // Build a url (or path) to a file // // Some location. pathStr = "http://www.olf.com"; // The name of a file that can be found at the specified location. // Optional. filenameStr = "test.xml"; // Build a url from the path and filename (if supplied). urlStr = ConnexUtilityBase.reportPathToURL(pathStr, OC_PATH_SLASH_CONVERSION_OPTIONS_ENUM.CONVERT_SLASHES_BYPASS.toInt()); // urlStr = http://www.olf.com/test.xml OConsole.oprint(urlStr); // Some path. pathStr = "d://abacus//olf"; // The name of a file that can be found in a directory specified by the path. // Optional. filenameStr = "test.mls"; urlStr = ConnexUtilityBase.reportPathToURL(pathStr, OC_PATH_SLASH_CONVERSION_OPTIONS_ENUM.CONVERT_SLASHES_FOR_OS.toInt()); // if running on Windows, urlStr = d:\abacus\olf\test.mls, because the // OC_PATH_SLASH_CONVERSION_OPTIONS_ENUM.CONVERT_SLASHES_FOR_OS enum was specified. } }

### `reportPathToURL`

```java
public static java.lang.String reportPathToURL(java.lang.String path, int translate_slashes, java.lang.String filename) throws OException
```

Creates a URL for a report saved to the file system. OC Functions are licensed separately. You only get these if you license OC. With a null filename specified, the function returns only the path with slash translation. With a non-null filename, the function adds a slash between the path and the filename, then performs slash translation.

**Parameters**
- path - The path to the directory that contains the report (i.e. http://jupiter2/outdir/reports/yymmmdd)
- translate_slashes - An integer flag that indicates whether slashes are to be translated to the appropriate slash for the OS platform (to / for UNIX and /for WIN). The enumerations, OC_PATH_SLASH_CONVERSION_OPTIONS_ENUM.CONVERT_SLASHES_FOR_OS(=1), or OC_PATH_SLASH_CONVERSION_OPTIONS_ENUM.CONVERT_SLASHES_BYPASS (=0) can be used to specify translation or not, respectively. This is an optional argument with OC_PATH_SLASH_CONVERSION_OPTIONS_ENUM.CONVERT_SLASHES_BYPASS as the default value.
- filename - The name of a report that is currently saved somewhere in the file system (i.e. report1.htm). This is an optional argument with a null default value.

**Returns:** A string that contains the concatenation of path and filename with slashes converted for the OS.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** SCRIPT_OC_ReportPathToURL

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String urlStr, pathStr, filenameStr; // Build a url (or path) to a file // // Some location. pathStr = "http://www.olf.com"; // The name of a file that can be found at the specified location. // Optional. filenameStr = "test.xml"; // Build a url from the path and filename (if supplied). urlStr = ConnexUtilityBase.reportPathToURL(pathStr, OC_PATH_SLASH_CONVERSION_OPTIONS_ENUM.CONVERT_SLASHES_BYPASS.toInt(), filenameStr); // urlStr = http://www.olf.com/test.xml OConsole.oprint(urlStr); // Some path. pathStr = "d://abacus//olf"; // The name of a file that can be found in a directory specified by the path. // Optional. filenameStr = "test.mls"; urlStr = ConnexUtilityBase.reportPathToURL(pathStr, OC_PATH_SLASH_CONVERSION_OPTIONS_ENUM.CONVERT_SLASHES_FOR_OS.toInt(), filenameStr); // if running on Windows, urlStr = d:\abacus\olf\test.mls, because the // OC_PATH_SLASH_CONVERSION_OPTIONS_ENUM.CONVERT_SLASHES_FOR_OS enum was specified. } }

### `getRequestStyleSheet`

```java
public static java.lang.String getRequestStyleSheet() throws OException
```

Retrieves the value of the href attribute specified by the xml-stylesheet element of the current OC request. OC Functions are licensed separately. You only get these if you license OC.

**Returns:** A string that contains all the characters specified by he href attribute f the xml-stylesheet element (i.e. http:/jupiter2/styles/style1.css). Returns a null string if no href attribute was specified.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** SCRIPT_OC_GetRequestStyleSheet

### `disableHTMLCharConversion`

```java
public static int disableHTMLCharConversion( Table table, int col) throws OException
```

Disable XML special character conversion to XML character sequences for specific string columns of a table that is to be converted to XML. OC Functions are licensed separately. You only get these if you license OC. This function is specifically used when returning tables containing set HTML or XML strings. OC's table to XML conversion process will imbed the strings as are without parsing the string for special characters to convert. The special characters are >, <, "," and &.

**Parameters**
- table - A table that represents an XML object.
- col - The column number of the table to disable character conversion.

**Returns:** Returns a 1 upon success. Returns a 0 if the column is not of COL_TYPE_ENUM.COL_STRING type.

**Throws**
- OException

**AvsFunction:** OC_DisableHTMLCharConversion

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl; Table subTbl; String html_str, xml_str; // Define a sub table that can hold any data. subTbl = Table.tableNew("Sub Tbl"); subTbl.addCol("name", COL_TYPE_ENUM.COL_STRING); subTbl.addCol("value", COL_TYPE_ENUM.COL_INT); subTbl.addRow(); subTbl.setString("name", 1, "Mytag"); subTbl.setInt("value", 1, 7); // Define a parent table to hold the created html String reportTbl = Table.tableNew("REPORT"); reportTbl.addCol("DATA", COL_TYPE_ENUM.COL_STRING); // Indicate that column one of the table will contain a HTML String and that // the special characters should not be converted (ie >, <). Failure to // specifiy this function will cause escape sequences (ie &gt;, &lt;, // respectively) to be created in place of the special characters. ConnexUtilityBase.disableHTMLCharConversion(reportTbl, 1); reportTbl.addRow(); // Convert the table to an HTML String. Output will look as follows: // <html:HEAD> // <html:TITLE>Sub&#160;Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub&#160;Tbl</html:CAPTION> // <html:CAPTION id="time">DATE:&#160;14-Jan-2002&#160;&#160;&#160;TIME:&#160;11:36:40 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // html_str = ConnexUtilityBase.tableToHTML(subTbl, Util.NULL_TABLE, 0, // cell spacing 12, // indent "", // style sheet "", // image OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_XHTML.toInt(), OC_SGML_SPACE_CONVERSION_TYPES_ENUM.SPACES_CONVERT_TO_SPECIAL_CHAR.toInt(), 1, //toggle_amount , 0); // Show hidden cols and rows // // Imbed the HTML as a String in a table. // reportTbl.setString(1, 1, html_str); subTbl.destroy(); // // Convert the table to an XML String. Output will look as follows: // <?xml version="1.0"?> // <REPORT> // <DATA datatype="str"> // <html:HEAD> // <html:TITLE>Sub&#160;Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub&#160;Tbl</html:CAPTION> // <html:CAPTION id="time">DATE:&#160;14-Jan-2002&#160;&#160;&#160;TIME:&#160;11:53:04 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // </DATA> // </REPORT> xml_str = reportTbl.tableToXMLString( 0, // substitution 0, // substitution char "", // doc type "", // syle sheet 0, // doNotAllowEmptyTags 0); // skipDataTypes OConsole.oprint(xml_str); reportTbl.destroy(); } }

### `disableHTMLSpecialCharConversion`

```java
public static int disableHTMLSpecialCharConversion( Table table, int col) throws OException
```

No description documented.

**Parameters**
- table -
- col -

**Throws**
- OException

**AvsFunction:** OC_DisableHTMLSpecialCharConversion

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl; Table subTbl; String html_str, xml_str; // Define a sub table that can hold any data. subTbl = Table.tableNew("Sub Tbl"); subTbl.addCol("name", COL_TYPE_ENUM.COL_STRING); subTbl.addCol("value", COL_TYPE_ENUM.COL_INT); subTbl.addRow(); subTbl.setString("name", 1, "Mytag"); subTbl.setInt("value", 1, 7); // Define a parent table to hold the created html String reportTbl = Table.tableNew("REPORT"); reportTbl.addCol("DATA", COL_TYPE_ENUM.COL_STRING); // Indicate that column one of the table will contain a HTML String and that // the special characters should not be converted (ie >, <). Failure to // specifiy this function will cause escape sequences (ie &gt;, &lt;, // respectively) to be created in place of the special characters. ConnexUtilityBase.disableHTMLSpecialCharConversion(reportTbl, 1); reportTbl.addRow(); // Convert the table to an HTML String. Output will look as follows: // <html:HEAD> // <html:TITLE>Sub&#160;Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub&#160;Tbl</html:CAPTION> // <html:CAPTION id="time">DATE:&#160;14-Jan-2002&#160;&#160;&#160;TIME:&#160;11:36:40 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // html_str = ConnexUtilityBase.tableToHTML(subTbl, Util.NULL_TABLE, 0, // cell spacing 12, // indent "", // style sheet "", // image OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_XHTML.toInt(), OC_SGML_SPACE_CONVERSION_TYPES_ENUM.SPACES_CONVERT_TO_SPECIAL_CHAR.toInt(), 1, //toggle_amount , 0); // Show hidden cols and rows // // Imbed the HTML as a String in a table. // reportTbl.setString(1, 1, html_str); subTbl.destroy(); // // Convert the table to an XML String. Output will look as follows: // <?xml version="1.0"?> // <REPORT> // <DATA datatype="str"> // <html:HEAD> // <html:TITLE>Sub&#160;Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub&#160;Tbl</html:CAPTION> // <html:CAPTION id="time">DATE:&#160;14-Jan-2002&#160;&#160;&#160;TIME:&#160;11:53:04 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // </DATA> // </REPORT> xml_str = reportTbl.tableToXMLString( 0, // substitution 0, // substitution char "", // doc type "", // syle sheet 0, // doNotAllowEmptyTags 0); // skipDataTypes OConsole.oprint(xml_str); reportTbl.destroy(); } }

### `importConfiguration`

```java
public static int importConfiguration(int service_type, java.lang.String filename) throws OException
```

This function was used to import standard service method import script packages. Imports the Standard OC Method and Argument configurations, along with their underlying gears and updates the OC configurations currently saved in the database. This allows for easy update when receiving a new OC release. OC Functions are licensed separately.

**Parameters**
- service_type -
- filename - The path and file name of the OC Configuration file called orien_config.out (i.e. c:/tandard/rien/rien_config.out).

**Returns:** A 1 (one) for success and a 0 (zero) for failure. Error messages are outputted to the console.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ImportConfiguration

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, service_type = 0; String import_path; //The path and file name of the OC Configuration file. import_path = " c:\\standard\\oc\\orien_config.out"; retval = ConnexUtilityBase.importConfiguration(service_type, import_path); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint ("\n Failed to import " + import_path + "\n"); Util.exitFail(); } else { OConsole.oprint ("\n Import of " + import_path + " successful \n"); Util.exitSucceed(); } } }

### `createPropertyImportTable`

```java
public static Table createPropertyImportTable() throws OException
```

This function is not supported. @return Function Not Supported.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_CreatePropertyImportTable

**Example:** This function is not supported.

### `importGateway`

```java
public static int importGateway(java.lang.String pm_name, java.lang.String pm_exe_name, java.lang.String pm_exe_path, java.lang.String pm_arg_str, java.lang.String pm_desc, java.lang.String pm_type_str, int pm_fault_tolerance_flag) throws OException
```

This function can be used to import Gateway Definitions into the Connex framework. A Gateway Definition defines the process parameters that allow Master to start the process. Security: Security privilege Modify Connex Configuration (26030) is required. GUI: Connex Gateway Definitions

**Parameters**
- pm_name - Process Manager Definition name for the gateway. This name will be appended with an instance number when configured to run.
- pm_exe_name - The name of the executable which is to run.
- pm_exe_path - The full path to the executable.
- pm_arg_str - Additional arguments to be passed to the process via command line.
- pm_desc - Brief description for this gateway.
- pm_type_str - Gateway type . Valid types are Standard Xml , Standard, Custom, Custom Xml.
- pm_fault_tolerance_flag - Flag specifies whether process supports fault tolerance. Valid values are 0 if not supported , 1 otherwise.

**Returns:** Returns a 1 for success or LE 0 for a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ImportGateway

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = Table.tableNew(); // populate property_table ConnexUtilityBase.importGateway("ICEGateway", "javaw.exe", "w:\\java\\jdk1.4\\bin\\javaw.exe ", "-classpath %IceClasspath% COM.olf.adapter.framework.OrienAdapter", "Gateway to capture trades", "Standard Xml", 1); } }

### `importGateway`

```java
public static int importGateway(java.lang.String pm_name, java.lang.String pm_exe_name, java.lang.String pm_exe_path, java.lang.String pm_arg_str, java.lang.String pm_desc, java.lang.String pm_type_str, int pm_fault_tolerance_flag, int exe_path_check) throws OException
```

This function can be used to import Gateway Definitions into the Connex framework. A Gateway Definition defines the process parameters that allow Master to start the process. Security: Security privilege Modify Connex Configuration (26030) is required. GUI: Connex Gateway Definitions

**Parameters**
- pm_name - Process Manager Definition name for the gateway. This name will be appended with an instance number when configured to run.
- pm_exe_name - The name of the executable which is to run.
- pm_exe_path - The full path to the executable.
- pm_arg_str - Additional arguments to be passed to the process via command line.
- pm_desc - Brief description for this gateway.
- pm_type_str - Gateway type . Valid types are Standard Xml , Standard, Custom, Custom Xml.
- pm_fault_tolerance_flag - Flag specifies whether process supports fault tolerance. Valid values are 0 if not supported , 1 otherwise.
- exe_path_check - Flag specifies if the path to the executable should be validated before import. Valid values are 1 if path to be checked , 0 otherwise.

**Returns:** Returns a 1 for success or LE 0 for a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ImportGateway

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = Table.tableNew(); // populate property_table ConnexUtilityBase.importGateway("ICEGateway", "javaw.exe", "w:\\java\\jdk1.4\\bin\\javaw.exe ", "-classpath %IceClasspath% COM.olf.adapter.framework.OrienAdapter", "Gateway to capture trades", "Standard Xml", 1, 1); } }

### `importGateway`

```java
public static int importGateway(java.lang.String pm_name, java.lang.String pm_exe_name, java.lang.String pm_exe_path, java.lang.String pm_arg_str, java.lang.String pm_desc, java.lang.String pm_type_str, int pm_fault_tolerance_flag, int exe_path_check, Table property_table) throws OException
```

This function can be used to import Gateway Definitions into the Connex framework. A Gateway Definition defines the process parameters that allow Master to start the process. Security: Security privilege Modify Connex Configuration (26030) is required. GUI: Connex Gateway Definitions

**Parameters**
- pm_name - Process Manager Definition name for the gateway. This name will be appended with an instance number when configured to run.
- pm_exe_name - The name of the executable which is to run.
- pm_exe_path - The full path to the executable.
- pm_arg_str - Additional arguments to be passed to the process via command line.
- pm_desc - Brief description for this gateway.
- pm_type_str - Gateway type . Valid types are Standard Xml , Standard, Custom, Custom Xml.
- pm_fault_tolerance_flag - Flag specifies whether process supports fault tolerance. Valid values are 0 if not supported , 1 otherwise.
- exe_path_check - Flag specifies if the path to the executable should be validated before import. Valid values are 1 if path to be checked , 0 otherwise.
- property_table - Set of properties for this gateway. The table should follow the standard import format for the gateways.

**Returns:** Returns a 1 for success or LE 0 for a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ImportGateway

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = Table.tableNew(); // populate property_table ConnexUtilityBase.importGateway("ICEGateway", "javaw.exe", "w:\\java\\jdk1.4\\bin\\javaw.exe ", "-classpath %IceClasspath% COM.olf.adapter.framework.OrienAdapter", "Gateway to capture trades", "Standard Xml", 1, 1, property_table); } }

### `importGateway`

```java
public static int importGateway(java.lang.String pm_name, java.lang.String pm_exe_name, java.lang.String pm_exe_path, java.lang.String pm_arg_str, java.lang.String pm_desc, java.lang.String pm_type_str, int pm_fault_tolerance_flag, int exe_path_check, Table property_table, java.lang.String protocol_a) throws OException
```

This function can be used to import Gateway Definitions into the Connex framework. A Gateway Definition defines the process parameters that allow Master to start the process. Security: Security privilege Modify Connex Configuration (26030) is required. GUI: Connex Gateway Definitions

**Parameters**
- pm_name - Process Manager Definition name for the gateway. This name will be appended with an instance number when configured to run.
- pm_exe_name - The name of the executable which is to run.
- pm_exe_path - The full path to the executable.
- pm_arg_str - Additional arguments to be passed to the process via command line.
- pm_desc - Brief description for this gateway.
- pm_type_str - Gateway type . Valid types are Standard Xml , Standard, Custom, Custom Xml.
- pm_fault_tolerance_flag - Flag specifies whether process supports fault tolerance. Valid values are 0 if not supported , 1 otherwise.
- exe_path_check - Flag specifies if the path to the executable should be validated before import. Valid values are 1 if path to be checked , 0 otherwise.
- property_table - Set of properties for this gateway. The table should follow the standard import format for the gateways.
- protocol_a -

**Returns:** Returns a 1 for success or LE 0 for a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ImportGateway

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = Table.tableNew(); // populate property_table ConnexUtilityBase.importGateway("ICEGateway", "javaw.exe", "w:\\java\\jdk1.4\\bin\\javaw.exe ", "-classpath %IceClasspath% COM.olf.adapter.framework.OrienAdapter", "Gateway to capture trades", "Standard Xml", 1, 1, property_table, "protocol_a"); } }

### `importGateway`

```java
public static int importGateway(java.lang.String pm_name, java.lang.String pm_exe_name, java.lang.String pm_exe_path, java.lang.String pm_arg_str, java.lang.String pm_desc, java.lang.String pm_type_str, int pm_fault_tolerance_flag, int exe_path_check, Table property_table, java.lang.String protocol_a, java.lang.String protocol_a_version) throws OException
```

This function can be used to import Gateway Definitions into the Connex framework. A Gateway Definition defines the process parameters that allow Master to start the process. Security: Security privilege Modify Connex Configuration (26030) is required. GUI: Connex Gateway Definitions

**Parameters**
- pm_name - Process Manager Definition name for the gateway. This name will be appended with an instance number when configured to run.
- pm_exe_name - The name of the executable which is to run.
- pm_exe_path - The full path to the executable.
- pm_arg_str - Additional arguments to be passed to the process via command line.
- pm_desc - Brief description for this gateway.
- pm_type_str - Gateway type . Valid types are Standard Xml , Standard, Custom, Custom Xml.
- pm_fault_tolerance_flag - Flag specifies whether process supports fault tolerance. Valid values are 0 if not supported , 1 otherwise.
- exe_path_check - Flag specifies if the path to the executable should be validated before import. Valid values are 1 if path to be checked , 0 otherwise.
- property_table - Set of properties for this gateway. The table should follow the standard import format for the gateways.
- protocol_a -
- protocol_a_version -

**Returns:** Returns a 1 for success or LE 0 for a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ImportGateway

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = Table.tableNew(); // populate property_table ConnexUtilityBase.importGateway("ICEGateway", "javaw.exe", "w:\\java\\jdk1.4\\bin\\javaw.exe ", "-classpath %IceClasspath% COM.olf.adapter.framework.OrienAdapter", "Gateway to capture trades", "Standard Xml", 1, 1, property_table, "protocol_a", "protocol_a_version"); } }

### `importGateway`

```java
public static int importGateway(java.lang.String pm_name, java.lang.String pm_exe_name, java.lang.String pm_exe_path, java.lang.String pm_arg_str, java.lang.String pm_desc, java.lang.String pm_type_str, int pm_fault_tolerance_flag, int exe_path_check, Table property_table, java.lang.String protocol_a, java.lang.String protocol_a_version, java.lang.String protocol_b) throws OException
```

This function can be used to import Gateway Definitions into the Connex framework. A Gateway Definition defines the process parameters that allow Master to start the process. Security: Security privilege Modify Connex Configuration (26030) is required. GUI: Connex Gateway Definitions

**Parameters**
- pm_name - Process Manager Definition name for the gateway. This name will be appended with an instance number when configured to run.
- pm_exe_name - The name of the executable which is to run.
- pm_exe_path - The full path to the executable.
- pm_arg_str - Additional arguments to be passed to the process via command line.
- pm_desc - Brief description for this gateway.
- pm_type_str - Gateway type . Valid types are Standard Xml , Standard, Custom, Custom Xml.
- pm_fault_tolerance_flag - Flag specifies whether process supports fault tolerance. Valid values are 0 if not supported , 1 otherwise.
- exe_path_check - Flag specifies if the path to the executable should be validated before import. Valid values are 1 if path to be checked , 0 otherwise.
- property_table - Set of properties for this gateway. The table should follow the standard import format for the gateways.
- protocol_a -
- protocol_a_version -
- protocol_b -

**Returns:** Returns a 1 for success or LE 0 for a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ImportGateway

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = Table.tableNew(); // populate property_table ConnexUtilityBase.importGateway("ICEGateway", "javaw.exe", "w:\\java\\jdk1.4\\bin\\javaw.exe ", "-classpath %IceClasspath% COM.olf.adapter.framework.OrienAdapter", "Gateway to capture trades", "Standard Xml", 1, 1, property_table, "protocol_a", "protocol_a_version", "protocol_b"); } }

### `importGateway`

```java
public static int importGateway(java.lang.String pm_name, java.lang.String pm_exe_name, java.lang.String pm_exe_path, java.lang.String pm_arg_str, java.lang.String pm_desc, java.lang.String pm_type_str, int pm_fault_tolerance_flag, int exe_path_check, Table property_table, java.lang.String protocol_a, java.lang.String protocol_a_version, java.lang.String protocol_b, java.lang.String protocol_b_version) throws OException
```

This function can be used to import Gateway Definitions into the Connex framework. A Gateway Definition defines the process parameters that allow Master to start the process. Security: Security privilege Modify Connex Configuration (26030) is required. GUI: Connex Gateway Definitions

**Parameters**
- pm_name - Process Manager Definition name for the gateway. This name will be appended with an instance number when configured to run.
- pm_exe_name - The name of the executable which is to run.
- pm_exe_path - The full path to the executable.
- pm_arg_str - Additional arguments to be passed to the process via command line.
- pm_desc - Brief description for this gateway.
- pm_type_str - Gateway type . Valid types are Standard Xml , Standard, Custom, Custom Xml.
- pm_fault_tolerance_flag - Flag specifies whether process supports fault tolerance. Valid values are 0 if not supported , 1 otherwise.
- exe_path_check - Flag specifies if the path to the executable should be validated before import. Valid values are 1 if path to be checked , 0 otherwise.
- property_table - Set of properties for this gateway. The table should follow the standard import format for the gateways.
- protocol_a -
- protocol_a_version -
- protocol_b -
- protocol_b_version -

**Returns:** Returns a 1 for success or LE 0 for a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ImportGateway

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = Table.tableNew(); // populate property_table ConnexUtilityBase.importGateway("ICEGateway", "javaw.exe", "w:\\java\\jdk1.4\\bin\\javaw.exe ", "-classpath %IceClasspath% COM.olf.adapter.framework.OrienAdapter", "Gateway to capture trades", "Standard Xml", 1, 1, property_table, "protocol_a", "protocol_a_version", "protocol_b", "protocol_b_version"); } }

### `importGateway`

```java
public static int importGateway(java.lang.String pm_name, java.lang.String pm_exe_name, java.lang.String pm_exe_path, java.lang.String pm_arg_str, java.lang.String pm_desc, java.lang.String pm_type_str, int pm_fault_tolerance_flag, int exe_path_check, Table property_table, java.lang.String protocol_a, java.lang.String protocol_a_version, java.lang.String protocol_b, java.lang.String protocol_b_version, int os_flag) throws OException
```

This function can be used to import Gateway Definitions into the Connex framework. A Gateway Definition defines the process parameters that allow Master to start the process. Security: Security privilege Modify Connex Configuration (26030) is required. GUI: Connex Gateway Definitions

**Parameters**
- pm_name - Process Manager Definition name for the gateway. This name will be appended with an instance number when configured to run.
- pm_exe_name - The name of the executable which is to run.
- pm_exe_path - The full path to the executable.
- pm_arg_str - Additional arguments to be passed to the process via command line.
- pm_desc - Brief description for this gateway.
- pm_type_str - Gateway type . Valid types are Standard Xml , Standard, Custom, Custom Xml.
- pm_fault_tolerance_flag - Flag specifies whether process supports fault tolerance. Valid values are 0 if not supported , 1 otherwise.
- exe_path_check - Flag specifies if the path to the executable should be validated before import. Valid values are 1 if path to be checked , 0 otherwise.
- property_table - Set of properties for this gateway. The table should follow the standard import format for the gateways.
- protocol_a -
- protocol_a_version -
- protocol_b -
- protocol_b_version -
- os_flag -

**Returns:** Returns a 1 for success or LE 0 for a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ImportGateway

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = Table.tableNew(); // populate property_table ConnexUtilityBase.importGateway("ICEGateway", "javaw.exe", "w:\\java\\jdk1.4\\bin\\javaw.exe ", "-classpath %IceClasspath% COM.olf.adapter.framework.OrienAdapter", "Gateway to capture trades", "Standard Xml", 1, 1, property_table, "protocol_a", "protocol_a_version", "protocol_b", "protocol_b_version", 7); } }

### `importGateway`

```java
public static int importGateway(java.lang.String pm_name, java.lang.String pm_exe_name, java.lang.String pm_exe_path, java.lang.String pm_arg_str, java.lang.String pm_desc, java.lang.String pm_type_str, int pm_fault_tolerance_flag, int exe_path_check, Table property_table, java.lang.String protocol_a, java.lang.String protocol_a_version, java.lang.String protocol_b, java.lang.String protocol_b_version, int os_flag, java.lang.String code_version) throws OException
```

This function can be used to import Gateway Definitions into the Connex framework. A Gateway Definition defines the process parameters that allow Master to start the process. Security: Security privilege Modify Connex Configuration (26030) is required. GUI: Connex Gateway Definitions

**Parameters**
- pm_name - Process Manager Definition name for the gateway. This name will be appended with an instance number when configured to run.
- pm_exe_name - The name of the executable which is to run.
- pm_exe_path - The full path to the executable.
- pm_arg_str - Additional arguments to be passed to the process via command line.
- pm_desc - Brief description for this gateway.
- pm_type_str - Gateway type . Valid types are Standard Xml , Standard, Custom, Custom Xml.
- pm_fault_tolerance_flag - Flag specifies whether process supports fault tolerance. Valid values are 0 if not supported , 1 otherwise.
- exe_path_check - Flag specifies if the path to the executable should be validated before import. Valid values are 1 if path to be checked , 0 otherwise.
- property_table - Set of properties for this gateway. The table should follow the standard import format for the gateways.
- protocol_a -
- protocol_a_version -
- protocol_b -
- protocol_b_version -
- os_flag -
- code_version -

**Returns:** Returns a 1 for success or LE 0 for a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ImportGateway

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = Table.tableNew(); // populate property_table ConnexUtilityBase.importGateway("ICEGateway", "javaw.exe", "w:\\java\\jdk1.4\\bin\\javaw.exe ", "-classpath %IceClasspath% COM.olf.adapter.framework.OrienAdapter", "Gateway to capture trades", "Standard Xml", 1, 1, property_table, "protocol_a", "protocol_a_version", "protocol_b", "protocol_b_version", 7, "code_version"); } }

### `importGateway`

```java
public static int importGateway(java.lang.String pm_name, java.lang.String pm_exe_name, java.lang.String pm_exe_path, java.lang.String pm_arg_str, java.lang.String pm_desc, java.lang.String pm_type_str, int pm_fault_tolerance_flag, int exe_path_check, Table property_table, java.lang.String protocol_a, java.lang.String protocol_a_version, java.lang.String protocol_b, java.lang.String protocol_b_version, int os_flag, java.lang.String code_version, int functions) throws OException
```

This function can be used to import Gateway Definitions into the Connex framework. A Gateway Definition defines the process parameters that allow Master to start the process. Security: Security privilege Modify Connex Configuration (26030) is required. GUI: Connex Gateway Definitions

**Parameters**
- pm_name - Process Manager Definition name for the gateway. This name will be appended with an instance number when configured to run.
- pm_exe_name - The name of the executable which is to run.
- pm_exe_path - The full path to the executable.
- pm_arg_str - Additional arguments to be passed to the process via command line.
- pm_desc - Brief description for this gateway.
- pm_type_str - Gateway type . Valid types are Standard Xml , Standard, Custom, Custom Xml.
- pm_fault_tolerance_flag - Flag specifies whether process supports fault tolerance. Valid values are 0 if not supported , 1 otherwise.
- exe_path_check - Flag specifies if the path to the executable should be validated before import. Valid values are 1 if path to be checked , 0 otherwise.
- property_table - Set of properties for this gateway. The table should follow the standard import format for the gateways.
- protocol_a -
- protocol_a_version -
- protocol_b -
- protocol_b_version -
- os_flag -
- code_version -
- functions -

**Returns:** Returns a 1 for success or LE 0 for a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ImportGateway

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = Table.tableNew(); // populate property_table ConnexUtilityBase.importGateway("ICEGateway", "javaw.exe", "w:\\java\\jdk1.4\\bin\\javaw.exe ", "-classpath %IceClasspath% COM.olf.adapter.framework.OrienAdapter", "Gateway to capture trades", "Standard Xml", 1, 1, property_table, "protocol_a", "protocol_a_version", "protocol_b", "protocol_b_version", 7, "code_version", 0); } }

### `importGatewayFromFile`

```java
public static int importGatewayFromFile(java.lang.String std_csv_filename) throws OException
```

This function can be used to import Gateway Definitions from a comma separated file into the Connex framework. A Gateway Definition defines the process parameters that allow Master to start the process. The import file should follow the standard import gateway definition format. Security: Modify Connex Configuration (26030). GUI: Connex Gateway Definitions

**Parameters**
- std_csv_filename - . Full path and filename of the gateway definition file to be imported.

**Returns:** Returns a 1 for success or LE 0 for a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ImportGatewayFromFile

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ConnexUtilityBase.importGatewayFromFile("import_file.csv"); } }

### `createResponseXML`

```java
public static java.lang.String createResponseXML( Table return_table, int response_datatype) throws OException
```

Function used for OpenLink Internal Use Only. Function used for OpenLink Internal Use Only.

**Parameters**
- return_table -
- response_datatype -

**Returns:** Function used for OpenLink Internal Use Only.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_CreateResponseXML

**Example:** Function used for OpenLink Internal Use Only.

### `createResponseXML`

```java
public static java.lang.String createResponseXML( Table return_table, int response_datatype, java.lang.String stylesheet) throws OException
```

Function used for OpenLink Internal Use Only. Function used for OpenLink Internal Use Only.

**Parameters**
- return_table -
- response_datatype -
- stylesheet -

**Returns:** Function used for OpenLink Internal Use Only.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_CreateResponseXML

**Example:** Function used for OpenLink Internal Use Only.

### `createResponseXML`

```java
public static java.lang.String createResponseXML( Table return_table, int response_datatype, java.lang.String stylesheet, java.lang.String si_id) throws OException
```

Function used for OpenLink Internal Use Only. Function used for OpenLink Internal Use Only.

**Parameters**
- return_table -
- response_datatype -
- stylesheet -
- si_id -

**Returns:** Function used for OpenLink Internal Use Only.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_CreateResponseXML

**Example:** Function used for OpenLink Internal Use Only.

### `createResponseXML`

```java
public static java.lang.String createResponseXML( Table return_table, int response_datatype, java.lang.String stylesheet, java.lang.String si_id, java.lang.String si_tag) throws OException
```

Function used for OpenLink Internal Use Only. Function used for OpenLink Internal Use Only.

**Parameters**
- return_table -
- response_datatype -
- stylesheet -
- si_id -
- si_tag -

**Returns:** Function used for OpenLink Internal Use Only.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_CreateResponseXML

**Example:** Function used for OpenLink Internal Use Only.

### `createResponseXML`

```java
public static java.lang.String createResponseXML( Table return_table, int response_datatype, java.lang.String stylesheet, java.lang.String si_id, java.lang.String si_tag, java.lang.String method_id) throws OException
```

Function used for OpenLink Internal Use Only. Function used for OpenLink Internal Use Only.

**Parameters**
- return_table -
- response_datatype -
- stylesheet -
- si_id -
- si_tag -
- method_id -

**Returns:** Function used for OpenLink Internal Use Only.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_CreateResponseXML

**Example:** Function used for OpenLink Internal Use Only.

### `createResponseXML`

```java
public static java.lang.String createResponseXML( Table return_table, int response_datatype, java.lang.String stylesheet, java.lang.String si_id, java.lang.String si_tag, java.lang.String method_id, java.lang.String method_tag) throws OException
```

Function used for OpenLink Internal Use Only. Function used for OpenLink Internal Use Only.

**Parameters**
- return_table -
- response_datatype -
- stylesheet -
- si_id -
- si_tag -
- method_id -
- method_tag -

**Returns:** Function used for OpenLink Internal Use Only.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_CreateResponseXML

**Example:** Function used for OpenLink Internal Use Only.

### `createResponseXML`

```java
public static java.lang.String createResponseXML( Table return_table, int response_datatype, java.lang.String stylesheet, java.lang.String si_id, java.lang.String si_tag, java.lang.String method_id, java.lang.String method_tag, int use_soap) throws OException
```

Function used for OpenLink Internal Use Only. Function used for OpenLink Internal Use Only.

**Parameters**
- return_table -
- response_datatype -
- stylesheet -
- si_id -
- si_tag -
- method_id -
- method_tag -
- use_soap -

**Returns:** Function used for OpenLink Internal Use Only.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_CreateResponseXML

**Example:** Function used for OpenLink Internal Use Only.

### `createResponseXML`

```java
public static java.lang.String createResponseXML( Table return_table, int response_datatype, java.lang.String stylesheet, java.lang.String si_id, java.lang.String si_tag, java.lang.String method_id, java.lang.String method_tag, int use_soap, int show_hidden_cols_and_rows) throws OException
```

Function used for OpenLink Internal Use Only. Function used for OpenLink Internal Use Only.

**Parameters**
- return_table -
- response_datatype -
- stylesheet -
- si_id -
- si_tag -
- method_id -
- method_tag -
- use_soap -
- show_hidden_cols_and_rows - The default of 0 will cause the function to work exactly as before. Setting this argument with a 1 (one) will cause these functions to not ignore hidden columns and rows of a table, but rather process these items as normal except that the html that is created will have a "hidden" attribute set to either "yes" or "no".

**Returns:** Function used for OpenLink Internal Use Only.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_CreateResponseXML

**Example:** Function used for OpenLink Internal Use Only.

### `sendMsgHospitalRequest`

```java
public static int sendMsgHospitalRequest(int hospital_id, int version_num, java.lang.String hospital_reference, int component_id, java.lang.String xml_string, java.lang.String service_group_name, java.lang.String oc_gateway_group) throws OException
```

This function can be used to resend a failed job request from the hospital to the Connex Framework Prerequisites: OC must be configured and running on the network for a specific database and server combination. Security: Security Privilege Connex Run Hospital Msgs (26063) is required. GUI: Connex Message Hospital.

**Parameters**
- hospital_id - A valid hospital id. Must match an entry in the hospital.
- version_num - Version number of the hospital record with the specified id, to use when resending the request.
- hospital_reference - valid hospital reference for the specified hospital id and version number.
- component_id - A valid id of a component configured to run under the Connex framework.
- xml_string - XML request message to be be sent.
- service_group_name - Valid xml service group name of the Connex Xml engines which would run this request. This xml engines within this service group should be running.
- oc_gateway_group - valid connex gateway group name

**Returns:** Returns a 1 for success or LE 0 for a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** oc_send_hospital_request

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table hospital_table = null; String hospital_ref = "MyHospitalRef0001"; int hospital_id = 0; int hospital_version_num = 0; int gateway_group_id = -1; String gateway_group_name = ""; String connex_engine_cluster_name = ""; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... try { hospital_table = ConnexUtility.retrieveHospitalRecords(gateway_group_id, hospital_id, hospital_ref); } catch (Exception e) { String final_error_message = "retrieveHospitalRecords failed : " + e.getMessage(); OConsole.print("\n" + final_error_message); throw new OException(final_error_message); } try { // Just looking for the single entry of this example, but there may be a need to cruise through records // if the retrieval is not filtered by a specific hospital id or ref. if (hospital_table.getNumRows() == 1) { hospital_id = hospital_table.getInt("oc_hospital_id", 1); hospital_version_num = hospital_table.getInt("version_num", 1); hospital_ref = hospital_table.getString("oc_hospital_ref", 1); connex_engine_cluster_name = hospital_table.getString("orien_service_group", 1); gateway_group_id = hospital_table.getInt("oc_adapter_id", 1); gateway_group_name = hospital_table.getString("oc_gateway_group", 1); // Get back the activity id which is the unique id of the record in the oc_activity_log table // that allows the retrieval of the message that was saved as part of the hospital entry. int activity_id = hospital_table.getInt("oc_log_activity_id", 1); // Retrieve the message that was saved as part of this version of the hospital entry. // OC_ACT_DATA_STATE_ERROR = 4 int data_state = 4; String saved_message = ConnexUtility.getJobXml("", data_state, null, activity_id); OConsole.print("\nRetrieved Message = " + saved_message); if (saved_message != null && !saved_message.isEmpty()) { // Send the request to 'replay' the hospital entry. // The rv service, network and daemon fileds allow the send to a different ECOM-based engine // cluster than the one that can be found by name. ConnexUtility.sendMsgHospitalRequest(hospital_id, hospital_version_num, hospital_ref, gateway_group_id, saved_message, connex_engine_cluster_name, gateway_group_name); } else OConsole.print("\n sendMsgHospitalRequest : no message found for activity_id = " + activity_id + " and data state = " + data_state); } else OConsole.print("\n sendMsgHospitalRequest : No records to process"); } catch (Exception e) { OConsole.print("\n sendMsgHospitalRequest failed : " + e.getMessage()); } } }

### `sendMsgHospitalRequest`

```java
public static int sendMsgHospitalRequest(int hospital_id, int version_num, java.lang.String hospital_reference, int component_id, java.lang.String xml_string, java.lang.String service_group_name, java.lang.String oc_gateway_group, java.lang.String rv_service) throws OException
```

This function can be used to resend a failed job request from the hospital to the Connex Framework Prerequisites: OC must be configured and running on the network for a specific database and server combination. Security: Security Privilege Connex Run Hospital Msgs (26063) is required. GUI: Connex Message Hospital.

**Parameters**
- hospital_id - A valid hospital id. Must match an entry in the hospital.
- version_num - Version number of the hospital record with the specified id, to use when resending the request.
- hospital_reference - valid hospital reference for the specified hospital id and version number.
- component_id - A valid id of a component configured to run under the Connex framework.
- xml_string - XML request message to be be sent.
- service_group_name - Valid xml service group name of the Connex Xml engines which would run this request. This xml engines within this service group should be running.
- oc_gateway_group - valid connex gateway group name
- rv_service - Ecom Messaging service settings.

**Returns:** Returns a 1 for success or LE 0 for a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** oc_send_hospital_request

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table hospital_table = null; String hospital_sub_ref = ""; int hospital_id = 0; int hospital_version_num = 0; int gateway_group_id = -1; String gateway_group_name = ""; String connex_engine_cluster_name = ""; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... try { hospital_table = ConnexUtility.retrieveHospitalRecords(gateway_group_id, hospital_id, hospital_ref); } catch (Exception e) { String final_error_message = "retrieveHospitalRecords failed : " + e.getMessage(); OConsole.print("\n" + final_error_message); throw new OException(final_error_message); } try { // Just looking for the single entry of this example, but there may be a need to cruise through records // if the retrieval is not filtered by a specific hospital id or ref. if (hospital_table.getNumRows() == 1) { hospital_id = hospital_table.getInt("oc_hospital_id", 1); hospital_version_num = hospital_table.getInt("version_num", 1); hospital_ref = hospital_table.getString("oc_hospital_ref", 1); connex_engine_cluster_name = hospital_table.getString("orien_service_group", 1); gateway_group_id = hospital_table.getInt("oc_adapter_id", 1); gateway_group_name = hospital_table.getString("oc_gateway_group", 1); // Get back the activity id which is the unique id of the record in the oc_activity_log table // that allows the retrieval of the message that was saved as part of the hospital entry. int activity_id = hospital_table.getInt("oc_log_activity_id", 1); // Specify the service,network and daemon, which detail the ability to connect to a spread // daemon to allow ECOM messaging as the Connex transport. This can communicate to a engine // cluster that is using the Grid Scheduler as the message broker. This only applies when // the connex engine cluster specified is ECOM-based. The function will default to utilize // the connection paramaters of the application if no values are set. String rv_service = ""; String rv_network = ""; String rv_daemon = ""; // Retrieve the message that was saved as part of this version of the hospital entry. // OC_ACT_DATA_STATE_ERROR = 4 int data_state = 4; String saved_message = ConnexUtility.getJobXml("", data_state, null, activity_id); OConsole.print("\nRetrieved Message = " + saved_message); if (saved_message != null && !saved_message.isEmpty()) { // Send the request to 'replay' the hospital entry. // The rv service, network and daemon fileds allow the send to a different ECOM-based engine // cluster than the one that can be found by name. ConnexUtility.sendMsgHospitalRequest(hospital_id, hospital_version_num, hospital_ref, gateway_group_id, saved_message, connex_engine_cluster_name, gateway_group_name, rv_service); } else OConsole.print("\n sendMsgHospitalRequest : no message found for activity_id = " + activity_id + " and data state = " + data_state); } else OConsole.print("\n sendMsgHospitalRequest : No records to process"); } catch (Exception e) { OConsole.print("\n sendMsgHospitalRequest failed : " + e.getMessage()); } } }

### `sendMsgHospitalRequest`

```java
public static int sendMsgHospitalRequest(int hospital_id, int version_num, java.lang.String hospital_reference, int component_id, java.lang.String xml_string, java.lang.String service_group_name, java.lang.String oc_gateway_group, java.lang.String rv_service, java.lang.String rv_network) throws OException
```

This function can be used to resend a failed job request from the hospital to the Connex Framework Prerequisites: OC must be configured and running on the network for a specific database and server combination. Security: Security Privilege Connex Run Hospital Msgs (26063) is required. GUI: Connex Message Hospital.

**Parameters**
- hospital_id - A valid hospital id. Must match an entry in the hospital.
- version_num - Version number of the hospital record with the specified id, to use when resending the request.
- hospital_reference - valid hospital reference for the specified hospital id and version number.
- component_id - A valid id of a component configured to run under the Connex framework.
- xml_string - XML request message to be be sent.
- service_group_name - Valid xml service group name of the Connex Xml engines which would run this request. This xml engines within this service group should be running.
- oc_gateway_group - valid connex gateway group name
- rv_service - Ecom Messaging service settings.
- rv_network - Ecom Messaging network settings.

**Returns:** Returns a 1 for success or LE 0 for a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** oc_send_hospital_request

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table hospital_table = null; String hospital_ref = "MyHospitalRef0001"; int hospital_id = 0; int hospital_version_num = 0; int gateway_group_id = -1; String gateway_group_name = ""; String connex_engine_cluster_name = ""; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... try { hospital_table = ConnexUtility.retrieveHospitalRecords(gateway_group_id, hospital_id, hospital_ref); } catch (Exception e) { String final_error_message = "retrieveHospitalRecords failed : " + e.getMessage(); OConsole.print("\n" + final_error_message); throw new OException(final_error_message); } try { // Just looking for the single entry of this example, but there may be a need to cruise through records // if the retrieval is not filtered by a specific hospital id or ref. if (hospital_table.getNumRows() == 1) { hospital_id = hospital_table.getInt("oc_hospital_id", 1); hospital_version_num = hospital_table.getInt("version_num", 1); hospital_ref = hospital_table.getString("oc_hospital_ref", 1); connex_engine_cluster_name = hospital_table.getString("orien_service_group", 1); gateway_group_id = hospital_table.getInt("oc_adapter_id", 1); gateway_group_name = hospital_table.getString("oc_gateway_group", 1); // Get back the activity id which is the unique id of the record in the oc_activity_log table // that allows the retrieval of the message that was saved as part of the hospital entry. int activity_id = hospital_table.getInt("oc_log_activity_id", 1); // Specify the service,network and daemon, which detail the ability to connect to a spread // daemon to allow ECOM messaging as the Connex transport. This can communicate to a engine // cluster that is using the Grid Scheduler as the message broker. This only applies when // the connex engine cluster specified is ECOM-based. The function will default to utilize // the connection paramaters of the application if no values are set. String rv_service = ""; String rv_network = ""; String rv_daemon = ""; // Retrieve the message that was saved as part of this version of the hospital entry. // OC_ACT_DATA_STATE_ERROR = 4 int data_state = 4; String saved_message = ConnexUtility.getJobXml("", data_state, null, activity_id); OConsole.print("\nRetrieved Message = " + saved_message); if (saved_message != null && !saved_message.isEmpty()) { // Send the request to 'replay' the hospital entry. // The rv service, network and daemon fileds allow the send to a different ECOM-based engine // cluster than the one that can be found by name. ConnexUtility.sendMsgHospitalRequest(hospital_id, hospital_version_num, hospital_ref, gateway_group_id, saved_message, connex_engine_cluster_name, gateway_group_name, rv_service, rv_network); } else OConsole.print("\n sendMsgHospitalRequest : no message found for activity_id = " + activity_id + " and data state = " + data_state); } else OConsole.print("\n sendMsgHospitalRequest : No records to process"); } catch (Exception e) { OConsole.print("\n sendMsgHospitalRequest failed : " + e.getMessage()); } } }

### `sendMsgHospitalRequest`

```java
public static int sendMsgHospitalRequest(int hospital_id, int version_num, java.lang.String hospital_reference, int component_id, java.lang.String xml_string, java.lang.String service_group_name, java.lang.String oc_gateway_group, java.lang.String rv_service, java.lang.String rv_network, java.lang.String rv_daemon) throws OException
```

This function can be used to resend a failed job request from the hospital to the Connex Framework Prerequisites: OC must be configured and running on the network for a specific database and server combination. Security: Security Privilege Connex Run Hospital Msgs (26063) is required. GUI: Connex Message Hospital.

**Parameters**
- hospital_id - A valid hospital id. Must match an entry in the hospital.
- version_num - Version number of the hospital record with the specified id, to use when resending the request.
- hospital_reference - valid hospital reference for the specified hospital id and version number.
- component_id - A valid id of a component configured to run under the Connex framework.
- xml_string - XML request message to be be sent.
- service_group_name - Valid xml service group name of the Connex Xml engines which would run this request. This xml engines within this service group should be running.
- oc_gateway_group - valid connex gateway group name
- rv_service - Ecom Messaging service settings.
- rv_network - Ecom Messaging network settings.
- rv_daemon - Ecom Messaging daemon settings.

**Returns:** Returns a 1 for success or LE 0 for a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** oc_send_hospital_request

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table hospital_table = null; String hospital_ref = "MyHospitalRef0001"; int hospital_id = 0; int hospital_version_num = 0; int gateway_group_id = -1; String gateway_group_name = ""; String connex_engine_cluster_name = ""; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... try { hospital_table = ConnexUtility.retrieveHospitalRecords(gateway_group_id, hospital_id, hospital_ref); } catch (Exception e) { String final_error_message = "retrieveHospitalRecords failed : " + e.getMessage(); OConsole.print("\n" + final_error_message); throw new OException(final_error_message); } try { // Just looking for the single entry of this example, but there may be a need to cruise through records // if the retrieval is not filtered by a specific hospital id or ref. if (hospital_table.getNumRows() == 1) { hospital_id = hospital_table.getInt("oc_hospital_id", 1); hospital_version_num = hospital_table.getInt("version_num", 1); hospital_ref = hospital_table.getString("oc_hospital_ref", 1); connex_engine_cluster_name = hospital_table.getString("orien_service_group", 1); gateway_group_id = hospital_table.getInt("oc_adapter_id", 1); gateway_group_name = hospital_table.getString("oc_gateway_group", 1); // Get back the activity id which is the unique id of the record in the oc_activity_log table // that allows the retrieval of the message that was saved as part of the hospital entry. int activity_id = hospital_table.getInt("oc_log_activity_id", 1); // Specify the service,network and daemon, which detail the ability to connect to a spread // daemon to allow ECOM messaging as the Connex transport. This can communicate to a engine // cluster that is using the Grid Scheduler as the message broker. This only applies when // the connex engine cluster specified is ECOM-based. The function will default to utilize // the connection paramaters of the application if no values are set. String rv_service = ""; String rv_network = ""; String rv_daemon = ""; // "NYSDCAPPV0029:19046" // Retrieve the message that was saved as part of this version of the hospital entry. // OC_ACT_DATA_STATE_ERROR = 4 int data_state = 4; String saved_message = ConnexUtility.getJobXml("", data_state, null, activity_id); OConsole.print("\nRetrieved Message = " + saved_message); if (saved_message != null && !saved_message.isEmpty()) { // Send the request to 'replay' the hospital entry. // The rv service, network and daemon fileds allow the send to a different ECOM-based engine // cluster than the one that can be found by name. ConnexUtility.sendMsgHospitalRequest(hospital_id, hospital_version_num, hospital_ref, gateway_group_id, saved_message, connex_engine_cluster_name, gateway_group_name, rv_service, rv_network, rv_daemon); } else OConsole.print("\n sendMsgHospitalRequest : no message found for activity_id = " + activity_id + " and data state = " + data_state); } else OConsole.print("\n sendMsgHospitalRequest : No records to process"); } catch (Exception e) { OConsole.print("\n sendMsgHospitalRequest failed : " + e.getMessage()); } } }

### `sendMsgHospitalRequest`

```java
public static int sendMsgHospitalRequest(int hospital_id, int version_num, java.lang.String hospital_reference, int component_id, java.lang.String xml_string, java.lang.String service_group_name, java.lang.String oc_gateway_group, java.lang.String rv_service, java.lang.String rv_network, java.lang.String rv_daemon, int ecom_type) throws OException
```

This function can be used to resend a failed job request from the hospital to the Connex Framework Prerequisites: OC must be configured and running on the network for a specific database and server combination. Security: Security Privilege Connex Run Hospital Msgs (26063) is required. GUI: Connex Message Hospital.

**Parameters**
- hospital_id - A valid hospital id. Must match an entry in the hospital.
- version_num - Version number of the hospital record with the specified id, to use when resending the request.
- hospital_reference - valid hospital reference for the specified hospital id and version number.
- component_id - A valid id of a component configured to run under the Connex framework.
- xml_string - XML request message to be be sent.
- service_group_name - Valid xml service group name of the Connex Xml engines which would run this request. This xml engines within this service group should be running.
- oc_gateway_group - valid connex gateway group name
- rv_service - Ecom Messaging service settings.
- rv_network - Ecom Messaging network settings.
- rv_daemon - Ecom Messaging daemon settings.
- ecom_type - Ecom Messaging type. (ie. ECOM_TYPES.ECOM_RV or ECOM_TYPES.ECOM_SPREAD). ECOM_TYPES.ECOM_RV will use Rendezvous for messaging, and ECOM_TYPES.ECOM_SPREAD will use spread for messaging (argument added in V80R1+)

**Returns:** Returns a 1 for success or LE 0 for a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** oc_send_hospital_request

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table hospital_table = null; String hospital_ref = "MyHospitalRef0001"; int hospital_id = 0; int hospital_version_num = 0; String gateway_group_name = ""; int gateway_group_id = -1; String gateway_instance_name = ""; String connex_engine_cluster_name = ""; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... try { hospital_table = ConnexUtility.retrieveHospitalRecords(gateway_group_id, hospital_id, hospital_ref); } catch (Exception e) { String final_error_message = "retrieveHospitalRecords failed : " + e.getMessage(); OConsole.print("\n" + final_error_message); throw new OException(final_error_message); } try { // Just looking for the single entry of this example, but there may be a need to cruise through records // if the retrieval is not filtered by a specific hospital id or ref. if (hospital_table.getNumRows() == 1) { hospital_id = hospital_table.getInt("oc_hospital_id", 1); hospital_version_num = hospital_table.getInt("version_num", 1); hospital_ref = hospital_table.getString("oc_hospital_ref", 1); connex_engine_cluster_name = hospital_table.getString("orien_service_group", 1); gateway_group_id = hospital_table.getInt("oc_adapter_id", 1); gateway_group_name = hospital_table.getString("oc_gateway_group", 1); // Get back the activity id which is the unique id of the record in the oc_activity_log table // that allows the retrieval of the message that was saved as part of the hospital entry. int activity_id = hospital_table.getInt("oc_log_activity_id", 1); // Specify the service,network and daemon, which detail the ability to connect to a spread // daemon to allow ECOM messaging as the Connex transport. This can communicate to a engine // cluster that is using the Grid Scheduler as the message broker. This only applies when // the connex engine cluster specified is ECOM-based. The function will default to utilize // the connection paramaters of the application if no values are set. String rv_service = ""; String rv_network = ""; String rv_daemon = ""; // Retrieve the message that was saved as part of this version of the hospital entry. // OC_ACT_DATA_STATE_ERROR = 4 int data_state = 4; String saved_message = ConnexUtility.getJobXml("", data_state, null, activity_id); OConsole.print("\nRetrieved Message = " + saved_message); if (saved_message != null && !saved_message.isEmpty()) { // Send the request to 'replay' the hospital entry. // The rv service, network and daemon fileds allow the send to a different ECOM-based engine // cluster than the one that can be found by name. // ECOM Type 2 = ECOM_RV, 3 = ECOM_SPREAD ConnexUtility.sendMsgHospitalRequest(hospital_id, hospital_version_num, hospital_ref, gateway_group_id, saved_message, connex_engine_cluster_name, gateway_group_name, rv_service, rv_network, rv_daemon, ECOM_TYPES.ECOM_SPREAD.toInt()); } else OConsole.print("\n sendMsgHospitalRequest : no message found for activity_id = " + activity_id + " and data state = " + data_state); } else OConsole.print("\n sendMsgHospitalRequest : No records to process"); } catch (Exception e) { OConsole.print("\n sendMsgHospitalRequest failed : " + e.getMessage()); } } }

### `sendMsgHospitalRequest`

```java
public static int sendMsgHospitalRequest(int hospital_id, int version_num, java.lang.String hospital_reference, int component_id, java.lang.String xml_string, java.lang.String service_group_name, java.lang.String oc_gateway_group, java.lang.String rv_service, java.lang.String rv_network, java.lang.String rv_daemon, int ecom_type, int recipient_id) throws OException
```

This function can be used to resend a failed job request from the hospital to the Connex Framework Prerequisites: OC must be configured and running on the network for a specific database and server combination. Security: Security Privilege Connex Run Hospital Msgs (26063) is required. GUI: Connex Message Hospital.

**Parameters**
- hospital_id - A valid hospital id. Must match an entry in the hospital.
- version_num - Version number of the hospital record with the specified id, to use when resending the request.
- hospital_reference - valid hospital reference for the specified hospital id and version number.
- component_id - A valid id of a component configured to run under the Connex framework.
- xml_string - XML request message to be be sent.
- service_group_name - Valid xml service group name of the Connex Xml engines which would run this request. This xml engines within this service group should be running.
- oc_gateway_group - valid connex gateway group name
- rv_service - Ecom Messaging service settings.
- rv_network - Ecom Messaging network settings.
- rv_daemon - Ecom Messaging daemon settings.
- ecom_type - Ecom Messaging type. (ie. ECOM_TYPES.ECOM_RV or ECOM_TYPES.ECOM_SPREAD). ECOM_TYPES.ECOM_RV will use Rendezvous for messaging, and ECOM_TYPES.ECOM_SPREAD will use spread for messaging (argument added in V80R1+)
- recipient_id - An integer value from the CX_HOSPITAL_RECIPIENT enumeration, which defines the id of the recipient type for hospital replayed messages. Default is a connex cluster.

**Returns:** Returns a 1 for success or LE 0 for a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** oc_send_hospital_request

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table hospital_table = null; String hospital_ref = "MyHospitalRef0001"; int hospital_id = 0; int hospital_version_num = 0; int recipient_id = CX_HOSPITAL_RECIPIENT.CX_HOSPITAL_RECIPIENT_CONNEX.toInt(); String gateway_group_name = ""; int gateway_group_id = -1; String connex_engine_cluster_name = ""; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... try { hospital_table = ConnexUtility.retrieveHospitalRecords(gateway_group_id, hospital_id, hospital_ref); } catch (Exception e) { String final_error_message = "retrieveHospitalRecords failed : " + e.getMessage(); OConsole.print("\n" + final_error_message); throw new OException(final_error_message); } try { // Just looking for the single entry of this example, but there may be a need to cruise through records // if the retrieval is not filtered by a specific hospital id or ref. if (hospital_table.getNumRows() == 1) { hospital_id = hospital_table.getInt("oc_hospital_id", 1); hospital_version_num = hospital_table.getInt("version_num", 1); hospital_ref = hospital_table.getString("oc_hospital_ref", 1); connex_engine_cluster_name = hospital_table.getString("orien_service_group", 1); gateway_group_id = hospital_table.getInt("oc_adapter_id", 1); gateway_group_name = hospital_table.getString("oc_gateway_group", 1); // Get back the activity id which is the unique id of the record in the oc_activity_log table // that allows the retrieval of the message that was saved as part of the hospital entry. int activity_id = hospital_table.getInt("oc_log_activity_id", 1); // Specify the service,network and daemon, which detail the ability to connect to a spread // daemon to allow ECOM messaging as the Connex transport. This can communicate to a engine // cluster that is using the Grid Scheduler as the message broker. This only applies when // the connex engine cluster specified is ECOM-based. The function will default to utilize // the connection paramaters of the application if no values are set. String rv_service = ""; String rv_network = ""; String rv_daemon = ""; // Retrieve the message that was saved as part of this version of the hospital entry. // OC_ACT_DATA_STATE_ERROR = 4 int data_state = 4; String saved_message = ConnexUtility.getJobXml("", data_state, null, activity_id); OConsole.print("\nRetrieved Message = " + saved_message); if (saved_message != null && !saved_message.isEmpty()) { // Send the request to 'replay' the hospital entry. // The rv service, network and daemon fileds allow the send to a different ECOM-based engine // cluster than the one that can be found by name. // ECOM Type 2 = ECOM_RV, 3 = ECOM_SPREAD ConnexUtility.sendMsgHospitalRequest(hospital_id, hospital_version_num, hospital_ref, gateway_group_id, saved_message, connex_engine_cluster_name, gateway_group_name, rv_service, rv_network, rv_daemon, ECOM_TYPES.ECOM_SPREAD.toInt(), recipient_id); } else OConsole.print("\n sendMsgHospitalRequest : no message found for activity_id = " + activity_id + " and data state = " + data_state); } else OConsole.print("\n sendMsgHospitalRequest : No records to process"); } catch (Exception e) { OConsole.print("\n sendMsgHospitalRequest failed : " + e.getMessage()); } } }

### `sendMsgHospitalRequest`

```java
public static int sendMsgHospitalRequest(int hospital_id, int version_num, java.lang.String hospital_reference, int component_id, java.lang.String xml_string, java.lang.String service_group_name, java.lang.String oc_gateway_group, java.lang.String rv_service, java.lang.String rv_network, java.lang.String rv_daemon, int ecom_type, int recipient_id, java.lang.String job_id) throws OException
```

This function can be used to resend a failed job request from the hospital to the Connex Framework Prerequisites: OC must be configured and running on the network for a specific database and server combination. Security: Security Privilege Connex Run Hospital Msgs (26063) is required. GUI: Connex Message Hospital.

**Parameters**
- hospital_id - A valid hospital id. Must match an entry in the hospital.
- version_num - Version number of the hospital record with the specified id, to use when resending the request.
- hospital_reference - valid hospital reference for the specified hospital id and version number.
- component_id - A valid id of a component configured to run under the Connex framework.
- xml_string - XML request message to be be sent.
- service_group_name - Valid xml service group name of the Connex Xml engines which would run this request. This xml engines within this service group should be running.
- oc_gateway_group - valid connex gateway group name
- rv_service - Ecom Messaging service settings.
- rv_network - Ecom Messaging network settings.
- rv_daemon - Ecom Messaging daemon settings.
- ecom_type - Ecom Messaging type. (ie. ECOM_TYPES.ECOM_RV or ECOM_TYPES.ECOM_SPREAD). ECOM_TYPES.ECOM_RV will use Rendezvous for messaging, and ECOM_TYPES.ECOM_SPREAD will use spread for messaging (argument added in V80R1+)
- recipient_id - An integer value from the CX_HOSPITAL_RECIPIENT enumeration, which defines the id of the recipient type for hospital replayed messages. Default is a connex cluster.
- job_id - A unique id given to the Connex request.

**Returns:** Returns a 1 for success or LE 0 for a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** oc_send_hospital_request

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table hospital_table = null; String hospital_ref = "MyHospitalRef0001"; String job_id = ""; int hospital_id = 0; int hospital_version_num = 0; int recipient_id = CX_HOSPITAL_RECIPIENT.CX_HOSPITAL_RECIPIENT_CONNEX.toInt(); String gateway_group_name = ""; int gateway_group_id = -1; String gateway_instance_name = ""; String connex_engine_cluster_name = ""; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... try { hospital_table = ConnexUtility.retrieveHospitalRecords(gateway_group_id, hospital_id, hospital_ref); } catch (Exception e) { String final_error_message = "retrieveHospitalRecords failed : " + e.getMessage(); OConsole.print("\n" + final_error_message); throw new OException(final_error_message); } try { // Just looking for the single entry of this example, but there may be a need to cruise through records // if the retrieval is not filtered by a specific hospital id or ref. if (hospital_table.getNumRows() == 1) { hospital_id = hospital_table.getInt("oc_hospital_id", 1); hospital_version_num = hospital_table.getInt("version_num", 1); hospital_ref = hospital_table.getString("oc_hospital_ref", 1); job_id = hospital_table.getString("job_id", 1); connex_engine_cluster_name = hospital_table.getString("orien_service_group", 1); gateway_group_id = hospital_table.getInt("oc_adapter_id", 1); gateway_group_name = hospital_table.getString("oc_gateway_group", 1); // Get back the activity id which is the unique id of the record in the oc_activity_log table // that allows the retrieval of the message that was saved as part of the hospital entry. int activity_id = hospital_table.getInt("oc_log_activity_id", 1); // Specify the service,network and daemon, which detail the ability to connect to a spread // daemon to allow ECOM messaging as the Connex transport. This can communicate to a engine // cluster that is using the Grid Scheduler as the message broker. This only applies when // the connex engine cluster specified is ECOM-based. The function will default to utilize // the connection paramaters of the application if no values are set. String rv_service = ""; String rv_network = ""; String rv_daemon = ""; // Retrieve the message that was saved as part of this version of the hospital entry. // OC_ACT_DATA_STATE_ERROR = 4 int data_state = 4; String saved_message = ConnexUtility.getJobXml("", data_state, null, activity_id); OConsole.print("\nRetrieved Message = " + saved_message); if (saved_message != null && !saved_message.isEmpty()) { // Send the request to 'replay' the hospital entry. // The rv service, network and daemon fileds allow the send to a different ECOM-based engine // cluster than the one that can be found by name. // ECOM Type 2 = ECOM_RV, 3 = ECOM_SPREAD ConnexUtility.sendMsgHospitalRequest(hospital_id, hospital_version_num, hospital_ref, gateway_group_id, saved_message, connex_engine_cluster_name, gateway_group_name, rv_service, rv_network, rv_daemon, ECOM_TYPES.ECOM_SPREAD.toInt(), recipient_id, job_id); } else OConsole.print("\n sendMsgHospitalRequest : no message found for activity_id = " + activity_id + " and data state = " + data_state); } else OConsole.print("\n sendMsgHospitalRequest : No records to process"); } catch (Exception e) { OConsole.print("\n sendMsgHospitalRequest failed : " + e.getMessage()); } } }

### `sendMsgHospitalRequest`

```java
public static int sendMsgHospitalRequest(int hospital_id, int version_num, java.lang.String hospital_reference, int component_id, java.lang.String xml_string, java.lang.String service_group_name, java.lang.String oc_gateway_group, java.lang.String rv_service, java.lang.String rv_network, java.lang.String rv_daemon, int ecom_type, int recipient_id, java.lang.String job_id, java.lang.String oc_gateway_inst_name) throws OException
```

This function can be used to resend a failed job request from the hospital to the Connex Framework Prerequisites: OC must be configured and running on the network for a specific database and server combination. Security: Security Privilege Connex Run Hospital Msgs (26063) is required. GUI: Connex Message Hospital.

**Parameters**
- hospital_id - A valid hospital id. Must match an entry in the hospital.
- version_num - Version number of the hospital record with the specified id, to use when resending the request.
- hospital_reference - valid hospital reference for the specified hospital id and version number.
- component_id - A valid id of a component configured to run under the Connex framework.
- xml_string - XML request message to be be sent.
- service_group_name - Valid xml service group name of the Connex Xml engines which would run this request. This xml engines within this service group should be running.
- oc_gateway_group - valid connex gateway group name
- rv_service - Ecom Messaging service settings.
- rv_network - Ecom Messaging network settings.
- rv_daemon - Ecom Messaging daemon settings.
- ecom_type - Ecom Messaging type. (ie. ECOM_TYPES.ECOM_RV or ECOM_TYPES.ECOM_SPREAD). ECOM_TYPES.ECOM_RV will use Rendezvous for messaging, and ECOM_TYPES.ECOM_SPREAD will use spread for messaging (argument added in V80R1+)
- recipient_id - An integer value from the CX_HOSPITAL_RECIPIENT enumeration, which defines the id of the recipient type for hospital replayed messages. Default is a connex cluster.
- job_id - A unique id given to the Connex request.
- oc_gateway_inst_name - The name of the Connex Gateway Instance that submitted the request to a Connex Engine Cluster. This will be displayed as the message source instance.

**Returns:** Returns a 1 for success or LE 0 for a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** oc_send_hospital_request

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table hospital_table = null; String hospital_ref = "MyHospitalRef0001"; String job_id = ""; int hospital_id = 0; int hospital_version_num = 0; int recipient_id = CX_HOSPITAL_RECIPIENT.CX_HOSPITAL_RECIPIENT_CONNEX.toInt(); String gateway_group_name = ""; int gateway_group_id = -1; String gateway_instance_name = ""; String connex_engine_cluster_name = ""; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... try { hospital_table = ConnexUtility.retrieveHospitalRecords(gateway_group_id, hospital_id, hospital_ref); } catch (Exception e) { String final_error_message = "retrieveHospitalRecords failed : " + e.getMessage(); OConsole.print("\n" + final_error_message); throw new OException(final_error_message); } try { // Just looking for the single entry of this example, but there may be a need to cruise through records // if the retrieval is not filtered by a specific hospital id or ref. if (hospital_table.getNumRows() == 1) { hospital_id = hospital_table.getInt("oc_hospital_id", 1); hospital_version_num = hospital_table.getInt("version_num", 1); hospital_ref = hospital_table.getString("oc_hospital_ref", 1); job_id = hospital_table.getString("job_id", 1); connex_engine_cluster_name = hospital_table.getString("orien_service_group", 1); gateway_group_id = hospital_table.getInt("oc_adapter_id", 1); gateway_group_name = hospital_table.getString("oc_gateway_group", 1); gateway_instance_name = hospital_table.getString("oc_gateway_inst_name", 1); // Get back the activity id which is the unique id of the record in the oc_activity_log table // that allows the retrieval of the message that was saved as part of the hospital entry. int activity_id = hospital_table.getInt("oc_log_activity_id", 1); // Specify the service,network and daemon, which detail the ability to connect to a spread // daemon to allow ECOM messaging as the Connex transport. This can communicate to a engine // cluster that is using the Grid Scheduler as the message broker. This only applies when // the connex engine cluster specified is ECOM-based. The function will default to utilize // the connection paramaters of the application if no values are set. String rv_service = ""; String rv_network = ""; String rv_daemon = ""; // Retrieve the message that was saved as part of this version of the hospital entry. // OC_ACT_DATA_STATE_ERROR = 4 int data_state = 4; String saved_message = ConnexUtility.getJobXml("", data_state, null, activity_id); OConsole.print("\nRetrieved Message = " + saved_message); if (saved_message != null && !saved_message.isEmpty()) { // Send the request to 'replay' the hospital entry. // The rv service, network and daemon fileds allow the send to a different ECOM-based engine // cluster than the one that can be found by name. // ECOM Type 2 = ECOM_RV, 3 = ECOM_SPREAD ConnexUtility.sendMsgHospitalRequest(hospital_id, hospital_version_num, hospital_ref, gateway_group_id, saved_message, connex_engine_cluster_name, gateway_group_name, rv_service, rv_network, rv_daemon, ECOM_TYPES.ECOM_SPREAD.toInt(), recipient_id, job_id, gateway_instance_name); } else OConsole.print("\n sendMsgHospitalRequest : no message found for activity_id = " + activity_id + " and data state = " + data_state); } else OConsole.print("\n sendMsgHospitalRequest : No records to process"); } catch (Exception e) { OConsole.print("\n sendMsgHospitalRequest failed : " + e.getMessage()); } } }

### `sendMsgHospitalRequest`

```java
public static int sendMsgHospitalRequest(int hospital_id, int version_num, java.lang.String hospital_reference, int component_id, java.lang.String xml_string, java.lang.String service_group_name, java.lang.String oc_gateway_group, java.lang.String rv_service, java.lang.String rv_network, java.lang.String rv_daemon, int ecom_type, int recipient_id, java.lang.String job_id, java.lang.String oc_gateway_inst_name, int message_priority) throws OException
```

This function can be used to resend a failed job request from the hospital to the Connex Framework Prerequisites: OC must be configured and running on the network for a specific database and server combination. Security: Security Privilege Connex Run Hospital Msgs (26063) is required. GUI: Connex Message Hospital.

**Parameters**
- hospital_id - A valid hospital id. Must match an entry in the hospital.
- version_num - Version number of the hospital record with the specified id, to use when resending the request.
- hospital_reference - valid hospital reference for the specified hospital id and version number.
- component_id - A valid id of a component configured to run under the Connex framework.
- xml_string - XML request message to be be sent.
- service_group_name - Valid xml service group name of the Connex Xml engines which would run this request. This xml engines within this service group should be running.
- oc_gateway_group - valid connex gateway group name
- rv_service - Ecom Messaging service settings.
- rv_network - Ecom Messaging network settings.
- rv_daemon - Ecom Messaging daemon settings.
- ecom_type - Ecom Messaging type. (ie. ECOM_TYPES.ECOM_RV or ECOM_TYPES.ECOM_SPREAD). ECOM_TYPES.ECOM_RV will use Rendezvous for messaging, and ECOM_TYPES.ECOM_SPREAD will use spread for messaging (argument added in V80R1+)
- recipient_id - An integer value from the CX_HOSPITAL_RECIPIENT enumeration, which defines the id of the recipient type for hospital replayed messages. Default is a connex cluster.
- job_id - A unique id given to the Connex request.
- oc_gateway_inst_name - The name of the Connex Gateway Instance that submitted the request to a Connex Engine Cluster. This will be displayed as the message source instance.
- message_priority - An integer value from the CX_MESSAGE_PRIORITY enumeration to be given to the hospital entry based on the priority of the specific message to be hospitalized. Default is normal priority.

**Returns:** Returns a 1 for success or LE 0 for a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** oc_send_hospital_request

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table hospital_table = null; String hospital_ref = "MyHospitalRef0001"; String job_id = ""; int hospital_id = 0; int hospital_version_num = 0; int recipient_id = CX_HOSPITAL_RECIPIENT.CX_HOSPITAL_RECIPIENT_CONNEX.toInt(); String gateway_group_name = ""; int gateway_group_id = -1; String gateway_instance_name = ""; String connex_engine_cluster_name = ""; int message_priority = 0; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... try { hospital_table = ConnexUtility.retrieveHospitalRecords(gateway_group_id, hospital_id, hospital_ref); } catch (Exception e) { String final_error_message = "retrieveHospitalRecords failed : " + e.getMessage(); OConsole.print("\n" + final_error_message); throw new OException(final_error_message); } try { // Just looking for the single entry of this example, but there may be a need to cruise through records // if the retrieval is not filtered by a specific hospital id or ref. if (hospital_table.getNumRows() == 1) { hospital_id = hospital_table.getInt("oc_hospital_id", 1); hospital_version_num = hospital_table.getInt("version_num", 1); hospital_ref = hospital_table.getString("oc_hospital_ref", 1); job_id = hospital_table.getString("job_id", 1); connex_engine_cluster_name = hospital_table.getString("orien_service_group", 1); // Message priority can be changed on the subsequent send. message_priority = hospital_table.getInt("oc_message_priority", 1); gateway_group_id = hospital_table.getInt("oc_adapter_id", 1); gateway_group_name = hospital_table.getString("oc_gateway_group", 1); gateway_instance_name = hospital_table.getString("oc_gateway_inst_name", 1); // Get back the activity id which is the unique id of the record in the oc_activity_log table // that allows the retrieval of the message that was saved as part of the hospital entry. int activity_id = hospital_table.getInt("oc_log_activity_id", 1); // Specify the service,network and daemon, which detail the ability to connect to a spread // daemon to allow ECOM messaging as the Connex transport. This can communicate to a engine // cluster that is using the Grid Scheduler as the message broker. This only applies when // the connex engine cluster specified is ECOM-based. The function will default to utilize // the connection paramaters of the application if no values are set. String rv_service = ""; String rv_network = ""; String rv_daemon = ""; // Retrieve the message that was saved as part of this version of the hospital entry. // OC_ACT_DATA_STATE_ERROR = 4 int data_state = 4; String saved_message = ConnexUtility.getJobXml("", data_state, null, activity_id); OConsole.print("\nRetrieved Message = " + saved_message); if (saved_message != null && !saved_message.isEmpty()) { // Send the request to 'replay' the hospital entry. // The rv service, network and daemon fileds allow the send to a different ECOM-based engine // cluster than the one that can be found by name. // ECOM Type 2 = ECOM_RV, 3 = ECOM_SPREAD ConnexUtility.sendMsgHospitalRequest(hospital_id, hospital_version_num, hospital_ref, gateway_group_id, saved_message, connex_engine_cluster_name, gateway_group_name, rv_service, rv_network, rv_daemon, ECOM_TYPES.ECOM_SPREAD.toInt(), recipient_id, job_id, gateway_instance_name, message_priority); } else OConsole.print("\n sendMsgHospitalRequest : no message found for activity_id = " + activity_id + " and data state = " + data_state); } else OConsole.print("\n sendMsgHospitalRequest : No records to process"); } catch (Exception e) { OConsole.print("\n sendMsgHospitalRequest failed : " + e.getMessage()); } } }

### `messageHospital`

```java
public static void messageHospital() throws OException
```

Allows for the override of the Hospital Enabled flag that is configured as part of an OC method. This flag dictates whether a failing message will be saved in the Message Hospital portion of the Connex framework. This function can only be used in a OC pre-process gear that executes before an OC Method Gear. Context: OC pre-process or method gear. GUI: Connex Message Hospital

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_MessageHospital

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String method_name = ""; // Make sure that all trade messages are saved to the Message Hospital. if (Str.iEqual(method_name, "tradeProcess") == 1){ ConnexUtilityBase.messageHospital(); //default is 1 (on) } else { ConnexUtilityBase.messageHospital(0); } } }

### `messageHospital`

```java
public static void messageHospital(int on_off) throws OException
```

Allows for the override of the Hospital Enabled flag that is configured as part of an OC method. This flag dictates whether a failing message will be saved in the Message Hospital portion of the Connex framework. This function can only be used in a OC pre-process gear that executes before an OC Method Gear. Context: OC pre-process or method gear. GUI: Connex Message Hospital

**Parameters**
- on_off - int , integer argument specifies whether a message that fails processing is to be captured by the message functionality of Connex. The default is 1=on. 0=off.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_MessageHospital

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String method_name = ""; // Make sure that all trade messages are saved to the Message Hospital. if (Str.iEqual(method_name, "tradeProcess") == 1){ ConnexUtilityBase.messageHospital(1); } else { ConnexUtilityBase.messageHospital(0); } } }

### `isMessageHospitalEnabled`

```java
public static int isMessageHospitalEnabled() throws OException
```

No description documented.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** get_msg_hospital_enabled_flag

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = ConnexUtilityBase.isMessageHospitalEnabled(); if (retval == 1){ OConsole.oprint("Message hospital is enabled.\n"); } else { OConsole.oprint("Message hospital is disabled.\n"); } } }

### `getComponentIdForName`

```java
public static int getComponentIdForName(java.lang.String oc_component_name) throws OException
```

Retrieves a component ID for a name. Function Not Supported. This is an Openlink internal function and should not be used by scripters.

**Parameters**
- oc_component_name - char

**Returns:** An integer corresponding to the Connex ID name.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_GetComponentIdForName

**Example:** Function Not Supported. This is an Openlink internal function and should not be used by scripters.

### `getComponentListAsTable`

```java
public static Table getComponentListAsTable() throws OException
```

For use in Connex: Returns a table containing a list of components. Function Not Supported. This is an Openlink internal function and should not be used by scripters.

**Returns:** A table

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_GetComponentListAsTable

**Example:** Function Not Supported. This is an Openlink internal function and should not be used by scripters.

### `sendJobStatus`

```java
public static int sendJobStatus(java.lang.String pszStatusMessage) throws OException
```

Publishes status messages from Connex plug-ins. None

**Parameters**
- pszStatusMessage - string , Message to be published for a specific job.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if message is successfully published, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE otherwise.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_SendJobStatus

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ConnexUtilityBase.sendJobStatus("From Script: Retrieving trade information."); } }

### `startService`

```java
public static int startService(java.lang.String service_name) throws OException
```

Starts the specified Connex service group or engine. GUI: Available in Service Manager, Open Connect tab.

**Parameters**
- service_name - name of the service to be started.

**Returns:** Returns 1 for sucess; 0 for failure.

**Throws**
- OException

**AvsFunction:** OC_StartService

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int rc; rc = ConnexUtilityBase.startService("Default"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Default service group has started"); } else { OConsole.oprint("Unable to start Default service group"); } rc = ConnexUtilityBase.restartService("Default"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Service group Default has restarted"); } else { OConsole.oprint("Unable to restart service group Default"); } rc = ConnexUtilityBase.stopService("Default"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Service group Default has stopped"); } else { OConsole.oprint("Unable to stop service group Default"); } } }

### `startService`

```java
public static int startService(java.lang.String service_name, java.lang.String engine_name) throws OException
```

Starts the specified Connex service group or engine. GUI: Available in Service Manager, Open Connect tab.

**Parameters**
- service_name - name of the service to be started.
- engine_name -

**Returns:** Returns 1 for sucess; 0 for failure.

**Throws**
- OException

**AvsFunction:** OC_StartService

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int rc; rc = ConnexUtilityBase.startService("Default", "*"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Default service group has started"); } else { OConsole.oprint("Unable to start Default service group"); } rc = ConnexUtilityBase.restartService("Default", "*"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Service group Default has restarted"); } else { OConsole.oprint("Unable to restart service group Default"); } rc = ConnexUtilityBase.stopService("Default", "*"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Service group Default has stopped"); } else { OConsole.oprint("Unable to stop service group Default"); } } }

### `stopService`

```java
public static int stopService(java.lang.String service_name) throws OException
```

Stops the specified Connex service group or engine. GUI: Available in Service Manager, Open Connect tab.

**Parameters**
- service_name - name of the service to be stopped.

**Returns:** Returns 1 for sucess; 0 for failure.

**Throws**
- OException

**AvsFunction:** OC_StopService

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int rc; rc = ConnexUtilityBase.startService("Default"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Default service group has started"); } else { OConsole.oprint("Unable to start Default service group"); } rc = ConnexUtilityBase.restartService("Default"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Service group Default has restarted"); } else { OConsole.oprint("Unable to restart service group Default"); } rc = ConnexUtilityBase.stopService("Default"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Service group Default has stopped"); } else { OConsole.oprint("Unable to stop service group Default"); } } }

### `stopService`

```java
public static int stopService(java.lang.String service_name, java.lang.String engine_name) throws OException
```

Stops the specified Connex service group or engine. GUI: Available in Service Manager, Open Connect tab.

**Parameters**
- service_name - name of the service to be stopped.
- engine_name -

**Returns:** Returns 1 for sucess; 0 for failure.

**Throws**
- OException

**AvsFunction:** OC_StopService

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int rc; rc = ConnexUtilityBase.startService("Default", "*"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Default service group has started"); } else { OConsole.oprint("Unable to start Default service group"); } rc = ConnexUtilityBase.restartService("Default", "*"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Service group Default has restarted"); } else { OConsole.oprint("Unable to restart service group Default"); } rc = ConnexUtilityBase.stopService("Default", "*"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Service group Default has stopped"); } else { OConsole.oprint("Unable to stop service group Default"); } } }

### `restartService`

```java
public static int restartService(java.lang.String service_name) throws OException
```

Restarts the specified Connex service group or engine. GUI: Available in Service Manager, Open Connect tab.

**Parameters**
- service_name - name of the service to be restarted.

**Returns:** Returns 1 for sucess; 0 for failure.

**Throws**
- OException

**AvsFunction:** OC_RestartService

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int rc; rc = ConnexUtilityBase.startService("Default"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Default service group has started"); } else { OConsole.oprint("Unable to start Default service group"); } rc = ConnexUtilityBase.restartService("Default"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Service group Default has restarted"); } else { OConsole.oprint("Unable to restart service group Default"); } rc = ConnexUtilityBase.stopService("Default"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Service group Default has stopped"); } else { OConsole.oprint("Unable to stop service group Default"); } } }

### `restartService`

```java
public static int restartService(java.lang.String service_name, java.lang.String engine_name) throws OException
```

Restarts the specified Connex service group or engine. GUI: Available in Service Manager, Open Connect tab.

**Parameters**
- service_name - name of the service to be restarted.
- engine_name -

**Returns:** Returns 1 for sucess; 0 for failure.

**Throws**
- OException

**AvsFunction:** OC_RestartService

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int rc; rc = ConnexUtilityBase.startService("Default", "*"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Default service group has started"); } else { OConsole.oprint("Unable to start Default service group"); } rc = ConnexUtilityBase.restartService("Default", "*"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Service group Default has restarted"); } else { OConsole.oprint("Unable to restart service group Default"); } rc = ConnexUtilityBase.stopService("Default", "*"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Service group Default has stopped"); } else { OConsole.oprint("Unable to stop service group Default"); } } }

### `startGateway`

```java
public static int startGateway(java.lang.String gateway_name) throws OException
```

Starts an Connex Gateway, or (optionally) a particular instance of the gateway group. Security: Users Must be licensed for Connex to use this Function. GUI: Services Manager, Connex Services tab

**Parameters**
- gateway_name - the Connex gateway

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED for success, and OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE for failure

**Throws**
- OException

**AvsFunction:** OC_StartGateway

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int rc; rc = ConnexUtilityBase.startGateway("SwiftGateway"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } rc = ConnexUtilityBase.restartGateway("SwiftGateway"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } rc = ConnexUtilityBase.stopGateway("SwiftGateway"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }

### `startGateway`

```java
public static int startGateway(java.lang.String gateway_name, java.lang.String instance_name) throws OException
```

Starts an Connex Gateway, or (optionally) a particular instance of the gateway group. Security: Users Must be licensed for Connex to use this Function. GUI: Services Manager, Connex Services tab

**Parameters**
- gateway_name - the Connex gateway
- instance_name -

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED for success, and OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE for failure

**Throws**
- OException

**AvsFunction:** OC_StartGateway

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int rc; rc = ConnexUtilityBase.startGateway("SwiftGateway", "SwiftGateway_1"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } rc = ConnexUtilityBase.restartGateway("SwiftGateway", "SwiftGateway_1"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } rc = ConnexUtilityBase.stopGateway("SwiftGateway", "SwiftGateway_1"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }

### `stopGateway`

```java
public static int stopGateway(java.lang.String gateway_name) throws OException
```

No description documented.

**Parameters**
- gateway_name -

**Throws**
- OException

**AvsFunction:** OC_StopGateway

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int rc; rc = ConnexUtilityBase.startGateway("SwiftGateway"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } rc = ConnexUtilityBase.restartGateway("SwiftGateway"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } rc = ConnexUtilityBase.stopGateway("SwiftGateway"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }

### `stopGateway`

```java
public static int stopGateway(java.lang.String gateway_name, java.lang.String instance_name) throws OException
```

No description documented.

**Parameters**
- gateway_name -
- instance_name -

**Throws**
- OException

**AvsFunction:** OC_StopGateway

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int rc; rc = ConnexUtilityBase.startGateway("SwiftGateway", "SwiftGateway_1"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } rc = ConnexUtilityBase.restartGateway("SwiftGateway", "SwiftGateway_1"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } rc = ConnexUtilityBase.stopGateway("SwiftGateway", "SwiftGateway_1"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }

### `restartGateway`

```java
public static int restartGateway(java.lang.String gateway_name) throws OException
```

No description documented.

**Parameters**
- gateway_name -

**Throws**
- OException

**AvsFunction:** OC_RestartGateway

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int rc; rc = ConnexUtilityBase.startGateway("SwiftGateway"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } rc = ConnexUtilityBase.restartGateway("SwiftGateway"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } rc = ConnexUtilityBase.stopGateway("SwiftGateway"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }

### `restartGateway`

```java
public static int restartGateway(java.lang.String gateway_name, java.lang.String instance_name) throws OException
```

No description documented.

**Parameters**
- gateway_name -
- instance_name -

**Throws**
- OException

**AvsFunction:** OC_RestartGateway

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int rc; rc = ConnexUtilityBase.startGateway("SwiftGateway", "SwiftGateway_1"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } rc = ConnexUtilityBase.restartGateway("SwiftGateway", "SwiftGateway_1"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } rc = ConnexUtilityBase.stopGateway("SwiftGateway", "SwiftGateway_1"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }

### `getStatus`

```java
public static Table getStatus(java.lang.String service_name) throws OException
```

Returns the status of the specified Connex service group or engine. GUI: Available in Service Manager, Open Connect tab.

**Parameters**
- service_name - name of the service to be queried.

**Returns:** Returns populated table for sucess; empty table for failure.

**Throws**
- OException

**AvsFunction:** OC_GetStatus

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t = ConnexUtilityBase.getStatus("Default"); t.viewTable(); } }

### `getStatus`

```java
public static Table getStatus(java.lang.String service_name, java.lang.String engine_name) throws OException
```

Returns the status of the specified Connex service group or engine. GUI: Available in Service Manager, Open Connect tab.

**Parameters**
- service_name - name of the service to be queried.
- engine_name -

**Returns:** Returns populated table for sucess; empty table for failure.

**Throws**
- OException

**AvsFunction:** OC_GetStatus

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t = ConnexUtilityBase.getStatus("Default", "*"); t.viewTable(); } }

### `getStatus`

```java
public static Table getStatus(java.lang.String service_name, java.lang.String engine_name, int timeout) throws OException
```

Returns the status of the specified Connex service group or engine. GUI: Available in Service Manager, Open Connect tab.

**Parameters**
- service_name - name of the service to be queried.
- engine_name -
- timeout -

**Returns:** Returns populated table for sucess; empty table for failure.

**Throws**
- OException

**AvsFunction:** OC_GetStatus

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t = ConnexUtilityBase.getStatus("Default", "*", 5); t.viewTable(); } }

### `getStatusAll`

```java
public static Table getStatusAll() throws OException
```

Returns the status of all of the Connex service groups. GUI: Available in Service Manager, Open Connect tab.

**Returns:** Returns populated table for sucess; empty table for failure.

**Throws**
- OException

**AvsFunction:** OC_GetStatusAll

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t = ConnexUtilityBase.getStatusAll(); t.viewTable(); } }

### `getStatusAll`

```java
public static Table getStatusAll(int timeout) throws OException
```

Returns the status of all of the Connex service groups. GUI: Available in Service Manager, Open Connect tab.

**Parameters**
- timeout -

**Returns:** Returns populated table for sucess; empty table for failure.

**Throws**
- OException

**AvsFunction:** OC_GetStatusAll

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t = ConnexUtilityBase.getStatusAll(5); t.viewTable(); } }

### `pingRunSite`

```java
public static int pingRunSite(java.lang.String runsite_name, int timeout) throws OException
```

Pings the specified runsite, and returns an integer flag indicating if the runsite is active. GUI: Available in Service Manager, Run Site tab.

**Parameters**
- runsite_name - name of the runsite to be checked.
- timeout - int , time period in seconds to wait for a response from the runsite. If no response is received in this time, the site is assumed to be inactive.

**Returns:** 1 if runsite is running; 0 if not running

**Throws**
- OException

**AvsFunction:** OC_PingRunSite

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int rc; rc = ConnexUtilityBase.pingRunSite("jsmith PC1024", 5); if (rc != 0) { OConsole.oprint("Runsite is active"); } else { OConsole.oprint("Runsite is not active"); } } }

### `getExecutionLog`

```java
public static Table getExecutionLog(java.lang.String service_name, int start_date, int end_date) throws OException
```

Returns a table containing log records for the specified service group, for the date range specified by start_date and end_date.

**Parameters**
- service_name - name of Open Connect service group as shown in the Services Manager.
- start_date - first day of interest for log records.
- end_date - last day of interest for log records.

**Returns:** Returns a populated table containing log records for sucess; an empty table for failure.

**Throws**
- OException

**AvsFunction:** OC_GetExecutionLog

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start, end; Table t; start = OCalendar.convertYYYYMMDDToJd("20040101"); end = OCalendar.convertYYYYMMDDToJd("20040131"); t = ConnexUtilityBase.getExecutionLog("Default", start, end); t.viewTable(); } }

### `getExecutionData`

```java
public static java.lang.String getExecutionData(int rowId) throws OException
```

No description documented.

**Parameters**
- rowId -

**Throws**
- OException

**AvsFunction:** OC_GetExecutionData

**Example:** This is an Openlink internal function and should not be used by scripters.

### `exportGateway`

```java
public static int exportGateway(int pm_id, Table export_table) throws OException
```

No description documented.

**Parameters**
- pm_id - Process Manager Definition id for the gateway.
- export_table - Process Manager Definition name for the gateway.

**Throws**
- OException

**AvsFunction:** OC_ExportGateway_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table export_table; export_table = Table.tableNew(); ConnexUtilityBase.exportGateway(20062, export_table); export_table.viewTable(); export_table.destroy(); } }

### `exportGateway`

```java
public static int exportGateway(int pm_id, Table export_table, java.lang.String pm_name) throws OException
```

No description documented.

**Parameters**
- pm_id - Process Manager Definition id for the gateway.
- export_table - Process Manager Definition name for the gateway.
- pm_name - Valid output table to hold Gateway definition and properties.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ExportGateway_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table export_table; String pm_name = "process_manager"; export_table = Table.tableNew(); ConnexUtilityBase.exportGateway(20062, export_table, pm_name); export_table.viewTable(); export_table.destroy(); } }

### `exportGatewayToFile`

```java
public static int exportGatewayToFile(int pm_id, java.lang.String csv_filename_plus_path) throws OException
```

No description documented.

**Parameters**
- pm_id - Process Manager Definition id for the gateway.
- csv_filename_plus_path - Path and name of the csv export file.

**Throws**
- OException

**AvsFunction:** OC_ExportGatewayToFile_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String pm_name = "process_manager"; ConnexUtilityBase.exportGatewayToFile(20062, "C:\\csv_exports\\ex1.csv"); } }

### `exportGatewayToFile`

```java
public static int exportGatewayToFile(int pm_id, java.lang.String csv_filename_plus_path, java.lang.String pm_name) throws OException
```

No description documented.

**Parameters**
- pm_id - Process Manager Definition id for the gateway.
- csv_filename_plus_path - Path and name of the csv export file.
- pm_name - Process Manager Definition name for the gateway.

**Throws**
- OException

**AvsFunction:** OC_ExportGatewayToFile_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String pm_name = "process_manager"; ConnexUtilityBase.exportGatewayToFile(20062, "C:\\csv_exports\\ex1.csv", pm_name); } }

### `exportGatewayToFile`

```java
public static int exportGatewayToFile(int pm_id, java.lang.String csv_filename_plus_path, java.lang.String pm_name, int properties_only) throws OException
```

No description documented.

**Parameters**
- pm_id - Process Manager Definition id for the gateway.
- csv_filename_plus_path - Path and name of the csv export file.
- pm_name - Process Manager Definition name for the gateway.
- properties_only - Flag specifies if only properties should be exported. 1 for both gateway definition and properties, 0 otherwise.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ExportGatewayToFile_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String pm_name = "process_manager"; ConnexUtilityBase.exportGatewayToFile(20062, "C:\\csv_exports\\ex1.csv", pm_name, 0); } }

### `deleteHospitalRecord`

```java
public static int deleteHospitalRecord(int oc_hospital_id, java.lang.String oc_hospital_ref) throws OException
```

Delete the specified hospital entry from the message hospital. If oc_hospital_id is bigger than 0 then it is used to identified the enrty otherwise oc_hospital_ref is used. The oc_hospital_sub_ref and oc_adapter_id can be used to make the lookup criteria more specific.

**Parameters**
- oc_hospital_id -
- oc_hospital_ref -

**Throws**
- OException

**AvsFunction:** OC_DeleteHospitalRecord

**Example:** import com.olf.openjvs.*; public class OC_MsgHospDischarge implements IScript { public void execute(IContainerContext context) throws OException { XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Delete the hospital entry try { ConnexUtilityBase.deleteHospitalRecord(-1, "test7_reqId", "test7_methId", 20077, err_xstring); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw new OException(ex.getMessage()); } } }

### `deleteHospitalRecord`

```java
public static int deleteHospitalRecord(int oc_hospital_id, java.lang.String oc_hospital_ref, java.lang.String oc_hospital_sub_ref) throws OException
```

Delete the specified hospital entry from the message hospital. If oc_hospital_id is bigger than 0 then it is used to identified the enrty otherwise oc_hospital_ref is used. The oc_hospital_sub_ref and oc_adapter_id can be used to make the lookup criteria more specific.

**Parameters**
- oc_hospital_id -
- oc_hospital_ref -
- oc_hospital_sub_ref -

**Throws**
- OException

**AvsFunction:** OC_DeleteHospitalRecord

**Example:** import com.olf.openjvs.*; public class OC_MsgHospDischarge implements IScript { public void execute(IContainerContext context) throws OException { XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Delete the hospital entry try { ConnexUtilityBase.deleteHospitalRecord(-1, "test7_reqId", "test7_methId", 20077, err_xstring); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw new OException(ex.getMessage()); } } }

### `deleteHospitalRecord`

```java
public static int deleteHospitalRecord(int oc_hospital_id, java.lang.String oc_hospital_ref, java.lang.String oc_hospital_sub_ref, int oc_adapter_id) throws OException
```

Delete the specified hospital entry from the message hospital. If oc_hospital_id is bigger than 0 then it is used to identified the enrty otherwise oc_hospital_ref is used. The oc_hospital_sub_ref and oc_adapter_id can be used to make the lookup criteria more specific.

**Parameters**
- oc_hospital_id -
- oc_hospital_ref -
- oc_hospital_sub_ref -
- oc_adapter_id -

**Throws**
- OException

**AvsFunction:** OC_DeleteHospitalRecord

**Example:** import com.olf.openjvs.*; public class OC_MsgHospDischarge implements IScript { public void execute(IContainerContext context) throws OException { XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Delete the hospital entry try { ConnexUtilityBase.deleteHospitalRecord(-1, "test7_reqId", "test7_methId", 20077, err_xstring); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw new OException(ex.getMessage()); } } }

### `deleteHospitalRecord`

```java
public static int deleteHospitalRecord(int oc_hospital_id, java.lang.String oc_hospital_ref, java.lang.String oc_hospital_sub_ref, int oc_adapter_id, XString err_xstring) throws OException
```

Delete the specified hospital entry from the message hospital. If oc_hospital_id is bigger than 0 then it is used to identified the enrty otherwise oc_hospital_ref is used. The oc_hospital_sub_ref and oc_adapter_id can be used to make the lookup criteria more specific.

**Parameters**
- oc_hospital_id -
- oc_hospital_ref -
- oc_hospital_sub_ref -
- oc_adapter_id -
- err_xstring -

**Throws**
- OException

**AvsFunction:** OC_DeleteHospitalRecord

**Example:** import com.olf.openjvs.*; public class OC_MsgHospDischarge implements IScript { public void execute(IContainerContext context) throws OException { XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Delete the hospital entry try { ConnexUtilityBase.deleteHospitalRecord(-1, "test7_reqId", "test7_methId", 20077, err_xstring); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw new OException(ex.getMessage()); } } }

### `retrieveHospitalRecords`

```java
public static Table retrieveHospitalRecords(int oc_adapter_id) throws OException
```

No description documented.

**Parameters**
- oc_adapter_id -

**Throws**
- OException

**AvsFunction:** oc_retrieve_hospital_records_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int oc_adaptor_id; oc_adaptor_id = -2; Table hospital_records = null; // The query for hospital records allows the following retrievals: // 1 - oc adapter id is >= -1, select where gateway_group is matched // 2 - oc adapter id < -1, select all records hospital_records = ConnexUtilityBase.retrieveHospitalRecords(oc_adaptor_id); } }

### `retrieveHospitalRecords`

```java
public static Table retrieveHospitalRecords(int oc_adapter_id, int oc_hospital_id) throws OException
```

No description documented.

**Parameters**
- oc_adapter_id -
- oc_hospital_id -

**Throws**
- OException

**AvsFunction:** oc_retrieve_hospital_records_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int oc_adaptor_id, oc_hospital_id; oc_adaptor_id = -2; oc_hospital_id = 0; Table hospital_records = null; // The query for hospital records allows the following retrievals: // 1 - hospital_id > 0, select where hospital id and oc adapter id are matched // 2 - hospital id <= 0, oc adapter id is >= -1, select where gateway_group is matched // 3 - hospital id <= 0, oc adapter id < -1, select all records hospital_records = ConnexUtilityBase.retrieveHospitalRecords(oc_adaptor_id, oc_hospital_id); } }

### `retrieveHospitalRecords`

```java
public static Table retrieveHospitalRecords(int oc_adapter_id, int oc_hospital_id, java.lang.String oc_hospital_ref) throws OException
```

No description documented.

**Parameters**
- oc_adapter_id -
- oc_hospital_id -
- oc_hospital_ref -

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** oc_retrieve_hospital_records_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int oc_adaptor_id, oc_hospital_id; String oc_hospital_ref; oc_adaptor_id = -2; oc_hospital_id = 0; oc_hospital_ref = ""; Table hospital_records = null; // The query for hospital records allows the following retrievals: // 1 - hospital_id > 0, select where hospital id and oc adapter id are matched // 2 - hospital id <= 0, hospital reference is not empty, select where hospital ref and oc adapter id (or gateway group id) are matched // 3 - hospital id <= 0, hospital reference is empty, oc adapter id is >= -1, select where gateway_group is matched // 4 - hospital id <= 0, hospital reference is empty, oc adapter id < -1, select all records hospital_records = ConnexUtilityBase.retrieveHospitalRecords(oc_adaptor_id, oc_hospital_id, oc_hospital_ref); } }

### `addHospitalRecord`

```java
public static int addHospitalRecord(java.lang.String oc_hospital_ref, int error_code, java.lang.String error_message, java.lang.String job_id, java.lang.String xml_service_group_name, java.lang.String oc_runsite_name, int recipient_id, java.lang.String message, java.lang.String oc_gateway_group) throws OException
```

No description documented.

**Throws**
- OException

### `addHospitalRecord`

```java
public static int addHospitalRecord(java.lang.String oc_hospital_ref, int error_code, java.lang.String error_message, java.lang.String job_id, java.lang.String xml_service_group_name, java.lang.String oc_runsite_name, int recipient_id, java.lang.String message, java.lang.String oc_gateway_group, int oc_hospital_id) throws OException
```

No description documented.

**Throws**
- OException

### `addHospitalRecord`

```java
public static int addHospitalRecord(java.lang.String oc_hospital_ref, int error_code, java.lang.String error_message, java.lang.String job_id, java.lang.String xml_service_group_name, java.lang.String oc_runsite_name, int recipient_id, java.lang.String message, java.lang.String oc_gateway_group, int oc_hospital_id, int oc_adapter_id) throws OException
```

No description documented.

**Parameters**
- oc_hospital_ref - A string reference value for the hospital entry. Set to the Request ID from a request.
- error_code - An integer that represents the code of the error.
- error_message - A string that provides the error message.
- job_id - A unique id given to the Connex request.
- xml_service_group_name - The name of the Connex Engine Cluster that processed the request.
- oc_runsite_name - The name of the Server Node that hosted the Connex Engine of the specific cluster, that processed the request.
- recipient_id - An integer value from the CX_HOSPITAL_RECIPIENT enumeration, which defines the id of the recipient type for hospital replayed messages. Default is a connex cluster.
- message - The actual message to be hospitalized, that was received as part of the Connex request.
- oc_gateway_group - The name of the Connex Gateway Group that submitted the request to a Connex Engine Cluster. This will be displayed as the message source group.
- oc_hospital_id - The unique id for an existing hospital record for an update or 0 for a new entry.
- oc_adapter_id - The id of the process manager definition of a Gateway. This will be displayed as the message source.

**Throws**
- OException

**AvsFunction:** oc_add_hospital_record_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Create a hospital reference and a sub reference. These will be utilized to lookup a hospital record // when the hospital id specified is NOT valid (<= 0), hence the need for uniqueness across these two fields. // The non-utilization of the sub refernce for lookup can be specified by setting an environment variable // CX_MATCH_HOSP_RECORDS_WITHOUT_SUB_REF is set to 'FALSE'. Both are limited to 255 characters. If the // hospital id is greater than 0, then the hospital id will be utilized for lookup. The version number will be // calculated as the next version if the hospital record is found. Both the hospitalRef and jobId cannot be // empty. Recommendation is to set these to the same value unless there is a need to have a different job id // and then hence a custom way to query and provide the hospital id for lookup. String hospital_ref = "MyHospitalRef000001"; String job_id = hospital_ref; // String hospital_sub_ref = ""; This is defaulted to an empty value for this overloaded version of the function. int hospital_id = 0; // int hospital_version_num = 0; Defaulted to 0 for this overloaded version of the function. // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... // Set a message as XML (only this is supported by this API). // The XML Version element must be present in order to view in the hospital. String message = "<?xml version=\"1.0\" standalone=\"no\"?>" + "<SOAP:Envelope xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xsi:schemaLocation=\"urn:schemas-xmlsoap-org-soap.v1 SOAPRequest.xsd\" xmlns:SOAP=\"urn:schemas-xmlsoap-org-soap.v1\">" + "<SOAP:Body>" + "<ocrq:request xmlns:ocrq='urn:ocr-request'>" + "<si:sourceInfo xmlns:si='urn:or-sourceInfo'>" + "<si:reqId>" + hospital_ref + "</si:reqId>" + "<si:reqTag>"+ hospital_ref + "</si:reqTag>" + "<usr:user xmlns:usr='urn:or-user'>" + "<usr:id>administrator</usr:id>" + "<usr:password>****</usr:password>" + "</usr:user>" + "</si:sourceInfo>" + "<me:methods xmlns:me='urn:or-methods'>" + "<meth:method xmlns:meth='urn:or-method'>" + "<meth:id>" + hospital_ref + "</meth:id>" + "<meth:tag>" + hospital_ref + "</meth:tag>" + "<meth:name>tradeProcess</meth:name>" + "<arg:arguments xmlns:arg='urn:or-arguments'>" + "<dt:dataTypes xmlns:dt='urn:or-dataTypes'>" + "<tb:tradeBuilder xmlns:tb='urn:or-tradeBuilder'>" + "<tb:templateReference>Template 1</tb:templateReference>" + "<tb:tradeField> " + "<tb:name>Int Bunit</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>APOLLO SECURITIES - BU</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Ext Bunit</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>SHELL ENERGY NA - BU</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Rate</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>0.07</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Notnl</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>10000</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Tran Status</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>New</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Reference</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>Connex Test Trade</tb:value>" + "</tb:tradeField>" + "</tb:tradeBuilder>" + "</dt:dataTypes>" + "</arg:arguments>" + "</meth:method>" + "</me:methods>" + "</ocrq:request>" + "</SOAP:Body>" + "</SOAP:Envelope>"; // Specify the name of a configured engine cluster to avoid a failure if the recipient id is a Connex Engine cluster = 1. // Recipient values are provided by the CX_HOSPITAL_RECIPIENT enumeration. Only the 'Connex' recipient will show // in the message Hospital GUI. int recipient_id = CX_HOSPITAL_RECIPIENT.CX_HOSPITAL_RECIPIENT_CONNEX.toInt(); // Connex = 1 // Setting an empty or null 'connex_engine_cluster_name', will default to a Grid Scheduler brokered Connex engine cluster, // which will then be provided with 'Possible Resend Destinations' (you may have to unhide this column) of this cluster type. // Note that only running clusters will be shown in the list. String connex_engine_cluster_name = "ECOMEngineCluster"; // or "JMSEngineCluster" // The priority value is dictated by the engine cluster name specified, that is // for a JMS-based transport engine cluster, the priority can be any value from the CX_MESSAGE_PRIORITY enumeration. // If the transport is ecom-based, the priority can be any value from the CX_ECOM_MESSAGE_PRIORITY enumeration. If the // priority specified is '-1' then the function will look to determine the priority as 'Normal' as required by the // specific transport. If no cluster name is specified, then the priority will default with CX_ECOM_MESSAGE_PRIORITY_NORMAL. // If the recipient is other than Connex, then the value will default to 'Normal' of the JMS based transport. // The following is not checked for validity, with the recommendation that it should be a server name of an existing // server that is being utilized with the above specified engine cluster. String server_node_name = "ServerNode0001"; // Setting an error. // errCode can be any number as the actual determination of a successful entry is a null or empty errorMsg. // If an entry in the hospital for the specified hospitalRef is not found and the errorMsg is empty, then // the function will return without adding an entry, e.g. there was nothing to hospitalize. // If an entry in the hospital for the specified hospitalRef is not found and the errorMsg is NOT empty, // then a new versioned entry will be made to the hospital. // If an entry in the hospital for the specified hospitalRef is found and the errorMsg us empty, then the // function will delete the entry from the hospital as it was successful (an audit trail will be available // in the hospital history. int error_code = 999; // Example of a failure code > 0 or 0 for no error. String error_message = "My Error message for code 999"; // If this is a hospitalization on behalf of a gateway that is leveraging a Connex Engine Cluster then the // hospital entry can specify gateway details. // gateway_group_name, e.g. 'MyGateway' which is the name of the group as shown in the Services Manager // Connex Services tab (The name of the gateway from the process_manager_definition table). // gateway_group_id, e.g. 20020 which is the id of the gateway group (id from the process_manager_definition // table. // gateway_instance_name, e.g. 'MyGateway1' which is the name of an instance within the 'MyGateway' group String gateway_group_name = ""; int gateway_group_id = -1; // String gateway_instance_name =""; Defaulted to empty for this overloaded version of the function. // An ability to specify a correlation back to the sender of the message can be achieved by setting the // originator_reply_name. This may take the form of the message id or queue name or ecom inbox. It is // NOT used by the hospital and is for information only. // String originator_reply_name = ""; Defaulted to an empty value for this overloaded version of the function. // Add the record. If the message hospital window is open the 'Refresh Entries' button will flash indicating // that an update is available. First time a unique hospital id is generated with version number set to '1'. // Subsequent times will increment the version number with whatever changes in error code, error msg ... // until the error_message is provided as empty then the entry will be removed. // // A record will be saved to the oc_activity_log table as well and the message will be stored relationally to the activity id // of the activity entry as an error message with a data state of 4 (OC_ACT_DATA_STATE_ERROR). // to remove the entry as a success //error_message = ""; try { ConnexUtility.addHospitalRecord(hospital_ref, error_code, error_message, job_id, connex_engine_cluster_name, server_node_name, recipient_id, message, gateway_group_name, hospital_id, gateway_group_id); } catch (Exception e) { String exception_message = "\n addHospitalRecord failed : " + e.getMessage(); OConsole.print(exception_message); throw new OException(exception_message); } } }

### `addHospitalRecord`

```java
public static int addHospitalRecord(java.lang.String oc_hospital_ref, int error_code, java.lang.String error_message, java.lang.String job_id, java.lang.String xml_service_group_name, java.lang.String oc_runsite_name, int recipient_id, java.lang.String message, java.lang.String oc_gateway_group, int oc_hospital_id, int oc_adapter_id, int version_num) throws OException
```

No description documented.

**Parameters**
- oc_hospital_ref - A string reference value for the hospital entry. Set to the Request ID from a request.
- error_code - An integer that represents the code of the error.
- error_message - A string that provides the error message.
- job_id - A unique id given to the Connex request.
- xml_service_group_name - The name of the Connex Engine Cluster that processed the request.
- oc_runsite_name - The name of the Server Node that hosted the Connex Engine of the specific cluster, that processed the request.
- recipient_id - An integer value from the CX_HOSPITAL_RECIPIENT enumeration, which defines the id of the recipient type for hospital replayed messages. Default is a connex cluster.
- message - The actual message to be hospitalized, that was received as part of the Connex request.
- oc_gateway_group - The name of the Connex Gateway Group that submitted the request to a Connex Engine Cluster. This will be displayed as the message source group.
- oc_hospital_id - The unique id for an existing hospital record for an update or 0 for a new entry.
- oc_adapter_id - The id of the process manager definition of a Gateway. This will be displayed as the message source.
- version_num - An integer version number that coincides with the hospital id to find an exact record for update.

**Throws**
- OException

**AvsFunction:** oc_add_hospital_record_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Create a hospital reference and a sub reference. These will be utilized to lookup a hospital record // when the hospital id specified is NOT valid (<= 0), hence the need for uniqueness across these two fields. // The non-utilization of the sub refernce for lookup can be specified by setting an environment variable // CX_MATCH_HOSP_RECORDS_WITHOUT_SUB_REF is set to 'FALSE'. Both are limited to 255 characters. If the // hospital id is greater than 0, then the hospital id will be utilized for lookup. The version number will be // calculated as the next version if the hospital record is found. Both the hospitalRef and jobId cannot be // empty. Recommendation is to set these to the same value unless there is a need to have a different job id // and then hence a custom way to query and provide the hospital id for lookup. String hospital_ref = "MyHospitalRef000001"; String job_id = hospital_ref; // String hospital_sub_ref = ""; This is defaulted to an empty value for this overloaded version of the function. int hospital_id = 0; int hospital_version_num = 0; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... // Set a message as XML (only this is supported by this API). // The XML Version element must be present in order to view in the hospital. String message = "<?xml version=\"1.0\" standalone=\"no\"?>" + "<SOAP:Envelope xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xsi:schemaLocation=\"urn:schemas-xmlsoap-org-soap.v1 SOAPRequest.xsd\" xmlns:SOAP=\"urn:schemas-xmlsoap-org-soap.v1\">" + "<SOAP:Body>" + "<ocrq:request xmlns:ocrq='urn:ocr-request'>" + "<si:sourceInfo xmlns:si='urn:or-sourceInfo'>" + "<si:reqId>" + hospital_ref + "</si:reqId>" + "<si:reqTag>"+ hospital_ref + "</si:reqTag>" + "<usr:user xmlns:usr='urn:or-user'>" + "<usr:id>administrator</usr:id>" + "<usr:password>****</usr:password>" + "</usr:user>" + "</si:sourceInfo>" + "<me:methods xmlns:me='urn:or-methods'>" + "<meth:method xmlns:meth='urn:or-method'>" + "<meth:id>" + hospital_ref + "</meth:id>" + "<meth:tag>" + hospital_ref + "</meth:tag>" + "<meth:name>tradeProcess</meth:name>" + "<arg:arguments xmlns:arg='urn:or-arguments'>" + "<dt:dataTypes xmlns:dt='urn:or-dataTypes'>" + "<tb:tradeBuilder xmlns:tb='urn:or-tradeBuilder'>" + "<tb:templateReference>Template 1</tb:templateReference>" + "<tb:tradeField> " + "<tb:name>Int Bunit</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>APOLLO SECURITIES - BU</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Ext Bunit</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>SHELL ENERGY NA - BU</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Rate</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>0.07</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Notnl</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>10000</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Tran Status</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>New</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Reference</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>Connex Test Trade</tb:value>" + "</tb:tradeField>" + "</tb:tradeBuilder>" + "</dt:dataTypes>" + "</arg:arguments>" + "</meth:method>" + "</me:methods>" + "</ocrq:request>" + "</SOAP:Body>" + "</SOAP:Envelope>"; // Specify the name of a configured engine cluster to avoid a failure if the recipient id is a Connex Engine cluster = 1. // Recipient values are provided by the CX_HOSPITAL_RECIPIENT enumeration. Only the 'Connex' recipient will show // in the message Hospital GUI. int recipient_id = CX_HOSPITAL_RECIPIENT.CX_HOSPITAL_RECIPIENT_CONNEX.toInt(); // Connex = 1 // Setting an empty or null 'connex_engine_cluster_name', will default to a Grid Scheduler brokered Connex engine cluster, // which will then be provided with 'Possible Resend Destinations' (you may have to unhide this column) of this cluster type. // Note that only running clusters will be shown in the list. String connex_engine_cluster_name = "ECOMEngineCluster"; // or "JMSEngineCluster" // The priority value is dictated by the engine cluster name specified, that is // for a JMS-based transport engine cluster, the priority can be any value from the CX_MESSAGE_PRIORITY enumeration. // If the transport is ecom-based, the priority can be any value from the CX_ECOM_MESSAGE_PRIORITY enumeration. If the // priority specified is '-1' then the function will look to determine the priority as 'Normal' as required by the // specific transport. If no cluster name is specified, then the priority will default with CX_ECOM_MESSAGE_PRIORITY_NORMAL. // If the recipient is other than Connex, then the value will default to 'Normal' of the JMS based transport. // The following is not checked for validity, with the recommendation that it should be a server name of an existing // server that is being utilized with the above specified engine cluster. String server_node_name = "ServerNode0001"; // Setting an error. // errCode can be any number as the actual determination of a successful entry is a null or empty errorMsg. // If an entry in the hospital for the specified hospitalRef is not found and the errorMsg is empty, then // the function will return without adding an entry, e.g. there was nothing to hospitalize. // If an entry in the hospital for the specified hospitalRef is not found and the errorMsg is NOT empty, // then a new versioned entry will be made to the hospital. // If an entry in the hospital for the specified hospitalRef is found and the errorMsg us empty, then the // function will delete the entry from the hospital as it was successful (an audit trail will be available // in the hospital history. int error_code = 999; // Example of a failure code > 0 or 0 for no error. String error_message = "My Error message for code 999"; // If this is a hospitalization on behalf of a gateway that is leveraging a Connex Engine Cluster then the // hospital entry can specify gateway details. // gateway_group_name, e.g. 'MyGateway' which is the name of the group as shown in the Services Manager // Connex Services tab (The name of the gateway from the process_manager_definition table). // gateway_group_id, e.g. 20020 which is the id of the gateway group (id from the process_manager_definition // table. // gateway_instance_name, e.g. 'MyGateway1' which is the name of an instance within the 'MyGateway' group String gateway_group_name = ""; int gateway_group_id = -1; // String gateway_instance_name =""; Defaulted to empty for this overloaded version of the function. // An ability to specify a correlation back to the sender of the message can be achieved by setting the // originator_reply_name. This may take the form of the message id or queue name or ecom inbox. It is // NOT used by the hospital and is for information only. // String originator_reply_name = ""; Defaulted to an empty value for this overloaded version of the function. // Add the record. If the message hospital window is open the 'Refresh Entries' button will flash indicating // that an update is available. First time a unique hospital id is generated with version number set to '1'. // Subsequent times will increment the version number with whatever changes in error code, error msg ... // until the error_message is provided as empty then the entry will be removed. // // A record will be saved to the oc_activity_log table as well and the message will be stored relationally to the activity id // of the activity entry as an error message with a data state of 4 (OC_ACT_DATA_STATE_ERROR). // to remove the entry as a success //error_message = ""; try { ConnexUtility.addHospitalRecord(hospital_ref, error_code, error_message, job_id, connex_engine_cluster_name, server_node_name, recipient_id, message, gateway_group_name, hospital_id, gateway_group_id, hospital_version_num); } catch (Exception e) { String exception_message = "\n addHospitalRecord failed : " + e.getMessage(); OConsole.print(exception_message); throw new OException(exception_message); } } }

### `addHospitalRecord`

```java
public static int addHospitalRecord(java.lang.String oc_hospital_ref, int error_code, java.lang.String error_message, java.lang.String job_id, java.lang.String xml_service_group_name, java.lang.String oc_runsite_name, int recipient_id, java.lang.String message, java.lang.String oc_gateway_group, int oc_hospital_id, int oc_adapter_id, int version_num, java.lang.String originator_reply_name) throws OException
```

No description documented.

**Parameters**
- oc_hospital_ref - A string reference value for the hospital entry. Set to the Request ID from a request.
- error_code - An integer that represents the code of the error.
- error_message - A string that provides the error message.
- job_id - A unique id given to the Connex request.
- xml_service_group_name - The name of the Connex Engine Cluster that processed the request.
- oc_runsite_name - The name of the Server Node that hosted the Connex Engine of the specific cluster, that processed the request.
- recipient_id - An integer value from the CX_HOSPITAL_RECIPIENT enumeration, which defines the id of the recipient type for hospital replayed messages. Default is a connex cluster.
- message - The actual message to be hospitalized, that was received as part of the Connex request.
- oc_gateway_group - The name of the Connex Gateway Group that submitted the request to a Connex Engine Cluster. This will be displayed as the message source group.
- oc_hospital_id - The unique id for an existing hospital record for an update or 0 for a new entry.
- oc_adapter_id - The id of the process manager definition of a Gateway. This will be displayed as the message source.
- version_num - An integer version number that coincides with the hospital id to find an exact record for update.
- originator_reply_name - A string that details an inbox that was waiting for a reply to the request.

**Throws**
- OException

**AvsFunction:** oc_add_hospital_record_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Create a hospital reference and a sub reference. These will be utilized to lookup a hospital record // when the hospital id specified is NOT valid (<= 0), hence the need for uniqueness across these two fields. // The non-utilization of the sub refernce for lookup can be specified by setting an environment variable // CX_MATCH_HOSP_RECORDS_WITHOUT_SUB_REF is set to 'FALSE'. Both are limited to 255 characters. If the // hospital id is greater than 0, then the hospital id will be utilized for lookup. The version number will be // calculated as the next version if the hospital record is found. Both the hospitalRef and jobId cannot be // empty. Recommendation is to set these to the same value unless there is a need to have a different job id // and then hence a custom way to query and provide the hospital id for lookup. String hospital_ref = "MyHospitalRef000001"; String job_id = hospital_ref; // String hospital_sub_ref = ""; This is defaulted to an empty value for this overloaded version of the function. int hospital_id = 0; int hospital_version_num = 0; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... // Set a message as XML (only this is supported by this API). // The XML Version element must be present in order to view in the hospital. String message = "<?xml version=\"1.0\" standalone=\"no\"?>" + "<SOAP:Envelope xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xsi:schemaLocation=\"urn:schemas-xmlsoap-org-soap.v1 SOAPRequest.xsd\" xmlns:SOAP=\"urn:schemas-xmlsoap-org-soap.v1\">" + "<SOAP:Body>" + "<ocrq:request xmlns:ocrq='urn:ocr-request'>" + "<si:sourceInfo xmlns:si='urn:or-sourceInfo'>" + "<si:reqId>" + hospital_ref + "</si:reqId>" + "<si:reqTag>"+ hospital_ref + "</si:reqTag>" + "<usr:user xmlns:usr='urn:or-user'>" + "<usr:id>administrator</usr:id>" + "<usr:password>****</usr:password>" + "</usr:user>" + "</si:sourceInfo>" + "<me:methods xmlns:me='urn:or-methods'>" + "<meth:method xmlns:meth='urn:or-method'>" + "<meth:id>" + hospital_ref + "</meth:id>" + "<meth:tag>" + hospital_ref + "</meth:tag>" + "<meth:name>tradeProcess</meth:name>" + "<arg:arguments xmlns:arg='urn:or-arguments'>" + "<dt:dataTypes xmlns:dt='urn:or-dataTypes'>" + "<tb:tradeBuilder xmlns:tb='urn:or-tradeBuilder'>" + "<tb:templateReference>Template 1</tb:templateReference>" + "<tb:tradeField> " + "<tb:name>Int Bunit</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>APOLLO SECURITIES - BU</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Ext Bunit</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>SHELL ENERGY NA - BU</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Rate</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>0.07</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Notnl</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>10000</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Tran Status</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>New</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Reference</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>Connex Test Trade</tb:value>" + "</tb:tradeField>" + "</tb:tradeBuilder>" + "</dt:dataTypes>" + "</arg:arguments>" + "</meth:method>" + "</me:methods>" + "</ocrq:request>" + "</SOAP:Body>" + "</SOAP:Envelope>"; // Specify the name of a configured engine cluster to avoid a failure if the recipient id is a Connex Engine cluster = 1. // Recipient values are provided by the CX_HOSPITAL_RECIPIENT enumeration. Only the 'Connex' recipient will show // in the message Hospital GUI. int recipient_id = CX_HOSPITAL_RECIPIENT.CX_HOSPITAL_RECIPIENT_CONNEX.toInt(); // Connex = 1 // Setting an empty or null 'connex_engine_cluster_name', will default to a Grid Scheduler brokered Connex engine cluster, // which will then be provided with 'Possible Resend Destinations' (you may have to unhide this column) of this cluster type. // Note that only running clusters will be shown in the list. String connex_engine_cluster_name = "ECOMEngineCluster"; // or "JMSEngineCluster" // The priority value is dictated by the engine cluster name specified, that is // for a JMS-based transport engine cluster, the priority can be any value from the CX_MESSAGE_PRIORITY enumeration. // If the transport is ecom-based, the priority can be any value from the CX_ECOM_MESSAGE_PRIORITY enumeration. If the // priority specified is '-1' then the function will look to determine the priority as 'Normal' as required by the // specific transport. If no cluster name is specified, then the priority will default with CX_ECOM_MESSAGE_PRIORITY_NORMAL. // If the recipient is other than Connex, then the value will default to 'Normal' of the JMS based transport. // The following is not checked for validity, with the recommendation that it should be a server name of an existing // server that is being utilized with the above specified engine cluster. String server_node_name = "ServerNode0001"; // Setting an error. // errCode can be any number as the actual determination of a successful entry is a null or empty errorMsg. // If an entry in the hospital for the specified hospitalRef is not found and the errorMsg is empty, then // the function will return without adding an entry, e.g. there was nothing to hospitalize. // If an entry in the hospital for the specified hospitalRef is not found and the errorMsg is NOT empty, // then a new versioned entry will be made to the hospital. // If an entry in the hospital for the specified hospitalRef is found and the errorMsg us empty, then the // function will delete the entry from the hospital as it was successful (an audit trail will be available // in the hospital history. int error_code = 999; // Example of a failure code > 0 or 0 for no error. String error_message = "My Error message for code 999"; // If this is a hospitalization on behalf of a gateway that is leveraging a Connex Engine Cluster then the // hospital entry can specify gateway details. // gateway_group_name, e.g. 'MyGateway' which is the name of the group as shown in the Services Manager // Connex Services tab (The name of the gateway from the process_manager_definition table). // gateway_group_id, e.g. 20020 which is the id of the gateway group (id from the process_manager_definition // table. // gateway_instance_name, e.g. 'MyGateway1' which is the name of an instance within the 'MyGateway' group String gateway_group_name = ""; int gateway_group_id = -1; // String gateway_instance_name =""; Defaulted to empty for this overloaded version of the function. // An ability to specify a correlation back to the sender of the message can be achieved by setting the // originator_reply_name. This may take the form of the message id or queue name or ecom inbox. It is // NOT used by the hospital and is for information only. String originator_reply_name = ""; // Add the record. If the message hospital window is open the 'Refresh Entries' button will flash indicating // that an update is available. First time a unique hospital id is generated with version number set to '1'. // Subsequent times will increment the version number with whatever changes in error code, error msg ... // until the error_message is provided as empty then the entry will be removed. // // A record will be saved to the oc_activity_log table as well and the message will be stored relationally to the activity id // of the activity entry as an error message with a data state of 4 (OC_ACT_DATA_STATE_ERROR). // to remove the entry as a success //error_message = ""; try { ConnexUtility.addHospitalRecord(hospital_ref, error_code, error_message, job_id, connex_engine_cluster_name, server_node_name, recipient_id, message, gateway_group_name, hospital_id, gateway_group_id, hospital_version_num, originator_reply_name); } catch (Exception e) { String exception_message = "\n addHospitalRecord failed : " + e.getMessage(); OConsole.print(exception_message); throw new OException(exception_message); } } }

### `addHospitalRecord`

```java
public static int addHospitalRecord(java.lang.String oc_hospital_ref, int error_code, java.lang.String error_message, java.lang.String job_id, java.lang.String xml_service_group_name, java.lang.String oc_runsite_name, int recipient_id, java.lang.String message, java.lang.String oc_gateway_group, int oc_hospital_id, int oc_adapter_id, int version_num, java.lang.String originator_reply_name, java.lang.String oc_hospital_sub_ref) throws OException
```

No description documented.

**Parameters**
- oc_hospital_ref - A string reference value for the hospital entry. Set to the Request ID from a request.
- error_code - An integer that represents the code of the error.
- error_message - A string that provides the error message.
- job_id - A unique id given to the Connex request.
- xml_service_group_name - The name of the Connex Engine Cluster that processed the request.
- oc_runsite_name - The name of the Server Node that hosted the Connex Engine of the specific cluster, that processed the request.
- recipient_id - An integer value from the CX_HOSPITAL_RECIPIENT enumeration, which defines the id of the recipient type for hospital replayed messages. Default is a connex cluster.
- message - The actual message to be hospitalized, that was received as part of the Connex request.
- oc_gateway_group - The name of the Connex Gateway Group that submitted the request to a Connex Engine Cluster. This will be displayed as the message source group.
- oc_hospital_id - The unique id for an existing hospital record for an update or 0 for a new entry.
- oc_adapter_id - The id of the process manager definition of a Gateway. This will be displayed as the message source.
- version_num - An integer version number that coincides with the hospital id to find an exact record for update.
- originator_reply_name - A string that details an inbox that was waiting for a reply to the request.
- oc_hospital_sub_ref - A secondary reference value for the hospital entry. Set to the Method ID from a request.

**Throws**
- OException

**AvsFunction:** oc_add_hospital_record_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Create a hospital reference and a sub reference. These will be utilized to lookup a hospital record // when the hospital id specified is NOT valid (<= 0), hence the need for uniqueness across these two fields. // The non-utilization of the sub refernce for lookup can be specified by setting an environment variable // CX_MATCH_HOSP_RECORDS_WITHOUT_SUB_REF is set to 'FALSE'. Both are limited to 255 characters. If the // hospital id is greater than 0, then the hospital id will be utilized for lookup. The version number will be // calculated as the next version if the hospital record is found. Both the hospitalRef and jobId cannot be // empty. Recommendation is to set these to the same value unless there is a need to have a different job id // and then hence a custom way to query and provide the hospital id for lookup. String hospital_ref = "MyHospitalRef000001"; String job_id = hospital_ref; String hospital_sub_ref = ""; int hospital_id = 0; int hospital_version_num = 0; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... // Set a message as XML (only this is supported by this API). // The XML Version element must be present in order to view in the hospital. String message = "<?xml version=\"1.0\" standalone=\"no\"?>" + "<SOAP:Envelope xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xsi:schemaLocation=\"urn:schemas-xmlsoap-org-soap.v1 SOAPRequest.xsd\" xmlns:SOAP=\"urn:schemas-xmlsoap-org-soap.v1\">" + "<SOAP:Body>" + "<ocrq:request xmlns:ocrq='urn:ocr-request'>" + "<si:sourceInfo xmlns:si='urn:or-sourceInfo'>" + "<si:reqId>" + hospital_ref + "</si:reqId>" + "<si:reqTag>"+ hospital_ref + "</si:reqTag>" + "<usr:user xmlns:usr='urn:or-user'>" + "<usr:id>administrator</usr:id>" + "<usr:password>****</usr:password>" + "</usr:user>" + "</si:sourceInfo>" + "<me:methods xmlns:me='urn:or-methods'>" + "<meth:method xmlns:meth='urn:or-method'>" + "<meth:id>" + hospital_ref + "</meth:id>" + "<meth:tag>" + hospital_ref + "</meth:tag>" + "<meth:name>tradeProcess</meth:name>" + "<arg:arguments xmlns:arg='urn:or-arguments'>" + "<dt:dataTypes xmlns:dt='urn:or-dataTypes'>" + "<tb:tradeBuilder xmlns:tb='urn:or-tradeBuilder'>" + "<tb:templateReference>Template 1</tb:templateReference>" + "<tb:tradeField> " + "<tb:name>Int Bunit</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>APOLLO SECURITIES - BU</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Ext Bunit</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>SHELL ENERGY NA - BU</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Rate</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>0.07</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Notnl</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>10000</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Tran Status</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>New</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Reference</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>Connex Test Trade</tb:value>" + "</tb:tradeField>" + "</tb:tradeBuilder>" + "</dt:dataTypes>" + "</arg:arguments>" + "</meth:method>" + "</me:methods>" + "</ocrq:request>" + "</SOAP:Body>" + "</SOAP:Envelope>"; // Specify the name of a configured engine cluster to avoid a failure if the recipient id is a Connex Engine cluster = 1. // Recipient values are provided by the CX_HOSPITAL_RECIPIENT enumeration. Only the 'Connex' recipient will show // in the message Hospital GUI. int recipient_id = CX_HOSPITAL_RECIPIENT.CX_HOSPITAL_RECIPIENT_CONNEX.toInt(); // Connex = 1 // Setting an empty or null 'connex_engine_cluster_name', will default to a Grid Scheduler brokered Connex engine cluster, // which will then be provided with 'Possible Resend Destinations' (you may have to unhide this column) of this cluster type. // Note that only running clusters will be shown in the list. String connex_engine_cluster_name = "ECOMEngineCluster"; // or "JMSEngineCluster" // The priority value is dictated by the engine cluster name specified, that is // for a JMS-based transport engine cluster, the priority can be any value from the CX_MESSAGE_PRIORITY enumeration. // If the transport is ecom-based, the priority can be any value from the CX_ECOM_MESSAGE_PRIORITY enumeration. If the // priority specified is '-1' then the function will look to determine the priority as 'Normal' as required by the // specific transport. If no cluster name is specified, then the priority will default with CX_ECOM_MESSAGE_PRIORITY_NORMAL. // If the recipient is other than Connex, then the value will default to 'Normal' of the JMS based transport. // The following is not checked for validity, with the recommendation that it should be a server name of an existing // server that is being utilized with the above specified engine cluster. String server_node_name = "ServerNode0001"; // Setting an error. // errCode can be any number as the actual determination of a successful entry is a null or empty errorMsg. // If an entry in the hospital for the specified hospitalRef is not found and the errorMsg is empty, then // the function will return without adding an entry, e.g. there was nothing to hospitalize. // If an entry in the hospital for the specified hospitalRef is not found and the errorMsg is NOT empty, // then a new versioned entry will be made to the hospital. // If an entry in the hospital for the specified hospitalRef is found and the errorMsg us empty, then the // function will delete the entry from the hospital as it was successful (an audit trail will be available // in the hospital history. int error_code = 999; // Example of a failure code > 0 or 0 for no error. String error_message = "My Error message for code 999"; // If this is a hospitalization on behalf of a gateway that is leveraging a Connex Engine Cluster then the // hospital entry can specify gateway details. // gateway_group_name, e.g. 'MyGateway' which is the name of the group as shown in the Services Manager // Connex Services tab (The name of the gateway from the process_manager_definition table). // gateway_group_id, e.g. 20020 which is the id of the gateway group (id from the process_manager_definition // table. // gateway_instance_name, e.g. 'MyGateway1' which is the name of an instance within the 'MyGateway' group String gateway_group_name = ""; int gateway_group_id = -1; // String gateway_instance_name =""; Defaulted to empty for this overloaded version of the function. // An ability to specify a correlation back to the sender of the message can be achieved by setting the // originator_reply_name. This may take the form of the message id or queue name or ecom inbox. It is // NOT used by the hospital and is for information only. String originator_reply_name = ""; // Add the record. If the message hospital window is open the 'Refresh Entries' button will flash indicating // that an update is available. First time a unique hospital id is generated with version number set to '1'. // Subsequent times will increment the version number with whatever changes in error code, error msg ... // until the error_message is provided as empty then the entry will be removed. // // A record will be saved to the oc_activity_log table as well and the message will be stored relationally to the activity id // of the activity entry as an error message with a data state of 4 (OC_ACT_DATA_STATE_ERROR). // to remove the entry as a success //error_message = ""; try { ConnexUtility.addHospitalRecord(hospital_ref, error_code, error_message, job_id, connex_engine_cluster_name, server_node_name, recipient_id, message, gateway_group_name, hospital_id, gateway_group_id, hospital_version_num, originator_reply_name, hospital_sub_ref); } catch (Exception e) { String exception_message = "\n addHospitalRecord failed : " + e.getMessage(); OConsole.print(exception_message); throw new OException(exception_message); } } }

### `addHospitalRecord`

```java
public static int addHospitalRecord(java.lang.String oc_hospital_ref, int error_code, java.lang.String error_message, java.lang.String job_id, java.lang.String xml_service_group_name, java.lang.String oc_runsite_name, int recipient_id, java.lang.String message, java.lang.String oc_gateway_group, int oc_hospital_id, int oc_adapter_id, int version_num, java.lang.String originator_reply_name, java.lang.String oc_hospital_sub_ref, java.lang.String oc_gateway_inst_name) throws OException
```

No description documented.

**Parameters**
- oc_hospital_ref - A string reference value for the hospital entry. Set to the Request ID from a request.
- error_code - An integer that represents the code of the error.
- error_message - A string that provides the error message.
- job_id - A unique id given to the Connex request.
- xml_service_group_name - The name of the Connex Engine Cluster that processed the request.
- oc_runsite_name - The name of the Server Node that hosted the Connex Engine of the specific cluster, that processed the request.
- recipient_id - An integer value from the CX_HOSPITAL_RECIPIENT enumeration, which defines the id of the recipient type for hospital replayed messages. Default is a connex cluster.
- message - The actual message to be hospitalized, that was received as part of the Connex request.
- oc_gateway_group - The name of the Connex Gateway Group that submitted the request to a Connex Engine Cluster. This will be displayed as the message source group.
- oc_hospital_id - The unique id for an existing hospital record for an update or 0 for a new entry.
- oc_adapter_id - The id of the process manager definition of a Gateway. This will be displayed as the message source.
- version_num - An integer version number that coincides with the hospital id to find an exact record for update.
- originator_reply_name - A string that details an inbox that was waiting for a reply to the request.
- oc_hospital_sub_ref - A secondary reference value for the hospital entry. Set to the Method ID from a request.
- oc_gateway_inst_name - The name of the Connex Gateway Instance that submitted the request to a Connex Engine Cluster. This will be displayed as the message source instance.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** oc_add_hospital_record_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Create a hospital reference and a sub reference. These will be utilized to lookup a hospital record // when the hospital id specified is NOT valid (<= 0), hence the need for uniqueness across these two fields. // The non-utilization of the sub refernce for lookup can be specified by setting an environment variable // CX_MATCH_HOSP_RECORDS_WITHOUT_SUB_REF is set to 'FALSE'. Both are limited to 255 characters. If the // hospital id is greater than 0, then the hospital id will be utilized for lookup. The version number will be // calculated as the next version if the hospital record is found. Both the hospitalRef and jobId cannot be // empty. Recommendation is to set these to the same value unless there is a need to have a different job id // and then hence a custom way to query and provide the hospital id for lookup. String hospital_ref = "MyHospitalRef000001"; String job_id = hospital_ref; String hospital_sub_ref = ""; int hospital_id = 0; int hospital_version_num = 0; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... // Set a message as XML (only this is supported). // The XML Version element must be present in order to view in the hospital. String message = "<?xml version=\"1.0\" standalone=\"no\"?>" + "<SOAP:Envelope xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xsi:schemaLocation=\"urn:schemas-xmlsoap-org-soap.v1 SOAPRequest.xsd\" xmlns:SOAP=\"urn:schemas-xmlsoap-org-soap.v1\">" + "<SOAP:Body>" + "<ocrq:request xmlns:ocrq='urn:ocr-request'>" + "<si:sourceInfo xmlns:si='urn:or-sourceInfo'>" + "<si:reqId>" + hospital_ref + "</si:reqId>" + "<si:reqTag>"+ hospital_ref + "</si:reqTag>" + "<usr:user xmlns:usr='urn:or-user'>" + "<usr:id>administrator</usr:id>" + "<usr:password>****</usr:password>" + "</usr:user>" + "</si:sourceInfo>" + "<me:methods xmlns:me='urn:or-methods'>" + "<meth:method xmlns:meth='urn:or-method'>" + "<meth:id>" + hospital_ref + "</meth:id>" + "<meth:tag>" + hospital_ref + "</meth:tag>" + "<meth:name>tradeProcess</meth:name>" + "<arg:arguments xmlns:arg='urn:or-arguments'>" + "<dt:dataTypes xmlns:dt='urn:or-dataTypes'>" + "<tb:tradeBuilder xmlns:tb='urn:or-tradeBuilder'>" + "<tb:templateReference>Template 1</tb:templateReference>" + "<tb:tradeField> " + "<tb:name>Int Bunit</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>APOLLO SECURITIES - BU</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Ext Bunit</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>SHELL ENERGY NA - BU</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Rate</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>0.07</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Notnl</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>10000</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Tran Status</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>New</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Reference</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>Connex Test Trade</tb:value>" + "</tb:tradeField>" + "</tb:tradeBuilder>" + "</dt:dataTypes>" + "</arg:arguments>" + "</meth:method>" + "</me:methods>" + "</ocrq:request>" + "</SOAP:Body>" + "</SOAP:Envelope>"; // Specify the name of a configured engine cluster to avoid a failure if the recipient id is a Connex Engine cluster = 1. // Recipient values are provided by the CX_HOSPITAL_RECIPIENT enumeration. Only the 'Connex' recipient will show // in the message Hospital GUI. int recipient_id = CX_HOSPITAL_RECIPIENT.CX_HOSPITAL_RECIPIENT_CONNEX.toInt(); // Connex = 1 // Setting an empty or null 'connex_engine_cluster_name', will default to a Grid Scheduler brokered Connex engine cluster, // which will then be provided with 'Possible Resend Destinations' (you may have to unhide this column) of this cluster type. // Note that only running clusters will be shown in the list. String connex_engine_cluster_name = "ECOMEngineCluster"; // or "JMSEngineCluster" // The priority value is dictated by the engine cluster name specified, that is // for a JMS-based transport engine cluster, the priority can be any value from the CX_MESSAGE_PRIORITY enumeration. // If the transport is ecom-based, the priority can be any value from the CX_ECOM_MESSAGE_PRIORITY enumeration. If the // priority specified is '-1' then the function will look to determine the priority as 'Normal' as required by the // specific transport. If no cluster name is specified, then the priority will default with CX_ECOM_MESSAGE_PRIORITY_NORMAL. // If the recipient is other than Connex, then the value will default to 'Normal' of the JMS based transport. // The following is not checked for validity, with the recommendation that it should be a server name of an existing // server that is being utilized with the above specified engine cluster. String server_node_name = "ServerNode0001"; // Setting an error. // errCode can be any number as the actual determination of a successful entry is a null or empty errorMsg. // If an entry in the hospital for the specified hospitalRef is not found and the errorMsg is empty, then // the function will return without adding an entry, e.g. there was nothing to hospitalize. // If an entry in the hospital for the specified hospitalRef is not found and the errorMsg is NOT empty, // then a new versioned entry will be made to the hospital. // If an entry in the hospital for the specified hospitalRef is found and the errorMsg us empty, then the // function will delete the entry from the hospital as it was successful (an audit trail will be available // in the hospital history. int error_code = 999; // Example of a failure code > 0 or 0 for no error. String error_message = "My Error message for code 999"; // If this is a hospitalization on behalf of a gateway that is leveraging a Connex Engine Cluster then the // hospital entry can specify gateway details. // gateway_group_name, e.g. 'MyGateway' which is the name of the group as shown in the Services Manager // Connex Services tab (The name of the gateway from the process_manager_definition table). // gateway_group_id, e.g. 20020 which is the id of the gateway group (id from the process_manager_definition // table. // gateway_instance_name, e.g. 'MyGateway1' which is the name of an instance within the 'MyGateway' group String gateway_group_name = ""; int gateway_group_id = -1; String gateway_instance_name = ""; // An ability to specify a correlation back to the sender of the message can be achieved by setting the // originator_reply_name. This may take the form of the message id or queue name or ecom inbox. It is // NOT used by the hospital and is for information only. String originator_reply_name = ""; // Add the record. If the message hospital window is open the 'Refresh Entries' button will flash indicating // that an update is available. First time a unique hospital id is generated with version number set to '1'. // Subsequent times will increment the version number with whatever changes in error code, error msg ... // until the error_message is provided as empty then the entry will be removed. // // A record will be saved to the oc_activity_log table as well and the message will be stored relationally to the activity id // of the activity entry as an error message with a data state of 4 (OC_ACT_DATA_STATE_ERROR). // to remove the entry as a success //error_message = ""; try { ConnexUtility.addHospitalRecord(hospital_ref, error_code, error_message, job_id, connex_engine_cluster_name, server_node_name, recipient_id, message, gateway_group_name, hospital_id, gateway_group_id, hospital_version_num, originator_reply_name, hospital_sub_ref, gateway_instance_name); } catch (Exception e) { String exception_message = "\n addHospitalRecord failed : " + e.getMessage(); OConsole.print(exception_message); throw new OException(exception_message); } } }

### `addHospitalRecord`

```java
public static int addHospitalRecord(java.lang.String oc_hospital_ref, int error_code, java.lang.String error_message, java.lang.String job_id, java.lang.String xml_service_group_name, java.lang.String oc_runsite_name, int recipient_id, java.lang.String message, java.lang.String oc_gateway_group, int oc_hospital_id, int oc_adapter_id, int version_num, java.lang.String originator_reply_name, java.lang.String oc_hospital_sub_ref, java.lang.String oc_gateway_inst_name, int message_priority) throws OException
```

No description documented.

**Parameters**
- oc_hospital_ref - A string reference value for the hospital entry. Set to the Request ID from a request.
- error_code - An integer that represents the code of the error.
- error_message - A string that provides the error message.
- job_id - A unique id given to the Connex request.
- xml_service_group_name - The name of the Connex Engine Cluster that processed the request.
- oc_runsite_name - The name of the Server Node that hosted the Connex Engine of the specific cluster, that processed the request.
- recipient_id - An integer value from the CX_HOSPITAL_RECIPIENT enumeration, which defines the id of the recipient type for hospital replayed messages. Default is a connex cluster.
- message - The actual message to be hospitalized, that was received as part of the Connex request.
- oc_gateway_group - The name of the Connex Gateway Group that submitted the request to a Connex Engine Cluster. This will be displayed as the message source group.
- oc_hospital_id - The unique id for an existing hospital record for an update or 0 for a new entry.
- oc_adapter_id - The id of the process manager definition of a Gateway. This will be displayed as the message source.
- version_num - An integer version number that coincides with the hospital id to find an exact record for update.
- originator_reply_name - A string that details an inbox that was waiting for a reply to the request.
- oc_hospital_sub_ref - A secondary reference value for the hospital entry. Set to the Method ID from a request.
- oc_gateway_inst_name - The name of the Connex Gateway Instance that submitted the request to a Connex Engine Cluster. This will be displayed as the message source instance.
- message_priority - An integer value from the CX_MESSAGE_PRIORITY enumeration to be given to the hospital entry based on the priority of the specific message to be hospitalized. Default is normal priority.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** oc_add_hospital_record_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Create a hospital reference and a sub reference. These will be utilized to lookup a hospital record // when the hospital id specified is NOT valid (<= 0), hence the need for uniqueness across these two fields. // The non-utilization of the sub refernce for lookup can be specified by setting an environment variable // CX_MATCH_HOSP_RECORDS_WITHOUT_SUB_REF is set to 'FALSE'. Both are limited to 255 characters. If the // hospital id is greater than 0, then the hospital id will be utilized for lookup. The version number will be // calculated as the next version if the hospital record is found. Both the hospitalRef and jobId cannot be // empty. Recommendation is to set these to the same value unless there is a need to have a different job id // and then hence a custom way to query and provide the hospital id for lookup. String hospital_ref = "MyHospitalRef000001"; String job_id = hospital_ref; String hospital_sub_ref = ""; int hospital_id = 0; int hospital_version_num = 0; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... // Set a message as XML (only this is supported by this API). // The XML Version element must be present in order to view in the hospital. String message = "<?xml version=\"1.0\" standalone=\"no\"?>" + "<SOAP:Envelope xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xsi:schemaLocation=\"urn:schemas-xmlsoap-org-soap.v1 SOAPRequest.xsd\" xmlns:SOAP=\"urn:schemas-xmlsoap-org-soap.v1\">" + "<SOAP:Body>" + "<ocrq:request xmlns:ocrq='urn:ocr-request'>" + "<si:sourceInfo xmlns:si='urn:or-sourceInfo'>" + "<si:reqId>" + hospital_ref + "</si:reqId>" + "<si:reqTag>"+ hospital_ref + "</si:reqTag>" + "<usr:user xmlns:usr='urn:or-user'>" + "<usr:id>administrator</usr:id>" + "<usr:password>****</usr:password>" + "</usr:user>" + "</si:sourceInfo>" + "<me:methods xmlns:me='urn:or-methods'>" + "<meth:method xmlns:meth='urn:or-method'>" + "<meth:id>" + hospital_ref + "</meth:id>" + "<meth:tag>" + hospital_ref + "</meth:tag>" + "<meth:name>tradeProcess</meth:name>" + "<arg:arguments xmlns:arg='urn:or-arguments'>" + "<dt:dataTypes xmlns:dt='urn:or-dataTypes'>" + "<tb:tradeBuilder xmlns:tb='urn:or-tradeBuilder'>" + "<tb:templateReference>Template 1</tb:templateReference>" + "<tb:tradeField> " + "<tb:name>Int Bunit</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>APOLLO SECURITIES - BU</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Ext Bunit</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>SHELL ENERGY NA - BU</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Rate</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>0.07</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Notnl</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>10000</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Tran Status</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>New</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Reference</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>Connex Test Trade</tb:value>" + "</tb:tradeField>" + "</tb:tradeBuilder>" + "</dt:dataTypes>" + "</arg:arguments>" + "</meth:method>" + "</me:methods>" + "</ocrq:request>" + "</SOAP:Body>" + "</SOAP:Envelope>"; // Specify the name of a configured engine cluster to avoid a failure if the recipient id is a Connex Engine cluster = 1. // Recipient values are provided by the CX_HOSPITAL_RECIPIENT enumeration. Only the 'Connex' recipient will show // in the message Hospital GUI. int recipient_id = CX_HOSPITAL_RECIPIENT.CX_HOSPITAL_RECIPIENT_CONNEX.toInt(); // Connex = 1 // Setting an empty or null 'connex_engine_cluster_name', will default to a Grid Scheduler brokered Connex engine cluster, // which will then be provided with 'Possible Resend Destinations' (you may have to unhide this column) of this cluster type. // Note that only running clusters will be shown in the list. String connex_engine_cluster_name = "ECOMEngineCluster"; // or "JMSEngineCluster" // Specify the message priority. The priority values are dictated by the engine cluster name specified, that is // for a JMS-based transport engine cluster, the priority can be any value from the CX_MESSAGE_PRIORITY enumeration. // If the transport is ecom-based, the priority can be any value from the CX_ECOM_MESSAGE_PRIORITY enumeration. If the // priority specified is '-1' then the function will look to determine the priority as 'Normal' as required by the // specific transport. If no engine cluster name is specified, then a priority must be specified using the // CX_ECOM_MESSAGE_PRIORITY. If the recipient is other than Connex, then the value will default to 'Normal' of the // JMS based transport. int message_priority = -1; // This is drive to the 'Normal' priority. // The following is not checked for validity, with the recommendation that it should be a server name of an existing // server that is being utilized with the above specified engine cluster. String server_node_name = "ServerNode0001"; // Setting an error. // errCode can be any number as the actual determination of a successful entry is a null or empty errorMsg. // If an entry in the hospital for the specified hospitalRef is not found and the errorMsg is empty, then // the function will return without adding an entry, e.g. there was nothing to hospitalize. // If an entry in the hospital for the specified hospitalRef is not found and the errorMsg is NOT empty, // then a new versioned entry will be made to the hospital. // If an entry in the hospital for the specified hospitalRef is found and the errorMsg us empty, then the // function will delete the entry from the hospital as it was successful (an audit trail will be available // in the hospital history. int error_code = 999; // Example of a failure code > 0 or 0 for no error. String error_message = "My Error message for code 999"; // If this is a hospitalization on behalf of a gateway that is leveraging a Connex Engine Cluster then the // hospital entry can specify gateway details. // gateway_group_name, e.g. 'MyGateway' which is the name of the group as shown in the Services Manager // Connex Services tab (The name of the gateway from the process_manager_definition table). // gateway_group_id, e.g. 20020 which is the id of the gateway group (id from the process_manager_definition // table. // gateway_instance_name, e.g. 'MyGateway1' which is the name of an instance within the 'MyGateway' group String gateway_group_name = ""; int gateway_group_id = -1; String gateway_instance_name = ""; // An ability to specify a correlation back to the sender of the message can be achieved by setting the // originator_reply_name. This may take the form of the message id or queue name or ecom inbox. It is // NOT used by the hospital and is for information only. String originator_reply_name = ""; // Add the record. If the message hospital window is open the 'Refresh Entries' button will flash indicating // that an update is available. First time a unique hospital id is generated with version number set to '1'. // Subsequent times will increment the version number with whatever changes in error code, error msg ... // until the error_message is provided as empty then the entry will be removed. // // A record will be saved to the oc_activity_log table as well and the message will be stored relationally to the activity id // of the activity entry as an error message with a data state of 4 (OC_ACT_DATA_STATE_ERROR). // to remove the entry as a success //error_message = ""; try { ConnexUtility.addHospitalRecord(hospital_ref, error_code, error_message, job_id, connex_engine_cluster_name, server_node_name, recipient_id, message, gateway_group_name, hospital_id, gateway_group_id, hospital_version_num, originator_reply_name, hospital_sub_ref, gateway_instance_name, message_priority); } catch (Exception e) { String exception_message = "\n addHospitalRecord failed : " + e.getMessage(); OConsole.print(exception_message); throw new OException(exception_message); } } }

### `addPushSubjects`

```java
public static int addPushSubjects( Table subjects_table) throws OException
```

Allows specifying multiple push message subjects so the connex engine can publish secondary messages with the same payload. SPECIFIC_CONTEXT: This method must be called from a pre-process or a post-process plugin of a connex method

**Parameters**
- subjects_table - A Table with a single column of type "String" containing additional push message subjects

**Returns:** Number of specified push subjects in the table argument to the function that have been added successfully

**Throws**
- OException

**AvsFunction:** Connex_AddPushSubjects

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl; //Create a table containing additional push subjects tbl = Table.tableNew(""); tbl.addCol("subject", COL_TYPE_ENUM.COL_STRING); tbl.addNumRows(2); tbl.setString("subject", 1, "db1.server1.method1"); tbl.setString("subject", 2, "db2.server2.method1"); //Pass the table in the call //Don't ignore push subject from the method config screen ConnexUtilityBase.addPushSubjects(tbl); //Don't push message to push subject from the method config screen ConnexUtilityBase.addPushSubjects(tbl, 1); tbl.destroy(); } }

### `addPushSubjects`

```java
public static int addPushSubjects( Table subjects_table, int skip_configured_subject) throws OException
```

Allows specifying multiple push message subjects so the connex engine can publish secondary messages with the same payload. MINIMUM_SYSTEM_VERSION: V10 SPECIFIC_CONTEXT: This method must be called from a pre-process or a post-process plugin of a connex method

**Parameters**
- subjects_table - A Table with a single column of type "String" containing additional push message subjects
- skip_configured_subject - A value of 1 would push the message only to the additional subjects and not to the one specified in the method config screen. A value of 0(default) would push the message to all specified subjects for the method.

**Returns:** Number of specified push subjects in the table argument to the function that have been added successfully

**Throws**
- OException

**AvsFunction:** Connex_AddPushSubjects

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl; //Create a table containing additional push subjects tbl = Table.tableNew(""); tbl.addCol("subject", COL_TYPE_ENUM.COL_STRING); tbl.addNumRows(2); tbl.setString("subject", 1, "db1.server1.method1"); tbl.setString("subject", 2, "db2.server2.method1"); //Pass the table in the call //Don't ignore push subject from the method config screen ConnexUtilityBase.addPushSubjects(tbl); //Don't push message to push subject from the method config screen ConnexUtilityBase.addPushSubjects(tbl, 1); tbl.destroy(); } }

### `securityProfileRetrieve`

```java
public static java.lang.String securityProfileRetrieve( Table user, Table securityProfile) throws OException
```

Retrieves a list of security profiles based on an input list of users. The output variable is manipulted to hold rows of Security Profiles. MINIMUM_SYSTEM_VERSION: V91R1

**Parameters**
- user - List of users- input
- securityProfile - List of Security Profiles for users- output

**Returns:** On success The output variable holds rows of Security Profiles or no rows and failure status.

**Throws**
- OException

**AvsFunction:** OC_SecurityProfileQuery

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, users, securityProfiles_outer; String errMsg; argt = context.getArgumentsTable();//argt is user information. users = argt.getTable("ocsec:securityProfileUsers", 1); securityProfiles_outer = Table.tableNew("ocsec:securityProfiles"); securityProfiles_outer.addCol("ocsec:securityProfiles", COL_TYPE_ENUM.COL_TABLE); errMsg = ConnexUtilityBase.securityProfileRetrieve(users, securityProfiles_outer); //Evaluate errMsg if any ConnexUtilityBase.setReturnTable(securityProfiles_outer, OC_DATATYPES_ENUM.OC_DATATYPE_LIST.toInt()); } }

### `securityProfileProcess`

```java
public static java.lang.String securityProfileProcess( Table inputSecurityProfile, Table outputsecurityProfile) throws OException
```

Processes changes in a user's SecurityProfile returns the changed SecurityProfile after querying database. The return variable is manipulated to get the changed Security Profile. MINIMUM_SYSTEM_VERSION: V91R1

**Parameters**
- inputSecurityProfile - Desired changes to make to Security Profile
- outputsecurityProfile - Actual changes made

**Returns:** The return variable is manipulated to get the changed Security Profile. If it fails it returns nothing with a failure status.

**Throws**
- OException

**AvsFunction:** OC_SecurityProfileProcess

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, securityProfile, outputSecurityProfile = Util.NULL_TABLE; String errMsg; argt = context.getArgumentsTable();//Security Profile to be changed to is passed to JVS func in context variable. securityProfile = argt.getTable("ocsec:securityProfile", 1); errMsg = ConnexUtilityBase.securityProfileProcess(securityProfile, outputSecurityProfile); //Return value is what was found in database after transaction. //evaluate errMsg is not null ConnexUtilityBase.setReturnTable(outputSecurityProfile, OC_DATATYPES_ENUM.OC_DATATYPE_LIST.toInt()); } }

### `setRequestMethodTag`

```java
public static int setRequestMethodTag(java.lang.String methtag_str) throws OException
```

This function can be used to set Method Tag on Response XML. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- methtag_str - This function set the Methood Tag on response XML.

**Throws**
- OException - nonr

**AvsFunction:** OC_Script_SetRequestMethodTag

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tPaymentMessage, argt, tOutXML; int rc; argt = context.getArgumentsTable(); tOutXML = Table.tableNew(); //This function can set the MethodTag in response XML. //setRequestMethodTag function set the Methtag in response XML <meth:tag datatype="str">MethodTagTest</meth:tag> // Get the table of data passed by argt . tPaymentMessage = argt.getTable(1, 1).copyTable(); tPaymentMessage.setTableName("payment_Message"); // Create a "payment_Message" Table column in the output table to hold the // data passed by the calling script. This will cause the outermost tag // of the resulting XML to be <payment_Message></payment_Message>. tOutXML.addCol("payment_Message", COL_TYPE_ENUM.COL_TABLE); tOutXML.addRow(); tOutXML.setTable("payment_Message", 1, tPaymentMessage); // Generate XML based on the contents of the output table. //This will set the <meth:tag datatype="str">MethodTagTest</meth:tag> rc = ConnexUtilityBase.setRequestMethodTag("MethodTagTest"); if (rc != 0) { OConsole.oprint("Request Method Tag is set"); } else { OConsole.oprint("Unable to set the Method Request Tag"); } } }

### `setRequestClientTag`

```java
public static int setRequestClientTag(java.lang.String reqtag_str) throws OException
```

Set the Client Reuquest Tag on Response XML MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- reqtag_str - Set the reqtag_str to response XML

**Returns:** 1 or 0

**Throws**
- OException

**AvsFunction:** OC_Script_SetRequestClientTag

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tPaymentMessage, argt, tOutXML; int rc; argt = context.getArgumentsTable(); tOutXML = Table.tableNew(); //This function can set the ClientTag in response XML. //setRequestClientTag function set the req tag in XML <si:reqTag datatype="str">Test1</si:reqTag> // Get the table of data passed by argt . tPaymentMessage = argt.getTable(1, 1).copyTable(); tPaymentMessage.setTableName("payment_Message"); // Create a "payment_Message" Table column in the output table to hold the // data passed by the calling script. This will cause the outermost tag // of the resulting XML to be <payment_Message></payment_Message>. tOutXML.addCol("payment_Message", COL_TYPE_ENUM.COL_TABLE); tOutXML.addRow(); tOutXML.setTable("payment_Message", 1, tPaymentMessage); // Generate XML based on the contents of the output table. //This will set the reqTag <si:reqTag datatype="str">Test1</si:reqTag> rc = ConnexUtilityBase.setRequestClientTag("ReqTagTest"); if (rc != 0) { OConsole.oprint("Client Request Tag is set"); } else { OConsole.oprint("Unable to set the Client Request Tag"); } } }

### `scriptSetPushMethodSyncTargetMethodName`

```java
public static int scriptSetPushMethodSyncTargetMethodName(java.lang.String syncTargetMethodName) throws OException
```

During the execution of a Connex Push method, this function can be called in the pre, post or main plugin portion to set the name of a method that is to be executed by the target OLF System. This method name will be included in the message that is sent from one OLF System to another with the goal being to synchronize data (eg a deal is booked in one system and synchonized to another system). PREREQUISITES: Must be executed in a plugin running in a Connex Engine. ASSOCIATED_GUI_PROCESS: No. MINIMUM_SYSTEM_VERSION: V10R2 SPECIFIC_CONTEXT: Must be executed in a plugin running in a Connex Engine.

**Parameters**
- syncTargetMethodName - The name of the method to be executed in the target system

**Returns:** For success, the method will return an OLF_RETURN_SUCCEED integer value. Throws OException upon failure.

**Throws**
- OException - Throws OException upon failure. An exception is thrown if the function is not run within a Connex Engine (Connex functionality called from non-Connex context), function is not called while executing a push method ( Called while executing a Non Push Method), function is not called while executing a push message set to synchronize.

**AvsFunction:** OC_Script_SetPushMethodSyncTargetMethodName

### `scriptSetPushMethodSyncAsTable`

```java
public static int scriptSetPushMethodSyncAsTable() throws OException
```

During the execution of a Connex Push method, this function can be called in the pre, post or main plugin portion to specify that a "packed" table (byte array) will be sent to the target OLF system within the message, rather than XML. The goal of this message is to synchronize data between two OLF systems( eg a deal is booked in one syatem and synchronized to another system). PREREQUISITES: Must be executed in a plugin running in a Connex Engine. ASSOCIATED_GUI_PROCESS: No SPECIFIC_CONTEXT: Must be executed in a plugin running in a Connex Engine.

**Returns:** For success, the method will return an OLF_RETURN_SUCCEED integer value. Throws OException upon failure.

**Throws**
- OException - Throws OException upon failure. An exception is thrown if the function is not run within a Connex Engine (Connex functionality called from non-Connex context), function is not called while executing a push method ( Called while executing a Non Push Method), function is not called while executing a push message set to synchronize.

**AvsFunction:** OC_Script_SetPushMethodSyncAsTable

### `retrieveGatewayAndClusterTable`

```java
public static int retrieveGatewayAndClusterTable( Table log_table) throws OException
```

This method gets gateway and cluster information. It requires a table created from script otherwise it will send failure. It populates argument table table with this information.

**Parameters**
- log_table -

**Returns:** On a success this method will return OLF_RETURN_SUCCEED and will throw OException for any failures.

**Throws**
- OException

**AvsFunction:** RetrieveGatewayAndClusterTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retVal; Table jGandCTbl jGandCTbl = Table.tableNew("Gateway And Cluster Table "); try { retVal = ConnexUtilityBase.retrieveGatewayAndClusterTable(jGandCTbl); } catch(OException e){ OConsole.oprint("Failed to retrieve gateway and cluster table."); jGandCTbl.destroy(); Util.exitFail(); } jGandCTbl.destroy(); if (retVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint ("Op Service Log Table could not be accessed. \n"); Util.exitFail(); } else { OConsole.oprint ("Op Service Log Table accessed. \n"); Util.exitSucceed(); } } }

### `setTranUniqueIdAsTranField`

```java
public static void setTranUniqueIdAsTranField(int tranf_field_id) throws OException
```

This method allows the specification of a TRANF Field ID (eg TRANF_REFERENCE, TRANF_BOOK ...) as the source of a unique ID during the booking of a trade through a Connex Engine. This unique ID will be accessed and utilized as the client_id field of a "Method Finished" logging record to the oc_activity_log, which enforces a unique constraint of the client_id column. In the event of failure to insert the oc_activity log record, a scan will be performed to query for existing records. If existing recoreds are found, then the Connex Engine wil return a OC_STATUS_FAILURE_ALREADY_RUN error code (=17) that can be tested to allow for a Connex method to return success instead of failure. The "already run" error code is accompanied by an error message that indicates that a particulr trade with the same unique ID has already been captured. For example: "Unable to run method 'bookTrade': Unique Trade ID 'SYS189567893' has already been captured by job# '12345.34567.1'. SPECIFIC_CONTEXT: Must be run as part of a Connex method running inside of a Connex Engine.

**Parameters**
- tranf_field_id - A TRANF field id (eg TRANF_REFERENCE)

**Throws**
- OException - If the function is not run inside of a Connex Engine, the exception 'Connex functionality called from non-Connex context.' will be thrown.

**AvsFunction:** OC_SetTranUniqueIdAsTranField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class testbooking implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; int tran_num = 21221; // // Book a trade via Connex to test dup deal blocking. // Retrieve a template trade that can be booked directly (eg unique SWAP) // try { tran = Transaction.retrieveCopy(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of transaction " + tran_num); Util.exitFail(); } ConnexUtilityBase.setTranUniqueIdAsTranField(TRANF_FIELD.TRANF_REFERENCE.toInt()); // // Set the field with a unique ID along with the source system. // Limit is ab_tran.reference size of 32 Chars. // tran.setField(TRANF_FIELD.TRANF_REFERENCE.toInt(), 0, "", "SYSX1234567890"); try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); int tran_num = tran.getTranNum(); OConsole.oprint(Integer.toString(tran_num)); } catch (OException oe){ OConsole.oprint("failure"); // // The following code allows the detection of the "already ran" situation to allow // for a "success" return. Otherwise, "already run" will propagate as a failure. // Table t = ConnexUtilityBase.getReturnStatusTable(); int error_code = t.getInt(1, 1); if (error_code == OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_ALREADY_RUN.toInt()){ OConsole.oprint("already run failure"); ConnexUtilityBase.setReturnStatus(OC_REQUEST_STATUS_ENUM.OC_STATUS_SUCCEED.toInt(), "No Fault", null); } } } }

### `setTranUniqueIdAsTranInfoField`

```java
public static void setTranUniqueIdAsTranInfoField(java.lang.String field_name) throws OException
```

This method allows the specification of a TRAN INFO field name (eg MyFieldName1 ...) as the source of a unique ID during the booking of a trade through a Connex Engine. This unique ID will be accessed and utilized as the client_id field of a "Method Finished" logging record to the oc_activity_log, which enforces a unique constraint of the client_id column. In the event of failure to insert the oc_activity log record, a scan will be performed to query for existing records. If existing records are found, then the Connex Engine wil return a OC_STATUS_FAILURE_ALREADY_RUN error code (=17) that can be tested to allow for a Connex method to return success instead of failure. The "already run" error code is accompanied by an error message that indicates that a particulr trade with the same unique ID has already been captured.For example: "Unable to run method 'bookTrade': Unique Trade ID 'SYS189567893' has already been captured by job# '12345.34567.1'. SPECIFIC_CONTEXT: Must be run as part of a Connex Method running within a Connex engine.

**Parameters**
- field_name - The name of a currently configured TRAN INFO field

**Throws**
- OException - If the function is not run inside of a Connex Engine, the exception 'Connex functionality called from non-Connex context.' will be thrown.

**AvsFunction:** OC_SetTranUniqueIdAsTranInfoField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class testbooking implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; int tran_num = 21221; // // Book a trade via Connex to test dup deal blocking. // Retrieve a template trade that can be booked directly (eg unique SWAP) // try { tran = Transaction.retrieveCopy(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ConnexUtilityBase.setTranUniqueIdAsTranInfoField("MyTranInfoFieldName"); // // Set the field with a unique ID along with the source system. // tran.setField(TRANF_FIELD.TRANF_TRAN_INFO.toInt(), 0, "MyTranInfoFieldName", "SYSX1234567890"); try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); int tran_num = tran.getTranNum(); OConsole.oprint(Integer.toString(tran_num)); } catch (OException oe){ OConsole.oprint("failure"); // // The following code allows the detection of the "already ran" situation to allow // for a "success" return. Otherwise, "already run" will propagate as a failure. // Table t = ConnexUtilityBase.getReturnStatusTable(); int error_code = t.getInt(1, 1); if (error_code == OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_ALREADY_RUN.toInt()){ OConsole.oprint("already run failure"); ConnexUtilityBase.setReturnStatus(OC_REQUEST_STATUS_ENUM.OC_STATUS_SUCCEED.toInt(), "No Fault", null); } } } }

### `scanUniqueIds`

```java
public static void scanUniqueIds( Table idTbl) throws OException
```

This method allows the specification of a table of unique ids (column 1 is of type string) for their presence in the Connex loggong/auditing records indicating that the particular method or trade has been already executed or booked, respectively. The function will return the status of each unique id (column 2 is of type interger). Output: Populates the passed in table with the status as an integer value where 1 = found record and 0 = did not find record. SPECIFIC_CONTEXT: Must be executed as part of a Connex Method running inside of a Connex Engine.

**Parameters**
- idTbl - Table providing a list of unique ids (col 1 is of type string)

**Throws**
- OException - If the function is not run inside of a Connex Engine, the exception 'Connex functionality called from non-Connex context.' will be thrown. If the provided table has no rows (no unique ids provided) or if the provided table does not have the structure as follows: Column 1 is of type string and column 2 is of type integer.

**AvsFunction:** OC_ScanUniqueIds

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class testbooking implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Table t; String uniqueID = "SYSX1234567890"; int tran_num = 21221; // //Let's see if this unique ID has ever been booked. // t = Table.tableNew(); t.addCol("ids", COL_TYPE_ENUM.COL_STRING); t.addCol("status", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setString(1, 1, uniqueID); ConnexUtilityBase.scanUniqueIds(t); if (t.getInt(2, 1) == 1){ // Already processed this trade, return success. t.destroy(); Util.exitSucceed(); } t.destroy(); // // Book a trade via Connex to test dup deal blocking. // Retrieve a template trade that can be booked directly (eg unique SWAP) // try { tran = Transaction.retrieveCopy(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of transaction " + tran_num); Util.exitFail(); } ConnexUtilityBase.setTranUniqueIdAsTranField(TRANF_FIELD.TRANF_REFERENCE.toInt()); // // Set the field with a unique ID along with the source system. // Limit is ab_tran.reference size of 32 Chars. // tran.setField(TRANF_FIELD.TRANF_REFERENCE.toInt(), 0, "", "SYSX1234567890"); try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); int tran_num = tran.getTranNum(); OConsole.oprint(Integer.toString(tran_num)); } catch (OException oe){ OConsole.oprint("failure"); // // The following code allows the detection of the "already ran" situation to allow // for a "success" return. Otherwise, "already run" will propagate as a failure. // t = ConnexUtilityBase.getReturnStatusTable(); int error_code = t.getInt(1, 1); if (error_code == OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_ALREADY_RUN.toInt()){ OConsole.oprint("already run failure"); ConnexUtilityBase.setReturnStatus(OC_REQUEST_STATUS_ENUM.OC_STATUS_SUCCEED.toInt(), "No Fault", null); } } } }

### `scriptGetMethodXMLResponseMessage`

```java
public static java.lang.String scriptGetMethodXMLResponseMessage() throws OException
```

This is a read only method to get the XML from the response of the action of a plugin. It's first use will be used to send email in case of an error.

**Returns:** The error status will be set by set_error_info if it is called by non Connex functionality. This method will return a value in a table, otherwise it will return nothing.

**Throws**
- OException

**AvsFunction:** OC_Script_GetMethodXMLResponseMessage

**Example:** excXMLResponseMessage = ConnexUtilityBase.scriptGetMethodXMLResponseMessage(); if (excXMLResponseMessage != null) { attachmentReceivedXML = excXMLResponseMessage; }

### `releaseUniqueBlockByActivityId`

```java
public static void releaseUniqueBlockByActivityId(int activityId) throws OException
```

Release the method or trade level blocking for a specified Connex request that has already been processed. For the most part this is meant to support cancellation/re-submittal of trades but can be extended to involve any Connex request. Connex unique blocking is enforced by entries made to the oc_activity_log table where there is the capability to enforce uniqueness on method finished (acitivity_code = 1013) entries made by a Connex engine. The uniqueness is enforced on the specified client method id provided in the recieved Connex message (XML) which allows each message to be uniquely identified or on a trade booking operation by a call to either OC_SetTranUniqueIdAsTranField or OC_SetTranUniqueIdAsTranInfoField which provides the location of a unique id to allow for uniquely identifying each trade (this ends up being the client id value that is then different for each insert). This function can be utilized when a free-formed query will be utilized to determine the record to be released. Records in the oc_activity_log that indicate blocking have a value of 1 in the block_id column. Uniqueness is enforced by a table index on the client_id and block_id columns. If blocking is not employed then the block_id column is populated with the same value in the activity_id column (unique value per row). The release action provided by this function updates the block_id value to that of the activity_id of the same row releasing the block. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: This is meant to support Connex unique blocking. This function can be called in a Post Processing on Trading that would look for cancellations of deals that were originally booked through Connex. Releasing these trades would then allow the same to be again presented for booking through Connex.

**Parameters**
- activityId - The unique row id under the activity_id column of the oc_activity_log table

**Throws**
- OException - An OException will be returned in the event of database failure.

**AvsFunction:** OC_ReleaseUniqueBlockByActivityId

**Example:** package com.olf.plugins import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PostReleaseBlock implements IScript { public void execute(IContainerContext context)throws OException{ Table tTranList; int iTotalTrans, iRow; String sIdList = null, sId; Table argt = context.getArgumentsTable(); //Get the Deal Info from the Operation services Post Process argument table. Table tDealInfo = argt.getTable("Deal Info", 1); // Execute code that will go through the deals and determine if cancellations and // if this deal came through Connex. // tTranList = retrieve_transaction_list(tDealInfo); iTotalTrans = tTranList.getNumRows(); if ( iTotalTrans <= 0) Util.exitSucceed(); for (iRow = 1; iRow <= iTotalTrans; iRow++) { sId = tTranList.getString(1, iRow); if (sIdList == null) sIdList = new String (sId); else sIdList = sIdList.concat("," + sId); } Table tempTbl = Table.tableNew("temp tbl"); try { // No get the activity_ids associated with the client ids // activity_code = 1013 are method finished. block_id = 1 are blocked entries DBaseTable.loadFromDbWithSQL(tempTbl, "activity_id", "oc_activity_log", "client_id in (" + sIdList + ") and block_id = 1 and activity_code = 1013"); iTotalTrans = tempTbl.getNumRows(); for (iRow = 1; iRow <= iTotalTrans; iRow++) { ConnexUtilityBase.releaseUniqueBlockByActivityId(tempTbl.getInt(1, iRow)); } } catch (OException oe) { tempTbl.destroy(); throw new OException (oe); } Util.exitSucceed(); } private Table retrieve_transaction_list(Table tDealInfo) throws OException { int iTranNum, iDealRow, iTotalRows, iNextRow, iStatus; String sId, sStatus; Transaction tsTran = null; Table tReturn = Table.tableNew(); iTotalRows = tDealInfo.getNumRows(); for (iDealRow = 1; iDealRow <= iTotalRows; iDealRow++) { iTranNum = tDealInfo.getInt("tran_num", iDealRow); tsTran = Transaction.retrieve(iTranNum); if (Transaction.isNull(tsTran) == 1) continue; // Put some code here to see if this is a candidate. sId = tsTran.getField(TRANF_FIELD.TRANF_TRAN_INFO.toInt(), 0, "Ext Sys Deal#"); if ( sId.isEmpty()) { // Not a deal of concern since the field is not populated. tsTran.destroy(); continue; } sStatus = tsTran.getField(TRANF_FIELD.TRANF_TRAN_STATUS.toInt(), 0, ""); iStatus = Ref.getValue(SHM_USR_TABLES_ENUM.TRANS_STATUS_TABLE, sStatus); if (iStatus != TRAN_STATUS_ENUM.TRAN_STATUS_CANCELLED.toInt() || iStatus != TRAN_STATUS_ENUM.TRAN_STATUS_DELETED.toInt()) { // Not a deletion or cancellation. tsTran.destroy(); continue; } tsTran.destroy(); iNextRow = tReturn.addRow(); tReturn.setString(1, iNextRow, sId); } return tReturn; }

### `releaseUniqueBlockByJobId`

```java
public static void releaseUniqueBlockByJobId(java.lang.String methodName, java.lang.String jobId) throws OException
```

Release the method or trade level blocking for a specified Connex request that has already been processed. For the most part this is meant to support cancellation/re-submittal of trades but can be extended to involve any Connex request. Connex unique blocking is enforced by entries made to the oc_activity_log table where there is the capability to enforce uniqueness on method finished (acitivity_code = 1013) entries made by a Connex engine. The uniqueness is enforced on the specified client method id provided in the recieved Connex message (XML) which allows each message to be uniquely identified or on a trade booking operation by a call to either OC_SetTranUniqueIdAsTranField or OC_SetTranUniqueIdAsTranInfoField which provides the location of a unique id to allow for uniquely identifying each trade (this ends up being the client id value that is then different for each insert). This function can be utilized when a free-formed query will be utilized to determine the record to be released. Records in the oc_activity_log that indicate blocking have a value of 1 in the block_id column. Uniqueness is enforced by a table index on the client_id and block_id columns. If blocking is not employed then the block_id column is populated with the same value in the activity_id column (unique value per row). The release action provided by this function updates the block_id value to that of the activity_id of the same row releasing the block. The function queries for records that are blocked (block_id = 1) for the particular method and job_id specified. The returned row(s, there may be more than one if both method and trade blocking are specified) are then updated as described removing the block.

**Parameters**
- methodName - The name of the Connex method that orginally executed
- jobId - The job id (request id) specified by the recieved message

**Throws**
- OException - Throws an OException if there is a databse failure.

**AvsFunction:** OC_ReleaseUniqueBlockByJobId

**Example:** package com.olf.plugins; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PostReleaseBlock implements IScript { public void execute(IContainerContext context)throws OException{ Table tTranList; int iTotalTrans, iRow; Table argt = context.getArgumentsTable(); // Get the Deal Info from the Operation services Post Process argument table. Table tDealInfo = argt.getTable("Deal Info", 1); // Execute code that will go through the deals and determine if cancellations and // if this deal came through Connex. // tTranList = retrieve_transaction_list(tDealInfo); iTotalTrans = tTranList.getNumRows(); if ( iTotalTrans <= 0) Util.exitSucceed(); for (iRow = 1; iRow <= iTotalTrans; iRow++) { // For each entry, release the block. ConnexUtilityBase.releaseUniqueBlockByJobId("MyConnexMethodName", tTranList.getString(1, iRow)); } Util.exitSucceed(); } private Table retrieve_transaction_list(Table tDealInfo) throws OException { int iTranNum, iDealRow, iTotalRows, iNextRow, iStatus; String sId, sStatus; Transaction tsTran = null; Table tReturn = Table.tableNew(); iTotalRows = tDealInfo.getNumRows(); for (iDealRow = 1; iDealRow <= iTotalRows; iDealRow++) { iTranNum = tDealInfo.getInt("tran_num", iDealRow); tsTran = Transaction.retrieve(iTranNum); if (Transaction.isNull(tsTran) == 1) continue; // Put some code here to see if this is a candidate. sId = tsTran.getField(TRANF_FIELD.TRANF_TRAN_INFO.toInt(), 0, "Ext Sys Deal#"); if ( sId.isEmpty()) { // Not a deal of concern since the field is not populated. tsTran.destroy(); continue; } sStatus = tsTran.getField(TRANF_FIELD.TRANF_TRAN_STATUS.toInt(), 0, ""); iStatus = Ref.getValue(SHM_USR_TABLES_ENUM.TRANS_STATUS_TABLE, sStatus); if (iStatus != TRAN_STATUS_ENUM.TRAN_STATUS_CANCELLED.toInt() || iStatus != TRAN_STATUS_ENUM.TRAN_STATUS_DELETED.toInt()) { // Not a deletion or cancellation. tsTran.destroy(); continue; } tsTran.destroy(); iNextRow = tReturn.addRow(); tReturn.setString(1, iNextRow, sId); } return tReturn; } }

### `releaseUniqueBlockByClientId`

```java
public static void releaseUniqueBlockByClientId(java.lang.String methodName, java.lang.String clientId) throws OException
```

Release the method or trade level blocking for a specified Connex request that has already been processed. For the most part this is meant to support cancellation/re-submittal of trades but can be extended to involve any Connex request. Connex unique blocking is enforced by entries made to the oc_activity_log table where there is the capability to enforce uniqueness on method finished (acitivity_code = 1013) entries made by a Connex engine. The uniqueness is enforced on the specified client method id provided in the recieved Connex message (XML) which allows each message to be uniquely identified or on a trade booking operation by a call to either OC_SetTranUniqueIdAsTranField or OC_SetTranUniqueIdAsTranInfoField which provides the location of a unique id to allow for uniquely identifying each trade (this ends up being the client id value that is then different for each insert). This function can be utilized when a free-formed query will be utilized to determine the record to be released. Records in the oc_activity_log that indicate blocking have a value of 1 in the block_id column. Uniqueness is enforced by a table index on the client_id and block_id columns. If blocking is not employed then the block_id column is populated with the same value in the activity_id column (unique value per row). The release action provided by this function updates the block_id value to that of the activity_id of the same row releasing the block. The function queries for records that are blocked (block_id = 1) for the particular method and client_id specified. The returned row(s, there may be more than one if both method and trade blocking are specified) are then updated as described removing the block. SPECIFIC_CONTEXT: This is meant to support Connex unique blocking. This function can be called in a Post Processing on Trading that would look for cancellations of deals that were originally booked through Connex. Releasing these trades would then allow the same to be again presented for booking through Connex.

**Parameters**
- methodName - The name of the Connex method that orginally executed
- clientId - The client id (unique method id) specified by the recieved message

**Throws**
- OException - OException will be thrown if there are database errors.

**AvsFunction:** OC_ReleaseUniqueBlockByClientId

**Example:** package com.olf.plugins; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PostReleaseBlock implements IScript { public void execute(IContainerContext context)throws OException{ Table tTranList; int iTotalTrans, iRow; Table argt = context.getArgumentsTable(); // Get the Deal Info from the Operation services Post Process argument table. Table tDealInfo = argt.getTable("Deal Info", 1); // Execute code that will go through the deals and determine if cancellations and // if this deal came through Connex. // tTranList = retrieve_transaction_list(tDealInfo); iTotalTrans = tTranList.getNumRows(); if ( iTotalTrans <= 0) Util.exitSucceed(); for (iRow = 1; iRow <= iTotalTrans; iRow++) { ConnexUtilityBase.releaseUniqueBlockByClientId("MyConnexMethodName", tTranList.getString(1, iRow)); } Util.exitSucceed(); } private Table retrieve_transaction_list(Table tDealInfo) throws OException { int iTranNum, iDealRow, iTotalRows, iNextRow, iStatus; String sId, sStatus; Transaction tsTran = null; Table tReturn = Table.tableNew(); iTotalRows = tDealInfo.getNumRows(); for (iDealRow = 1; iDealRow <= iTotalRows; iDealRow++) { iTranNum = tDealInfo.getInt("tran_num", iDealRow); tsTran = Transaction.retrieve(iTranNum); if (Transaction.isNull(tsTran) == 1) continue; // Put some code here to see if this is a candidate. sId = tsTran.getField(TRANF_FIELD.TRANF_TRAN_INFO.toInt(), 0, "Ext Sys Deal#"); if ( sId.isEmpty()) { // Not a deal of concern since the field is not populated. tsTran.destroy(); continue; } sStatus = tsTran.getField(TRANF_FIELD.TRANF_TRAN_STATUS.toInt(), 0, ""); iStatus = Ref.getValue(SHM_USR_TABLES_ENUM.TRANS_STATUS_TABLE, sStatus); if (iStatus != TRAN_STATUS_ENUM.TRAN_STATUS_CANCELLED.toInt() || iStatus != TRAN_STATUS_ENUM.TRAN_STATUS_DELETED.toInt()) { // Not a deletion or cancellation. tsTran.destroy(); continue; } tsTran.destroy(); iNextRow = tReturn.addRow(); tReturn.setString(1, iNextRow, sId); } return tReturn; } }

### `scriptIsMethodHospitalEnabled`

```java
public static int scriptIsMethodHospitalEnabled() throws OException
```

During the execution of a Connex method script, this function can be utilized to determine whether the method is hospital-enabled. It throws an exception upon error. Context: Can only be utilzed within the context of a Connex method.

**Throws**
- OException

**AvsFunction:** OC_Script_IsMethodHospitalEnabled

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Sample implements IScript { public void execute(IContainerContext context) throws OException { try { if (ConnexUtilityBase.scriptIsMethodHospitalEnabled() == 1) OConsole.oprint("Method is hospital-enabled."); else OConsole.oprint("Method is hospital-disabled."); if (ConnexUtilityBase.scriptIsMethodLoggingOn() == 1) OConsole.oprint("Method Logging is On."); else OConsole.oprint("Method Logging is Off."); int flag = ConnexUtilityBase.scriptGetUniqueMethodFlag(); if (flag == OC_UNIQUE_METHOD_TYPES_ENUM.OC_UNIQUE_METHOD_RERUN_ID.toInt()) OConsole.oprint("Unique Method Type is Re-Run method."); else if (flag == OC_UNIQUE_METHOD_TYPES_ENUM.OC_UNIQUE_METHOD_BLOCK_ID.toInt()) OConsole.oprint("Unique Method Type is Block method."); else if (flag == OC_UNIQUE_METHOD_TYPES_ENUM.OC_UNIQUE_METHOD_OLD_DATA_ID.toInt()) OConsole.oprint("Unique Method Type is Return Prior Results method."); else OConsole.oprint("Unique Method Type is not applicable."); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } } }

### `scriptIsMethodLoggingOn`

```java
public static int scriptIsMethodLoggingOn() throws OException
```

During the execution of a Connex method script, this function can be utilized to determine whether the method logging is on. It throws an exception upon error. Context: Can only be utilzed within the context of a Connex method.

**Throws**
- OException

**AvsFunction:** OC_Script_IsMethodLoggingOn

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Sample implements IScript { public void execute(IContainerContext context) throws OException { try { if (ConnexUtilityBase.scriptIsMethodHospitalEnabled() == 1) OConsole.oprint("Method is hospital-enabled."); else OConsole.oprint("Method is hospital-disabled."); if (ConnexUtilityBase.scriptIsMethodLoggingOn() == 1) OConsole.oprint("Method Logging is On."); else OConsole.oprint("Method Logging is Off."); int flag = ConnexUtilityBase.scriptGetUniqueMethodFlag(); if (flag == OC_UNIQUE_METHOD_TYPES_ENUM.OC_UNIQUE_METHOD_RERUN_ID.toInt()) OConsole.oprint("Unique Method Type is Re-Run method."); else if (flag == OC_UNIQUE_METHOD_TYPES_ENUM.OC_UNIQUE_METHOD_BLOCK_ID.toInt()) OConsole.oprint("Unique Method Type is Block method."); else if (flag == OC_UNIQUE_METHOD_TYPES_ENUM.OC_UNIQUE_METHOD_OLD_DATA_ID.toInt()) OConsole.oprint("Unique Method Type is Return Prior Results method."); else OConsole.oprint("Unique Method Type is not applicable."); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } } }

### `scriptGetUniqueMethodFlag`

```java
public static int scriptGetUniqueMethodFlag() throws OException
```

During the execution of a Connex method script, this function can be utilized to determine the unique method type of the method. It throws an exception upon error. Context: Can only be utilzed within the context of a Connex method.

**Throws**
- OException

**AvsFunction:** OC_Script_GetUniqueMethodFlag

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Sample implements IScript { public void execute(IContainerContext context) throws OException { try { if (ConnexUtilityBase.scriptIsMethodHospitalEnabled() == 1) OConsole.oprint("Method is hospital-enabled."); else OConsole.oprint("Method is hospital-disabled."); if (ConnexUtilityBase.scriptIsMethodLoggingOn() == 1) OConsole.oprint("Method Logging is On."); else OConsole.oprint("Method Logging is Off."); int flag = ConnexUtilityBase.scriptGetUniqueMethodFlag(); if (flag == OC_UNIQUE_METHOD_TYPES_ENUM.OC_UNIQUE_METHOD_RERUN_ID.toInt()) OConsole.oprint("Unique Method Type is Re-Run method."); else if (flag == OC_UNIQUE_METHOD_TYPES_ENUM.OC_UNIQUE_METHOD_BLOCK_ID.toInt()) OConsole.oprint("Unique Method Type is Block method."); else if (flag == OC_UNIQUE_METHOD_TYPES_ENUM.OC_UNIQUE_METHOD_OLD_DATA_ID.toInt()) OConsole.oprint("Unique Method Type is Return Prior Results method."); else OConsole.oprint("Unique Method Type is not applicable."); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } } }

### `publishPushErrors`

```java
public static void publishPushErrors() throws OException
```

Desc = A user can utilize this function in a Connex Method Main or Post Process plugin, to override the "SuppressPushPluginErrors" Engine cluster property setting to publish out an XML message that contains error information (rather than the desired object XML). Otherwise, the error would be logged and no message would be sent to an awaiting client application.

**Throws**
- OException

**AvsFunction:** OC_PublishPushErrors

**Example:** package com.olf.cxplugins.util; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class MyClass implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Transaction tran; int retVal, tranNumber, totalErrors, row; Table fieldTbl; Table tbReturnTbl; Table errorLog; String errMsg; try { someMethod(); } catch(OException oe) { if(oe.getRetcode()==PARTICULAR_ERROR_WHICH_CLIENT_SHOULD_SEE) { ConnexUtilityBase.publishPushErrors() throw new OException (oe); } } } }

### `authenticateUser`

```java
public static int authenticateUser(java.lang.String pszUsername, java.lang.String pszPassword, int authenticationType, Table pszSecurityGroups) throws OException
```

This method authenticates username and password with Endur database and returns you all security groups to which user belongs. You can have LDAP authentication flag ON or OFF. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- pszUsername - Username to be authenticated.
- pszPassword - Password of User.
- authenticationType - Authentication type. LDAP or DB
- pszSecurityGroups - Table which is populated by group(s) information of the user.

**Returns:** On a success this method will return OLF_RETURN_SUCCEED and will throw OException for any failures.

**Throws**
- OException

**AvsFunction:** OC_AuthenticateUser

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retVal; Table securityGroupsTbl = Table.tableNew("Security Groups"); try { retVal = ConnexUtilityBase.authenticateUser("trader1", "trader1", 0 //No LDAP , securityGroupsTbl); // retVal = ConnexUtilityBase.authenticateUser("OS_UserName", "OS_Password", 1 // LDAP , securityGroupsTbl); if (retVal == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) { // your code here to process security groups } } catch (OException e) { OConsole.oprint ("Invalid Username/Password. \n"); Util.exitFail(); } finally { securityGroupsTbl.destroy(); } } }

### `cXExcRuleLoad`

```java
public static OLF_RETURN_CODE cXExcRuleLoad(int clusterId, Table retTbl) throws OException
```

Use this to load the connex exception rule values for all its properties. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- clusterId - Jbroker group cluster id
- retTbl - A newly allocated table with no columns and rows

**Returns:** On success the passed in retTbl will be valid with values for the rules On failure OException is thrown and passed in retTbl will be unchanged

**Throws**
- OException - OException thrown if database operations fail

**AvsFunction:** CXExcRuleLoad

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table allRulesDetailTbl = Table.tableNew(); int brokergroupid = 1111; try { ConnexUtilityBase.cXExcRuleLoad(brokergroupid, allRulesDetailTbl); } catch(OException ex) { System.out.print("Error loading connex exception rules " + ex.getMessage()); } allRulesDetailTbl.destroy(); } }

### `jbrokerRuleRequest`

```java
public static OLF_RETURN_CODE jbrokerRuleRequest( JBROKER_RULE_REQ reqType, Table retTbl, Table argT) throws OException
```

Based on the enum type that was passed it is to be used to run a tpm wflow or a broadcast or get list of tpm definitions and id's. PREREQUISITES: Except for enum type RUN_BROADCAST for retTbl argument pass a new table with no columns and rows MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- reqType - Request type for running rule action
- retTbl - A new table containing no columns and rows
- argT - Table containing values for selected rule action type

**Returns:** For enum type GET_TPM_TABLE on success retTbl will contain tpm defnition names and ids For enum type RUN_WFLOW on success retTbl will contain the process instance id that was successfully started For enum type RUN_BROADCAST retrurned value indicates success or fail

**Throws**
- OException - for RUN_WFLOW OException thrown if definition not authorized

**AvsFunction:** jbrokerRuleRequest

**Example:** import COM.olf.adapter.framework.CXActivityHandlerJMS; import com.olf.openjvs.*; import com.olf.openjvs.enums.BROADCAST_CATEGORIES; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.JBROKER_RULE_REQ; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { broadcast(); getTpmIds(); dotpmwflow(); } private void dotpmwflow() throws OException { Table excInfo = Tpm.createVariableTable(); Tpm.addStringToVariableTable(excInfo, "StringProperty", "StringValue"); Tpm.addIntToVariableTable(excInfo, "IntProperty", 1); int tpmDefId = 11111; Table tempTbl = Table.tableNew(); tempTbl.addCol("bpmID", COL_TYPE_ENUM.COL_INT); tempTbl.addCol("bpmName", COL_TYPE_ENUM.COL_STRING); tempTbl.addCol("tpmVars", COL_TYPE_ENUM.COL_TABLE); tempTbl.addRow(); tempTbl.setInt(1, 1, tpmDefId); tempTbl.setString(2, 1, "tpmDefnName"); tempTbl.setTable(3, 1, excInfo); Table retTbl = Table.tableNew(); ConnexUtilityBase.jbrokerRuleRequest(JBROKER_RULE_REQ.RUN_WFLOW, retTbl, tempTbl); long processID = retTbl.getInt64(1, 1); tempTbl.destroy(); } private void getTpmIds() throws OException { Table tpmTbl = null; try { tpmTbl = Table.tableNew(); ConnexUtilityBase.jbrokerRuleRequest(JBROKER_RULE_REQ.GET_TPM_TABLE, tpmTbl, null); } catch(OException ex) {} } private void broadcast() throws OException { Table tempTbl = Table.tableNew(); tempTbl.addCol("msgBody", COL_TYPE_ENUM.COL_STRING); tempTbl.addCol("priority", COL_TYPE_ENUM.COL_INT); tempTbl.addCol("type", COL_TYPE_ENUM.COL_INT); tempTbl.addCol("selVals", COL_TYPE_ENUM.COL_TABLE); tempTbl.addRow(); tempTbl.setString(1, 1, "body"); tempTbl.setInt(2, 1, 1); tempTbl.setInt(3, 1, BROADCAST_CATEGORIES.PERSON.toInt()); Table selVals = Table.tableNew(); selVals.addCol("Values", COL_TYPE_ENUM.COL_STRING); tempTbl.setTable(4, 1, selVals); selVals.addRow(); selVals.addRow(); selVals.setString(1, 1, "address1"); selVals.setString(1, 2, "address2"); try { ConnexUtilityBase.jbrokerRuleRequest(JBROKER_RULE_REQ.RUN_BROADCAST, null, tempTbl); } catch (OException ex) { System.out.print(ex.getMessage()); } tempTbl.destroy(); } }

### `getProcessedNSTag`

```java
public static java.lang.String getProcessedNSTag(java.lang.String tag) throws OException
```

Method will return a failure on recieving or generating a null tag. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- tag - XML tag name for namespace removal baised on gateway properity.

**Returns:** Returns the recieved tag without namespace.

**Throws**
- OException

**AvsFunction:** OC_GetProcessedNSTag

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.cxplugins.util.MethodUtil; public class Test implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); // // Get the sub-table that contains all the fields and their values. // tb = argt.getTable( ConnexUtilityBase.getProcessedNSTag(OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TAG.toInt()), 1); tbFieldTbl = tb.getTable( ConnexUtilityBase.getProcessedNSTag(OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_TAG.toInt()), 1); Util.exitSucceed(); } }

### `getRemovedNamespaceFlag`

```java
public static int getRemovedNamespaceFlag() throws OException
```

Method will return the 'remove_namespace' flag for namespace removal determination.. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** Returns the current Gataway's 'remove_namespace' flag for namespace removal determination.

**Throws**
- OException

**AvsFunction:** OC_GetRemovedNamespaceFlag

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.ConnexUtility; public class Test implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); // // Get the sub-table that contains all the fields and their values. // tb = argt.getTable( (ConnexUtilityBase.getRemovedNamespaceFlag()? "tradeBuilder" : "tb:tradeBuilder"), 1); Util.exitSucceed(); } }

### `suppressPushErrors`

```java
public static void suppressPushErrors() throws OException
```

A user can utilize this function in a Connex Method Main or Post Process plugin, to override the "SuppressPushPluginErrors" Engine cluster property setting to publish out an XML message that contains error information (rather than the desired object XML). Otherwise, the error would be logged and no message would be sent to an awaiting client application. MINIMUM_SYSTEM_VERSION: V102

**Throws**
- OException

**AvsFunction:** OC_SuppressPushErrors

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; // The USER table must be already in the database. t = Table.tableNew("USER_Table1"); //The SuppressPushErrors() originates from a client request for a user to be able to suppress push errors //from a plugin, so a user upstream application does not need to throw these messages away. ConnexUtility.suppressPushErrors(); ConnexUtility.getUserData(t); t.viewTable(); t.destroy(); } }

### `getCustomProcessName`

```java
public static java.lang.String getCustomProcessName() throws OException
```

No description documented.

**Throws**
- OException

### `logMethodActivity`

```java
public static int logMethodActivity( ENUM_OC_ACT_LOG_LEVEL eActivityLevel, ENUM_OC_LOG_METHOD_ACTIVITY_CODE eActivityCode, java.lang.String pszActivityMsg, ENUM_OC_ACT_DATA_STATE eActivityDataState, ENUM_OC_ACT_DATA_FORMAT eActivityDataFormat, java.lang.String pszActivityData) throws OException
```

This function allows the logging from a Connex Method plugin. It is controlled by the method logging property of the method as an on/off switch. It uses the available engine properties to determine the level.

**Parameters**
- eActivityLevel - The activity log level specifies the level to log (e.g., Error_Fatal, Checkpoint, Info_Debug_Low, Disabled, etc.).
- eActivityCode - The activity code is code pertaining to the processing of a particular method (e.g., Started, Initializing, Done, etc.).
- pszActivityMsg - The activity message specifies the message of the activity.
- eActivityDataState - The activity data state specifies the data state (e.g., None, Request, Processing, Error, etc.).
- eActivityDataFormat - The activity data format specifies the data format of the activity (e.g. XML, String, Table, Object, etc.).
- pszActivityData - The activity data is the data of the activity.

**Returns:** On a success, it will return OLF_RETURN_SUCCEED. On failure, it will throw OException or return error code.

**Throws**
- OException - If the function is not run inside of a Connex Engine, the exception 'Connex functionality called from non-Connex context.' will be thrown.

**AvsFunction:** OC_Script_LogMethodActivity

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int retval; retval = ConnexUtility.logMethodActivity(ENUM_OC_ACT_LOG_LEVEL.OC_ACT_LOG_ERROR_FATAL, ENUM_OC_LOG_METHOD_ACTIVITY_CODE.OC_ACT_LOG_METHOD_STARTED, "Testing Log Method Activity", ENUM_OC_ACT_DATA_STATE.OC_ACT_DATA_STATE_ERROR, ENUM_OC_ACT_DATA_FORMAT.OC_ACT_DATA_FORMAT_STRING, "Activity Data Placeholder"); if (retval <= 0) { OConsole.oprint("Log method activity failed to log. Check for olisten messages."); } } catch(OException ex) { OConsole.oprint(ex.getMessage()); } } }

### `scriptGetRequestExecutingMethodName`

```java
public static java.lang.String scriptGetRequestExecutingMethodName() throws OException
```

Retrieves the name of current method that is being executed by a request to a Connex Cluster. This method is similar to scriptGetRequestMethodName() but will return the overloaded method name if called on invocation of an overloaded method. PREREQUISITES: Exposed to OpenJVS only. This function can only be called from within a Connex Engine and will throw an exception when called from a toolkit application. MINIMUM_SYSTEM_VERSION: V14 SPECIFIC_CONTEXT: This function can only be called from within a Connex Engine.

**Returns:** Returns a string containing the name of current method that is being executed by a request to a Connex Cluster.If run from an overloaded method in Connnex, will return the overloaded method name.

**Throws**
- OException - The function will throw an exception if the method name cannot be retrieved. This function can only be called from within a Connex Engine and will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetExecutingMethodName

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtility.scriptGetRequestExecutingMethodName(); OConsole.oprint(name); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString x_string; String xml_string, errorStr; x_string = Str.xstringNew(); xml_string = ConnexUtilityBase.getJobXml("10234"); if (Str.len(xml_string) <= 0){ errorStr = Str.xstringGetString(x_string); if (Str.len(errorStr) <= 0){ OConsole.oprint(errorStr); } else { OConsole.oprint("no XML available for specified job."); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString x_string; String xml_string, errorStr; x_string = Str.xstringNew(); xml_string = ConnexUtilityBase.getJobXml("10234", OC_XML_TYPES_ENUM.REQUEST_XML.toInt()); if (Str.len(xml_string) <= 0){ errorStr = Str.xstringGetString(x_string); if (Str.len(errorStr) <= 0){ OConsole.oprint(errorStr); } else { OConsole.oprint("no XML available for specified job."); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString x_string; String xml_string, errorStr; x_string = Str.xstringNew(); xml_string = ConnexUtilityBase.getJobXml("10234", OC_XML_TYPES_ENUM.REQUEST_XML.toInt(), x_string); if (Str.len(xml_string) <= 0){ errorStr = Str.xstringGetString(x_string); if (Str.len(errorStr) <= 0){ OConsole.oprint(errorStr); } else { OConsole.oprint("no XML available for specified job."); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString x_string; String xml_string, errorStr; x_string = Str.xstringNew(); xml_string = ConnexUtilityBase.getJobXml("10234", OC_XML_TYPES_ENUM.REQUEST_XML.toInt(), x_string, 0); if (Str.len(xml_string) <= 0){ errorStr = Str.xstringGetString(x_string); if (Str.len(errorStr) <= 0){ OConsole.oprint(errorStr); } else { OConsole.oprint("no XML available for specified job."); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString xstring; Table xmlTable; String errorStr; xstring = Str.xstringNew(); xmlTable = Util.NULL_TABLE; xmlTable = ConnexUtilityBase.getJobXmlAsTable("10234"); if (xmlTable != Util.NULL_TABLE){ errorStr = Str.xstringGetString(xstring); if (Str.len(errorStr) == 0){ OConsole.oprint (errorStr); } else { OConsole.oprint ("no XML available for specified job."); } } else { xmlTable.viewTable(); xmlTable.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString xstring; Table xmlTable; String errorStr; xstring = Str.xstringNew(); xmlTable = Util.NULL_TABLE; xmlTable = ConnexUtilityBase.getJobXmlAsTable("10234", OC_XML_TYPES_ENUM.REQUEST_XML.toInt()); if (xmlTable != Util.NULL_TABLE){ errorStr = Str.xstringGetString(xstring); if (Str.len(errorStr) == 0){ OConsole.oprint (errorStr); } else { OConsole.oprint ("no XML available for specified job."); } } else { xmlTable.viewTable(); xmlTable.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString xstring; Table xmlTable; String errorStr; xstring = Str.xstringNew(); xmlTable = Util.NULL_TABLE; xmlTable = ConnexUtilityBase.getJobXmlAsTable("10234", OC_XML_TYPES_ENUM.REQUEST_XML.toInt(), xstring); if (xmlTable != Util.NULL_TABLE){ errorStr = Str.xstringGetString(xstring); if (Str.len(errorStr) == 0){ OConsole.oprint (errorStr); } else { OConsole.oprint ("no XML available for specified job."); } } else { xmlTable.viewTable(); xmlTable.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { XString xstring; Table xmlTable; String errorStr; xstring = Str.xstringNew(); xmlTable = Util.NULL_TABLE; xmlTable = ConnexUtilityBase.getJobXmlAsTable("10234", OC_XML_TYPES_ENUM.REQUEST_XML.toInt(), xstring, 0); if (xmlTable != Util.NULL_TABLE){ errorStr = Str.xstringGetString(xstring); if (Str.len(errorStr) == 0){ OConsole.oprint (errorStr); } else { OConsole.oprint ("no XML available for specified job."); } } else { xmlTable.viewTable(); xmlTable.destroy(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = ConnexUtilityBase.retrieveEngineProperties(20134); property_table.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = ConnexUtilityBase.retrieveEngineProperties(20134, 1); property_table.viewTable(); } }
```

```java
Function used for OpenLink Internal Use Only.
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = ConnexUtilityBase.retrieveGatewayProperties("ICEGateway"); property_table.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = ConnexUtilityBase.retrieveGatewayProperties("ICEGateway", 1); property_table.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table detailsTbl, badResultsTbl; int retVal, totalRows; detailsTbl = Table.tableNew("Classpath Details"); retVal = ConnexUtilityBase.validateClasspathForGateway(20004, "MyClasspath", detailsTbl); if (retVal <= 0){ // Obtain the bad results and publish them out.. badResultsTbl = detailsTbl.getTable("bad_value", 1); totalRows = badResultsTbl.getNumRows(); for (int row = 1; row <= totalRows; row++){ OConsole.oprint("Classpath problem: Cannot locate " + badResultsTbl.getString(1, row)); } detailsTbl.destroy(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String db_name; db_name = ConnexUtilityBase.scriptGetDbName(); OConsole.oprint(db_name); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String db_server_name; db_server_name = ConnexUtilityBase.scriptGetDbServerName(); OConsole.oprint(db_server_name); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetClusterName(); OConsole.oprint(name); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetServiceName(); OConsole.oprint(name); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int id; id = ConnexUtilityBase.scriptGetClusterID(); OConsole.oprint(id); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int id; id = ConnexUtilityBase.scriptGetServiceID(); OConsole.oprint(id); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int id; id = ConnexUtilityBase.scriptGetXmlEngineID(); OConsole.oprint(id); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int id; id = ConnexUtilityBase.scriptGetServerNodeID(); OConsole.oprint(id); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetServerNodeName(); OConsole.oprint(name); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestStyleSheet(); OConsole.oprint(name); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestJobID(); OConsole.oprint(name); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestSenderName(); OConsole.oprint(name); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int id; id = ConnexUtilityBase.scriptGetRequestSenderID(); OConsole.oprint(id); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestGatewayName(); //MQGateway OConsole.oprint(name); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestGatewayInstanceName(); //MQGateway 2 = second instance of MQGateway OConsole.oprint(name); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestGatewayGroupName(); //MQGateway_1 = second gateway group OConsole.oprint(name); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestUserName(); OConsole.oprint(name); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestClientID(); OConsole.oprint(name); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestClientTag(); OConsole.oprint(name); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int id; id = ConnexUtilityBase.scriptGetRequestMethodID(); OConsole.oprint(id); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestMethodClassName(); OConsole.oprint(name); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestMethodName(); OConsole.oprint(name); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int id; id = ConnexUtilityBase.scriptGetRequestMethodProcessPartyCodesFlag(); OConsole.oprint(id); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int id; id = ConnexUtilityBase.scriptGetRequestMethodDisableDatatypeFlag(); OConsole.oprint(id); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (ConnexUtilityBase.scriptHasMethodPreProcess() != 0){ // Do something } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; int tran_num = 20001; //Retrieve A Transaction try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } if (ConnexUtilityBase.scriptHasMethodPostProcess() != 0){ // This copies the transaction and stores it for usage by the post process of this method. ConnexUtilityBase.scriptSetTran(tran); } //Destroy Retrieved A Transaction tran.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestClientMethodID(); OConsole.oprint(name); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestClientMethodTag(); OConsole.oprint(name); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table cnx_tbl; cnx_tbl = ConnexUtilityBase.scriptGetRequestMethodConnections(); cnx_tbl.viewTable(); cnx_tbl.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table oc_info; oc_info = ConnexUtilityBase.scriptGetRequestDetailsTable(); oc_info.viewTable(); oc_info.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String hospitalStatusStr, messageIdStr, messageSubIdStr, methodName, methodPhaseStr, errorMessage; int gatewayId, errorCode; if (ConnexUtilityBase.scriptIsThereAMethodException() != 0){ hospitalStatusStr = ConnexUtilityBase.scriptGetMethodExceptionHospitalStatus(); gatewayId = ConnexUtilityBase.scriptGetMethodExceptionSenderId(); // Equivalent to the Request ID from the Request XML messageIdStr = ConnexUtilityBase.scriptGetMethodExceptionMessageId(); // Equivalent to the Client Method ID from the Request XML. messageSubIdStr = ConnexUtilityBase.scriptGetMethodExceptionMessageSubId(); methodName = ConnexUtilityBase.scriptGetMethodExceptionMethodName(); // Method Phase - Initialization, Pre-Process, Main, or Post-Process. methodPhaseStr = ConnexUtilityBase.scriptGetMethodExceptionMethodPhase(); errorCode = ConnexUtilityBase.scriptGetMethodExceptionErrorCode(); errorMessage = ConnexUtilityBase.scriptGetMethodExceptionErrorMessage(); } else { hospitalStatusStr = "Unknown"; gatewayId = 0; messageIdStr = "Unknown"; messageSubIdStr = "Unknown"; methodName = "Unknown"; methodPhaseStr = "Unknown"; errorCode = 0; errorMessage = "Unknown"; } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table requestTbl; int documentId; requestTbl = ConnexUtilityBase.scriptGetRequestArgTable(); documentId = 0; if (requestTbl.getColNum("doc_id") > 0){ documentId = requestTbl.getInt("doc_id", 1); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtilityBase.scriptGetRequestXml(); OConsole.oprint(name); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = ConnexUtilityBase.scriptGetRequestSrcInfoTable(); t.viewTable(); t.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String errMsg; int errorCode; errMsg = ""; errorCode = 8; OConsole.oprint("\n" + errMsg + "\n"); ConnexUtilityBase.setReturnStatus(errorCode, errMsg, Util.NULL_TABLE); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Table tempTbl, argt; String errMsg; argt = context.getArgumentsTable(); // Retrieve Tran Data tran = ConnexUtilityBase.tradeBuilderToTran(argt); if (Transaction.isNull(tran) != 0){ tempTbl = ConnexUtilityBase.getReturnStatusTable(); errMsg = tempTbl.getString(2, 1); OConsole.oprint("\n" + errMsg + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table inputData = Util.NULL_TABLE, convertedInputData; // Convert the data to doubles to allow proper datatyping. // If any of the data is formatted as either 32ND, 64TH or 128TH, conversion cannot be completed. convertedInputData = convert_point_data_to_doubles(inputData); inputData.destroy(); ConnexUtilityBase.setReturnTable(convertedInputData, OC_DATATYPES_ENUM.OC_DATATYPE_CURVE.toInt()); } public Table convert_point_data_to_doubles(Table points) throws OException{ Table doubles; doubles = Table.tableNew(); // convert here return doubles; } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String return_xml_str = ""; Table table_to_convert = Util.NULL_TABLE; ConnexUtilityBase.setReturnXml(return_xml_str, table_to_convert); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String return_xml_str = ""; Table table_to_convert = Util.NULL_TABLE; ConnexUtilityBase.setReturnXml(return_xml_str, table_to_convert, 1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table objectTable, tempTable; String argumentTag = "", argNameSpace = "", subTableName, tag1 = "", tag1NameSpace = "", tag2NameSpace = ""; int retVal; tempTable = Table.tableNew(); objectTable = Table.tableNew(); subTableName = "subTable"; // Set the proper name on the sub table. objectTable.setTableName(argumentTag); retVal = ConnexUtilityBase.setXMLNameSpaceOnTable(objectTable, argNameSpace); if (objectTable.getColNum(subTableName) > 0){ // Sub Object supplied. If there is a sub-table, set the proper table name. if (objectTable.getColType(subTableName) == COL_TYPE_ENUM.COL_TABLE.toInt()){ tempTable = objectTable.getTable(subTableName, 1); if (tempTable != Util.NULL_TABLE){ tempTable.setTableName(subTableName); // Set the name space on the sub table. if (Str.iEqual(subTableName, tag1) == 1){ retVal = ConnexUtilityBase.setXMLNameSpaceOnTable(tempTable, tag1NameSpace); } else { retVal = ConnexUtilityBase.setXMLNameSpaceOnTable(tempTable, tag2NameSpace); } } } if (objectTable.getColType( subTableName) != COL_TYPE_ENUM.COL_TABLE.toInt() || tempTable == Util.NULL_TABLE){ // // The sub object is null (COL_TYPE_ENUM.COL_TABLE) or has no content (COL_TYPE_ENUM.COL_STRING). Set the name // space on the parent party object, to include the sub object as well. An empty // table column will be remoed from the XML output by the table-to-XML function. // if (Str.iEqual(subTableName, tag1) == 1){ retVal = ConnexUtilityBase.setXMLNameSpaceOnTable(objectTable, argNameSpace + " " + tag1NameSpace); } else { retVal = ConnexUtilityBase.setXMLNameSpaceOnTable(objectTable, argNameSpace + " " + tag2NameSpace); } } } } }
```

```java
package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table curveData = Util.NULL_TABLE, errorLog; String curveName, errMsg; int curveId, totalErrors; // Verify that the argt has a valid curve name at a minimum. curveName = curveData.getString(ConnexUtilityBase.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_CURVE_NAME_TAG.toInt()), 1); // Verify that the found name is valid. Allow for case insensitivity. curveId = ConnexCurve.getCurveId(curveName); if (curveId < 0){ // // Check for a Logged Error. // totalErrors = ConnexUtilityBase.numErrorsInErrorLog(); if (totalErrors > 0){ errorLog = ConnexUtilityBase.retrieveErrorLog(); errMsg = "CURVE PROCESS: "; for (int row = 1; row <= totalErrors; row++){ // OC error Log: Col 1(Int) = error type; Col 2(String) = error msg if (errorLog.getInt(1, row) == OC_ERRORLOG_MSG_TYPES_ENUM.OC_ERRORLOG_FAILURE.toInt()){ // ErrorLog entry = 0, WarningLog entry = 1 errMsg = errMsg + errorLog.getString(2, row); } } //error_proc(errMsg, OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); } else { //error_proc("CURVE PROCESS: Unknown curve specified!", OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); } Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String curveName, errMsg; Table curveData = Util.NULL_TABLE, errorLog; int curveId, totalErrors; // Verify that the argt has a valid curve name at a minimum. curveName = curveData.getString(ConnexUtilityBase.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_CURVE_NAME_TAG.toInt()), 1); // Verify that the found name is valid. Allow for case insensitivity. curveId = ConnexCurve.getCurveId(curveName); if (curveId < 0){ // // Check for a Logged Error. // totalErrors = ConnexUtilityBase.numErrorsInErrorLog(); if (totalErrors > 0){ errorLog = ConnexUtilityBase.retrieveErrorLog(); errMsg = "CURVE PROCESS: "; for (int row = 1; row <= totalErrors; row++){ // OC error Log: Col 1(Int) = error type; Col 2(String) = error msg if (errorLog.getInt(1, row) == OC_ERRORLOG_MSG_TYPES_ENUM.OC_ERRORLOG_FAILURE.toInt()){ // ErrorLog entry = 0, WarningLog entry = 1 errMsg = errMsg + errorLog.getString( 2, row); } } //error_proc(errMsg, OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); } else { //error_proc("CURVE PROCESS: Unknown curve specified!", OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); } Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table aux_data, tb, retData, argt; argt = context.getArgumentsTable(); // Retrieve the resultant tradebuilder from a tradeRetrieve method call. tb = argt.getTable(1, 1); // Create an auxiliary table of data and set it into the resultant table for return. aux_data = Table.tableNew(); aux_data.addCol("time", COL_TYPE_ENUM.COL_INT); aux_data.addCol("amount", COL_TYPE_ENUM.COL_DOUBLE); aux_data.addNumRows(3); aux_data.setInt(1, 1, 1); aux_data.setInt(1, 2, 2); aux_data.setInt(1, 3, 3); aux_data.setDouble(2, 1, 10.0); aux_data.setDouble(2, 2, 100.0); aux_data.setDouble(2, 3, 1000.0); ConnexUtilityBase.setObjectAuxData(tb, aux_data, OC_DATATYPES_ENUM.OC_DATATYPE_TRADEBUILDER.toInt()); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table aux_data, tb, retData, argt; argt = context.getArgumentsTable(); // Retrieve the resultant tradebuilder from a tradeRetrieve method call. tb = argt.getTable(1, 1); // Create an auxiliary table of data and set it into the resultant table for return. aux_data = Table.tableNew(); aux_data.addCol("time", COL_TYPE_ENUM.COL_INT); aux_data.addCol("amount", COL_TYPE_ENUM.COL_DOUBLE); aux_data.addNumRows(3); aux_data.setInt(1, 1, 1); aux_data.setInt(1, 2, 2); aux_data.setInt(1, 3, 3); aux_data.setDouble(2, 1, 10.0); aux_data.setDouble(2, 2, 100.0); aux_data.setDouble(2, 3, 1000.0); ConnexUtilityBase.setObjectAuxData(tb, aux_data, OC_DATATYPES_ENUM.OC_DATATYPE_TRADEBUILDER.toInt(), 1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // ConnexUtilityBase.getObjectAuxData allow the retrieval of auxiliary data transported during the // execution of an OC method and cannot be used to retrieve auxdata set // using OC_setObjectAuxdata Table tb, aux_data, argt; argt = context.getArgumentsTable(); // Retrieve aux data from the original request argument. tb = argt.getTable( 2, 1); aux_data = ConnexUtilityBase.getObjectAuxData(tb, OC_DATATYPES_ENUM.OC_DATATYPE_TRADEBUILDER.toInt()); // This data can now be saved to the database using other available functions. aux_data.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // ConnexUtilityBase.getObjectAuxData allow the retrieval of auxiliary data transported during the // execution of an OC method and cannot be used to retrieve auxdata set // using OC_setObjectAuxdata Table tb, aux_data, argt; argt = context.getArgumentsTable(); // Retrieve aux data from the original request argument. tb = argt.getTable( 2, 1); aux_data = ConnexUtilityBase.getObjectAuxData(tb, OC_DATATYPES_ENUM.OC_DATATYPE_TRADEBUILDER.toInt(), OC_AUXDATA_RETURN_TYPES_ENUM.OBJECT_RETURN_COMPLETE_AUXDATA.toInt()); // This data can now be saved to the database using other available functions. aux_data.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id; Table push_data; String errorStr; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; push_data = Table.tableNew("Push Data"); push_data.addCol("tran_num", COL_TYPE_ENUM.COL_INT); push_data.addRow(); push_data.setInt(1, 1, tranNum); // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Trigger an existing/configured OC push method. log_id = ConnexUtilityBase.triggerPush("pushTrade", // push_interface_name push_data); push_data.destroy(); //freeing up system resources if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); OConsole.oprint("\nTESTPUSH TRADE ERROR:" + errorStr + "\n"); } Str.xstringDestroy(err_xstring); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id; Table push_data; String errorStr; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; push_data = Table.tableNew("Push Data"); push_data.addCol("tran_num", COL_TYPE_ENUM.COL_INT); push_data.addRow(); push_data.setInt(1, 1, tranNum); // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Trigger an existing/configured OC push method. log_id = ConnexUtilityBase.triggerPush("pushTrade", // push_interface_name push_data, 13); // user_data1 push_data.destroy(); //freeing up system resources if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); OConsole.oprint("\nTESTPUSH TRADE ERROR:" + errorStr + "\n"); } Str.xstringDestroy(err_xstring); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id; Table push_data; String errorStr; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; push_data = Table.tableNew("Push Data"); push_data.addCol("tran_num", COL_TYPE_ENUM.COL_INT); push_data.addRow(); push_data.setInt(1, 1, tranNum); // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Trigger an existing/configured OC push method. log_id = ConnexUtilityBase.triggerPush("pushTrade", // push_interface_name push_data, 13, // user_data1 14); // user_data2 push_data.destroy(); //freeing up system resources if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); OConsole.oprint("\nTESTPUSH TRADE ERROR:" + errorStr + "\n"); } Str.xstringDestroy(err_xstring); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id; Table push_data; String errorStr; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; push_data = Table.tableNew("Push Data"); push_data.addCol("tran_num", COL_TYPE_ENUM.COL_INT); push_data.addRow(); push_data.setInt(1, 1, tranNum); // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Trigger an existing/configured OC push method. log_id = ConnexUtilityBase.triggerPush("pushTrade", // push_interface_name push_data, 13, // user_data1 14, // user_data2 err_xstring); push_data.destroy(); //freeing up system resources if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); OConsole.oprint("\nTESTPUSH TRADE ERROR:" + errorStr + "\n"); } Str.xstringDestroy(err_xstring); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id; Table push_data; String errorStr; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; push_data = Table.tableNew("Push Data"); push_data.addCol("tran_num", COL_TYPE_ENUM.COL_INT); push_data.addRow(); push_data.setInt(1, 1, tranNum); // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Trigger an existing/configured OC push method. log_id = ConnexUtilityBase.triggerPushNoTracking("pushTrade", // push_interface_name push_data); push_data.destroy(); //freeing up system resources if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); OConsole.oprint("\nTESTPUSH TRADE ERROR:" + errorStr + "\n"); } Str.xstringDestroy(err_xstring); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id; Table push_data; String errorStr; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; push_data = Table.tableNew("Push Data"); push_data.addCol("tran_num", COL_TYPE_ENUM.COL_INT); push_data.addRow(); push_data.setInt(1, 1, tranNum); // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Trigger an existing/configured OC push method. log_id = ConnexUtilityBase.triggerPushNoTracking("pushTrade", // push_interface_name push_data, err_xstring); push_data.destroy(); //freeing up system resources if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); OConsole.oprint("\nTESTPUSH TRADE ERROR:" + errorStr + "\n"); } Str.xstringDestroy(err_xstring); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject – database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXml(subject, myString); if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXml(subject, oldXml); argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject – database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXml(subject, myString, 1); // Job Logging if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXml(subject, oldXml, 1); // Job Logging argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject – database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXml(subject, myString, 1, // Job Logging 1); // Xml Logging if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXml(subject, oldXml, 1, // Job Logging 1); // Xml Logging argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject – database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXml(subject, myString, 1, // Job Logging 1, // Xml Logging "Default"); // Service Group if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXml(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default"); // Service Group argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject – database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXml(subject, myString, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1); // Certified Delivery if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXml(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1); // Certified Delivery argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject – database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXml(subject, myString, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0); // Encryption if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXml(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0); // Encryption argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject – database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXml(subject, myString, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption 11); // User Data1 if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXml(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption 11); // User Data1 argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject – database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXml(subject, myString, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption 11, // User Data1 12); // User Data2 if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXml(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption 11, // User Data1 12); // User Data2 argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject – database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXml(subject, myString, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption 11, // User Data1 12, // User Data2 auto_complete); // auto_complete if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXml(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption 11, // User Data1 12, // User Data2 1); // auto_complete argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject – database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXml(subject, myString, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption 11, // User Data1 12, // User Data2 auto_complete, // auto_complete "opservice_logid"); // id_xml_tag if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXml(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption 11, // User Data1 12, // User Data2 1, // auto_complete ""); // id_xml_tag argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject – database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXml(subject, myString, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption 11, // User Data1 12, // User Data2 auto_complete, // auto_complete "opservice_logid", // id_xml_tag 0); // push_compaction if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXml(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption 11, // User Data1 12, // User Data2 1, // auto_complete "", // id_xml_tag 0); // push_compaction argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject – database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXml(subject, myString, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption 11, // User Data1 12, // User Data2 auto_complete, // auto_complete "opservice_logid", // id_xml_tag 0, // push_compaction err_xstring); if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXml(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption 11, // User Data1 12, // User Data2 1, // auto_complete "", // id_xml_tag 0, // push_compaction err_xstring); argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject – database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXmlNoTracking(subject, myString); if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXmlNoTracking(subject, oldXml); argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject – database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXmlNoTracking(subject, myString, 1); // Job Logging if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXmlNoTracking(subject, oldXml, 1); // Job Logging argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject – database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXmlNoTracking(subject, myString, 1, // Job Logging 1); // Xml Logging if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXmlNoTracking(subject, oldXml, 1, // Job Logging 1); // Xml Logging argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject – database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXmlNoTracking(subject, myString, 1, // Job Logging 1, // Xml Logging "Default"); // Service Group if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXmlNoTracking(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default"); // Service Group argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject – database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXmlNoTracking(subject, myString, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1); // Certified Delivery if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXmlNoTracking(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1); // Certified Delivery argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject – database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXmlNoTracking(subject, myString, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0); // Encryption if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXmlNoTracking(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0); // Encryption argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject – database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXmlNoTracking(subject, myString, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption "opservice_logid"); // id_xml_tag if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXmlNoTracking(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption ""); // id_xml_tag argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject – database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXmlNoTracking(subject, myString, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption "opservice_logid", // id_xml_tag 0); // push_compaction if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXmlNoTracking(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption "", // id_xml_tag 0); // push_compaction argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum, log_id, auto_complete; Table rawTable, additionalIdTable, argTbl; String myString, errorStr, oldXml, subject; Transaction myTran = null; XString err_xstring; // tranNum is the unique transaction number for an existing deal tranNum = 115239; // auto complete flag. auto_complete = 0; // subject – database.server.XXXXX subject = "dev1_v52.SUNORA.pushedXML"; // Retrieve back a transaction pointer try { myTran = Transaction.retrieve(tranNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tranNum); Util.exitFail(); } // Creates a table that holds deal specifics. additionalIdTable = Table.tableNew("Additional Table"); rawTable = myTran.createExportTable(1, additionalIdTable); additionalIdTable.destroy(); // Add a column to hold the ops service log id to allow the insertion of the // unique op_servive_run_id into the XML. rawTable.addCol("opservice_logid", COL_TYPE_ENUM.COL_STRING); // Set a value for the opservice_logid because doNotAllEmptyTags is // set during table to XML conversion. Otherwise tag will be removed. rawTable.setString("opservice_logid", 1, "-1"); // Convert the table to XML. myString = rawTable.tableToXMLString( 0, // substitution 0, // substitution char "<!DOCTYPE power SYSTEM \"powerTrade.dtd\">", // Doc Type "", // Style Sheet 1, // doNotAllowEmptyTags 1); // skipDataTypes // Initialize an xstring, in case an error is generated. err_xstring = Str.xstringNew(); // Push out the XML. log_id = ConnexUtilityBase.pushXmlNoTracking(subject, myString, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption "opservice_logid", // id_xml_tag 0, // push_compaction err_xstring); if (log_id <= 0){ errorStr = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + errorStr + "\n"); Util.exitFail(); } if (auto_complete == 0){ // The following code can be used in the OP Service Log Monitoring // script to rerun an incomplete/failed job. First retrieve back // the xml and then initiate another push. Note that the previous // job must be completed first to keep the log clean. argTbl = OpService.retrieveCustomLogEntryArgTable(log_id); oldXml = argTbl.getString(1, 1); OpService.setComplete(Str.intToStr(log_id)); // Push out the same XML log_id = ConnexUtilityBase.pushXmlNoTracking(subject, oldXml, 1, // Job Logging 1, // Xml Logging "Default", // Service Group 1, // Certified Delivery 0, // Encryption "", // id_xml_tag 0, // push_compaction err_xstring); argTbl.destroy(); } Str.xstringDestroy(err_xstring); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String xml_str, error_str; int retval; XString err_xstring; err_xstring = Str.xstringNew(); xml_str = "<tag1>data1</tag1>"; // Any XML that makes sense. retval = ConnexUtilityBase.triggerGateway("ExampleGateway", // Gateway Name ""); // Gateway Group if (retval <= 0){ error_str = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + error_str + "\n"); Util.exitFail(); } Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String xml_str, error_str; int retval; XString err_xstring; err_xstring = Str.xstringNew(); xml_str = "<tag1>data1</tag1>"; // Any XML that makes sense. retval = ConnexUtilityBase.triggerGateway("ExampleGateway", // Gateway Name "", // Gateway Group xml_str); if (retval <= 0){ error_str = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + error_str + "\n"); Util.exitFail(); } Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String xml_str, error_str; int retval; XString err_xstring; err_xstring = Str.xstringNew(); xml_str = "<tag1>data1</tag1>"; // Any XML that makes sense. retval = ConnexUtilityBase.triggerGateway("ExampleGateway", // Gateway Name "", // Gateway Group xml_str, "extension1"); if (retval <= 0){ error_str = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + error_str + "\n"); Util.exitFail(); } Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String xml_str, error_str; int retval; XString err_xstring; err_xstring = Str.xstringNew(); xml_str = "<tag1>data1</tag1>"; // Any XML that makes sense. retval = ConnexUtilityBase.triggerGateway("ExampleGateway", // Gateway Name "", // Gateway Group xml_str, "extension1", 0); //certified_delivery=0 if (retval <= 0){ error_str = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + error_str + "\n"); Util.exitFail(); } Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String xml_str, error_str; int retval; XString err_xstring; err_xstring = Str.xstringNew(); xml_str = "<tag1>data1</tag1>"; // Any XML that makes sense. retval = ConnexUtilityBase.triggerGateway("ExampleGateway", // Gateway Name "", // Gateway Group xml_str, "extension1", 0, //certified_delivery=0 0); //write_to_log=0 if (retval <= 0){ error_str = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + error_str + "\n"); Util.exitFail(); } Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String xml_str, error_str; int retval; XString err_xstring; err_xstring = Str.xstringNew(); xml_str = "<tag1>data1</tag1>"; // Any XML that makes sense. retval = ConnexUtilityBase.triggerGateway("ExampleGateway", // Gateway Name "", // Gateway Group xml_str, "extension1", 0, //certified_delivery=0 0, //write_to_log=0 0); //user_data1=0 if (retval <= 0){ error_str = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + error_str + "\n"); Util.exitFail(); } Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String xml_str, error_str; int retval; XString err_xstring; err_xstring = Str.xstringNew(); xml_str = "<tag1>data1</tag1>"; // Any XML that makes sense. retval = ConnexUtilityBase.triggerGateway("ExampleGateway", // Gateway Name "", // Gateway Group xml_str, "extension1", 0, //certified_delivery=0 0, //write_to_log=0 0, //user_data1=0 0); //user_data2=0 if (retval <= 0){ error_str = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + error_str + "\n"); Util.exitFail(); } Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String xml_str, error_str; int retval; XString err_xstring; err_xstring = Str.xstringNew(); xml_str = "<tag1>data1</tag1>"; // Any XML that makes sense. retval = ConnexUtilityBase.triggerGateway("ExampleGateway", // Gateway Name "", // Gateway Group xml_str, "extension1", 0, //certified_delivery=0 0, //write_to_log=0 0, //user_data1=0 0, //user_data2=0 1); //auto_complete=1 if (retval <= 0){ error_str = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + error_str + "\n"); Util.exitFail(); } Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String xml_str, error_str; int retval; XString err_xstring; err_xstring = Str.xstringNew(); xml_str = "<tag1>data1</tag1>"; // Any XML that makes sense. retval = ConnexUtilityBase.triggerGateway("ExampleGateway", // Gateway Name "", // Gateway Group xml_str, "extension1", 0, //certified_delivery=0 0, //write_to_log=0 0, //user_data1=0 0, //user_data2=0 1, //auto_complete=1 err_xstring); if (retval <= 0){ error_str = Str.xstringGetString(err_xstring); Str.xstringDestroy(err_xstring); OConsole.oprint("\nERROR:" + error_str + "\n"); Util.exitFail(); } Str.xstringDestroy(err_xstring); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt; argt = context.getArgumentsTable(); // Do not push out new deals. if (Str.iEqual(argt.getString("tran_status_name", 1), "New") == 1){ ConnexUtilityBase.abortPushMethod(); Util.exitSucceed(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt; argt = context.getArgumentsTable(); // Do not push out new deals. if (Str.iEqual(argt.getString("tran_status_name", 1), "New") == 1){ ConnexUtilityBase.abortPushMethod(1); Util.exitSucceed(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table returntClone; XString xErrString; int retVal; returntClone = Table.tableNew(); // Process the return. Change the table to an XHTML table and return it as such. xErrString = Str.xstringNew(); retVal = ConnexUtilityBase.returnTableAsXHTMLReport(returntClone); returntClone.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table returntClone; XString xErrString; int retVal; returntClone = Table.tableNew(); // Process the return. Change the table to an XHTML table and return it as such. xErrString = Str.xstringNew(); retVal = ConnexUtilityBase.returnTableAsXHTMLReport(returntClone, xErrString); returntClone.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table returntClone; XString xErrString; int retVal; returntClone = Table.tableNew(); // Process the return. Change the table to an XHTML table and return it as such. xErrString = Str.xstringNew(); retVal = ConnexUtilityBase.returnTableAsXHTMLReport(returntClone, xErrString, Util.NULL_TABLE); returntClone.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table returntClone; XString xErrString; int retVal; returntClone = Table.tableNew(); // Process the return. Change the table to an XHTML table and return it as such. xErrString = Str.xstringNew(); retVal = ConnexUtilityBase.returnTableAsXHTMLReport(returntClone, xErrString, Util.NULL_TABLE, 1); // Show hidden cols and rows returntClone.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table returntClone; XString xErrString; int retVal; returntClone = Table.tableNew(); // Process the return. Change the table to an XHTML table and return it as such. xErrString = Str.xstringNew(); retVal = ConnexUtilityBase.returnTableAsXHTMLReport(returntClone, xErrString, Util.NULL_TABLE, 1, // Show hidden cols and rows 1); // Toggle Amount returntClone.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table returntClone; XString xErrString; int retVal; returntClone = Table.tableNew(); // Process the return. Change the table to an XHTML table and return it as such. xErrString = Str.xstringNew(); retVal = ConnexUtilityBase.returnTableAsXHTMLReport(returntClone, xErrString, Util.NULL_TABLE, 1, // Show hidden cols and rows 1, // Toggle Amount ""); // Style sheet returntClone.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table returntClone; XString xErrString; int retVal; returntClone = Table.tableNew(); // Process the return. Change the table to an XHTML table and return it as such. xErrString = Str.xstringNew(); retVal = ConnexUtilityBase.returnTableAsXHTMLReport(returntClone, xErrString, Util.NULL_TABLE, 1, // Show hidden cols and rows 1, // Toggle Amount "", // Style sheet ""); // Image File returntClone.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String methodName; Table allMethods; int totalMethods; allMethods = Table.tableNew("Methods"); // retrieve all method names try { DBaseTable.loadFromDbWithSQL(allMethods, "method_name", "orien_methods", "1 = 1"); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); allMethods.destroy(); Util.exitFail(); } totalMethods = allMethods.getNumRows(); for (int row = 1; row <= totalMethods; row++){ methodName = allMethods.getString("method_name", row); // check if method is licensed. if (ConnexUtilityBase.isMethodLicensed(methodName) != 0){ // Licensed Method OConsole.oprint("\n "+ methodName + " is licensed.\n"); } else { // Not Licensed Method OConsole.oprint("\n "+ methodName + " is not licensed.\n"); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table returntClone, drillDown; String tableName, strSubject = "", strCol = "", strRow = ""; drillDown = Table.tableNew(); // Prepare a table for conversion to XHTML returntClone = Table.tableNew(); returntClone.addCol(ConnexUtilityBase.getArgumentColName( OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_REPORT_TABLE_TAG.toInt()), COL_TYPE_ENUM.COL_TABLE); // Give the position page details a name (valid xml) - tried to // name each page the page subject, but if the page subject // contained a space, the resulting xml was non-conforming. tableName = strSubject + " C" + strCol + "R" + strRow + " - DrillDown"; drillDown.setTableName( tableName); returntClone.setTable( ConnexUtilityBase.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_REPORT_TABLE_TAG.toInt()), returntClone.addRow(), drillDown.copyTable()); drillDown.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table returntClone, drillDown; String tableName, strSubject = "", strCol = "", strRow = ""; drillDown = Table.tableNew(); // Prepare a table for conversion to XHTML returntClone = Table.tableNew(); returntClone.addCol(ConnexUtilityBase.GetProcessedNSArgumentColName( OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_REPORT_TABLE_TAG.toInt()), COL_TYPE_ENUM.COL_TABLE); // Give the position page details a name (valid xml) - tried to // name each page the page subject, but if the page subject // contained a space, the resulting xml was non-conforming. tableName = strSubject + " C" + strCol + "R" + strRow + " - DrillDown"; drillDown.setTableName( tableName); returntClone.setTable( ConnexUtilityBase.GetProcessedNSArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_REPORTS_REPORT_TABLE_TAG.toInt()), returntClone.addRow(), drillDown.copyTable()); drillDown.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl, subTbl; String html_str, xml_str; // Define a sub table that can hold any data. subTbl = Table.tableNew("Sub Tbl"); subTbl.addCol("name", COL_TYPE_ENUM.COL_STRING); subTbl.addCol("value", COL_TYPE_ENUM.COL_INT); subTbl.addRow(); subTbl.setString("name", 1, "Mytag"); subTbl.setInt("value", 1, 7); // Define a parent table to hold the created html String reportTbl = Table.tableNew("REPORT"); reportTbl.addCol( "DATA", COL_TYPE_ENUM.COL_STRING); // Indicate that column one of the table will contain a HTML String and that // the special characters should not be converted (ie >, <). Failure to // specifiy this function will cause escape sequences (ie >, <, // respectively) to be created in place of the special characters. ConnexUtilityBase.disableHTMLCharConversion(reportTbl, 1); reportTbl.addRow(); // Convert the table to an HTML String. Output will look as follows: // <html:HEAD> // <html:TITLE>Sub Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub Tbl</html:CAPTION> // <html:CAPTION id="time">DATE: 14-Jan-2002   TIME: 11:36:40 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">        7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // html_str = ConnexUtilityBase.tableToHTML(subTbl); // // Imbed the HTML as a String in a table. // reportTbl.setString( 1, 1, html_str); subTbl.destroy(); // // Convert the table to an XML String. Output will look as follows: // <?xml version="1.0"?> // <REPORT> // <DATA datatype="str"> // <html:HEAD> // <html:TITLE>Sub Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub Tbl</html:CAPTION> // <html:CAPTION id="time">DATE: 14-Jan-2002   TIME: 11:53:04 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">        7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // </DATA> // </REPORT> xml_str = reportTbl.tableToXMLString( 0, // substitution 0, // substitution char "", // doc type "", // syle sheet 0, // doNotAllowEmptyTags 0); // skipDataTypes OConsole.oprint(xml_str); reportTbl.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl, subTbl; String html_str, xml_str; // Define a sub table that can hold any data. subTbl = Table.tableNew("Sub Tbl"); subTbl.addCol("name", COL_TYPE_ENUM.COL_STRING); subTbl.addCol("value", COL_TYPE_ENUM.COL_INT); subTbl.addRow(); subTbl.setString("name", 1, "Mytag"); subTbl.setInt("value", 1, 7); // Define a parent table to hold the created html String reportTbl = Table.tableNew("REPORT"); reportTbl.addCol( "DATA", COL_TYPE_ENUM.COL_STRING); // Indicate that column one of the table will contain a HTML String and that // the special characters should not be converted (ie >, <). Failure to // specifiy this function will cause escape sequences (ie >, <, // respectively) to be created in place of the special characters. ConnexUtilityBase.disableHTMLCharConversion(reportTbl, 1); reportTbl.addRow(); // Convert the table to an HTML String. Output will look as follows: // <html:HEAD> // <html:TITLE>Sub Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub Tbl</html:CAPTION> // <html:CAPTION id="time">DATE: 14-Jan-2002   TIME: 11:36:40 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">        7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // html_str = ConnexUtilityBase.tableToHTML(subTbl, Util.NULL_TABLE); // // Imbed the HTML as a String in a table. // reportTbl.setString( 1, 1, html_str); subTbl.destroy(); // // Convert the table to an XML String. Output will look as follows: // <?xml version="1.0"?> // <REPORT> // <DATA datatype="str"> // <html:HEAD> // <html:TITLE>Sub Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub Tbl</html:CAPTION> // <html:CAPTION id="time">DATE: 14-Jan-2002   TIME: 11:53:04 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">        7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // </DATA> // </REPORT> xml_str = reportTbl.tableToXMLString( 0, // substitution 0, // substitution char "", // doc type "", // syle sheet 0, // doNotAllowEmptyTags 0); // skipDataTypes OConsole.oprint(xml_str); reportTbl.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl, subTbl; String html_str, xml_str; // Define a sub table that can hold any data. subTbl = Table.tableNew("Sub Tbl"); subTbl.addCol("name", COL_TYPE_ENUM.COL_STRING); subTbl.addCol("value", COL_TYPE_ENUM.COL_INT); subTbl.addRow(); subTbl.setString("name", 1, "Mytag"); subTbl.setInt("value", 1, 7); // Define a parent table to hold the created html String reportTbl = Table.tableNew("REPORT"); reportTbl.addCol( "DATA", COL_TYPE_ENUM.COL_STRING); // Indicate that column one of the table will contain a HTML String and that // the special characters should not be converted (ie >, <). Failure to // specifiy this function will cause escape sequences (ie >, <, // respectively) to be created in place of the special characters. ConnexUtilityBase.disableHTMLCharConversion(reportTbl, 1); reportTbl.addRow(); // Convert the table to an HTML String. Output will look as follows: // <html:HEAD> // <html:TITLE>Sub Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub Tbl</html:CAPTION> // <html:CAPTION id="time">DATE: 14-Jan-2002   TIME: 11:36:40 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">        7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // html_str = ConnexUtilityBase.tableToHTML(subTbl, Util.NULL_TABLE, 0); // cell spacing // // Imbed the HTML as a String in a table. // reportTbl.setString( 1, 1, html_str); subTbl.destroy(); // // Convert the table to an XML String. Output will look as follows: // <?xml version="1.0"?> // <REPORT> // <DATA datatype="str"> // <html:HEAD> // <html:TITLE>Sub Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub Tbl</html:CAPTION> // <html:CAPTION id="time">DATE: 14-Jan-2002   TIME: 11:53:04 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">        7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // </DATA> // </REPORT> xml_str = reportTbl.tableToXMLString( 0, // substitution 0, // substitution char "", // doc type "", // syle sheet 0, // doNotAllowEmptyTags 0); // skipDataTypes OConsole.oprint(xml_str); reportTbl.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl, subTbl; String html_str, xml_str; // Define a sub table that can hold any data. subTbl = Table.tableNew("Sub Tbl"); subTbl.addCol("name", COL_TYPE_ENUM.COL_STRING); subTbl.addCol("value", COL_TYPE_ENUM.COL_INT); subTbl.addRow(); subTbl.setString("name", 1, "Mytag"); subTbl.setInt("value", 1, 7); // Define a parent table to hold the created html String reportTbl = Table.tableNew("REPORT"); reportTbl.addCol( "DATA", COL_TYPE_ENUM.COL_STRING); // Indicate that column one of the table will contain a HTML String and that // the special characters should not be converted (ie >, <). Failure to // specifiy this function will cause escape sequences (ie >, <, // respectively) to be created in place of the special characters. ConnexUtilityBase.disableHTMLCharConversion(reportTbl, 1); reportTbl.addRow(); // Convert the table to an HTML String. Output will look as follows: // <html:HEAD> // <html:TITLE>Sub Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub Tbl</html:CAPTION> // <html:CAPTION id="time">DATE: 14-Jan-2002   TIME: 11:36:40 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">        7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // html_str = ConnexUtilityBase.tableToHTML(subTbl, Util.NULL_TABLE, 0, // cell spacing 12); // indent // // Imbed the HTML as a String in a table. // reportTbl.setString( 1, 1, html_str); subTbl.destroy(); // // Convert the table to an XML String. Output will look as follows: // <?xml version="1.0"?> // <REPORT> // <DATA datatype="str"> // <html:HEAD> // <html:TITLE>Sub Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub Tbl</html:CAPTION> // <html:CAPTION id="time">DATE: 14-Jan-2002   TIME: 11:53:04 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">        7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // </DATA> // </REPORT> xml_str = reportTbl.tableToXMLString( 0, // substitution 0, // substitution char "", // doc type "", // syle sheet 0, // doNotAllowEmptyTags 0); // skipDataTypes OConsole.oprint(xml_str); reportTbl.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl, subTbl; String html_str, xml_str; // Define a sub table that can hold any data. subTbl = Table.tableNew("Sub Tbl"); subTbl.addCol("name", COL_TYPE_ENUM.COL_STRING); subTbl.addCol("value", COL_TYPE_ENUM.COL_INT); subTbl.addRow(); subTbl.setString("name", 1, "Mytag"); subTbl.setInt("value", 1, 7); // Define a parent table to hold the created html String reportTbl = Table.tableNew("REPORT"); reportTbl.addCol( "DATA", COL_TYPE_ENUM.COL_STRING); // Indicate that column one of the table will contain a HTML String and that // the special characters should not be converted (ie >, <). Failure to // specifiy this function will cause escape sequences (ie >, <, // respectively) to be created in place of the special characters. ConnexUtilityBase.disableHTMLCharConversion(reportTbl, 1); reportTbl.addRow(); // Convert the table to an HTML String. Output will look as follows: // <html:HEAD> // <html:TITLE>Sub Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub Tbl</html:CAPTION> // <html:CAPTION id="time">DATE: 14-Jan-2002   TIME: 11:36:40 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">        7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // html_str = ConnexUtilityBase.tableToHTML(subTbl, Util.NULL_TABLE, 0, // cell spacing 12, // indent ""); // style sheet // // Imbed the HTML as a String in a table. // reportTbl.setString( 1, 1, html_str); subTbl.destroy(); // // Convert the table to an XML String. Output will look as follows: // <?xml version="1.0"?> // <REPORT> // <DATA datatype="str"> // <html:HEAD> // <html:TITLE>Sub Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub Tbl</html:CAPTION> // <html:CAPTION id="time">DATE: 14-Jan-2002   TIME: 11:53:04 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">        7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // </DATA> // </REPORT> xml_str = reportTbl.tableToXMLString( 0, // substitution 0, // substitution char "", // doc type "", // syle sheet 0, // doNotAllowEmptyTags 0); // skipDataTypes OConsole.oprint(xml_str); reportTbl.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl, subTbl; String html_str, xml_str; // Define a sub table that can hold any data. subTbl = Table.tableNew("Sub Tbl"); subTbl.addCol("name", COL_TYPE_ENUM.COL_STRING); subTbl.addCol("value", COL_TYPE_ENUM.COL_INT); subTbl.addRow(); subTbl.setString("name", 1, "Mytag"); subTbl.setInt("value", 1, 7); // Define a parent table to hold the created html String reportTbl = Table.tableNew("REPORT"); reportTbl.addCol( "DATA", COL_TYPE_ENUM.COL_STRING); // Indicate that column one of the table will contain a HTML String and that // the special characters should not be converted (ie >, <). Failure to // specifiy this function will cause escape sequences (ie >, <, // respectively) to be created in place of the special characters. ConnexUtilityBase.disableHTMLCharConversion(reportTbl, 1); reportTbl.addRow(); // Convert the table to an HTML String. Output will look as follows: // <html:HEAD> // <html:TITLE>Sub Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub Tbl</html:CAPTION> // <html:CAPTION id="time">DATE: 14-Jan-2002   TIME: 11:36:40 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">        7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // html_str = ConnexUtilityBase.tableToHTML(subTbl, Util.NULL_TABLE, 0, // cell spacing 12, // indent "", // style sheet ""); // image // // Imbed the HTML as a String in a table. // reportTbl.setString( 1, 1, html_str); subTbl.destroy(); // // Convert the table to an XML String. Output will look as follows: // <?xml version="1.0"?> // <REPORT> // <DATA datatype="str"> // <html:HEAD> // <html:TITLE>Sub Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub Tbl</html:CAPTION> // <html:CAPTION id="time">DATE: 14-Jan-2002   TIME: 11:53:04 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">        7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // </DATA> // </REPORT> xml_str = reportTbl.tableToXMLString( 0, // substitution 0, // substitution char "", // doc type "", // syle sheet 0, // doNotAllowEmptyTags 0); // skipDataTypes OConsole.oprint(xml_str); reportTbl.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl, subTbl; String html_str, xml_str; // Define a sub table that can hold any data. subTbl = Table.tableNew("Sub Tbl"); subTbl.addCol("name", COL_TYPE_ENUM.COL_STRING); subTbl.addCol("value", COL_TYPE_ENUM.COL_INT); subTbl.addRow(); subTbl.setString("name", 1, "Mytag"); subTbl.setInt("value", 1, 7); // Define a parent table to hold the created html String reportTbl = Table.tableNew("REPORT"); reportTbl.addCol( "DATA", COL_TYPE_ENUM.COL_STRING); // Indicate that column one of the table will contain a HTML String and that // the special characters should not be converted (ie >, <). Failure to // specifiy this function will cause escape sequences (ie >, <, // respectively) to be created in place of the special characters. ConnexUtilityBase.disableHTMLCharConversion(reportTbl, 1); reportTbl.addRow(); // Convert the table to an HTML String. Output will look as follows: // <html:HEAD> // <html:TITLE>Sub Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub Tbl</html:CAPTION> // <html:CAPTION id="time">DATE: 14-Jan-2002   TIME: 11:36:40 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">        7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // html_str = ConnexUtilityBase.tableToHTML(subTbl, Util.NULL_TABLE, 0, // cell spacing 12, // indent "", // style sheet "", // image OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_XHTML.toInt()); // // Imbed the HTML as a String in a table. // reportTbl.setString( 1, 1, html_str); subTbl.destroy(); // // Convert the table to an XML String. Output will look as follows: // <?xml version="1.0"?> // <REPORT> // <DATA datatype="str"> // <html:HEAD> // <html:TITLE>Sub Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub Tbl</html:CAPTION> // <html:CAPTION id="time">DATE: 14-Jan-2002   TIME: 11:53:04 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">        7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // </DATA> // </REPORT> xml_str = reportTbl.tableToXMLString( 0, // substitution 0, // substitution char "", // doc type "", // syle sheet 0, // doNotAllowEmptyTags 0); // skipDataTypes OConsole.oprint(xml_str); reportTbl.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl, subTbl; String html_str, xml_str; // Define a sub table that can hold any data. subTbl = Table.tableNew("Sub Tbl"); subTbl.addCol("name", COL_TYPE_ENUM.COL_STRING); subTbl.addCol("value", COL_TYPE_ENUM.COL_INT); subTbl.addRow(); subTbl.setString("name", 1, "Mytag"); subTbl.setInt("value", 1, 7); // Define a parent table to hold the created html String reportTbl = Table.tableNew("REPORT"); reportTbl.addCol( "DATA", COL_TYPE_ENUM.COL_STRING); // Indicate that column one of the table will contain a HTML String and that // the special characters should not be converted (ie >, <). Failure to // specifiy this function will cause escape sequences (ie >, <, // respectively) to be created in place of the special characters. ConnexUtilityBase.disableHTMLCharConversion(reportTbl, 1); reportTbl.addRow(); // Convert the table to an HTML String. Output will look as follows: // <html:HEAD> // <html:TITLE>Sub Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub Tbl</html:CAPTION> // <html:CAPTION id="time">DATE: 14-Jan-2002   TIME: 11:36:40 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">        7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // html_str = ConnexUtilityBase.tableToHTML(subTbl, Util.NULL_TABLE, 0, // cell spacing 12, // indent "", // style sheet "", // image OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_XHTML.toInt(), OC_SGML_SPACE_CONVERSION_TYPES_ENUM.SPACES_CONVERT_TO_SPECIAL_CHAR.toInt()); // // Imbed the HTML as a String in a table. // reportTbl.setString( 1, 1, html_str); subTbl.destroy(); // // Convert the table to an XML String. Output will look as follows: // <?xml version="1.0"?> // <REPORT> // <DATA datatype="str"> // <html:HEAD> // <html:TITLE>Sub Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub Tbl</html:CAPTION> // <html:CAPTION id="time">DATE: 14-Jan-2002   TIME: 11:53:04 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">        7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // </DATA> // </REPORT> xml_str = reportTbl.tableToXMLString( 0, // substitution 0, // substitution char "", // doc type "", // syle sheet 0, // doNotAllowEmptyTags 0); // skipDataTypes OConsole.oprint(xml_str); reportTbl.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl, subTbl; String html_str, xml_str; // Define a sub table that can hold any data. subTbl = Table.tableNew("Sub Tbl"); subTbl.addCol("name", COL_TYPE_ENUM.COL_STRING); subTbl.addCol("value", COL_TYPE_ENUM.COL_INT); subTbl.addRow(); subTbl.setString("name", 1, "Mytag"); subTbl.setInt("value", 1, 7); // Define a parent table to hold the created html String reportTbl = Table.tableNew("REPORT"); reportTbl.addCol( "DATA", COL_TYPE_ENUM.COL_STRING); // Indicate that column one of the table will contain a HTML String and that // the special characters should not be converted (ie >, <). Failure to // specifiy this function will cause escape sequences (ie >, <, // respectively) to be created in place of the special characters. ConnexUtilityBase.disableHTMLCharConversion(reportTbl, 1); reportTbl.addRow(); // Convert the table to an HTML String. Output will look as follows: // <html:HEAD> // <html:TITLE>Sub Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub Tbl</html:CAPTION> // <html:CAPTION id="time">DATE: 14-Jan-2002   TIME: 11:36:40 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">        7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // html_str = ConnexUtilityBase.tableToHTML(subTbl, Util.NULL_TABLE, 0, // cell spacing 12, // indent "", // style sheet "", // image OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_XHTML.toInt(), OC_SGML_SPACE_CONVERSION_TYPES_ENUM.SPACES_CONVERT_TO_SPECIAL_CHAR.toInt(), 1); //toggle_amount // // Imbed the HTML as a String in a table. // reportTbl.setString( 1, 1, html_str); subTbl.destroy(); // // Convert the table to an XML String. Output will look as follows: // <?xml version="1.0"?> // <REPORT> // <DATA datatype="str"> // <html:HEAD> // <html:TITLE>Sub Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub Tbl</html:CAPTION> // <html:CAPTION id="time">DATE: 14-Jan-2002   TIME: 11:53:04 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">        7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // </DATA> // </REPORT> xml_str = reportTbl.tableToXMLString( 0, // substitution 0, // substitution char "", // doc type "", // syle sheet 0, // doNotAllowEmptyTags 0); // skipDataTypes OConsole.oprint(xml_str); reportTbl.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl, subTbl; String html_str, xml_str; // Define a sub table that can hold any data. subTbl = Table.tableNew("Sub Tbl"); subTbl.addCol("name", COL_TYPE_ENUM.COL_STRING); subTbl.addCol("value", COL_TYPE_ENUM.COL_INT); subTbl.addRow(); subTbl.setString("name", 1, "Mytag"); subTbl.setInt("value", 1, 7); // Define a parent table to hold the created html String reportTbl = Table.tableNew("REPORT"); reportTbl.addCol( "DATA", COL_TYPE_ENUM.COL_STRING); // Indicate that column one of the table will contain a HTML String and that // the special characters should not be converted (ie >, <). Failure to // specifiy this function will cause escape sequences (ie >, <, // respectively) to be created in place of the special characters. ConnexUtilityBase.disableHTMLCharConversion(reportTbl, 1); reportTbl.addRow(); // Convert the table to an HTML String. Output will look as follows: // <html:HEAD> // <html:TITLE>Sub Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub Tbl</html:CAPTION> // <html:CAPTION id="time">DATE: 14-Jan-2002   TIME: 11:36:40 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">        7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // html_str = ConnexUtilityBase.tableToHTML(subTbl, Util.NULL_TABLE, 0, // cell spacing 12, // indent "", // style sheet "", // image OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_XHTML.toInt(), OC_SGML_SPACE_CONVERSION_TYPES_ENUM.SPACES_CONVERT_TO_SPECIAL_CHAR.toInt(), 1, //toggle_amount 0); // Show hidden cols and rows // // Imbed the HTML as a String in a table. // reportTbl.setString( 1, 1, html_str); subTbl.destroy(); // // Convert the table to an XML String. Output will look as follows: // <?xml version="1.0"?> // <REPORT> // <DATA datatype="str"> // <html:HEAD> // <html:TITLE>Sub Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub Tbl</html:CAPTION> // <html:CAPTION id="time">DATE: 14-Jan-2002   TIME: 11:53:04 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">        7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // </DATA> // </REPORT> xml_str = reportTbl.tableToXMLString( 0, // substitution 0, // substitution char "", // doc type "", // syle sheet 0, // doNotAllowEmptyTags 0); // skipDataTypes OConsole.oprint(xml_str); reportTbl.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String systemPathStr; systemPathStr = ConnexUtilityBase.getSystemVirtualReportPath(); OConsole.oprint("\n Virtual Report Path " + systemPathStr + "\n"); } }
```

```java
package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String urlStr, pathStr, filenameStr; // Build a url (or path) to a file // // Some location. pathStr = "http://www.olf.com"; // The name of a file that can be found at the specified location. // Optional. filenameStr = "test.xml"; // Build a url from the path and filename (if supplied). urlStr = ConnexUtilityBase.reportPathToURL(pathStr); // urlStr = http://www.olf.com/test.xml OConsole.oprint(urlStr); // Some path. pathStr = "d://abacus//olf"; // The name of a file that can be found in a directory specified by the path. // Optional. filenameStr = "test.mls"; urlStr = ConnexUtilityBase.reportPathToURL(pathStr); // if running on Windows, urlStr = d:\abacus\olf\test.mls, because the // OC_PATH_SLASH_CONVERSION_OPTIONS_ENUM.CONVERT_SLASHES_FOR_OS enum was specified. } }
```

```java
package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String urlStr, pathStr, filenameStr; // Build a url (or path) to a file // // Some location. pathStr = "http://www.olf.com"; // The name of a file that can be found at the specified location. // Optional. filenameStr = "test.xml"; // Build a url from the path and filename (if supplied). urlStr = ConnexUtilityBase.reportPathToURL(pathStr, OC_PATH_SLASH_CONVERSION_OPTIONS_ENUM.CONVERT_SLASHES_BYPASS.toInt()); // urlStr = http://www.olf.com/test.xml OConsole.oprint(urlStr); // Some path. pathStr = "d://abacus//olf"; // The name of a file that can be found in a directory specified by the path. // Optional. filenameStr = "test.mls"; urlStr = ConnexUtilityBase.reportPathToURL(pathStr, OC_PATH_SLASH_CONVERSION_OPTIONS_ENUM.CONVERT_SLASHES_FOR_OS.toInt()); // if running on Windows, urlStr = d:\abacus\olf\test.mls, because the // OC_PATH_SLASH_CONVERSION_OPTIONS_ENUM.CONVERT_SLASHES_FOR_OS enum was specified. } }
```

```java
package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String urlStr, pathStr, filenameStr; // Build a url (or path) to a file // // Some location. pathStr = "http://www.olf.com"; // The name of a file that can be found at the specified location. // Optional. filenameStr = "test.xml"; // Build a url from the path and filename (if supplied). urlStr = ConnexUtilityBase.reportPathToURL(pathStr, OC_PATH_SLASH_CONVERSION_OPTIONS_ENUM.CONVERT_SLASHES_BYPASS.toInt(), filenameStr); // urlStr = http://www.olf.com/test.xml OConsole.oprint(urlStr); // Some path. pathStr = "d://abacus//olf"; // The name of a file that can be found in a directory specified by the path. // Optional. filenameStr = "test.mls"; urlStr = ConnexUtilityBase.reportPathToURL(pathStr, OC_PATH_SLASH_CONVERSION_OPTIONS_ENUM.CONVERT_SLASHES_FOR_OS.toInt(), filenameStr); // if running on Windows, urlStr = d:\abacus\olf\test.mls, because the // OC_PATH_SLASH_CONVERSION_OPTIONS_ENUM.CONVERT_SLASHES_FOR_OS enum was specified. } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl; Table subTbl; String html_str, xml_str; // Define a sub table that can hold any data. subTbl = Table.tableNew("Sub Tbl"); subTbl.addCol("name", COL_TYPE_ENUM.COL_STRING); subTbl.addCol("value", COL_TYPE_ENUM.COL_INT); subTbl.addRow(); subTbl.setString("name", 1, "Mytag"); subTbl.setInt("value", 1, 7); // Define a parent table to hold the created html String reportTbl = Table.tableNew("REPORT"); reportTbl.addCol("DATA", COL_TYPE_ENUM.COL_STRING); // Indicate that column one of the table will contain a HTML String and that // the special characters should not be converted (ie >, <). Failure to // specifiy this function will cause escape sequences (ie >, <, // respectively) to be created in place of the special characters. ConnexUtilityBase.disableHTMLCharConversion(reportTbl, 1); reportTbl.addRow(); // Convert the table to an HTML String. Output will look as follows: // <html:HEAD> // <html:TITLE>Sub Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub Tbl</html:CAPTION> // <html:CAPTION id="time">DATE: 14-Jan-2002   TIME: 11:36:40 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">        7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // html_str = ConnexUtilityBase.tableToHTML(subTbl, Util.NULL_TABLE, 0, // cell spacing 12, // indent "", // style sheet "", // image OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_XHTML.toInt(), OC_SGML_SPACE_CONVERSION_TYPES_ENUM.SPACES_CONVERT_TO_SPECIAL_CHAR.toInt(), 1, //toggle_amount , 0); // Show hidden cols and rows // // Imbed the HTML as a String in a table. // reportTbl.setString(1, 1, html_str); subTbl.destroy(); // // Convert the table to an XML String. Output will look as follows: // <?xml version="1.0"?> // <REPORT> // <DATA datatype="str"> // <html:HEAD> // <html:TITLE>Sub Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub Tbl</html:CAPTION> // <html:CAPTION id="time">DATE: 14-Jan-2002   TIME: 11:53:04 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">        7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // </DATA> // </REPORT> xml_str = reportTbl.tableToXMLString( 0, // substitution 0, // substitution char "", // doc type "", // syle sheet 0, // doNotAllowEmptyTags 0); // skipDataTypes OConsole.oprint(xml_str); reportTbl.destroy(); } }
```

```java
package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reportTbl; Table subTbl; String html_str, xml_str; // Define a sub table that can hold any data. subTbl = Table.tableNew("Sub Tbl"); subTbl.addCol("name", COL_TYPE_ENUM.COL_STRING); subTbl.addCol("value", COL_TYPE_ENUM.COL_INT); subTbl.addRow(); subTbl.setString("name", 1, "Mytag"); subTbl.setInt("value", 1, 7); // Define a parent table to hold the created html String reportTbl = Table.tableNew("REPORT"); reportTbl.addCol("DATA", COL_TYPE_ENUM.COL_STRING); // Indicate that column one of the table will contain a HTML String and that // the special characters should not be converted (ie >, <). Failure to // specifiy this function will cause escape sequences (ie >, <, // respectively) to be created in place of the special characters. ConnexUtilityBase.disableHTMLSpecialCharConversion(reportTbl, 1); reportTbl.addRow(); // Convert the table to an HTML String. Output will look as follows: // <html:HEAD> // <html:TITLE>Sub Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub Tbl</html:CAPTION> // <html:CAPTION id="time">DATE: 14-Jan-2002   TIME: 11:36:40 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">        7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // html_str = ConnexUtilityBase.tableToHTML(subTbl, Util.NULL_TABLE, 0, // cell spacing 12, // indent "", // style sheet "", // image OC_TABLE_SGML_TYPES_ENUM.OUTPUT_TYPE_XHTML.toInt(), OC_SGML_SPACE_CONVERSION_TYPES_ENUM.SPACES_CONVERT_TO_SPECIAL_CHAR.toInt(), 1, //toggle_amount , 0); // Show hidden cols and rows // // Imbed the HTML as a String in a table. // reportTbl.setString(1, 1, html_str); subTbl.destroy(); // // Convert the table to an XML String. Output will look as follows: // <?xml version="1.0"?> // <REPORT> // <DATA datatype="str"> // <html:HEAD> // <html:TITLE>Sub Tbl</html:TITLE> // </html:HEAD> // <html:BODY> // <html:Table cellspacing="0"> // <html:CAPTION id="name">Sub Tbl</html:CAPTION> // <html:CAPTION id="time">DATE: 14-Jan-2002   TIME: 11:53:04 AM</html:CAPTION> // <html:TR class="heading" id="R0" level="-1"> // <html:TH class="data-str" id="R0C0" datatype="str" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">name</html:TH> // <html:TH class="data-int" id="R0C1" datatype="int" format="COL_FORMAT_TYPE_ENUM.FMT_NONE" hidden="no">value</html:TH> // </html:TR> // <html:TR class="data0" id="R1" level="0" hidden="no"> // <html:TD class="data-str" id="R1C0" datatype="str">Mytag</html:TD> // <html:TD class="data-int" id="R1C1" datatype="int">        7</html:TD> // </html:TR> // </html:Table> // </html:BODY> // </DATA> // </REPORT> xml_str = reportTbl.tableToXMLString( 0, // substitution 0, // substitution char "", // doc type "", // syle sheet 0, // doNotAllowEmptyTags 0); // skipDataTypes OConsole.oprint(xml_str); reportTbl.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, service_type = 0; String import_path; //The path and file name of the OC Configuration file. import_path = " c:\\standard\\oc\\orien_config.out"; retval = ConnexUtilityBase.importConfiguration(service_type, import_path); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint ("\n Failed to import " + import_path + "\n"); Util.exitFail(); } else { OConsole.oprint ("\n Import of " + import_path + " successful \n"); Util.exitSucceed(); } } }
```

```java
This function is not supported.
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = Table.tableNew(); // populate property_table ConnexUtilityBase.importGateway("ICEGateway", "javaw.exe", "w:\\java\\jdk1.4\\bin\\javaw.exe ", "-classpath %IceClasspath% COM.olf.adapter.framework.OrienAdapter", "Gateway to capture trades", "Standard Xml", 1); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = Table.tableNew(); // populate property_table ConnexUtilityBase.importGateway("ICEGateway", "javaw.exe", "w:\\java\\jdk1.4\\bin\\javaw.exe ", "-classpath %IceClasspath% COM.olf.adapter.framework.OrienAdapter", "Gateway to capture trades", "Standard Xml", 1, 1); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = Table.tableNew(); // populate property_table ConnexUtilityBase.importGateway("ICEGateway", "javaw.exe", "w:\\java\\jdk1.4\\bin\\javaw.exe ", "-classpath %IceClasspath% COM.olf.adapter.framework.OrienAdapter", "Gateway to capture trades", "Standard Xml", 1, 1, property_table); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = Table.tableNew(); // populate property_table ConnexUtilityBase.importGateway("ICEGateway", "javaw.exe", "w:\\java\\jdk1.4\\bin\\javaw.exe ", "-classpath %IceClasspath% COM.olf.adapter.framework.OrienAdapter", "Gateway to capture trades", "Standard Xml", 1, 1, property_table, "protocol_a"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = Table.tableNew(); // populate property_table ConnexUtilityBase.importGateway("ICEGateway", "javaw.exe", "w:\\java\\jdk1.4\\bin\\javaw.exe ", "-classpath %IceClasspath% COM.olf.adapter.framework.OrienAdapter", "Gateway to capture trades", "Standard Xml", 1, 1, property_table, "protocol_a", "protocol_a_version"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = Table.tableNew(); // populate property_table ConnexUtilityBase.importGateway("ICEGateway", "javaw.exe", "w:\\java\\jdk1.4\\bin\\javaw.exe ", "-classpath %IceClasspath% COM.olf.adapter.framework.OrienAdapter", "Gateway to capture trades", "Standard Xml", 1, 1, property_table, "protocol_a", "protocol_a_version", "protocol_b"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = Table.tableNew(); // populate property_table ConnexUtilityBase.importGateway("ICEGateway", "javaw.exe", "w:\\java\\jdk1.4\\bin\\javaw.exe ", "-classpath %IceClasspath% COM.olf.adapter.framework.OrienAdapter", "Gateway to capture trades", "Standard Xml", 1, 1, property_table, "protocol_a", "protocol_a_version", "protocol_b", "protocol_b_version"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = Table.tableNew(); // populate property_table ConnexUtilityBase.importGateway("ICEGateway", "javaw.exe", "w:\\java\\jdk1.4\\bin\\javaw.exe ", "-classpath %IceClasspath% COM.olf.adapter.framework.OrienAdapter", "Gateway to capture trades", "Standard Xml", 1, 1, property_table, "protocol_a", "protocol_a_version", "protocol_b", "protocol_b_version", 7); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = Table.tableNew(); // populate property_table ConnexUtilityBase.importGateway("ICEGateway", "javaw.exe", "w:\\java\\jdk1.4\\bin\\javaw.exe ", "-classpath %IceClasspath% COM.olf.adapter.framework.OrienAdapter", "Gateway to capture trades", "Standard Xml", 1, 1, property_table, "protocol_a", "protocol_a_version", "protocol_b", "protocol_b_version", 7, "code_version"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table property_table = Table.tableNew(); // populate property_table ConnexUtilityBase.importGateway("ICEGateway", "javaw.exe", "w:\\java\\jdk1.4\\bin\\javaw.exe ", "-classpath %IceClasspath% COM.olf.adapter.framework.OrienAdapter", "Gateway to capture trades", "Standard Xml", 1, 1, property_table, "protocol_a", "protocol_a_version", "protocol_b", "protocol_b_version", 7, "code_version", 0); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ConnexUtilityBase.importGatewayFromFile("import_file.csv"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table hospital_table = null; String hospital_ref = "MyHospitalRef0001"; int hospital_id = 0; int hospital_version_num = 0; int gateway_group_id = -1; String gateway_group_name = ""; String connex_engine_cluster_name = ""; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... try { hospital_table = ConnexUtility.retrieveHospitalRecords(gateway_group_id, hospital_id, hospital_ref); } catch (Exception e) { String final_error_message = "retrieveHospitalRecords failed : " + e.getMessage(); OConsole.print("\n" + final_error_message); throw new OException(final_error_message); } try { // Just looking for the single entry of this example, but there may be a need to cruise through records // if the retrieval is not filtered by a specific hospital id or ref. if (hospital_table.getNumRows() == 1) { hospital_id = hospital_table.getInt("oc_hospital_id", 1); hospital_version_num = hospital_table.getInt("version_num", 1); hospital_ref = hospital_table.getString("oc_hospital_ref", 1); connex_engine_cluster_name = hospital_table.getString("orien_service_group", 1); gateway_group_id = hospital_table.getInt("oc_adapter_id", 1); gateway_group_name = hospital_table.getString("oc_gateway_group", 1); // Get back the activity id which is the unique id of the record in the oc_activity_log table // that allows the retrieval of the message that was saved as part of the hospital entry. int activity_id = hospital_table.getInt("oc_log_activity_id", 1); // Retrieve the message that was saved as part of this version of the hospital entry. // OC_ACT_DATA_STATE_ERROR = 4 int data_state = 4; String saved_message = ConnexUtility.getJobXml("", data_state, null, activity_id); OConsole.print("\nRetrieved Message = " + saved_message); if (saved_message != null && !saved_message.isEmpty()) { // Send the request to 'replay' the hospital entry. // The rv service, network and daemon fileds allow the send to a different ECOM-based engine // cluster than the one that can be found by name. ConnexUtility.sendMsgHospitalRequest(hospital_id, hospital_version_num, hospital_ref, gateway_group_id, saved_message, connex_engine_cluster_name, gateway_group_name); } else OConsole.print("\n sendMsgHospitalRequest : no message found for activity_id = " + activity_id + " and data state = " + data_state); } else OConsole.print("\n sendMsgHospitalRequest : No records to process"); } catch (Exception e) { OConsole.print("\n sendMsgHospitalRequest failed : " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table hospital_table = null; String hospital_sub_ref = ""; int hospital_id = 0; int hospital_version_num = 0; int gateway_group_id = -1; String gateway_group_name = ""; String connex_engine_cluster_name = ""; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... try { hospital_table = ConnexUtility.retrieveHospitalRecords(gateway_group_id, hospital_id, hospital_ref); } catch (Exception e) { String final_error_message = "retrieveHospitalRecords failed : " + e.getMessage(); OConsole.print("\n" + final_error_message); throw new OException(final_error_message); } try { // Just looking for the single entry of this example, but there may be a need to cruise through records // if the retrieval is not filtered by a specific hospital id or ref. if (hospital_table.getNumRows() == 1) { hospital_id = hospital_table.getInt("oc_hospital_id", 1); hospital_version_num = hospital_table.getInt("version_num", 1); hospital_ref = hospital_table.getString("oc_hospital_ref", 1); connex_engine_cluster_name = hospital_table.getString("orien_service_group", 1); gateway_group_id = hospital_table.getInt("oc_adapter_id", 1); gateway_group_name = hospital_table.getString("oc_gateway_group", 1); // Get back the activity id which is the unique id of the record in the oc_activity_log table // that allows the retrieval of the message that was saved as part of the hospital entry. int activity_id = hospital_table.getInt("oc_log_activity_id", 1); // Specify the service,network and daemon, which detail the ability to connect to a spread // daemon to allow ECOM messaging as the Connex transport. This can communicate to a engine // cluster that is using the Grid Scheduler as the message broker. This only applies when // the connex engine cluster specified is ECOM-based. The function will default to utilize // the connection paramaters of the application if no values are set. String rv_service = ""; String rv_network = ""; String rv_daemon = ""; // Retrieve the message that was saved as part of this version of the hospital entry. // OC_ACT_DATA_STATE_ERROR = 4 int data_state = 4; String saved_message = ConnexUtility.getJobXml("", data_state, null, activity_id); OConsole.print("\nRetrieved Message = " + saved_message); if (saved_message != null && !saved_message.isEmpty()) { // Send the request to 'replay' the hospital entry. // The rv service, network and daemon fileds allow the send to a different ECOM-based engine // cluster than the one that can be found by name. ConnexUtility.sendMsgHospitalRequest(hospital_id, hospital_version_num, hospital_ref, gateway_group_id, saved_message, connex_engine_cluster_name, gateway_group_name, rv_service); } else OConsole.print("\n sendMsgHospitalRequest : no message found for activity_id = " + activity_id + " and data state = " + data_state); } else OConsole.print("\n sendMsgHospitalRequest : No records to process"); } catch (Exception e) { OConsole.print("\n sendMsgHospitalRequest failed : " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table hospital_table = null; String hospital_ref = "MyHospitalRef0001"; int hospital_id = 0; int hospital_version_num = 0; int gateway_group_id = -1; String gateway_group_name = ""; String connex_engine_cluster_name = ""; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... try { hospital_table = ConnexUtility.retrieveHospitalRecords(gateway_group_id, hospital_id, hospital_ref); } catch (Exception e) { String final_error_message = "retrieveHospitalRecords failed : " + e.getMessage(); OConsole.print("\n" + final_error_message); throw new OException(final_error_message); } try { // Just looking for the single entry of this example, but there may be a need to cruise through records // if the retrieval is not filtered by a specific hospital id or ref. if (hospital_table.getNumRows() == 1) { hospital_id = hospital_table.getInt("oc_hospital_id", 1); hospital_version_num = hospital_table.getInt("version_num", 1); hospital_ref = hospital_table.getString("oc_hospital_ref", 1); connex_engine_cluster_name = hospital_table.getString("orien_service_group", 1); gateway_group_id = hospital_table.getInt("oc_adapter_id", 1); gateway_group_name = hospital_table.getString("oc_gateway_group", 1); // Get back the activity id which is the unique id of the record in the oc_activity_log table // that allows the retrieval of the message that was saved as part of the hospital entry. int activity_id = hospital_table.getInt("oc_log_activity_id", 1); // Specify the service,network and daemon, which detail the ability to connect to a spread // daemon to allow ECOM messaging as the Connex transport. This can communicate to a engine // cluster that is using the Grid Scheduler as the message broker. This only applies when // the connex engine cluster specified is ECOM-based. The function will default to utilize // the connection paramaters of the application if no values are set. String rv_service = ""; String rv_network = ""; String rv_daemon = ""; // Retrieve the message that was saved as part of this version of the hospital entry. // OC_ACT_DATA_STATE_ERROR = 4 int data_state = 4; String saved_message = ConnexUtility.getJobXml("", data_state, null, activity_id); OConsole.print("\nRetrieved Message = " + saved_message); if (saved_message != null && !saved_message.isEmpty()) { // Send the request to 'replay' the hospital entry. // The rv service, network and daemon fileds allow the send to a different ECOM-based engine // cluster than the one that can be found by name. ConnexUtility.sendMsgHospitalRequest(hospital_id, hospital_version_num, hospital_ref, gateway_group_id, saved_message, connex_engine_cluster_name, gateway_group_name, rv_service, rv_network); } else OConsole.print("\n sendMsgHospitalRequest : no message found for activity_id = " + activity_id + " and data state = " + data_state); } else OConsole.print("\n sendMsgHospitalRequest : No records to process"); } catch (Exception e) { OConsole.print("\n sendMsgHospitalRequest failed : " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table hospital_table = null; String hospital_ref = "MyHospitalRef0001"; int hospital_id = 0; int hospital_version_num = 0; int gateway_group_id = -1; String gateway_group_name = ""; String connex_engine_cluster_name = ""; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... try { hospital_table = ConnexUtility.retrieveHospitalRecords(gateway_group_id, hospital_id, hospital_ref); } catch (Exception e) { String final_error_message = "retrieveHospitalRecords failed : " + e.getMessage(); OConsole.print("\n" + final_error_message); throw new OException(final_error_message); } try { // Just looking for the single entry of this example, but there may be a need to cruise through records // if the retrieval is not filtered by a specific hospital id or ref. if (hospital_table.getNumRows() == 1) { hospital_id = hospital_table.getInt("oc_hospital_id", 1); hospital_version_num = hospital_table.getInt("version_num", 1); hospital_ref = hospital_table.getString("oc_hospital_ref", 1); connex_engine_cluster_name = hospital_table.getString("orien_service_group", 1); gateway_group_id = hospital_table.getInt("oc_adapter_id", 1); gateway_group_name = hospital_table.getString("oc_gateway_group", 1); // Get back the activity id which is the unique id of the record in the oc_activity_log table // that allows the retrieval of the message that was saved as part of the hospital entry. int activity_id = hospital_table.getInt("oc_log_activity_id", 1); // Specify the service,network and daemon, which detail the ability to connect to a spread // daemon to allow ECOM messaging as the Connex transport. This can communicate to a engine // cluster that is using the Grid Scheduler as the message broker. This only applies when // the connex engine cluster specified is ECOM-based. The function will default to utilize // the connection paramaters of the application if no values are set. String rv_service = ""; String rv_network = ""; String rv_daemon = ""; // "NYSDCAPPV0029:19046" // Retrieve the message that was saved as part of this version of the hospital entry. // OC_ACT_DATA_STATE_ERROR = 4 int data_state = 4; String saved_message = ConnexUtility.getJobXml("", data_state, null, activity_id); OConsole.print("\nRetrieved Message = " + saved_message); if (saved_message != null && !saved_message.isEmpty()) { // Send the request to 'replay' the hospital entry. // The rv service, network and daemon fileds allow the send to a different ECOM-based engine // cluster than the one that can be found by name. ConnexUtility.sendMsgHospitalRequest(hospital_id, hospital_version_num, hospital_ref, gateway_group_id, saved_message, connex_engine_cluster_name, gateway_group_name, rv_service, rv_network, rv_daemon); } else OConsole.print("\n sendMsgHospitalRequest : no message found for activity_id = " + activity_id + " and data state = " + data_state); } else OConsole.print("\n sendMsgHospitalRequest : No records to process"); } catch (Exception e) { OConsole.print("\n sendMsgHospitalRequest failed : " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table hospital_table = null; String hospital_ref = "MyHospitalRef0001"; int hospital_id = 0; int hospital_version_num = 0; String gateway_group_name = ""; int gateway_group_id = -1; String gateway_instance_name = ""; String connex_engine_cluster_name = ""; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... try { hospital_table = ConnexUtility.retrieveHospitalRecords(gateway_group_id, hospital_id, hospital_ref); } catch (Exception e) { String final_error_message = "retrieveHospitalRecords failed : " + e.getMessage(); OConsole.print("\n" + final_error_message); throw new OException(final_error_message); } try { // Just looking for the single entry of this example, but there may be a need to cruise through records // if the retrieval is not filtered by a specific hospital id or ref. if (hospital_table.getNumRows() == 1) { hospital_id = hospital_table.getInt("oc_hospital_id", 1); hospital_version_num = hospital_table.getInt("version_num", 1); hospital_ref = hospital_table.getString("oc_hospital_ref", 1); connex_engine_cluster_name = hospital_table.getString("orien_service_group", 1); gateway_group_id = hospital_table.getInt("oc_adapter_id", 1); gateway_group_name = hospital_table.getString("oc_gateway_group", 1); // Get back the activity id which is the unique id of the record in the oc_activity_log table // that allows the retrieval of the message that was saved as part of the hospital entry. int activity_id = hospital_table.getInt("oc_log_activity_id", 1); // Specify the service,network and daemon, which detail the ability to connect to a spread // daemon to allow ECOM messaging as the Connex transport. This can communicate to a engine // cluster that is using the Grid Scheduler as the message broker. This only applies when // the connex engine cluster specified is ECOM-based. The function will default to utilize // the connection paramaters of the application if no values are set. String rv_service = ""; String rv_network = ""; String rv_daemon = ""; // Retrieve the message that was saved as part of this version of the hospital entry. // OC_ACT_DATA_STATE_ERROR = 4 int data_state = 4; String saved_message = ConnexUtility.getJobXml("", data_state, null, activity_id); OConsole.print("\nRetrieved Message = " + saved_message); if (saved_message != null && !saved_message.isEmpty()) { // Send the request to 'replay' the hospital entry. // The rv service, network and daemon fileds allow the send to a different ECOM-based engine // cluster than the one that can be found by name. // ECOM Type 2 = ECOM_RV, 3 = ECOM_SPREAD ConnexUtility.sendMsgHospitalRequest(hospital_id, hospital_version_num, hospital_ref, gateway_group_id, saved_message, connex_engine_cluster_name, gateway_group_name, rv_service, rv_network, rv_daemon, ECOM_TYPES.ECOM_SPREAD.toInt()); } else OConsole.print("\n sendMsgHospitalRequest : no message found for activity_id = " + activity_id + " and data state = " + data_state); } else OConsole.print("\n sendMsgHospitalRequest : No records to process"); } catch (Exception e) { OConsole.print("\n sendMsgHospitalRequest failed : " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table hospital_table = null; String hospital_ref = "MyHospitalRef0001"; int hospital_id = 0; int hospital_version_num = 0; int recipient_id = CX_HOSPITAL_RECIPIENT.CX_HOSPITAL_RECIPIENT_CONNEX.toInt(); String gateway_group_name = ""; int gateway_group_id = -1; String connex_engine_cluster_name = ""; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... try { hospital_table = ConnexUtility.retrieveHospitalRecords(gateway_group_id, hospital_id, hospital_ref); } catch (Exception e) { String final_error_message = "retrieveHospitalRecords failed : " + e.getMessage(); OConsole.print("\n" + final_error_message); throw new OException(final_error_message); } try { // Just looking for the single entry of this example, but there may be a need to cruise through records // if the retrieval is not filtered by a specific hospital id or ref. if (hospital_table.getNumRows() == 1) { hospital_id = hospital_table.getInt("oc_hospital_id", 1); hospital_version_num = hospital_table.getInt("version_num", 1); hospital_ref = hospital_table.getString("oc_hospital_ref", 1); connex_engine_cluster_name = hospital_table.getString("orien_service_group", 1); gateway_group_id = hospital_table.getInt("oc_adapter_id", 1); gateway_group_name = hospital_table.getString("oc_gateway_group", 1); // Get back the activity id which is the unique id of the record in the oc_activity_log table // that allows the retrieval of the message that was saved as part of the hospital entry. int activity_id = hospital_table.getInt("oc_log_activity_id", 1); // Specify the service,network and daemon, which detail the ability to connect to a spread // daemon to allow ECOM messaging as the Connex transport. This can communicate to a engine // cluster that is using the Grid Scheduler as the message broker. This only applies when // the connex engine cluster specified is ECOM-based. The function will default to utilize // the connection paramaters of the application if no values are set. String rv_service = ""; String rv_network = ""; String rv_daemon = ""; // Retrieve the message that was saved as part of this version of the hospital entry. // OC_ACT_DATA_STATE_ERROR = 4 int data_state = 4; String saved_message = ConnexUtility.getJobXml("", data_state, null, activity_id); OConsole.print("\nRetrieved Message = " + saved_message); if (saved_message != null && !saved_message.isEmpty()) { // Send the request to 'replay' the hospital entry. // The rv service, network and daemon fileds allow the send to a different ECOM-based engine // cluster than the one that can be found by name. // ECOM Type 2 = ECOM_RV, 3 = ECOM_SPREAD ConnexUtility.sendMsgHospitalRequest(hospital_id, hospital_version_num, hospital_ref, gateway_group_id, saved_message, connex_engine_cluster_name, gateway_group_name, rv_service, rv_network, rv_daemon, ECOM_TYPES.ECOM_SPREAD.toInt(), recipient_id); } else OConsole.print("\n sendMsgHospitalRequest : no message found for activity_id = " + activity_id + " and data state = " + data_state); } else OConsole.print("\n sendMsgHospitalRequest : No records to process"); } catch (Exception e) { OConsole.print("\n sendMsgHospitalRequest failed : " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table hospital_table = null; String hospital_ref = "MyHospitalRef0001"; String job_id = ""; int hospital_id = 0; int hospital_version_num = 0; int recipient_id = CX_HOSPITAL_RECIPIENT.CX_HOSPITAL_RECIPIENT_CONNEX.toInt(); String gateway_group_name = ""; int gateway_group_id = -1; String gateway_instance_name = ""; String connex_engine_cluster_name = ""; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... try { hospital_table = ConnexUtility.retrieveHospitalRecords(gateway_group_id, hospital_id, hospital_ref); } catch (Exception e) { String final_error_message = "retrieveHospitalRecords failed : " + e.getMessage(); OConsole.print("\n" + final_error_message); throw new OException(final_error_message); } try { // Just looking for the single entry of this example, but there may be a need to cruise through records // if the retrieval is not filtered by a specific hospital id or ref. if (hospital_table.getNumRows() == 1) { hospital_id = hospital_table.getInt("oc_hospital_id", 1); hospital_version_num = hospital_table.getInt("version_num", 1); hospital_ref = hospital_table.getString("oc_hospital_ref", 1); job_id = hospital_table.getString("job_id", 1); connex_engine_cluster_name = hospital_table.getString("orien_service_group", 1); gateway_group_id = hospital_table.getInt("oc_adapter_id", 1); gateway_group_name = hospital_table.getString("oc_gateway_group", 1); // Get back the activity id which is the unique id of the record in the oc_activity_log table // that allows the retrieval of the message that was saved as part of the hospital entry. int activity_id = hospital_table.getInt("oc_log_activity_id", 1); // Specify the service,network and daemon, which detail the ability to connect to a spread // daemon to allow ECOM messaging as the Connex transport. This can communicate to a engine // cluster that is using the Grid Scheduler as the message broker. This only applies when // the connex engine cluster specified is ECOM-based. The function will default to utilize // the connection paramaters of the application if no values are set. String rv_service = ""; String rv_network = ""; String rv_daemon = ""; // Retrieve the message that was saved as part of this version of the hospital entry. // OC_ACT_DATA_STATE_ERROR = 4 int data_state = 4; String saved_message = ConnexUtility.getJobXml("", data_state, null, activity_id); OConsole.print("\nRetrieved Message = " + saved_message); if (saved_message != null && !saved_message.isEmpty()) { // Send the request to 'replay' the hospital entry. // The rv service, network and daemon fileds allow the send to a different ECOM-based engine // cluster than the one that can be found by name. // ECOM Type 2 = ECOM_RV, 3 = ECOM_SPREAD ConnexUtility.sendMsgHospitalRequest(hospital_id, hospital_version_num, hospital_ref, gateway_group_id, saved_message, connex_engine_cluster_name, gateway_group_name, rv_service, rv_network, rv_daemon, ECOM_TYPES.ECOM_SPREAD.toInt(), recipient_id, job_id); } else OConsole.print("\n sendMsgHospitalRequest : no message found for activity_id = " + activity_id + " and data state = " + data_state); } else OConsole.print("\n sendMsgHospitalRequest : No records to process"); } catch (Exception e) { OConsole.print("\n sendMsgHospitalRequest failed : " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table hospital_table = null; String hospital_ref = "MyHospitalRef0001"; String job_id = ""; int hospital_id = 0; int hospital_version_num = 0; int recipient_id = CX_HOSPITAL_RECIPIENT.CX_HOSPITAL_RECIPIENT_CONNEX.toInt(); String gateway_group_name = ""; int gateway_group_id = -1; String gateway_instance_name = ""; String connex_engine_cluster_name = ""; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... try { hospital_table = ConnexUtility.retrieveHospitalRecords(gateway_group_id, hospital_id, hospital_ref); } catch (Exception e) { String final_error_message = "retrieveHospitalRecords failed : " + e.getMessage(); OConsole.print("\n" + final_error_message); throw new OException(final_error_message); } try { // Just looking for the single entry of this example, but there may be a need to cruise through records // if the retrieval is not filtered by a specific hospital id or ref. if (hospital_table.getNumRows() == 1) { hospital_id = hospital_table.getInt("oc_hospital_id", 1); hospital_version_num = hospital_table.getInt("version_num", 1); hospital_ref = hospital_table.getString("oc_hospital_ref", 1); job_id = hospital_table.getString("job_id", 1); connex_engine_cluster_name = hospital_table.getString("orien_service_group", 1); gateway_group_id = hospital_table.getInt("oc_adapter_id", 1); gateway_group_name = hospital_table.getString("oc_gateway_group", 1); gateway_instance_name = hospital_table.getString("oc_gateway_inst_name", 1); // Get back the activity id which is the unique id of the record in the oc_activity_log table // that allows the retrieval of the message that was saved as part of the hospital entry. int activity_id = hospital_table.getInt("oc_log_activity_id", 1); // Specify the service,network and daemon, which detail the ability to connect to a spread // daemon to allow ECOM messaging as the Connex transport. This can communicate to a engine // cluster that is using the Grid Scheduler as the message broker. This only applies when // the connex engine cluster specified is ECOM-based. The function will default to utilize // the connection paramaters of the application if no values are set. String rv_service = ""; String rv_network = ""; String rv_daemon = ""; // Retrieve the message that was saved as part of this version of the hospital entry. // OC_ACT_DATA_STATE_ERROR = 4 int data_state = 4; String saved_message = ConnexUtility.getJobXml("", data_state, null, activity_id); OConsole.print("\nRetrieved Message = " + saved_message); if (saved_message != null && !saved_message.isEmpty()) { // Send the request to 'replay' the hospital entry. // The rv service, network and daemon fileds allow the send to a different ECOM-based engine // cluster than the one that can be found by name. // ECOM Type 2 = ECOM_RV, 3 = ECOM_SPREAD ConnexUtility.sendMsgHospitalRequest(hospital_id, hospital_version_num, hospital_ref, gateway_group_id, saved_message, connex_engine_cluster_name, gateway_group_name, rv_service, rv_network, rv_daemon, ECOM_TYPES.ECOM_SPREAD.toInt(), recipient_id, job_id, gateway_instance_name); } else OConsole.print("\n sendMsgHospitalRequest : no message found for activity_id = " + activity_id + " and data state = " + data_state); } else OConsole.print("\n sendMsgHospitalRequest : No records to process"); } catch (Exception e) { OConsole.print("\n sendMsgHospitalRequest failed : " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table hospital_table = null; String hospital_ref = "MyHospitalRef0001"; String job_id = ""; int hospital_id = 0; int hospital_version_num = 0; int recipient_id = CX_HOSPITAL_RECIPIENT.CX_HOSPITAL_RECIPIENT_CONNEX.toInt(); String gateway_group_name = ""; int gateway_group_id = -1; String gateway_instance_name = ""; String connex_engine_cluster_name = ""; int message_priority = 0; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... try { hospital_table = ConnexUtility.retrieveHospitalRecords(gateway_group_id, hospital_id, hospital_ref); } catch (Exception e) { String final_error_message = "retrieveHospitalRecords failed : " + e.getMessage(); OConsole.print("\n" + final_error_message); throw new OException(final_error_message); } try { // Just looking for the single entry of this example, but there may be a need to cruise through records // if the retrieval is not filtered by a specific hospital id or ref. if (hospital_table.getNumRows() == 1) { hospital_id = hospital_table.getInt("oc_hospital_id", 1); hospital_version_num = hospital_table.getInt("version_num", 1); hospital_ref = hospital_table.getString("oc_hospital_ref", 1); job_id = hospital_table.getString("job_id", 1); connex_engine_cluster_name = hospital_table.getString("orien_service_group", 1); // Message priority can be changed on the subsequent send. message_priority = hospital_table.getInt("oc_message_priority", 1); gateway_group_id = hospital_table.getInt("oc_adapter_id", 1); gateway_group_name = hospital_table.getString("oc_gateway_group", 1); gateway_instance_name = hospital_table.getString("oc_gateway_inst_name", 1); // Get back the activity id which is the unique id of the record in the oc_activity_log table // that allows the retrieval of the message that was saved as part of the hospital entry. int activity_id = hospital_table.getInt("oc_log_activity_id", 1); // Specify the service,network and daemon, which detail the ability to connect to a spread // daemon to allow ECOM messaging as the Connex transport. This can communicate to a engine // cluster that is using the Grid Scheduler as the message broker. This only applies when // the connex engine cluster specified is ECOM-based. The function will default to utilize // the connection paramaters of the application if no values are set. String rv_service = ""; String rv_network = ""; String rv_daemon = ""; // Retrieve the message that was saved as part of this version of the hospital entry. // OC_ACT_DATA_STATE_ERROR = 4 int data_state = 4; String saved_message = ConnexUtility.getJobXml("", data_state, null, activity_id); OConsole.print("\nRetrieved Message = " + saved_message); if (saved_message != null && !saved_message.isEmpty()) { // Send the request to 'replay' the hospital entry. // The rv service, network and daemon fileds allow the send to a different ECOM-based engine // cluster than the one that can be found by name. // ECOM Type 2 = ECOM_RV, 3 = ECOM_SPREAD ConnexUtility.sendMsgHospitalRequest(hospital_id, hospital_version_num, hospital_ref, gateway_group_id, saved_message, connex_engine_cluster_name, gateway_group_name, rv_service, rv_network, rv_daemon, ECOM_TYPES.ECOM_SPREAD.toInt(), recipient_id, job_id, gateway_instance_name, message_priority); } else OConsole.print("\n sendMsgHospitalRequest : no message found for activity_id = " + activity_id + " and data state = " + data_state); } else OConsole.print("\n sendMsgHospitalRequest : No records to process"); } catch (Exception e) { OConsole.print("\n sendMsgHospitalRequest failed : " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String method_name = ""; // Make sure that all trade messages are saved to the Message Hospital. if (Str.iEqual(method_name, "tradeProcess") == 1){ ConnexUtilityBase.messageHospital(); //default is 1 (on) } else { ConnexUtilityBase.messageHospital(0); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String method_name = ""; // Make sure that all trade messages are saved to the Message Hospital. if (Str.iEqual(method_name, "tradeProcess") == 1){ ConnexUtilityBase.messageHospital(1); } else { ConnexUtilityBase.messageHospital(0); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = ConnexUtilityBase.isMessageHospitalEnabled(); if (retval == 1){ OConsole.oprint("Message hospital is enabled.\n"); } else { OConsole.oprint("Message hospital is disabled.\n"); } } }
```

```java
Function Not Supported. This is an Openlink internal function and should not be used by scripters.
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ConnexUtilityBase.sendJobStatus("From Script: Retrieving trade information."); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int rc; rc = ConnexUtilityBase.startService("Default"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Default service group has started"); } else { OConsole.oprint("Unable to start Default service group"); } rc = ConnexUtilityBase.restartService("Default"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Service group Default has restarted"); } else { OConsole.oprint("Unable to restart service group Default"); } rc = ConnexUtilityBase.stopService("Default"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Service group Default has stopped"); } else { OConsole.oprint("Unable to stop service group Default"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int rc; rc = ConnexUtilityBase.startService("Default", "*"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Default service group has started"); } else { OConsole.oprint("Unable to start Default service group"); } rc = ConnexUtilityBase.restartService("Default", "*"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Service group Default has restarted"); } else { OConsole.oprint("Unable to restart service group Default"); } rc = ConnexUtilityBase.stopService("Default", "*"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Service group Default has stopped"); } else { OConsole.oprint("Unable to stop service group Default"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int rc; rc = ConnexUtilityBase.startGateway("SwiftGateway"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } rc = ConnexUtilityBase.restartGateway("SwiftGateway"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } rc = ConnexUtilityBase.stopGateway("SwiftGateway"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int rc; rc = ConnexUtilityBase.startGateway("SwiftGateway", "SwiftGateway_1"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } rc = ConnexUtilityBase.restartGateway("SwiftGateway", "SwiftGateway_1"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } rc = ConnexUtilityBase.stopGateway("SwiftGateway", "SwiftGateway_1"); if (rc != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t = ConnexUtilityBase.getStatus("Default"); t.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t = ConnexUtilityBase.getStatus("Default", "*"); t.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t = ConnexUtilityBase.getStatus("Default", "*", 5); t.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t = ConnexUtilityBase.getStatusAll(); t.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t = ConnexUtilityBase.getStatusAll(5); t.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int rc; rc = ConnexUtilityBase.pingRunSite("jsmith PC1024", 5); if (rc != 0) { OConsole.oprint("Runsite is active"); } else { OConsole.oprint("Runsite is not active"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int start, end; Table t; start = OCalendar.convertYYYYMMDDToJd("20040101"); end = OCalendar.convertYYYYMMDDToJd("20040131"); t = ConnexUtilityBase.getExecutionLog("Default", start, end); t.viewTable(); } }
```

```java
This is an Openlink internal function and should not be used by scripters.
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table export_table; export_table = Table.tableNew(); ConnexUtilityBase.exportGateway(20062, export_table); export_table.viewTable(); export_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table export_table; String pm_name = "process_manager"; export_table = Table.tableNew(); ConnexUtilityBase.exportGateway(20062, export_table, pm_name); export_table.viewTable(); export_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String pm_name = "process_manager"; ConnexUtilityBase.exportGatewayToFile(20062, "C:\\csv_exports\\ex1.csv"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String pm_name = "process_manager"; ConnexUtilityBase.exportGatewayToFile(20062, "C:\\csv_exports\\ex1.csv", pm_name); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String pm_name = "process_manager"; ConnexUtilityBase.exportGatewayToFile(20062, "C:\\csv_exports\\ex1.csv", pm_name, 0); } }
```

```java
import com.olf.openjvs.*; public class OC_MsgHospDischarge implements IScript { public void execute(IContainerContext context) throws OException { XString err_xstring; // Initialize a xstring for error details from all helper functions. err_xstring = Str.xstringNew(); // Delete the hospital entry try { ConnexUtilityBase.deleteHospitalRecord(-1, "test7_reqId", "test7_methId", 20077, err_xstring); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw new OException(ex.getMessage()); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int oc_adaptor_id; oc_adaptor_id = -2; Table hospital_records = null; // The query for hospital records allows the following retrievals: // 1 - oc adapter id is >= -1, select where gateway_group is matched // 2 - oc adapter id < -1, select all records hospital_records = ConnexUtilityBase.retrieveHospitalRecords(oc_adaptor_id); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int oc_adaptor_id, oc_hospital_id; oc_adaptor_id = -2; oc_hospital_id = 0; Table hospital_records = null; // The query for hospital records allows the following retrievals: // 1 - hospital_id > 0, select where hospital id and oc adapter id are matched // 2 - hospital id <= 0, oc adapter id is >= -1, select where gateway_group is matched // 3 - hospital id <= 0, oc adapter id < -1, select all records hospital_records = ConnexUtilityBase.retrieveHospitalRecords(oc_adaptor_id, oc_hospital_id); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int oc_adaptor_id, oc_hospital_id; String oc_hospital_ref; oc_adaptor_id = -2; oc_hospital_id = 0; oc_hospital_ref = ""; Table hospital_records = null; // The query for hospital records allows the following retrievals: // 1 - hospital_id > 0, select where hospital id and oc adapter id are matched // 2 - hospital id <= 0, hospital reference is not empty, select where hospital ref and oc adapter id (or gateway group id) are matched // 3 - hospital id <= 0, hospital reference is empty, oc adapter id is >= -1, select where gateway_group is matched // 4 - hospital id <= 0, hospital reference is empty, oc adapter id < -1, select all records hospital_records = ConnexUtilityBase.retrieveHospitalRecords(oc_adaptor_id, oc_hospital_id, oc_hospital_ref); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Create a hospital reference and a sub reference. These will be utilized to lookup a hospital record // when the hospital id specified is NOT valid (<= 0), hence the need for uniqueness across these two fields. // The non-utilization of the sub refernce for lookup can be specified by setting an environment variable // CX_MATCH_HOSP_RECORDS_WITHOUT_SUB_REF is set to 'FALSE'. Both are limited to 255 characters. If the // hospital id is greater than 0, then the hospital id will be utilized for lookup. The version number will be // calculated as the next version if the hospital record is found. Both the hospitalRef and jobId cannot be // empty. Recommendation is to set these to the same value unless there is a need to have a different job id // and then hence a custom way to query and provide the hospital id for lookup. String hospital_ref = "MyHospitalRef000001"; String job_id = hospital_ref; // String hospital_sub_ref = ""; This is defaulted to an empty value for this overloaded version of the function. int hospital_id = 0; // int hospital_version_num = 0; Defaulted to 0 for this overloaded version of the function. // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... // Set a message as XML (only this is supported by this API). // The XML Version element must be present in order to view in the hospital. String message = "<?xml version=\"1.0\" standalone=\"no\"?>" + "<SOAP:Envelope xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xsi:schemaLocation=\"urn:schemas-xmlsoap-org-soap.v1 SOAPRequest.xsd\" xmlns:SOAP=\"urn:schemas-xmlsoap-org-soap.v1\">" + "<SOAP:Body>" + "<ocrq:request xmlns:ocrq='urn:ocr-request'>" + "<si:sourceInfo xmlns:si='urn:or-sourceInfo'>" + "<si:reqId>" + hospital_ref + "</si:reqId>" + "<si:reqTag>"+ hospital_ref + "</si:reqTag>" + "<usr:user xmlns:usr='urn:or-user'>" + "<usr:id>administrator</usr:id>" + "<usr:password>****</usr:password>" + "</usr:user>" + "</si:sourceInfo>" + "<me:methods xmlns:me='urn:or-methods'>" + "<meth:method xmlns:meth='urn:or-method'>" + "<meth:id>" + hospital_ref + "</meth:id>" + "<meth:tag>" + hospital_ref + "</meth:tag>" + "<meth:name>tradeProcess</meth:name>" + "<arg:arguments xmlns:arg='urn:or-arguments'>" + "<dt:dataTypes xmlns:dt='urn:or-dataTypes'>" + "<tb:tradeBuilder xmlns:tb='urn:or-tradeBuilder'>" + "<tb:templateReference>Template 1</tb:templateReference>" + "<tb:tradeField> " + "<tb:name>Int Bunit</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>APOLLO SECURITIES - BU</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Ext Bunit</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>SHELL ENERGY NA - BU</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Rate</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>0.07</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Notnl</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>10000</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Tran Status</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>New</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Reference</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>Connex Test Trade</tb:value>" + "</tb:tradeField>" + "</tb:tradeBuilder>" + "</dt:dataTypes>" + "</arg:arguments>" + "</meth:method>" + "</me:methods>" + "</ocrq:request>" + "</SOAP:Body>" + "</SOAP:Envelope>"; // Specify the name of a configured engine cluster to avoid a failure if the recipient id is a Connex Engine cluster = 1. // Recipient values are provided by the CX_HOSPITAL_RECIPIENT enumeration. Only the 'Connex' recipient will show // in the message Hospital GUI. int recipient_id = CX_HOSPITAL_RECIPIENT.CX_HOSPITAL_RECIPIENT_CONNEX.toInt(); // Connex = 1 // Setting an empty or null 'connex_engine_cluster_name', will default to a Grid Scheduler brokered Connex engine cluster, // which will then be provided with 'Possible Resend Destinations' (you may have to unhide this column) of this cluster type. // Note that only running clusters will be shown in the list. String connex_engine_cluster_name = "ECOMEngineCluster"; // or "JMSEngineCluster" // The priority value is dictated by the engine cluster name specified, that is // for a JMS-based transport engine cluster, the priority can be any value from the CX_MESSAGE_PRIORITY enumeration. // If the transport is ecom-based, the priority can be any value from the CX_ECOM_MESSAGE_PRIORITY enumeration. If the // priority specified is '-1' then the function will look to determine the priority as 'Normal' as required by the // specific transport. If no cluster name is specified, then the priority will default with CX_ECOM_MESSAGE_PRIORITY_NORMAL. // If the recipient is other than Connex, then the value will default to 'Normal' of the JMS based transport. // The following is not checked for validity, with the recommendation that it should be a server name of an existing // server that is being utilized with the above specified engine cluster. String server_node_name = "ServerNode0001"; // Setting an error. // errCode can be any number as the actual determination of a successful entry is a null or empty errorMsg. // If an entry in the hospital for the specified hospitalRef is not found and the errorMsg is empty, then // the function will return without adding an entry, e.g. there was nothing to hospitalize. // If an entry in the hospital for the specified hospitalRef is not found and the errorMsg is NOT empty, // then a new versioned entry will be made to the hospital. // If an entry in the hospital for the specified hospitalRef is found and the errorMsg us empty, then the // function will delete the entry from the hospital as it was successful (an audit trail will be available // in the hospital history. int error_code = 999; // Example of a failure code > 0 or 0 for no error. String error_message = "My Error message for code 999"; // If this is a hospitalization on behalf of a gateway that is leveraging a Connex Engine Cluster then the // hospital entry can specify gateway details. // gateway_group_name, e.g. 'MyGateway' which is the name of the group as shown in the Services Manager // Connex Services tab (The name of the gateway from the process_manager_definition table). // gateway_group_id, e.g. 20020 which is the id of the gateway group (id from the process_manager_definition // table. // gateway_instance_name, e.g. 'MyGateway1' which is the name of an instance within the 'MyGateway' group String gateway_group_name = ""; int gateway_group_id = -1; // String gateway_instance_name =""; Defaulted to empty for this overloaded version of the function. // An ability to specify a correlation back to the sender of the message can be achieved by setting the // originator_reply_name. This may take the form of the message id or queue name or ecom inbox. It is // NOT used by the hospital and is for information only. // String originator_reply_name = ""; Defaulted to an empty value for this overloaded version of the function. // Add the record. If the message hospital window is open the 'Refresh Entries' button will flash indicating // that an update is available. First time a unique hospital id is generated with version number set to '1'. // Subsequent times will increment the version number with whatever changes in error code, error msg ... // until the error_message is provided as empty then the entry will be removed. // // A record will be saved to the oc_activity_log table as well and the message will be stored relationally to the activity id // of the activity entry as an error message with a data state of 4 (OC_ACT_DATA_STATE_ERROR). // to remove the entry as a success //error_message = ""; try { ConnexUtility.addHospitalRecord(hospital_ref, error_code, error_message, job_id, connex_engine_cluster_name, server_node_name, recipient_id, message, gateway_group_name, hospital_id, gateway_group_id); } catch (Exception e) { String exception_message = "\n addHospitalRecord failed : " + e.getMessage(); OConsole.print(exception_message); throw new OException(exception_message); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Create a hospital reference and a sub reference. These will be utilized to lookup a hospital record // when the hospital id specified is NOT valid (<= 0), hence the need for uniqueness across these two fields. // The non-utilization of the sub refernce for lookup can be specified by setting an environment variable // CX_MATCH_HOSP_RECORDS_WITHOUT_SUB_REF is set to 'FALSE'. Both are limited to 255 characters. If the // hospital id is greater than 0, then the hospital id will be utilized for lookup. The version number will be // calculated as the next version if the hospital record is found. Both the hospitalRef and jobId cannot be // empty. Recommendation is to set these to the same value unless there is a need to have a different job id // and then hence a custom way to query and provide the hospital id for lookup. String hospital_ref = "MyHospitalRef000001"; String job_id = hospital_ref; // String hospital_sub_ref = ""; This is defaulted to an empty value for this overloaded version of the function. int hospital_id = 0; int hospital_version_num = 0; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... // Set a message as XML (only this is supported by this API). // The XML Version element must be present in order to view in the hospital. String message = "<?xml version=\"1.0\" standalone=\"no\"?>" + "<SOAP:Envelope xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xsi:schemaLocation=\"urn:schemas-xmlsoap-org-soap.v1 SOAPRequest.xsd\" xmlns:SOAP=\"urn:schemas-xmlsoap-org-soap.v1\">" + "<SOAP:Body>" + "<ocrq:request xmlns:ocrq='urn:ocr-request'>" + "<si:sourceInfo xmlns:si='urn:or-sourceInfo'>" + "<si:reqId>" + hospital_ref + "</si:reqId>" + "<si:reqTag>"+ hospital_ref + "</si:reqTag>" + "<usr:user xmlns:usr='urn:or-user'>" + "<usr:id>administrator</usr:id>" + "<usr:password>****</usr:password>" + "</usr:user>" + "</si:sourceInfo>" + "<me:methods xmlns:me='urn:or-methods'>" + "<meth:method xmlns:meth='urn:or-method'>" + "<meth:id>" + hospital_ref + "</meth:id>" + "<meth:tag>" + hospital_ref + "</meth:tag>" + "<meth:name>tradeProcess</meth:name>" + "<arg:arguments xmlns:arg='urn:or-arguments'>" + "<dt:dataTypes xmlns:dt='urn:or-dataTypes'>" + "<tb:tradeBuilder xmlns:tb='urn:or-tradeBuilder'>" + "<tb:templateReference>Template 1</tb:templateReference>" + "<tb:tradeField> " + "<tb:name>Int Bunit</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>APOLLO SECURITIES - BU</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Ext Bunit</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>SHELL ENERGY NA - BU</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Rate</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>0.07</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Notnl</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>10000</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Tran Status</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>New</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Reference</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>Connex Test Trade</tb:value>" + "</tb:tradeField>" + "</tb:tradeBuilder>" + "</dt:dataTypes>" + "</arg:arguments>" + "</meth:method>" + "</me:methods>" + "</ocrq:request>" + "</SOAP:Body>" + "</SOAP:Envelope>"; // Specify the name of a configured engine cluster to avoid a failure if the recipient id is a Connex Engine cluster = 1. // Recipient values are provided by the CX_HOSPITAL_RECIPIENT enumeration. Only the 'Connex' recipient will show // in the message Hospital GUI. int recipient_id = CX_HOSPITAL_RECIPIENT.CX_HOSPITAL_RECIPIENT_CONNEX.toInt(); // Connex = 1 // Setting an empty or null 'connex_engine_cluster_name', will default to a Grid Scheduler brokered Connex engine cluster, // which will then be provided with 'Possible Resend Destinations' (you may have to unhide this column) of this cluster type. // Note that only running clusters will be shown in the list. String connex_engine_cluster_name = "ECOMEngineCluster"; // or "JMSEngineCluster" // The priority value is dictated by the engine cluster name specified, that is // for a JMS-based transport engine cluster, the priority can be any value from the CX_MESSAGE_PRIORITY enumeration. // If the transport is ecom-based, the priority can be any value from the CX_ECOM_MESSAGE_PRIORITY enumeration. If the // priority specified is '-1' then the function will look to determine the priority as 'Normal' as required by the // specific transport. If no cluster name is specified, then the priority will default with CX_ECOM_MESSAGE_PRIORITY_NORMAL. // If the recipient is other than Connex, then the value will default to 'Normal' of the JMS based transport. // The following is not checked for validity, with the recommendation that it should be a server name of an existing // server that is being utilized with the above specified engine cluster. String server_node_name = "ServerNode0001"; // Setting an error. // errCode can be any number as the actual determination of a successful entry is a null or empty errorMsg. // If an entry in the hospital for the specified hospitalRef is not found and the errorMsg is empty, then // the function will return without adding an entry, e.g. there was nothing to hospitalize. // If an entry in the hospital for the specified hospitalRef is not found and the errorMsg is NOT empty, // then a new versioned entry will be made to the hospital. // If an entry in the hospital for the specified hospitalRef is found and the errorMsg us empty, then the // function will delete the entry from the hospital as it was successful (an audit trail will be available // in the hospital history. int error_code = 999; // Example of a failure code > 0 or 0 for no error. String error_message = "My Error message for code 999"; // If this is a hospitalization on behalf of a gateway that is leveraging a Connex Engine Cluster then the // hospital entry can specify gateway details. // gateway_group_name, e.g. 'MyGateway' which is the name of the group as shown in the Services Manager // Connex Services tab (The name of the gateway from the process_manager_definition table). // gateway_group_id, e.g. 20020 which is the id of the gateway group (id from the process_manager_definition // table. // gateway_instance_name, e.g. 'MyGateway1' which is the name of an instance within the 'MyGateway' group String gateway_group_name = ""; int gateway_group_id = -1; // String gateway_instance_name =""; Defaulted to empty for this overloaded version of the function. // An ability to specify a correlation back to the sender of the message can be achieved by setting the // originator_reply_name. This may take the form of the message id or queue name or ecom inbox. It is // NOT used by the hospital and is for information only. // String originator_reply_name = ""; Defaulted to an empty value for this overloaded version of the function. // Add the record. If the message hospital window is open the 'Refresh Entries' button will flash indicating // that an update is available. First time a unique hospital id is generated with version number set to '1'. // Subsequent times will increment the version number with whatever changes in error code, error msg ... // until the error_message is provided as empty then the entry will be removed. // // A record will be saved to the oc_activity_log table as well and the message will be stored relationally to the activity id // of the activity entry as an error message with a data state of 4 (OC_ACT_DATA_STATE_ERROR). // to remove the entry as a success //error_message = ""; try { ConnexUtility.addHospitalRecord(hospital_ref, error_code, error_message, job_id, connex_engine_cluster_name, server_node_name, recipient_id, message, gateway_group_name, hospital_id, gateway_group_id, hospital_version_num); } catch (Exception e) { String exception_message = "\n addHospitalRecord failed : " + e.getMessage(); OConsole.print(exception_message); throw new OException(exception_message); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Create a hospital reference and a sub reference. These will be utilized to lookup a hospital record // when the hospital id specified is NOT valid (<= 0), hence the need for uniqueness across these two fields. // The non-utilization of the sub refernce for lookup can be specified by setting an environment variable // CX_MATCH_HOSP_RECORDS_WITHOUT_SUB_REF is set to 'FALSE'. Both are limited to 255 characters. If the // hospital id is greater than 0, then the hospital id will be utilized for lookup. The version number will be // calculated as the next version if the hospital record is found. Both the hospitalRef and jobId cannot be // empty. Recommendation is to set these to the same value unless there is a need to have a different job id // and then hence a custom way to query and provide the hospital id for lookup. String hospital_ref = "MyHospitalRef000001"; String job_id = hospital_ref; // String hospital_sub_ref = ""; This is defaulted to an empty value for this overloaded version of the function. int hospital_id = 0; int hospital_version_num = 0; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... // Set a message as XML (only this is supported by this API). // The XML Version element must be present in order to view in the hospital. String message = "<?xml version=\"1.0\" standalone=\"no\"?>" + "<SOAP:Envelope xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xsi:schemaLocation=\"urn:schemas-xmlsoap-org-soap.v1 SOAPRequest.xsd\" xmlns:SOAP=\"urn:schemas-xmlsoap-org-soap.v1\">" + "<SOAP:Body>" + "<ocrq:request xmlns:ocrq='urn:ocr-request'>" + "<si:sourceInfo xmlns:si='urn:or-sourceInfo'>" + "<si:reqId>" + hospital_ref + "</si:reqId>" + "<si:reqTag>"+ hospital_ref + "</si:reqTag>" + "<usr:user xmlns:usr='urn:or-user'>" + "<usr:id>administrator</usr:id>" + "<usr:password>****</usr:password>" + "</usr:user>" + "</si:sourceInfo>" + "<me:methods xmlns:me='urn:or-methods'>" + "<meth:method xmlns:meth='urn:or-method'>" + "<meth:id>" + hospital_ref + "</meth:id>" + "<meth:tag>" + hospital_ref + "</meth:tag>" + "<meth:name>tradeProcess</meth:name>" + "<arg:arguments xmlns:arg='urn:or-arguments'>" + "<dt:dataTypes xmlns:dt='urn:or-dataTypes'>" + "<tb:tradeBuilder xmlns:tb='urn:or-tradeBuilder'>" + "<tb:templateReference>Template 1</tb:templateReference>" + "<tb:tradeField> " + "<tb:name>Int Bunit</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>APOLLO SECURITIES - BU</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Ext Bunit</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>SHELL ENERGY NA - BU</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Rate</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>0.07</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Notnl</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>10000</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Tran Status</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>New</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Reference</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>Connex Test Trade</tb:value>" + "</tb:tradeField>" + "</tb:tradeBuilder>" + "</dt:dataTypes>" + "</arg:arguments>" + "</meth:method>" + "</me:methods>" + "</ocrq:request>" + "</SOAP:Body>" + "</SOAP:Envelope>"; // Specify the name of a configured engine cluster to avoid a failure if the recipient id is a Connex Engine cluster = 1. // Recipient values are provided by the CX_HOSPITAL_RECIPIENT enumeration. Only the 'Connex' recipient will show // in the message Hospital GUI. int recipient_id = CX_HOSPITAL_RECIPIENT.CX_HOSPITAL_RECIPIENT_CONNEX.toInt(); // Connex = 1 // Setting an empty or null 'connex_engine_cluster_name', will default to a Grid Scheduler brokered Connex engine cluster, // which will then be provided with 'Possible Resend Destinations' (you may have to unhide this column) of this cluster type. // Note that only running clusters will be shown in the list. String connex_engine_cluster_name = "ECOMEngineCluster"; // or "JMSEngineCluster" // The priority value is dictated by the engine cluster name specified, that is // for a JMS-based transport engine cluster, the priority can be any value from the CX_MESSAGE_PRIORITY enumeration. // If the transport is ecom-based, the priority can be any value from the CX_ECOM_MESSAGE_PRIORITY enumeration. If the // priority specified is '-1' then the function will look to determine the priority as 'Normal' as required by the // specific transport. If no cluster name is specified, then the priority will default with CX_ECOM_MESSAGE_PRIORITY_NORMAL. // If the recipient is other than Connex, then the value will default to 'Normal' of the JMS based transport. // The following is not checked for validity, with the recommendation that it should be a server name of an existing // server that is being utilized with the above specified engine cluster. String server_node_name = "ServerNode0001"; // Setting an error. // errCode can be any number as the actual determination of a successful entry is a null or empty errorMsg. // If an entry in the hospital for the specified hospitalRef is not found and the errorMsg is empty, then // the function will return without adding an entry, e.g. there was nothing to hospitalize. // If an entry in the hospital for the specified hospitalRef is not found and the errorMsg is NOT empty, // then a new versioned entry will be made to the hospital. // If an entry in the hospital for the specified hospitalRef is found and the errorMsg us empty, then the // function will delete the entry from the hospital as it was successful (an audit trail will be available // in the hospital history. int error_code = 999; // Example of a failure code > 0 or 0 for no error. String error_message = "My Error message for code 999"; // If this is a hospitalization on behalf of a gateway that is leveraging a Connex Engine Cluster then the // hospital entry can specify gateway details. // gateway_group_name, e.g. 'MyGateway' which is the name of the group as shown in the Services Manager // Connex Services tab (The name of the gateway from the process_manager_definition table). // gateway_group_id, e.g. 20020 which is the id of the gateway group (id from the process_manager_definition // table. // gateway_instance_name, e.g. 'MyGateway1' which is the name of an instance within the 'MyGateway' group String gateway_group_name = ""; int gateway_group_id = -1; // String gateway_instance_name =""; Defaulted to empty for this overloaded version of the function. // An ability to specify a correlation back to the sender of the message can be achieved by setting the // originator_reply_name. This may take the form of the message id or queue name or ecom inbox. It is // NOT used by the hospital and is for information only. String originator_reply_name = ""; // Add the record. If the message hospital window is open the 'Refresh Entries' button will flash indicating // that an update is available. First time a unique hospital id is generated with version number set to '1'. // Subsequent times will increment the version number with whatever changes in error code, error msg ... // until the error_message is provided as empty then the entry will be removed. // // A record will be saved to the oc_activity_log table as well and the message will be stored relationally to the activity id // of the activity entry as an error message with a data state of 4 (OC_ACT_DATA_STATE_ERROR). // to remove the entry as a success //error_message = ""; try { ConnexUtility.addHospitalRecord(hospital_ref, error_code, error_message, job_id, connex_engine_cluster_name, server_node_name, recipient_id, message, gateway_group_name, hospital_id, gateway_group_id, hospital_version_num, originator_reply_name); } catch (Exception e) { String exception_message = "\n addHospitalRecord failed : " + e.getMessage(); OConsole.print(exception_message); throw new OException(exception_message); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Create a hospital reference and a sub reference. These will be utilized to lookup a hospital record // when the hospital id specified is NOT valid (<= 0), hence the need for uniqueness across these two fields. // The non-utilization of the sub refernce for lookup can be specified by setting an environment variable // CX_MATCH_HOSP_RECORDS_WITHOUT_SUB_REF is set to 'FALSE'. Both are limited to 255 characters. If the // hospital id is greater than 0, then the hospital id will be utilized for lookup. The version number will be // calculated as the next version if the hospital record is found. Both the hospitalRef and jobId cannot be // empty. Recommendation is to set these to the same value unless there is a need to have a different job id // and then hence a custom way to query and provide the hospital id for lookup. String hospital_ref = "MyHospitalRef000001"; String job_id = hospital_ref; String hospital_sub_ref = ""; int hospital_id = 0; int hospital_version_num = 0; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... // Set a message as XML (only this is supported by this API). // The XML Version element must be present in order to view in the hospital. String message = "<?xml version=\"1.0\" standalone=\"no\"?>" + "<SOAP:Envelope xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xsi:schemaLocation=\"urn:schemas-xmlsoap-org-soap.v1 SOAPRequest.xsd\" xmlns:SOAP=\"urn:schemas-xmlsoap-org-soap.v1\">" + "<SOAP:Body>" + "<ocrq:request xmlns:ocrq='urn:ocr-request'>" + "<si:sourceInfo xmlns:si='urn:or-sourceInfo'>" + "<si:reqId>" + hospital_ref + "</si:reqId>" + "<si:reqTag>"+ hospital_ref + "</si:reqTag>" + "<usr:user xmlns:usr='urn:or-user'>" + "<usr:id>administrator</usr:id>" + "<usr:password>****</usr:password>" + "</usr:user>" + "</si:sourceInfo>" + "<me:methods xmlns:me='urn:or-methods'>" + "<meth:method xmlns:meth='urn:or-method'>" + "<meth:id>" + hospital_ref + "</meth:id>" + "<meth:tag>" + hospital_ref + "</meth:tag>" + "<meth:name>tradeProcess</meth:name>" + "<arg:arguments xmlns:arg='urn:or-arguments'>" + "<dt:dataTypes xmlns:dt='urn:or-dataTypes'>" + "<tb:tradeBuilder xmlns:tb='urn:or-tradeBuilder'>" + "<tb:templateReference>Template 1</tb:templateReference>" + "<tb:tradeField> " + "<tb:name>Int Bunit</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>APOLLO SECURITIES - BU</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Ext Bunit</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>SHELL ENERGY NA - BU</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Rate</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>0.07</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Notnl</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>10000</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Tran Status</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>New</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Reference</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>Connex Test Trade</tb:value>" + "</tb:tradeField>" + "</tb:tradeBuilder>" + "</dt:dataTypes>" + "</arg:arguments>" + "</meth:method>" + "</me:methods>" + "</ocrq:request>" + "</SOAP:Body>" + "</SOAP:Envelope>"; // Specify the name of a configured engine cluster to avoid a failure if the recipient id is a Connex Engine cluster = 1. // Recipient values are provided by the CX_HOSPITAL_RECIPIENT enumeration. Only the 'Connex' recipient will show // in the message Hospital GUI. int recipient_id = CX_HOSPITAL_RECIPIENT.CX_HOSPITAL_RECIPIENT_CONNEX.toInt(); // Connex = 1 // Setting an empty or null 'connex_engine_cluster_name', will default to a Grid Scheduler brokered Connex engine cluster, // which will then be provided with 'Possible Resend Destinations' (you may have to unhide this column) of this cluster type. // Note that only running clusters will be shown in the list. String connex_engine_cluster_name = "ECOMEngineCluster"; // or "JMSEngineCluster" // The priority value is dictated by the engine cluster name specified, that is // for a JMS-based transport engine cluster, the priority can be any value from the CX_MESSAGE_PRIORITY enumeration. // If the transport is ecom-based, the priority can be any value from the CX_ECOM_MESSAGE_PRIORITY enumeration. If the // priority specified is '-1' then the function will look to determine the priority as 'Normal' as required by the // specific transport. If no cluster name is specified, then the priority will default with CX_ECOM_MESSAGE_PRIORITY_NORMAL. // If the recipient is other than Connex, then the value will default to 'Normal' of the JMS based transport. // The following is not checked for validity, with the recommendation that it should be a server name of an existing // server that is being utilized with the above specified engine cluster. String server_node_name = "ServerNode0001"; // Setting an error. // errCode can be any number as the actual determination of a successful entry is a null or empty errorMsg. // If an entry in the hospital for the specified hospitalRef is not found and the errorMsg is empty, then // the function will return without adding an entry, e.g. there was nothing to hospitalize. // If an entry in the hospital for the specified hospitalRef is not found and the errorMsg is NOT empty, // then a new versioned entry will be made to the hospital. // If an entry in the hospital for the specified hospitalRef is found and the errorMsg us empty, then the // function will delete the entry from the hospital as it was successful (an audit trail will be available // in the hospital history. int error_code = 999; // Example of a failure code > 0 or 0 for no error. String error_message = "My Error message for code 999"; // If this is a hospitalization on behalf of a gateway that is leveraging a Connex Engine Cluster then the // hospital entry can specify gateway details. // gateway_group_name, e.g. 'MyGateway' which is the name of the group as shown in the Services Manager // Connex Services tab (The name of the gateway from the process_manager_definition table). // gateway_group_id, e.g. 20020 which is the id of the gateway group (id from the process_manager_definition // table. // gateway_instance_name, e.g. 'MyGateway1' which is the name of an instance within the 'MyGateway' group String gateway_group_name = ""; int gateway_group_id = -1; // String gateway_instance_name =""; Defaulted to empty for this overloaded version of the function. // An ability to specify a correlation back to the sender of the message can be achieved by setting the // originator_reply_name. This may take the form of the message id or queue name or ecom inbox. It is // NOT used by the hospital and is for information only. String originator_reply_name = ""; // Add the record. If the message hospital window is open the 'Refresh Entries' button will flash indicating // that an update is available. First time a unique hospital id is generated with version number set to '1'. // Subsequent times will increment the version number with whatever changes in error code, error msg ... // until the error_message is provided as empty then the entry will be removed. // // A record will be saved to the oc_activity_log table as well and the message will be stored relationally to the activity id // of the activity entry as an error message with a data state of 4 (OC_ACT_DATA_STATE_ERROR). // to remove the entry as a success //error_message = ""; try { ConnexUtility.addHospitalRecord(hospital_ref, error_code, error_message, job_id, connex_engine_cluster_name, server_node_name, recipient_id, message, gateway_group_name, hospital_id, gateway_group_id, hospital_version_num, originator_reply_name, hospital_sub_ref); } catch (Exception e) { String exception_message = "\n addHospitalRecord failed : " + e.getMessage(); OConsole.print(exception_message); throw new OException(exception_message); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Create a hospital reference and a sub reference. These will be utilized to lookup a hospital record // when the hospital id specified is NOT valid (<= 0), hence the need for uniqueness across these two fields. // The non-utilization of the sub refernce for lookup can be specified by setting an environment variable // CX_MATCH_HOSP_RECORDS_WITHOUT_SUB_REF is set to 'FALSE'. Both are limited to 255 characters. If the // hospital id is greater than 0, then the hospital id will be utilized for lookup. The version number will be // calculated as the next version if the hospital record is found. Both the hospitalRef and jobId cannot be // empty. Recommendation is to set these to the same value unless there is a need to have a different job id // and then hence a custom way to query and provide the hospital id for lookup. String hospital_ref = "MyHospitalRef000001"; String job_id = hospital_ref; String hospital_sub_ref = ""; int hospital_id = 0; int hospital_version_num = 0; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... // Set a message as XML (only this is supported). // The XML Version element must be present in order to view in the hospital. String message = "<?xml version=\"1.0\" standalone=\"no\"?>" + "<SOAP:Envelope xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xsi:schemaLocation=\"urn:schemas-xmlsoap-org-soap.v1 SOAPRequest.xsd\" xmlns:SOAP=\"urn:schemas-xmlsoap-org-soap.v1\">" + "<SOAP:Body>" + "<ocrq:request xmlns:ocrq='urn:ocr-request'>" + "<si:sourceInfo xmlns:si='urn:or-sourceInfo'>" + "<si:reqId>" + hospital_ref + "</si:reqId>" + "<si:reqTag>"+ hospital_ref + "</si:reqTag>" + "<usr:user xmlns:usr='urn:or-user'>" + "<usr:id>administrator</usr:id>" + "<usr:password>****</usr:password>" + "</usr:user>" + "</si:sourceInfo>" + "<me:methods xmlns:me='urn:or-methods'>" + "<meth:method xmlns:meth='urn:or-method'>" + "<meth:id>" + hospital_ref + "</meth:id>" + "<meth:tag>" + hospital_ref + "</meth:tag>" + "<meth:name>tradeProcess</meth:name>" + "<arg:arguments xmlns:arg='urn:or-arguments'>" + "<dt:dataTypes xmlns:dt='urn:or-dataTypes'>" + "<tb:tradeBuilder xmlns:tb='urn:or-tradeBuilder'>" + "<tb:templateReference>Template 1</tb:templateReference>" + "<tb:tradeField> " + "<tb:name>Int Bunit</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>APOLLO SECURITIES - BU</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Ext Bunit</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>SHELL ENERGY NA - BU</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Rate</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>0.07</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Notnl</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>10000</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Tran Status</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>New</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Reference</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>Connex Test Trade</tb:value>" + "</tb:tradeField>" + "</tb:tradeBuilder>" + "</dt:dataTypes>" + "</arg:arguments>" + "</meth:method>" + "</me:methods>" + "</ocrq:request>" + "</SOAP:Body>" + "</SOAP:Envelope>"; // Specify the name of a configured engine cluster to avoid a failure if the recipient id is a Connex Engine cluster = 1. // Recipient values are provided by the CX_HOSPITAL_RECIPIENT enumeration. Only the 'Connex' recipient will show // in the message Hospital GUI. int recipient_id = CX_HOSPITAL_RECIPIENT.CX_HOSPITAL_RECIPIENT_CONNEX.toInt(); // Connex = 1 // Setting an empty or null 'connex_engine_cluster_name', will default to a Grid Scheduler brokered Connex engine cluster, // which will then be provided with 'Possible Resend Destinations' (you may have to unhide this column) of this cluster type. // Note that only running clusters will be shown in the list. String connex_engine_cluster_name = "ECOMEngineCluster"; // or "JMSEngineCluster" // The priority value is dictated by the engine cluster name specified, that is // for a JMS-based transport engine cluster, the priority can be any value from the CX_MESSAGE_PRIORITY enumeration. // If the transport is ecom-based, the priority can be any value from the CX_ECOM_MESSAGE_PRIORITY enumeration. If the // priority specified is '-1' then the function will look to determine the priority as 'Normal' as required by the // specific transport. If no cluster name is specified, then the priority will default with CX_ECOM_MESSAGE_PRIORITY_NORMAL. // If the recipient is other than Connex, then the value will default to 'Normal' of the JMS based transport. // The following is not checked for validity, with the recommendation that it should be a server name of an existing // server that is being utilized with the above specified engine cluster. String server_node_name = "ServerNode0001"; // Setting an error. // errCode can be any number as the actual determination of a successful entry is a null or empty errorMsg. // If an entry in the hospital for the specified hospitalRef is not found and the errorMsg is empty, then // the function will return without adding an entry, e.g. there was nothing to hospitalize. // If an entry in the hospital for the specified hospitalRef is not found and the errorMsg is NOT empty, // then a new versioned entry will be made to the hospital. // If an entry in the hospital for the specified hospitalRef is found and the errorMsg us empty, then the // function will delete the entry from the hospital as it was successful (an audit trail will be available // in the hospital history. int error_code = 999; // Example of a failure code > 0 or 0 for no error. String error_message = "My Error message for code 999"; // If this is a hospitalization on behalf of a gateway that is leveraging a Connex Engine Cluster then the // hospital entry can specify gateway details. // gateway_group_name, e.g. 'MyGateway' which is the name of the group as shown in the Services Manager // Connex Services tab (The name of the gateway from the process_manager_definition table). // gateway_group_id, e.g. 20020 which is the id of the gateway group (id from the process_manager_definition // table. // gateway_instance_name, e.g. 'MyGateway1' which is the name of an instance within the 'MyGateway' group String gateway_group_name = ""; int gateway_group_id = -1; String gateway_instance_name = ""; // An ability to specify a correlation back to the sender of the message can be achieved by setting the // originator_reply_name. This may take the form of the message id or queue name or ecom inbox. It is // NOT used by the hospital and is for information only. String originator_reply_name = ""; // Add the record. If the message hospital window is open the 'Refresh Entries' button will flash indicating // that an update is available. First time a unique hospital id is generated with version number set to '1'. // Subsequent times will increment the version number with whatever changes in error code, error msg ... // until the error_message is provided as empty then the entry will be removed. // // A record will be saved to the oc_activity_log table as well and the message will be stored relationally to the activity id // of the activity entry as an error message with a data state of 4 (OC_ACT_DATA_STATE_ERROR). // to remove the entry as a success //error_message = ""; try { ConnexUtility.addHospitalRecord(hospital_ref, error_code, error_message, job_id, connex_engine_cluster_name, server_node_name, recipient_id, message, gateway_group_name, hospital_id, gateway_group_id, hospital_version_num, originator_reply_name, hospital_sub_ref, gateway_instance_name); } catch (Exception e) { String exception_message = "\n addHospitalRecord failed : " + e.getMessage(); OConsole.print(exception_message); throw new OException(exception_message); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Create a hospital reference and a sub reference. These will be utilized to lookup a hospital record // when the hospital id specified is NOT valid (<= 0), hence the need for uniqueness across these two fields. // The non-utilization of the sub refernce for lookup can be specified by setting an environment variable // CX_MATCH_HOSP_RECORDS_WITHOUT_SUB_REF is set to 'FALSE'. Both are limited to 255 characters. If the // hospital id is greater than 0, then the hospital id will be utilized for lookup. The version number will be // calculated as the next version if the hospital record is found. Both the hospitalRef and jobId cannot be // empty. Recommendation is to set these to the same value unless there is a need to have a different job id // and then hence a custom way to query and provide the hospital id for lookup. String hospital_ref = "MyHospitalRef000001"; String job_id = hospital_ref; String hospital_sub_ref = ""; int hospital_id = 0; int hospital_version_num = 0; // Create or locate the string that was to be sent to an XML engine for processing. // Hospital entries can be made with the intention of processing them manually or through a send to a // Connex engine cluster. When sending to an engine cluster note that only xml that conforms to the // Connex schema is valid (contains method identifier and arguments). Reason being there is no current // ability to set required properties that are outside of the payload, e.g. method name... // Set a message as XML (only this is supported by this API). // The XML Version element must be present in order to view in the hospital. String message = "<?xml version=\"1.0\" standalone=\"no\"?>" + "<SOAP:Envelope xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\" xsi:schemaLocation=\"urn:schemas-xmlsoap-org-soap.v1 SOAPRequest.xsd\" xmlns:SOAP=\"urn:schemas-xmlsoap-org-soap.v1\">" + "<SOAP:Body>" + "<ocrq:request xmlns:ocrq='urn:ocr-request'>" + "<si:sourceInfo xmlns:si='urn:or-sourceInfo'>" + "<si:reqId>" + hospital_ref + "</si:reqId>" + "<si:reqTag>"+ hospital_ref + "</si:reqTag>" + "<usr:user xmlns:usr='urn:or-user'>" + "<usr:id>administrator</usr:id>" + "<usr:password>****</usr:password>" + "</usr:user>" + "</si:sourceInfo>" + "<me:methods xmlns:me='urn:or-methods'>" + "<meth:method xmlns:meth='urn:or-method'>" + "<meth:id>" + hospital_ref + "</meth:id>" + "<meth:tag>" + hospital_ref + "</meth:tag>" + "<meth:name>tradeProcess</meth:name>" + "<arg:arguments xmlns:arg='urn:or-arguments'>" + "<dt:dataTypes xmlns:dt='urn:or-dataTypes'>" + "<tb:tradeBuilder xmlns:tb='urn:or-tradeBuilder'>" + "<tb:templateReference>Template 1</tb:templateReference>" + "<tb:tradeField> " + "<tb:name>Int Bunit</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>APOLLO SECURITIES - BU</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Ext Bunit</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>SHELL ENERGY NA - BU</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Rate</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>0.07</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Notnl</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>10000</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Tran Status</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>New</tb:value>" + "</tb:tradeField>" + "<tb:tradeField> " + "<tb:name>Reference</tb:name>" + "<tb:side>0</tb:side>" + "<tb:value>Connex Test Trade</tb:value>" + "</tb:tradeField>" + "</tb:tradeBuilder>" + "</dt:dataTypes>" + "</arg:arguments>" + "</meth:method>" + "</me:methods>" + "</ocrq:request>" + "</SOAP:Body>" + "</SOAP:Envelope>"; // Specify the name of a configured engine cluster to avoid a failure if the recipient id is a Connex Engine cluster = 1. // Recipient values are provided by the CX_HOSPITAL_RECIPIENT enumeration. Only the 'Connex' recipient will show // in the message Hospital GUI. int recipient_id = CX_HOSPITAL_RECIPIENT.CX_HOSPITAL_RECIPIENT_CONNEX.toInt(); // Connex = 1 // Setting an empty or null 'connex_engine_cluster_name', will default to a Grid Scheduler brokered Connex engine cluster, // which will then be provided with 'Possible Resend Destinations' (you may have to unhide this column) of this cluster type. // Note that only running clusters will be shown in the list. String connex_engine_cluster_name = "ECOMEngineCluster"; // or "JMSEngineCluster" // Specify the message priority. The priority values are dictated by the engine cluster name specified, that is // for a JMS-based transport engine cluster, the priority can be any value from the CX_MESSAGE_PRIORITY enumeration. // If the transport is ecom-based, the priority can be any value from the CX_ECOM_MESSAGE_PRIORITY enumeration. If the // priority specified is '-1' then the function will look to determine the priority as 'Normal' as required by the // specific transport. If no engine cluster name is specified, then a priority must be specified using the // CX_ECOM_MESSAGE_PRIORITY. If the recipient is other than Connex, then the value will default to 'Normal' of the // JMS based transport. int message_priority = -1; // This is drive to the 'Normal' priority. // The following is not checked for validity, with the recommendation that it should be a server name of an existing // server that is being utilized with the above specified engine cluster. String server_node_name = "ServerNode0001"; // Setting an error. // errCode can be any number as the actual determination of a successful entry is a null or empty errorMsg. // If an entry in the hospital for the specified hospitalRef is not found and the errorMsg is empty, then // the function will return without adding an entry, e.g. there was nothing to hospitalize. // If an entry in the hospital for the specified hospitalRef is not found and the errorMsg is NOT empty, // then a new versioned entry will be made to the hospital. // If an entry in the hospital for the specified hospitalRef is found and the errorMsg us empty, then the // function will delete the entry from the hospital as it was successful (an audit trail will be available // in the hospital history. int error_code = 999; // Example of a failure code > 0 or 0 for no error. String error_message = "My Error message for code 999"; // If this is a hospitalization on behalf of a gateway that is leveraging a Connex Engine Cluster then the // hospital entry can specify gateway details. // gateway_group_name, e.g. 'MyGateway' which is the name of the group as shown in the Services Manager // Connex Services tab (The name of the gateway from the process_manager_definition table). // gateway_group_id, e.g. 20020 which is the id of the gateway group (id from the process_manager_definition // table. // gateway_instance_name, e.g. 'MyGateway1' which is the name of an instance within the 'MyGateway' group String gateway_group_name = ""; int gateway_group_id = -1; String gateway_instance_name = ""; // An ability to specify a correlation back to the sender of the message can be achieved by setting the // originator_reply_name. This may take the form of the message id or queue name or ecom inbox. It is // NOT used by the hospital and is for information only. String originator_reply_name = ""; // Add the record. If the message hospital window is open the 'Refresh Entries' button will flash indicating // that an update is available. First time a unique hospital id is generated with version number set to '1'. // Subsequent times will increment the version number with whatever changes in error code, error msg ... // until the error_message is provided as empty then the entry will be removed. // // A record will be saved to the oc_activity_log table as well and the message will be stored relationally to the activity id // of the activity entry as an error message with a data state of 4 (OC_ACT_DATA_STATE_ERROR). // to remove the entry as a success //error_message = ""; try { ConnexUtility.addHospitalRecord(hospital_ref, error_code, error_message, job_id, connex_engine_cluster_name, server_node_name, recipient_id, message, gateway_group_name, hospital_id, gateway_group_id, hospital_version_num, originator_reply_name, hospital_sub_ref, gateway_instance_name, message_priority); } catch (Exception e) { String exception_message = "\n addHospitalRecord failed : " + e.getMessage(); OConsole.print(exception_message); throw new OException(exception_message); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl; //Create a table containing additional push subjects tbl = Table.tableNew(""); tbl.addCol("subject", COL_TYPE_ENUM.COL_STRING); tbl.addNumRows(2); tbl.setString("subject", 1, "db1.server1.method1"); tbl.setString("subject", 2, "db2.server2.method1"); //Pass the table in the call //Don't ignore push subject from the method config screen ConnexUtilityBase.addPushSubjects(tbl); //Don't push message to push subject from the method config screen ConnexUtilityBase.addPushSubjects(tbl, 1); tbl.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, users, securityProfiles_outer; String errMsg; argt = context.getArgumentsTable();//argt is user information. users = argt.getTable("ocsec:securityProfileUsers", 1); securityProfiles_outer = Table.tableNew("ocsec:securityProfiles"); securityProfiles_outer.addCol("ocsec:securityProfiles", COL_TYPE_ENUM.COL_TABLE); errMsg = ConnexUtilityBase.securityProfileRetrieve(users, securityProfiles_outer); //Evaluate errMsg if any ConnexUtilityBase.setReturnTable(securityProfiles_outer, OC_DATATYPES_ENUM.OC_DATATYPE_LIST.toInt()); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, securityProfile, outputSecurityProfile = Util.NULL_TABLE; String errMsg; argt = context.getArgumentsTable();//Security Profile to be changed to is passed to JVS func in context variable. securityProfile = argt.getTable("ocsec:securityProfile", 1); errMsg = ConnexUtilityBase.securityProfileProcess(securityProfile, outputSecurityProfile); //Return value is what was found in database after transaction. //evaluate errMsg is not null ConnexUtilityBase.setReturnTable(outputSecurityProfile, OC_DATATYPES_ENUM.OC_DATATYPE_LIST.toInt()); } }
```

```java
package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tPaymentMessage, argt, tOutXML; int rc; argt = context.getArgumentsTable(); tOutXML = Table.tableNew(); //This function can set the MethodTag in response XML. //setRequestMethodTag function set the Methtag in response XML <meth:tag datatype="str">MethodTagTest</meth:tag> // Get the table of data passed by argt . tPaymentMessage = argt.getTable(1, 1).copyTable(); tPaymentMessage.setTableName("payment_Message"); // Create a "payment_Message" Table column in the output table to hold the // data passed by the calling script. This will cause the outermost tag // of the resulting XML to be <payment_Message></payment_Message>. tOutXML.addCol("payment_Message", COL_TYPE_ENUM.COL_TABLE); tOutXML.addRow(); tOutXML.setTable("payment_Message", 1, tPaymentMessage); // Generate XML based on the contents of the output table. //This will set the <meth:tag datatype="str">MethodTagTest</meth:tag> rc = ConnexUtilityBase.setRequestMethodTag("MethodTagTest"); if (rc != 0) { OConsole.oprint("Request Method Tag is set"); } else { OConsole.oprint("Unable to set the Method Request Tag"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tPaymentMessage, argt, tOutXML; int rc; argt = context.getArgumentsTable(); tOutXML = Table.tableNew(); //This function can set the ClientTag in response XML. //setRequestClientTag function set the req tag in XML <si:reqTag datatype="str">Test1</si:reqTag> // Get the table of data passed by argt . tPaymentMessage = argt.getTable(1, 1).copyTable(); tPaymentMessage.setTableName("payment_Message"); // Create a "payment_Message" Table column in the output table to hold the // data passed by the calling script. This will cause the outermost tag // of the resulting XML to be <payment_Message></payment_Message>. tOutXML.addCol("payment_Message", COL_TYPE_ENUM.COL_TABLE); tOutXML.addRow(); tOutXML.setTable("payment_Message", 1, tPaymentMessage); // Generate XML based on the contents of the output table. //This will set the reqTag <si:reqTag datatype="str">Test1</si:reqTag> rc = ConnexUtilityBase.setRequestClientTag("ReqTagTest"); if (rc != 0) { OConsole.oprint("Client Request Tag is set"); } else { OConsole.oprint("Unable to set the Client Request Tag"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retVal; Table jGandCTbl jGandCTbl = Table.tableNew("Gateway And Cluster Table "); try { retVal = ConnexUtilityBase.retrieveGatewayAndClusterTable(jGandCTbl); } catch(OException e){ OConsole.oprint("Failed to retrieve gateway and cluster table."); jGandCTbl.destroy(); Util.exitFail(); } jGandCTbl.destroy(); if (retVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint ("Op Service Log Table could not be accessed. \n"); Util.exitFail(); } else { OConsole.oprint ("Op Service Log Table accessed. \n"); Util.exitSucceed(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class testbooking implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; int tran_num = 21221; // // Book a trade via Connex to test dup deal blocking. // Retrieve a template trade that can be booked directly (eg unique SWAP) // try { tran = Transaction.retrieveCopy(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of transaction " + tran_num); Util.exitFail(); } ConnexUtilityBase.setTranUniqueIdAsTranField(TRANF_FIELD.TRANF_REFERENCE.toInt()); // // Set the field with a unique ID along with the source system. // Limit is ab_tran.reference size of 32 Chars. // tran.setField(TRANF_FIELD.TRANF_REFERENCE.toInt(), 0, "", "SYSX1234567890"); try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); int tran_num = tran.getTranNum(); OConsole.oprint(Integer.toString(tran_num)); } catch (OException oe){ OConsole.oprint("failure"); // // The following code allows the detection of the "already ran" situation to allow // for a "success" return. Otherwise, "already run" will propagate as a failure. // Table t = ConnexUtilityBase.getReturnStatusTable(); int error_code = t.getInt(1, 1); if (error_code == OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_ALREADY_RUN.toInt()){ OConsole.oprint("already run failure"); ConnexUtilityBase.setReturnStatus(OC_REQUEST_STATUS_ENUM.OC_STATUS_SUCCEED.toInt(), "No Fault", null); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class testbooking implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; int tran_num = 21221; // // Book a trade via Connex to test dup deal blocking. // Retrieve a template trade that can be booked directly (eg unique SWAP) // try { tran = Transaction.retrieveCopy(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ConnexUtilityBase.setTranUniqueIdAsTranInfoField("MyTranInfoFieldName"); // // Set the field with a unique ID along with the source system. // tran.setField(TRANF_FIELD.TRANF_TRAN_INFO.toInt(), 0, "MyTranInfoFieldName", "SYSX1234567890"); try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); int tran_num = tran.getTranNum(); OConsole.oprint(Integer.toString(tran_num)); } catch (OException oe){ OConsole.oprint("failure"); // // The following code allows the detection of the "already ran" situation to allow // for a "success" return. Otherwise, "already run" will propagate as a failure. // Table t = ConnexUtilityBase.getReturnStatusTable(); int error_code = t.getInt(1, 1); if (error_code == OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_ALREADY_RUN.toInt()){ OConsole.oprint("already run failure"); ConnexUtilityBase.setReturnStatus(OC_REQUEST_STATUS_ENUM.OC_STATUS_SUCCEED.toInt(), "No Fault", null); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class testbooking implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Table t; String uniqueID = "SYSX1234567890"; int tran_num = 21221; // //Let's see if this unique ID has ever been booked. // t = Table.tableNew(); t.addCol("ids", COL_TYPE_ENUM.COL_STRING); t.addCol("status", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setString(1, 1, uniqueID); ConnexUtilityBase.scanUniqueIds(t); if (t.getInt(2, 1) == 1){ // Already processed this trade, return success. t.destroy(); Util.exitSucceed(); } t.destroy(); // // Book a trade via Connex to test dup deal blocking. // Retrieve a template trade that can be booked directly (eg unique SWAP) // try { tran = Transaction.retrieveCopy(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of transaction " + tran_num); Util.exitFail(); } ConnexUtilityBase.setTranUniqueIdAsTranField(TRANF_FIELD.TRANF_REFERENCE.toInt()); // // Set the field with a unique ID along with the source system. // Limit is ab_tran.reference size of 32 Chars. // tran.setField(TRANF_FIELD.TRANF_REFERENCE.toInt(), 0, "", "SYSX1234567890"); try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); int tran_num = tran.getTranNum(); OConsole.oprint(Integer.toString(tran_num)); } catch (OException oe){ OConsole.oprint("failure"); // // The following code allows the detection of the "already ran" situation to allow // for a "success" return. Otherwise, "already run" will propagate as a failure. // t = ConnexUtilityBase.getReturnStatusTable(); int error_code = t.getInt(1, 1); if (error_code == OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_ALREADY_RUN.toInt()){ OConsole.oprint("already run failure"); ConnexUtilityBase.setReturnStatus(OC_REQUEST_STATUS_ENUM.OC_STATUS_SUCCEED.toInt(), "No Fault", null); } } } }
```

```java
excXMLResponseMessage = ConnexUtilityBase.scriptGetMethodXMLResponseMessage(); if (excXMLResponseMessage != null) { attachmentReceivedXML = excXMLResponseMessage; }
```

```java
package com.olf.plugins import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PostReleaseBlock implements IScript { public void execute(IContainerContext context)throws OException{ Table tTranList; int iTotalTrans, iRow; String sIdList = null, sId; Table argt = context.getArgumentsTable(); //Get the Deal Info from the Operation services Post Process argument table. Table tDealInfo = argt.getTable("Deal Info", 1); // Execute code that will go through the deals and determine if cancellations and // if this deal came through Connex. // tTranList = retrieve_transaction_list(tDealInfo); iTotalTrans = tTranList.getNumRows(); if ( iTotalTrans <= 0) Util.exitSucceed(); for (iRow = 1; iRow <= iTotalTrans; iRow++) { sId = tTranList.getString(1, iRow); if (sIdList == null) sIdList = new String (sId); else sIdList = sIdList.concat("," + sId); } Table tempTbl = Table.tableNew("temp tbl"); try { // No get the activity_ids associated with the client ids // activity_code = 1013 are method finished. block_id = 1 are blocked entries DBaseTable.loadFromDbWithSQL(tempTbl, "activity_id", "oc_activity_log", "client_id in (" + sIdList + ") and block_id = 1 and activity_code = 1013"); iTotalTrans = tempTbl.getNumRows(); for (iRow = 1; iRow <= iTotalTrans; iRow++) { ConnexUtilityBase.releaseUniqueBlockByActivityId(tempTbl.getInt(1, iRow)); } } catch (OException oe) { tempTbl.destroy(); throw new OException (oe); } Util.exitSucceed(); } private Table retrieve_transaction_list(Table tDealInfo) throws OException { int iTranNum, iDealRow, iTotalRows, iNextRow, iStatus; String sId, sStatus; Transaction tsTran = null; Table tReturn = Table.tableNew(); iTotalRows = tDealInfo.getNumRows(); for (iDealRow = 1; iDealRow <= iTotalRows; iDealRow++) { iTranNum = tDealInfo.getInt("tran_num", iDealRow); tsTran = Transaction.retrieve(iTranNum); if (Transaction.isNull(tsTran) == 1) continue; // Put some code here to see if this is a candidate. sId = tsTran.getField(TRANF_FIELD.TRANF_TRAN_INFO.toInt(), 0, "Ext Sys Deal#"); if ( sId.isEmpty()) { // Not a deal of concern since the field is not populated. tsTran.destroy(); continue; } sStatus = tsTran.getField(TRANF_FIELD.TRANF_TRAN_STATUS.toInt(), 0, ""); iStatus = Ref.getValue(SHM_USR_TABLES_ENUM.TRANS_STATUS_TABLE, sStatus); if (iStatus != TRAN_STATUS_ENUM.TRAN_STATUS_CANCELLED.toInt() || iStatus != TRAN_STATUS_ENUM.TRAN_STATUS_DELETED.toInt()) { // Not a deletion or cancellation. tsTran.destroy(); continue; } tsTran.destroy(); iNextRow = tReturn.addRow(); tReturn.setString(1, iNextRow, sId); } return tReturn; }
```

```java
package com.olf.plugins; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PostReleaseBlock implements IScript { public void execute(IContainerContext context)throws OException{ Table tTranList; int iTotalTrans, iRow; Table argt = context.getArgumentsTable(); // Get the Deal Info from the Operation services Post Process argument table. Table tDealInfo = argt.getTable("Deal Info", 1); // Execute code that will go through the deals and determine if cancellations and // if this deal came through Connex. // tTranList = retrieve_transaction_list(tDealInfo); iTotalTrans = tTranList.getNumRows(); if ( iTotalTrans <= 0) Util.exitSucceed(); for (iRow = 1; iRow <= iTotalTrans; iRow++) { // For each entry, release the block. ConnexUtilityBase.releaseUniqueBlockByJobId("MyConnexMethodName", tTranList.getString(1, iRow)); } Util.exitSucceed(); } private Table retrieve_transaction_list(Table tDealInfo) throws OException { int iTranNum, iDealRow, iTotalRows, iNextRow, iStatus; String sId, sStatus; Transaction tsTran = null; Table tReturn = Table.tableNew(); iTotalRows = tDealInfo.getNumRows(); for (iDealRow = 1; iDealRow <= iTotalRows; iDealRow++) { iTranNum = tDealInfo.getInt("tran_num", iDealRow); tsTran = Transaction.retrieve(iTranNum); if (Transaction.isNull(tsTran) == 1) continue; // Put some code here to see if this is a candidate. sId = tsTran.getField(TRANF_FIELD.TRANF_TRAN_INFO.toInt(), 0, "Ext Sys Deal#"); if ( sId.isEmpty()) { // Not a deal of concern since the field is not populated. tsTran.destroy(); continue; } sStatus = tsTran.getField(TRANF_FIELD.TRANF_TRAN_STATUS.toInt(), 0, ""); iStatus = Ref.getValue(SHM_USR_TABLES_ENUM.TRANS_STATUS_TABLE, sStatus); if (iStatus != TRAN_STATUS_ENUM.TRAN_STATUS_CANCELLED.toInt() || iStatus != TRAN_STATUS_ENUM.TRAN_STATUS_DELETED.toInt()) { // Not a deletion or cancellation. tsTran.destroy(); continue; } tsTran.destroy(); iNextRow = tReturn.addRow(); tReturn.setString(1, iNextRow, sId); } return tReturn; } }
```

```java
package com.olf.plugins; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PostReleaseBlock implements IScript { public void execute(IContainerContext context)throws OException{ Table tTranList; int iTotalTrans, iRow; Table argt = context.getArgumentsTable(); // Get the Deal Info from the Operation services Post Process argument table. Table tDealInfo = argt.getTable("Deal Info", 1); // Execute code that will go through the deals and determine if cancellations and // if this deal came through Connex. // tTranList = retrieve_transaction_list(tDealInfo); iTotalTrans = tTranList.getNumRows(); if ( iTotalTrans <= 0) Util.exitSucceed(); for (iRow = 1; iRow <= iTotalTrans; iRow++) { ConnexUtilityBase.releaseUniqueBlockByClientId("MyConnexMethodName", tTranList.getString(1, iRow)); } Util.exitSucceed(); } private Table retrieve_transaction_list(Table tDealInfo) throws OException { int iTranNum, iDealRow, iTotalRows, iNextRow, iStatus; String sId, sStatus; Transaction tsTran = null; Table tReturn = Table.tableNew(); iTotalRows = tDealInfo.getNumRows(); for (iDealRow = 1; iDealRow <= iTotalRows; iDealRow++) { iTranNum = tDealInfo.getInt("tran_num", iDealRow); tsTran = Transaction.retrieve(iTranNum); if (Transaction.isNull(tsTran) == 1) continue; // Put some code here to see if this is a candidate. sId = tsTran.getField(TRANF_FIELD.TRANF_TRAN_INFO.toInt(), 0, "Ext Sys Deal#"); if ( sId.isEmpty()) { // Not a deal of concern since the field is not populated. tsTran.destroy(); continue; } sStatus = tsTran.getField(TRANF_FIELD.TRANF_TRAN_STATUS.toInt(), 0, ""); iStatus = Ref.getValue(SHM_USR_TABLES_ENUM.TRANS_STATUS_TABLE, sStatus); if (iStatus != TRAN_STATUS_ENUM.TRAN_STATUS_CANCELLED.toInt() || iStatus != TRAN_STATUS_ENUM.TRAN_STATUS_DELETED.toInt()) { // Not a deletion or cancellation. tsTran.destroy(); continue; } tsTran.destroy(); iNextRow = tReturn.addRow(); tReturn.setString(1, iNextRow, sId); } return tReturn; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Sample implements IScript { public void execute(IContainerContext context) throws OException { try { if (ConnexUtilityBase.scriptIsMethodHospitalEnabled() == 1) OConsole.oprint("Method is hospital-enabled."); else OConsole.oprint("Method is hospital-disabled."); if (ConnexUtilityBase.scriptIsMethodLoggingOn() == 1) OConsole.oprint("Method Logging is On."); else OConsole.oprint("Method Logging is Off."); int flag = ConnexUtilityBase.scriptGetUniqueMethodFlag(); if (flag == OC_UNIQUE_METHOD_TYPES_ENUM.OC_UNIQUE_METHOD_RERUN_ID.toInt()) OConsole.oprint("Unique Method Type is Re-Run method."); else if (flag == OC_UNIQUE_METHOD_TYPES_ENUM.OC_UNIQUE_METHOD_BLOCK_ID.toInt()) OConsole.oprint("Unique Method Type is Block method."); else if (flag == OC_UNIQUE_METHOD_TYPES_ENUM.OC_UNIQUE_METHOD_OLD_DATA_ID.toInt()) OConsole.oprint("Unique Method Type is Return Prior Results method."); else OConsole.oprint("Unique Method Type is not applicable."); } catch (OException ex) { OConsole.oprint(ex.getMessage()); throw ex; } } }
```

```java
package com.olf.cxplugins.util; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class MyClass implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Transaction tran; int retVal, tranNumber, totalErrors, row; Table fieldTbl; Table tbReturnTbl; Table errorLog; String errMsg; try { someMethod(); } catch(OException oe) { if(oe.getRetcode()==PARTICULAR_ERROR_WHICH_CLIENT_SHOULD_SEE) { ConnexUtilityBase.publishPushErrors() throw new OException (oe); } } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retVal; Table securityGroupsTbl = Table.tableNew("Security Groups"); try { retVal = ConnexUtilityBase.authenticateUser("trader1", "trader1", 0 //No LDAP , securityGroupsTbl); // retVal = ConnexUtilityBase.authenticateUser("OS_UserName", "OS_Password", 1 // LDAP , securityGroupsTbl); if (retVal == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) { // your code here to process security groups } } catch (OException e) { OConsole.oprint ("Invalid Username/Password. \n"); Util.exitFail(); } finally { securityGroupsTbl.destroy(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table allRulesDetailTbl = Table.tableNew(); int brokergroupid = 1111; try { ConnexUtilityBase.cXExcRuleLoad(brokergroupid, allRulesDetailTbl); } catch(OException ex) { System.out.print("Error loading connex exception rules " + ex.getMessage()); } allRulesDetailTbl.destroy(); } }
```

```java
import COM.olf.adapter.framework.CXActivityHandlerJMS; import com.olf.openjvs.*; import com.olf.openjvs.enums.BROADCAST_CATEGORIES; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.JBROKER_RULE_REQ; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { broadcast(); getTpmIds(); dotpmwflow(); } private void dotpmwflow() throws OException { Table excInfo = Tpm.createVariableTable(); Tpm.addStringToVariableTable(excInfo, "StringProperty", "StringValue"); Tpm.addIntToVariableTable(excInfo, "IntProperty", 1); int tpmDefId = 11111; Table tempTbl = Table.tableNew(); tempTbl.addCol("bpmID", COL_TYPE_ENUM.COL_INT); tempTbl.addCol("bpmName", COL_TYPE_ENUM.COL_STRING); tempTbl.addCol("tpmVars", COL_TYPE_ENUM.COL_TABLE); tempTbl.addRow(); tempTbl.setInt(1, 1, tpmDefId); tempTbl.setString(2, 1, "tpmDefnName"); tempTbl.setTable(3, 1, excInfo); Table retTbl = Table.tableNew(); ConnexUtilityBase.jbrokerRuleRequest(JBROKER_RULE_REQ.RUN_WFLOW, retTbl, tempTbl); long processID = retTbl.getInt64(1, 1); tempTbl.destroy(); } private void getTpmIds() throws OException { Table tpmTbl = null; try { tpmTbl = Table.tableNew(); ConnexUtilityBase.jbrokerRuleRequest(JBROKER_RULE_REQ.GET_TPM_TABLE, tpmTbl, null); } catch(OException ex) {} } private void broadcast() throws OException { Table tempTbl = Table.tableNew(); tempTbl.addCol("msgBody", COL_TYPE_ENUM.COL_STRING); tempTbl.addCol("priority", COL_TYPE_ENUM.COL_INT); tempTbl.addCol("type", COL_TYPE_ENUM.COL_INT); tempTbl.addCol("selVals", COL_TYPE_ENUM.COL_TABLE); tempTbl.addRow(); tempTbl.setString(1, 1, "body"); tempTbl.setInt(2, 1, 1); tempTbl.setInt(3, 1, BROADCAST_CATEGORIES.PERSON.toInt()); Table selVals = Table.tableNew(); selVals.addCol("Values", COL_TYPE_ENUM.COL_STRING); tempTbl.setTable(4, 1, selVals); selVals.addRow(); selVals.addRow(); selVals.setString(1, 1, "address1"); selVals.setString(1, 2, "address2"); try { ConnexUtilityBase.jbrokerRuleRequest(JBROKER_RULE_REQ.RUN_BROADCAST, null, tempTbl); } catch (OException ex) { System.out.print(ex.getMessage()); } tempTbl.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.cxplugins.util.MethodUtil; public class Test implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); // // Get the sub-table that contains all the fields and their values. // tb = argt.getTable( ConnexUtilityBase.getProcessedNSTag(OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TAG.toInt()), 1); tbFieldTbl = tb.getTable( ConnexUtilityBase.getProcessedNSTag(OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_TAG.toInt()), 1); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.ConnexUtility; public class Test implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); // // Get the sub-table that contains all the fields and their values. // tb = argt.getTable( (ConnexUtilityBase.getRemovedNamespaceFlag()? "tradeBuilder" : "tb:tradeBuilder"), 1); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; // The USER table must be already in the database. t = Table.tableNew("USER_Table1"); //The SuppressPushErrors() originates from a client request for a user to be able to suppress push errors //from a plugin, so a user upstream application does not need to throw these messages away. ConnexUtility.suppressPushErrors(); ConnexUtility.getUserData(t); t.viewTable(); t.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int retval; retval = ConnexUtility.logMethodActivity(ENUM_OC_ACT_LOG_LEVEL.OC_ACT_LOG_ERROR_FATAL, ENUM_OC_LOG_METHOD_ACTIVITY_CODE.OC_ACT_LOG_METHOD_STARTED, "Testing Log Method Activity", ENUM_OC_ACT_DATA_STATE.OC_ACT_DATA_STATE_ERROR, ENUM_OC_ACT_DATA_FORMAT.OC_ACT_DATA_FORMAT_STRING, "Activity Data Placeholder"); if (retval <= 0) { OConsole.oprint("Log method activity failed to log. Check for olisten messages."); } } catch(OException ex) { OConsole.oprint(ex.getMessage()); } } }
```

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String name; name = ConnexUtility.scriptGetRequestExecutingMethodName(); OConsole.oprint(name); } }
```

## Provenance

Embedded pages: `ConnexUtilityBase.html`, `ConnexUtilityBase_1.html`
