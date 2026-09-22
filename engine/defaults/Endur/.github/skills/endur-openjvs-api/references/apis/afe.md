# Afe

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Afe extends java.lang.Object`

No class-level description documented.

## Constructors

### `Afe`

```java
public Afe()
```

No description documented.

## Methods

### `issueServiceRequestByID`

```java
public static int issueServiceRequestByID(int service_id) throws OException
```

This function allows the user to issue an AFE service request given a service_id. If the service takes no arguments, the second parameter to this function should be omitted. otherwise the function " createServiceRequestArgTable " should be used to create the arg_table structure. one row should be added to this table for each service parameter. GUI: This is the equivalent of launching the service from Master Central. See function issueServiceRequestByName if you would like to use the service name instead of the service_id. NOTE: This function just sends a message to master to issue the specified AFE service. Once the message is sent it returns immediatly. It does not know the resulting status for running the service in the outside process. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- service_id - a valid AFE service_id. Valid service ids can be obtained from the database table "afe_service_tbl" or from the AFE_INTERNAL_SERVICE_TYPE_ENUM.

**Throws**
- OException

**AvsFunction:** AFE_IssueServiceRequestByID

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This code starts the AFS Viewer Afe.issueServiceRequestByID( AFE_INTERNAL_SERVICE_TYPE_ENUM.AFE_AFS_VIEWER.toInt()); } }

### `issueServiceRequestByID`

```java
public static int issueServiceRequestByID(int service_id, Table arg_table) throws OException
```

This function allows the user to issue an AFE service request given a service_id. If the service takes no arguments, the second parameter to this function should be omitted. otherwise the function " createServiceRequestArgTable " should be used to create the arg_table structure. one row should be added to this table for each service parameter. GUI: This is the equivalent of launching the service from Master Central. See function issueServiceRequestByName if you would like to use the service name instead of the service_id. NOTE: This function just sends a message to master to issue the specified AFE service. Once the message is sent it returns immediatly. It does not know the resulting status for running the service in the outside process. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- service_id - a valid AFE service_id. Valid service ids can be obtained from the database table "afe_service_tbl"
- arg_table - (optional) If the service takes arguments this table should be filled with the service arguments. For each service argument, one row should be added to this table specifying the argument name, the argument type and the argument value in a string form. Valid argument names and types can be obtained from the database table "afe_service_arg_tbl". Afe.createServiceRequestArgTable should be used to create this table.

**Throws**
- OException

**AvsFunction:** AFE_IssueServiceRequestByID

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_args; //issue a request to open a party detail screen tbl_args = Afe.createServiceRequestArgTable(); tbl_args.addRow(); tbl_args.setString("afe_arg_name", 1, "party_id"); tbl_args.setInt("afe_arg_type", 1, 0); tbl_args.setString("afe_arg_value", 1, "20020"); Afe.issueServiceRequestByID(AFE_INTERNAL_SERVICE_TYPE_ENUM.AFE_PARTY_ORGANIZATION_DETAIL.toInt(), tbl_args); tbl_args.destroy(); } }

### `issueServiceRequestWithTableArg`

```java
public static int issueServiceRequestWithTableArg(int service_id, Table arg_table) throws OException
```

This function allows the user to issue an AFE service request given a service_id, and pass a table to the specified service. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- service_id - a valid AFE service_id. Valid service ids can be obtained from the database table "afe_service_tbl" or from the AFE_INTERNAL_SERVICE_TYPE_ENUM.
- arg_table - A table containing the argument data. The format of this table will depend on what the service requires.

**Throws**
- OException

**AvsFunction:** AFE_IssueServiceRequestWithTableArg

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.AFE_INTERNAL_SERVICE_TYPE_ENUM; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class afeTest implements IScript { public void execute(IContainerContext context) throws OException { Table udw_arg_table, info_table; udw_arg_table = Table.tableNew("UDW_ArgTable"); info_table = Table.tableNew("Info_Table") ; // Populate the info_table with data info_table.addCol("test", COL_TYPE_ENUM.COL_STRING); info_table.addRow(); info_table.setString(1,1,"Hello World"); // ... // Fill the udw_arg_table with the name of a specific UDW Defintion and the info_table udw_arg_table.addCol("user_data_worksheet_definition", COL_TYPE_ENUM.COL_STRING ); udw_arg_table.addCol("info_table", COL_TYPE_ENUM.COL_TABLE); udw_arg_table.addRow(); udw_arg_table.setString(1, 1, "SampleUserDataWorksheet" ); udw_arg_table.setTable(2, 1, info_table ); // Prepare to write tables as XML strings and vice-versa by setting Titles udw_arg_table.setColTitle(1, "Definition" ); udw_arg_table.setColTitle(2, "Info_Table" ); udw_arg_table.setTableTitle("UDW_ArgumentTable" ); // Launch a User Data Worksheet from inside this script Afe.issueServiceRequestWithTableArg(AFE_INTERNAL_SERVICE_TYPE_ENUM.AFE_USER_DATA_WORKSHEET_WITH_TABLE.toInt(), udw_arg_table ); udw_arg_table.destroy(); return; } }

### `issueServiceRequestByName`

```java
public static int issueServiceRequestByName(java.lang.String service_name) throws OException
```

This function allows the user to issue an AFE service request given a service name. If the service takes no arguments, the second parameter to this function should be omitted. otherwise the function " createServiceRequestArgTable " should be used to create the arg_table structure. one row should be added to this table for each service parameter. NOTE: This function just sends a message to master to issue the specified AFE service. Once the message is sent it returns immediatly. It does not know the resulting status for running the service in the outside process. See function issueServiceRequestByID if you would like to use the service id instead of the service name. GUI: This is the equivalent of launching the service from Master Central. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- service_name - A valid AFE service name. Valid service names can be obtained from the database table "afe_service_tbl"

**Throws**
- OException

**AvsFunction:** AFE_IssueServiceRequestByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Start the AFS Viewer Afe.issueServiceRequestByID("AFS Viewer"); } }

### `issueServiceRequestByName`

```java
public static int issueServiceRequestByName(java.lang.String service_name, Table arg_table) throws OException
```

This function allows the user to issue an AFE service request given a service name. If the service takes no arguments, the second parameter to this function should be omitted. otherwise the function " createServiceRequestArgTable " should be used to create the arg_table structure. one row should be added to this table for each service parameter. NOTE: This function just sends a message to master to issue the specified AFE service. Once the message is sent it returns immediatly. It does not know the resulting status for running the service in the outside process. See function issueServiceRequestByID if you would like to use the service id instead of the service name. GUI: This is the equivalent of launching the service from Master Central. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- service_name - A valid AFE service name. Valid service names can be obtained from the database table "afe_service_tbl"
- arg_table - (optional) If the service takes arguments this table should be filled with the service arguments. For each service argument, one row should be added to this table specifying the argument name, the argument type and the argument value in a string form. Valid argument names and types can be obtained from the database table "afe_service_arg_tbl". Afe.createServiceRequestArgTable should be used to create this table.

**Throws**
- OException

**AvsFunction:** AFE_IssueServiceRequestByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_args; //issue a request to open a party detail screen tbl_args = Afe.createServiceRequestArgTable(); tbl_args.addRow(); tbl_args.setString("afe_arg_name", 1, "party_id"); tbl_args.setInt("afe_arg_type", 1, 0); tbl_args.setString("afe_arg_value", 1, "20020"); Afe.issueServiceRequestByName("Party Organization Detail", tbl_args); tbl_args.destroy(); } }

### `createServiceRequestArgTable`

```java
public static Table createServiceRequestArgTable() throws OException
```

This function should be used in conjunction with the function " issueServiceRequestByID " or the function " issueServiceRequestByName " to create the appropriate table structure for holding afe service arguments if needed. The resulting table has the following 3 columns: afe_arg_name - COL_TYPE_ENUM.COL_STRING afe_arg_type - COL_TYPE_ENUM.COL_INT afe_arg_value- COL_TYPE_ENUM.COL_STRING See functions issueServiceRequestByID and issueServiceRequestByName MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** AFE_CreateServiceRequestArgTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_args; //issue a request to open a party detail screen tbl_args = Afe.createServiceRequestArgTable(); tbl_args.addRow(); tbl_args.setString("afe_arg_name", 1, "party_id"); tbl_args.setInt("afe_arg_type", 1, 0); tbl_args.setString("afe_arg_value", 1, "20020"); Afe.issueServiceRequestByName("Party Organization Detail", tbl_args); //or use the id instead of the name -- 106 is AFS Viewer ID Afe.issueServiceRequestByID(106); tbl_args.destroy(); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This code starts the AFS Viewer Afe.issueServiceRequestByID( AFE_INTERNAL_SERVICE_TYPE_ENUM.AFE_AFS_VIEWER.toInt()); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_args; //issue a request to open a party detail screen tbl_args = Afe.createServiceRequestArgTable(); tbl_args.addRow(); tbl_args.setString("afe_arg_name", 1, "party_id"); tbl_args.setInt("afe_arg_type", 1, 0); tbl_args.setString("afe_arg_value", 1, "20020"); Afe.issueServiceRequestByID(AFE_INTERNAL_SERVICE_TYPE_ENUM.AFE_PARTY_ORGANIZATION_DETAIL.toInt(), tbl_args); tbl_args.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.AFE_INTERNAL_SERVICE_TYPE_ENUM; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class afeTest implements IScript { public void execute(IContainerContext context) throws OException { Table udw_arg_table, info_table; udw_arg_table = Table.tableNew("UDW_ArgTable"); info_table = Table.tableNew("Info_Table") ; // Populate the info_table with data info_table.addCol("test", COL_TYPE_ENUM.COL_STRING); info_table.addRow(); info_table.setString(1,1,"Hello World"); // ... // Fill the udw_arg_table with the name of a specific UDW Defintion and the info_table udw_arg_table.addCol("user_data_worksheet_definition", COL_TYPE_ENUM.COL_STRING ); udw_arg_table.addCol("info_table", COL_TYPE_ENUM.COL_TABLE); udw_arg_table.addRow(); udw_arg_table.setString(1, 1, "SampleUserDataWorksheet" ); udw_arg_table.setTable(2, 1, info_table ); // Prepare to write tables as XML strings and vice-versa by setting Titles udw_arg_table.setColTitle(1, "Definition" ); udw_arg_table.setColTitle(2, "Info_Table" ); udw_arg_table.setTableTitle("UDW_ArgumentTable" ); // Launch a User Data Worksheet from inside this script Afe.issueServiceRequestWithTableArg(AFE_INTERNAL_SERVICE_TYPE_ENUM.AFE_USER_DATA_WORKSHEET_WITH_TABLE.toInt(), udw_arg_table ); udw_arg_table.destroy(); return; } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Start the AFS Viewer Afe.issueServiceRequestByID("AFS Viewer"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_args; //issue a request to open a party detail screen tbl_args = Afe.createServiceRequestArgTable(); tbl_args.addRow(); tbl_args.setString("afe_arg_name", 1, "party_id"); tbl_args.setInt("afe_arg_type", 1, 0); tbl_args.setString("afe_arg_value", 1, "20020"); Afe.issueServiceRequestByName("Party Organization Detail", tbl_args); tbl_args.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_args; //issue a request to open a party detail screen tbl_args = Afe.createServiceRequestArgTable(); tbl_args.addRow(); tbl_args.setString("afe_arg_name", 1, "party_id"); tbl_args.setInt("afe_arg_type", 1, 0); tbl_args.setString("afe_arg_value", 1, "20020"); Afe.issueServiceRequestByName("Party Organization Detail", tbl_args); //or use the id instead of the name -- 106 is AFS Viewer ID Afe.issueServiceRequestByID(106); tbl_args.destroy(); } }
```

## Provenance

Embedded pages: `Afe.html`, `Afe_1.html`
