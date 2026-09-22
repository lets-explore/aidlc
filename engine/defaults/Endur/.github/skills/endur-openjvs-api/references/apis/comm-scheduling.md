# CommScheduling

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class CommScheduling extends java.lang.Object`

This class provides functionality for dealing with the Commodity tables.

## Constructors

### `CommScheduling`

```java
public CommScheduling()
```

No description documented.

## Methods

### `createTransportCarriageVessel`

```java
public static int createTransportCarriageVessel( Table table) throws OException
```

This method is called prior to adding a new row to transport_carriage_vessel. It returns the format of the table, such that one can add a new row and update its corresponding fields. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - A valid, empty table must be passed to the method. It would show the table schema upon return.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Create_Transport_Carriage_Vessel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table vsl_table; vsl_table = Table.tableNew(); CommScheduling.createTransportCarriageVessel(vsl_table); vsl_table.viewTable(); vsl_table.addRow(); vsl_table.setString("vsl_name", 1, "VJVS1"); vsl_table.setString("vsl_desc", 1, "From OpenJVS"); vsl_table.addRow(); // Can insert more than one new row vsl_table.setString("vsl_name", 2, "VJVS2"); vsl_table.setString("vsl_desc", 2, "From OpenJVS"); CommScheduling.addNewTransportCarriageVessel(vsl_table); vsl_table.viewTable(); vsl_table.destroy(); } }

### `addNewTransportCarriageVessel`

```java
public static int addNewTransportCarriageVessel( Table intable) throws OException
```

This method is used to add one or more rows into the transport_carriage_vessel table. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- intable - intable: A table which may have one or more rows and contains detail information for the Transport Carriage Vessel(s) that is to be added to the system.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Add_New_Transport_Carriage_Vessel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table vsl_table; vsl_table = Table.tableNew(); CommScheduling.createTransportCarriageVessel(vsl_table); vsl_table.viewTable(); vsl_table.addRow(); vsl_table.setString("vsl_name", 1, "VJVS1"); vsl_table.setString("vsl_desc", 1, "From OpenJVS"); vsl_table.addRow(); // Can insert more than one new row vsl_table.setString("vsl_name", 2, "VJVS2"); vsl_table.setString("vsl_desc", 2, "From OpenJVS"); CommScheduling.addNewTransportCarriageVessel(vsl_table); vsl_table.viewTable(); vsl_table.destroy(); } }

### `retrieveTransportCarriageVessel`

```java
public static int retrieveTransportCarriageVessel( Table table, int vsl_id) throws OException
```

Retrieves the row corresponding to vsl_id. The method retrieves the row which can then be updated. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - A valid, empty table must be passed to the method. It would contain the row corresponding to the id upon return.
- vsl_id - vsl_id represents the row to be retrieved from the table.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Retrieve_Transport_Carriage_Vessel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table vsl_table; vsl_table = Table.tableNew(); CommScheduling.retrieveTransportCarriageVessel(vsl_table, 20052); vsl_table.viewTable(); vsl_table.setString("vsl_name", 1, "VJVS1"); vsl_table.setString("vsl_desc", 1, "From OpenJVS"); CommScheduling.updateTransportCarriageVessel(vsl_table); vsl_table.viewTable(); vsl_table.destroy(); } }

### `updateTransportCarriageVessel`

```java
public static int updateTransportCarriageVessel( Table intable) throws OException
```

The method is used to update a row in the transport_carriage_vessel table. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- intable - intable: A table which has a row which contains detail information for the Transport Carriage Vessel that is to be updated in the system.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Update_Transport_Carriage_Vessel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table vsl_table; vsl_table = Table.tableNew(); CommScheduling.retrieveTransportCarriageVessel(vsl_table, 20052); vsl_table.viewTable(); vsl_table.setString("vsl_name", 1, "VJVS1"); vsl_table.setString("vsl_desc", 1, "From OpenJVS"); CommScheduling.updateTransportCarriageVessel(vsl_table); vsl_table.viewTable(); vsl_table.destroy(); } }

### `createCargoType`

```java
public static int createCargoType( Table table) throws OException
```

This method is called prior to adding a new row to cargo_type. It returns the format of the table, such that one can add a new row and update its corresponding fields. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - A valid, empty table must be passed to the method. It would show the table schema upon return.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Create_Cargo_Type

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.createCargoType(table); table.viewTable(); table.addRow(); table.setString("cargo_type_name", 1, "JVS1"); table.setString("cargo_type_description", 1, "From OpenJVS"); table.addRow(); // Can insert more than one new row table.setString("cargo_type_name", 2, "JVS2"); table.setString("cargo_type_description", 2, "From OpenJVS"); CommScheduling.addNewCargoType(table); table.viewTable(); table.destroy(); } }

### `addNewCargoType`

```java
public static int addNewCargoType( Table intable) throws OException
```

This method is used to add one or more rows into the cargo_type table. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- intable - intable: A table which may have one or more rows and contains detail information for the Cargo Type(s) that is to be added to the system.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Add_New_Cargo_Type

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.createCargoType(table); table.viewTable(); table.addRow(); table.setString("cargo_type_name", 1, "JVS1"); table.setString("cargo_type_description", 1, "From OpenJVS"); table.addRow(); // Can insert more than one new row table.setString("cargo_type_name", 2, "JVS2"); table.setString("cargo_type_description", 2, "From OpenJVS"); CommScheduling.addNewCargoType(table); table.viewTable(); table.destroy(); } }

### `retrieveCargoType`

```java
public static int retrieveCargoType( Table table, int cargo_type_id) throws OException
```

Retrieves the row corresponding to cargo_type_id. The method retrieves the row which can then be updated. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - A valid, empty table must be passed to the method. It would contain the row corresponding to the id upon return.
- cargo_type_id - The row corresponding to the cargo_type_id is retrieved

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Retrieve_Cargo_Type

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveCargoType(table, 20002); table.viewTable(); table.setString("cargo_type_name", 1, "JVS1"); table.setString("cargo_type_description", 1, "From OpenJVS"); CommScheduling.updateCargoType(table); table.viewTable(); table.destroy(); } }

### `updateCargoType`

```java
public static int updateCargoType( Table intable) throws OException
```

The method is used to update a row in the transport_carriage_vessel table MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- intable - intable: A table which has a row which contains detail information for the Cargo Type that is to be updated in the system.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Update_Cargo_Type

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveCargoType(table, 20002); table.viewTable(); table.setString("cargo_type_name", 1, "JVS1"); table.setString("cargo_type_description", 1, "From OpenJVS"); CommScheduling.updateCargoType(table); table.viewTable(); table.destroy(); } }

### `createTransportCarriageType`

```java
public static int createTransportCarriageType( Table table) throws OException
```

This method is called prior to adding a new row to transport_carriage_type. It returns the format of the table, such that one can add a new row and update its corresponding fields. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - A valid, empty table must be passed to the method. It would show the table schema upon return.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Create_Transport_Carriage_Type

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.createTransportCarriageType(table); table.viewTable(); table.addRow(); table.setString("carriage_type_name", 1, "JVS1"); table.setString("carriage_type_desc", 1, "From OpenJVS"); table.addRow(); // Can insert more than one new row table.setString("carriage_type_name", 2, "JVS2"); table.setString("carriage_type_desc", 2, "From OpenJVS"); CommScheduling.addNewTransportCarriageType(table); table.viewTable(); table.destroy(); } }

### `addNewTransportCarriageType`

```java
public static int addNewTransportCarriageType( Table intable) throws OException
```

This method is used to add one or more rows into the transport_carriage_type table. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- intable - intable: A table which may have one or more rows and contains detail information for the Transport Carriage Type(s) that is to be added to the system.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Add_New_Transport_Carriage_Type

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.createTransportCarriageType(table); table.viewTable(); table.addRow(); table.setString("carriage_type_name", 1, "JVS1"); table.setString("carriage_type_desc", 1, "From OpenJVS"); table.addRow(); // Can insert more than one new row table.setString("carriage_type_name", 2, "JVS2"); table.setString("carriage_type_desc", 2, "From OpenJVS"); CommScheduling.addNewTransportCarriageType(table); table.viewTable(); table.destroy(); } }

### `retrieveTransportCarriageType`

```java
public static int retrieveTransportCarriageType( Table table, int carriage_type_id) throws OException
```

Retrieves the row corresponding to carriage_type_id. The method retrieves the row which can then be updated. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - A valid, empty table must be passed to the method. It would contain the row corresponding to the id upon return.
- carriage_type_id - Retrieves the row corresponding to carriage_type_id.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Retrieve_Transport_Carriage_Type

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveTransportCarriageType(table, 2); table.viewTable(); table.setString("carriage_type_name", 1, "JVS1"); table.setString("carriage_type_desc", 1, "From OpenJVS"); CommScheduling.updateTransportCarriageType(table); table.viewTable(); table.destroy(); } }

### `updateTransportCarriageType`

```java
public static int updateTransportCarriageType( Table intable) throws OException
```

The method is used to update a row in the transport_carriage_type table MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- intable - intable: A table which has a row which contains detail information for the Transport Carriage Type that is to be updated in the system.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Update_Transport_Carriage_Type

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveTransportCarriageType(table, 2); table.viewTable(); table.setString("carriage_type_name", 1, "JVS1"); table.setString("carriage_type_desc", 1, "From OpenJVS"); CommScheduling.updateTransportCarriageType(table); table.viewTable(); table.destroy(); } }

### `createTransportHullType`

```java
public static int createTransportHullType( Table table) throws OException
```

This method is called prior to adding a new row to transport_hull_type. It returns the format of the table, such that one can add a new row and update its corresponding fields. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - A valid, empty table must be passed to the method. It would show the table schema upon return.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Create_Transport_Hull_Type

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.createTransportHullType(table); table.viewTable(); table.addRow(); table.setString("carriage_hull_name", 1, "JVS1"); table.setString("carriage_hull_desc", 1, "From OpenJVS"); table.addRow(); // Can insert more than one new row table.setString("carriage_hull_name", 2, "JVS2"); table.setString("carriage_hull_desc", 2, "From OpenJVS"); CommScheduling.addNewTransportHullType(table); table.viewTable(); table.destroy(); } }

### `addNewTransportHullType`

```java
public static int addNewTransportHullType( Table intable) throws OException
```

This method is used to add one or more rows into the transport_hull_type table. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- intable - intable: A table which may have one or more rows and contains detail information for the Transport Hull Type(s) that is to be added to the system.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Add_New_Transport_Hull_Type

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.createTransportHullType(table); table.viewTable(); table.addRow(); table.setString("carriage_hull_name", 1, "JVS1"); table.setString("carriage_hull_desc", 1, "From OpenJVS"); table.addRow(); // Can insert more than one new row table.setString("carriage_hull_name", 2, "JVS2"); table.setString("carriage_hull_desc", 2, "From OpenJVS"); CommScheduling.addNewTransportHullType(table); table.viewTable(); table.destroy(); } }

### `retrieveTransportHullType`

```java
public static int retrieveTransportHullType( Table table, int carriage_hull_id) throws OException
```

Retrieves the row corresponding to carriage_hull_id. The method retrieves the row which can then be updated. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - A valid, empty table must be passed to the method. It would contain the row corresponding to the id upon return.
- carriage_hull_id - Retrieves the row corresponding to carriage_hull_id

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Retrieve_Transport_Hull_Type

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveTransportHullType(table, 2); table.viewTable(); table.setString("carriage_hull_name", 1, "JVS1"); table.setString("carriage_hull_desc", 1, "From OpenJVS"); CommScheduling.updateTransportHullType(table); table.viewTable(); table.destroy(); } }

### `updateTransportHullType`

```java
public static int updateTransportHullType( Table intable) throws OException
```

The method is used to update a row in the transport_hull_type table MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- intable - intable: A table which has a row which contains detail information for the Transport Hull Type that is to be updated in the system.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Update_Transport_Hull_Type

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveTransportHullType(table, 2); table.viewTable(); table.setString("carriage_hull_name", 1, "JVS1"); table.setString("carriage_hull_desc", 1, "From OpenJVS"); CommScheduling.updateTransportHullType(table); table.viewTable(); table.destroy(); } }

### `createNomGroup`

```java
public static int createNomGroup( Table table) throws OException
```

This method is called prior to adding a new row to nom_group. It returns the format of the table, such that one can add a new row and update its corresponding fields. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - A valid, empty table must be passed to the method. It would show the table schema upon return.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Create_Nom_Group

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.createNomGroup(table); table.viewTable(); table.addRow(); table.setString("nom_group_name", 1, "JVS1"); table.setString("nom_group_desc", 1, "From OpenJVS"); table.addRow(); // Can insert more than one new row table.setString("nom_group_name", 2, "JVS2"); table.setString("nom_group_desc", 2, "From OpenJVS"); CommScheduling.addNewNomGroup(table); table.viewTable(); table.destroy(); } }

### `addNewNomGroup`

```java
public static int addNewNomGroup( Table intable) throws OException
```

This method is used to add one or more rows into the nom_group table. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- intable - intable: A table which may have one or more rows and contains detail information for the Nom Group(s) that is to be added to the system.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Add_New_Nom_Group

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.createNomGroup(table); table.viewTable(); table.addRow(); table.setString("nom_group_name", 1, "JVS1"); table.setString("nom_group_desc", 1, "From OpenJVS"); table.addRow(); // Can insert more than one new row table.setString("nom_group_name", 2, "JVS2"); table.setString("nom_group_desc", 2, "From OpenJVS"); CommScheduling.addNewNomGroup(table); table.viewTable(); table.destroy(); } }

### `retrieveNomGroup`

```java
public static int retrieveNomGroup( Table table, int nom_group_id) throws OException
```

Retrieves the row corresponding to nom_group_id. The method retrieves the row which can then be updated. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - A valid, empty table must be passed to the method. It would contain the row corresponding to the id upon return.
- nom_group_id - Retrieves the row corresponding to nom_group_id.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Retrieve_Nom_Group

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveNomGroup(table, 20002); table.viewTable(); table.setString("nom_group_name", 1, "JVS1"); table.setString("nom_group_desc", 1, "From OpenJVS"); CommScheduling.updateNomGroup(table); table.viewTable(); table.destroy(); } }

### `updateNomGroup`

```java
public static int updateNomGroup( Table intable) throws OException
```

The method is used to update a row in the nom_group table MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- intable - intable: A table which has a row which contains detail information for the Nom Group that is to be updated in the system.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Update_Nom_Group

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveNomGroup(table, 20002); table.viewTable(); table.setString("nom_group_name", 1, "JVS1"); table.setString("nom_group_desc", 1, "From OpenJVS"); CommScheduling.updateNomGroup(table); table.viewTable(); table.destroy(); } }

### `deleteTransportCarriageVessel`

```java
public static int deleteTransportCarriageVessel(int vsl_id) throws OException
```

This method deletes the row corresponding to the id MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- vsl_id - Deletes the row corresponding to this id.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Delete_Transport_Carriage_Vessel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CommScheduling.deleteTransportCarriageVessel(20052); } }

### `deleteCargoType`

```java
public static int deleteCargoType(int cargo_type_id) throws OException
```

This method deletes the row corresponding to the id MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- cargo_type_id - Deletes the row corresponding to this id.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Delete_Cargo_Type

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CommScheduling.deleteCargoType(20002); } }

### `deleteTransportCarriageType`

```java
public static int deleteTransportCarriageType(int carriage_type_id) throws OException
```

This method deletes the row corresponding to the id MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- carriage_type_id - Deletes the row corresponding to this id.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Delete_Transport_Carriage_Type

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CommScheduling.deleteTransportCarriageType(20001); } }

### `deleteTransportHullType`

```java
public static int deleteTransportHullType(int carriage_hull_id) throws OException
```

This method deletes the row corresponding to the id MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- carriage_hull_id - Deletes the row corresponding to this id.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Delete_Transport_Hull_Type

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CommScheduling.deleteTransportHullType(2); } }

### `deleteNomGroup`

```java
public static int deleteNomGroup(int nom_group_id) throws OException
```

This method deletes the row corresponding to the id MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- nom_group_id - Deletes the row corresponding to this id.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Delete_Nom_Group

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CommScheduling.deleteNomGroup(20002); } }

### `retrieveAllTransportCarriageVessel`

```java
public static int retrieveAllTransportCarriageVessel( Table carriage_table) throws OException
```

This method is used to retrieve the transport_carriage_vessel table. It calls the stored procedure "retrieve_vessel_table" and stores the result in the carriage_table. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- carriage_table - new, empty table used to hold return data.

**Returns:** On success returns OLF_RETURN_SUCCEED

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Retrieve_All_Transport_Carriage_Vessel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveAllTransportCarriageVessel(table); table.viewTable(); } }

### `retrieveAllCargoType`

```java
public static int retrieveAllCargoType( Table cargo_type_table) throws OException
```

This method is used to retrieve the cargo_type table. It calls the stored procedure "retrieve_cargo_type" and stores the result in the cargo_type_table. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- cargo_type_table - new, empty table used to hold return data.

**Returns:** On success returns OLF_RETURN_SUCCEED

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Retrieve_All_Cargo_Type

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveAllCargoType(table); table.viewTable(); } }

### `retrieveAllTransportCarriageType`

```java
public static int retrieveAllTransportCarriageType( Table carriage_type_table) throws OException
```

This method is used to retrieve the transport_carriage_type table. It calls the stored procedure "retrieve_carriage_type_table" and stores the result in the carriage_type_table. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- carriage_type_table - This table will hold the transport_carriage_type table retrieved from the database.

**Returns:** On success returns OLF_RETURN_SUCCEED

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Retrieve_All_Transport_Carriage_Type

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveAllTransportCarriageType(table); table.viewTable(); } }

### `retrieveAllTransportHullType`

```java
public static int retrieveAllTransportHullType( Table hull_type_table) throws OException
```

This method is used to retrieve the transport_hull_type table. It calls the stored procedure "retrieve_hull_type_table" and stores the result in the hull_type_table. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- hull_type_table - This table will hold the transport_hull_type table retrieved from the database.

**Returns:** On success returns OLF_RETURN_SUCCEED

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Retrieve_All_Transport_Hull_Type

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveAllTransportHullType(table); table.viewTable(); } }

### `retrieveAllNomGroup`

```java
public static int retrieveAllNomGroup( Table nom_group_table) throws OException
```

This method is used to retrieve the nom_group table. It calls the stored procedure "nom_group_select" and stores the result in the nom_group_table. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- nom_group_table - This table will hold the nom_group table retrieved from the database.

**Returns:** On success returns OLF_RETURN_SUCCEED

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Retrieve_All_Nom_Group

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveAllNomGroup(table); table.viewTable(); } }

### `retrieveAllCargo`

```java
public static int retrieveAllCargo( Table cargo_table) throws OException
```

This method is used to retrieve the cargo_identifier table. It calls the stored procedure "retrieve_cargo_identifier" and stores the result in the cargo_table. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- cargo_table - new, empty table used to hold return data.

**Returns:** On success returns OLF_RETURN_SUCCEED

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Retrieve_All_Cargo

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveAllCargo(table); table.viewTable(); } }

### `createCargo`

```java
public static int createCargo( Table table) throws OException
```

This method is called prior to adding a new row to cargo_identifier. It returns the format of the table, such that one can add a new row and update its corresponding fields. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - A valid, empty table must be passed to the method. It would show the table schema upon return.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Create_Cargo

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.createCargo(table); table.viewTable(); table.addRow(); table.setString("cargo_short_name", 1, "JVS1"); table.addRow(); // Can insert more than one new row table.setString("cargo_short_name", 2, "JVS2"); CommScheduling.addNewCargo(table); table.viewTable(); table.destroy(); } }

### `retrieveCargo`

```java
public static int retrieveCargo( Table table, int cargo_id) throws OException
```

Retrieves the row corresponding to cargo_id. The method retrieves the row which can then be updated. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - A valid, empty table must be passed to the method. It would contain the row corresponding to the id upon return.
- cargo_id - The row corresponding to the cargo_id is retrieved

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Retrieve_Cargo

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveCargo(table, 20002); table.viewTable(); table.setString("cargo_short_name", 1, "JVS1"); CommScheduling.updateCargo(table); table.viewTable(); table.destroy(); } }

### `addNewCargo`

```java
public static int addNewCargo( Table intable) throws OException
```

This method is used to add one or more rows into the cargo_identifier table. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- intable - intable: A table which may have one or more rows and contains detail information for the Cargo(s) that is to be added to the system.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Add_New_Cargo

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.createCargo(table); table.viewTable(); table.addRow(); table.setString("cargo_short_name", 1, "JVS1"); table.addRow(); // Can insert more than one new row table.setString("cargo_short_name", 2, "JVS2"); CommScheduling.addNewCargo(table); table.viewTable(); table.destroy(); } }

### `updateCargo`

```java
public static int updateCargo( Table intable) throws OException
```

The method is used to update a row in the cargo_identifier table MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- intable - intable: A table which has a row which contains detail information for the Cargo that is to be updated in the system.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Update_Cargo

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveCargo(table, 20002); table.viewTable(); table.setString("cargo_short_name", 1, "JVS1"); CommScheduling.updateCargo(table); table.viewTable(); table.destroy(); } }

### `deleteCargo`

```java
public static int deleteCargo(int cargo_id) throws OException
```

This method deletes the row corresponding to the id MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- cargo_id - Deletes the row corresponding to this id.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Delete_Cargo

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CommScheduling.deleteCargo(20002); } }

### `addNewDeliveryTicketLink`

```java
public static int addNewDeliveryTicketLink( Table intable) throws OException
```

This method is used to add one or more rows into the delivery_ticket_link table. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- intable - intable: A table which may have one or more rows and contains detail information for the Delivery Ticket Link(s) that is to be added to the system.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** SCRIPT_COMM_Add_New_Delivery_Ticket_Link

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table = CommScheduling.createDeliveryTicketLink(); table.viewTable(); table.addRow(); table.setString("link_name", 1, "JVS1"); // Can insert more than one new row table.addRow(); table.setString("link_name", 2, "JVS2"); CommScheduling.addNewDeliveryTicketLink(table); table.viewTable(); table.destroy(); } }

### `createDeliveryTicketLink`

```java
public static Table createDeliveryTicketLink() throws OException
```

This method is called prior to adding a new row to delivery_ticket_link. It creates a table and returns the format of the table, such that one can add a new row and update its corresponding fields. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** Returns a table with table schema.

**Throws**
- OException - OException on failure

**AvsFunction:** SCRIPT_COMM_Create_Delivery_Ticket_Link

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table = CommScheduling.createDeliveryTicketLink(); table.viewTable(); table.addRow(); table.setString("link_name", 1, "JVS1"); // Can insert more than one new row table.addRow(); table.setString("link_name", 2, "JVS2"); CommScheduling.addNewDeliveryTicketLink(table); table.viewTable(); table.destroy(); } }

### `deleteDeliveryTicketLink`

```java
public static int deleteDeliveryTicketLink(int link_id) throws OException
```

This method deletes the row corresponding to the id MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- link_id - Deletes the row corresponding to this id.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** SCRIPT_COMM_Delete_Delivery_Ticket_Link

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CommScheduling.deleteDeliveryTicketLink(20002); } }

### `retrieveAllDeliveryTicketLink`

```java
public static Table retrieveAllDeliveryTicketLink() throws OException
```

This method is used to retrieve the delivery_ticket_link table. It calls the stored procedure "retrieve_del_ticket_link" and stores the result in the return table. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** Returns a table with all delivery tickets

**Throws**
- OException - OException on failure

**AvsFunction:** SCRIPT_COMM_Retrieve_All_Delivery_Ticket_Link

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table = CommScheduling.retrieveAllDeliveryTicketLink(); table.viewTable(); } }

### `retrieveDeliveryTicketLink`

```java
public static Table retrieveDeliveryTicketLink(int link_id) throws OException
```

Retrieves the row corresponding to link_id. The method retrieves the row which can then be updated. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- link_id - The row corresponding to the link_id is retrieved

**Returns:** Returns a table with the delivery ticket link_id

**Throws**
- OException - OException on failure

**AvsFunction:** SCRIPT_COMM_Retrieve_Delivery_Ticket_Link

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table = CommScheduling.retrieveDeliveryTicketLink(20002); table.viewTable(); table.setString("link_name", 1, "JVS1"); CommScheduling.updateDeliveryTicketLink(table); table.viewTable(); table.destroy(); } }

### `updateDeliveryTicketLink`

```java
public static int updateDeliveryTicketLink( Table intable) throws OException
```

The method is used to update a row in the delivery_ticket_link table MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- intable - intable: A table which has a row which contains detail information for the Delivery Ticket Link that is to be updated in the system.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** SCRIPT_COMM_Update_Delivery_Ticket_Link

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table = CommScheduling.retrieveDeliveryTicketLink(20002); table.viewTable(); table.setString("link_name", 1, "JVS1"); CommScheduling.updateDeliveryTicketLink(table); table.viewTable(); table.destroy(); } }

### `retrieveDefaultLocationAdjustmentUDP`

```java
public static int retrieveDefaultLocationAdjustmentUDP( Table loc_adj_udp_table) throws OException
```

This method is used to retrieve the default location adjustment UDP table. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- loc_adj_udp_table - Used to hold the current default location adjustment return table.

**Returns:** On success returns OLF_RETURN_SUCCEED

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Retrieve_Default_Location_Adjustment_UDP

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveDefaultLocationAdjustmentUDP(table); table.viewTable(); table.destroy(); } }

### `saveDefaultLocationAdjustmentUDP`

```java
public static int saveDefaultLocationAdjustmentUDP( Table loc_adj_udp_table) throws OException
```

This method is used to save any changes made to the default location adjustment UDP table. It could add, update, or delete row based on the changes made to the input table. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- loc_adj_udp_table - the updated table with all the desired changes.

**Returns:** On success returns OLF_RETURN_SUCCEED

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Save_Default_Location_Adjustment_UDP

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveDefaultLocationAdjustmentUDP(table); table.viewTable(); // update existing record int len = table.getNumRows(); for(int row = 1; row <= len; row++) { int location_id = table.getInt("location_id", row); if(40017 == location_id) { // set the flow direction to both rec and del (2) table.setInt("flow_direction", row, 2); } } // Delete a record - len is the index of last record table.delRow(len); // Add a new record - the id_number must be -1 to mark it as a new record int newRow = table.addRow(); table.setInt("id_number", newRow, -1); table.setInt("pipeline_id", newRow, 40010); table.setInt("zone_id", newRow, 40010); table.setInt("location_id", newRow, 40017); table.setInt("flow_direction", newRow, 2); table.setInt("sched_path_id", newRow, 20011); ODateTime start_date = new ODateTime(41273); table.setDateTime("start_date", newRow, start_date); CommScheduling.saveDefaultLocationAdjustmentUDP(table); table.destroy(); } }

### `saveDefaultLocationAdjustmentUDP`

```java
public static int saveDefaultLocationAdjustmentUDP( Table loc_adj_udp_table, int update_all_affected_deals) throws OException
```

This method is used to save any changes made to the default location adjustment UDP table. It could add, update, or delete row based on the changes made to the input table. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- loc_adj_udp_table - the updated table with all the desired changes.
- update_all_affected_deals - 0 = update only the affected deals where the UDP is manually overwritten. 1 = update all affected deals.

**Returns:** On success returns OLF_RETURN_SUCCEED

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Save_Default_Location_Adjustment_UDP

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveDefaultLocationAdjustmentUDP(table); table.viewTable(); // update existing record int len = table.getNumRows(); for(int row = 1; row <= len; row++) { int location_id = table.getInt("location_id", row); if(40017 == location_id) { // set the flow direction to both rec and del (2) table.setInt("flow_direction", row, 2); } } // Delete a record - len is the index of last record table.delRow(len); // Add a new record - the id_number must be -1 to mark it as a new record int newRow = table.addRow(); table.setInt("id_number", newRow, -1); table.setInt("pipeline_id", newRow, 40010); table.setInt("zone_id", newRow, 40010); table.setInt("location_id", newRow, 40017); table.setInt("flow_direction", newRow, 2); table.setInt("sched_path_id", newRow, 20011); ODateTime start_date = new ODateTime(41273); table.setDateTime("start_date", newRow, start_date); CommScheduling.saveDefaultLocationAdjustmentUDP(table, 0); // update only the deals where the UDP is manually overwritten table.destroy(); } }

### `createDefaultLocationAdjustmentUDPTable`

```java
public static int createDefaultLocationAdjustmentUDPTable( Table loc_adj_udp_table) throws OException
```

creates an empty default location adjustment udp table MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- loc_adj_udp_table - the default location adjustment UDP return empty table

**Returns:** On success returns OLF_RETURN_SUCCEED

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_Create_Default_Location_Adjustment_UDP_Table

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.createDefaultLocationAdjustmentUDPTable(table); // Add a new record int newRow = table.addRow(); table.setInt("id_number", newRow, -1); table.setInt("pipeline_id", newRow, 40010); table.setInt("zone_id", newRow, 40010); table.setInt("location_id", newRow, 40017); table.setInt("flow_direction", newRow, 2); table.setInt("sched_path_id", newRow, 20011); ODateTime start_date = new ODateTime(41273); table.setDateTime("start_date", newRow, start_date); table.viewTable(); table.destroy(); } }

### `openNomDetailsWithQueryId`

```java
public static int openNomDetailsWithQueryId(java.lang.String desktopName, java.lang.String tabName, int queryId) throws OException
```

This method is used to launch a Desktop containing the Nom Details Panel and pass it a query id containing delivery id's. PREREQUISITES: Prior to calling this method a desktop needs to be saved with a tab containing the Nom Details panel and the Nom Details panel needs to have it's "Allow Receive Delivery Query Id" property set on its property panel. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- desktopName - The name of the Desktop containing a tab with the Nom Details Panel
- tabName - The name of the Tab containing in the desktop containing the Nom Details Panel
- queryId - The query id containing delivery id's

**Returns:** On success this method returns OLF_RETURN_SUCCEED and OLF_RETURN_APP_FAILURE on failure

**Throws**
- OException - An OException will be thrown for the following conditions - Desktop does not exist. Tab does not exist in the desktop Nom Details Panel does not exist on the tab. Nom Details Panel exists on the tab but it is not configured to receive a query id.

**AvsFunction:** SCRIPT_COMM_OpenNomDetailsWithQueryId

**Example:** package com.customer.cmotionworkbench; import com.olf.openjvs.*; import com.olf.openjvs.cmotion_workbench.CMotionWorkbenchUtil; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class OpenCMotionScreensScript implements IScript { public void execute(IContainerContext context) throws OException { QueryRequest queryRequest = null; Table allDeliveryIds = null; Table queryResultTable = null; int queryId = 0; try { String desktopName = "cMotion BH"; String cMotionWorkbenchTabName = "cMotion Workbench"; String nomDetailsTabName = "Cargo/Nom Details"; int numRows = 10; // Create a query request object initialized as a delivery query queryRequest = QueryRequest.queryRequestNew(); queryRequest.initializeData(61); // QUERY_GROUP_ID_ENUM.DELIVERY_QUERY_GROUP_ID // retrieve all the delivery id's in the system allDeliveryIds = queryRequest.executeQueryWithResults(); int deliveryIdCol = allDeliveryIds.getColNum("delivery_id"); //take the first 10 delivery id's in the table and send them to the query result table in the DB queryResultTable = Table.tableNew("delivery ids"); queryResultTable.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); allDeliveryIds.copyColDistinctRange(deliveryIdCol, queryResultTable, 1, 1, numRows); queryId = Query.tableQueryInsert(queryResultTable, "delivery_id"); // Open the Nom Details panel in a desktop and send it the delivery id's through a query id CommScheduling.openNomDetailsWithQueryId(desktopName, nomDetailsTabName, queryId); } catch (OException oe) { OConsole.oprint(oe.getMessage() + '\n'); if (queryId>0) { Query.clear(queryId); } } finally { if (queryRequest!=null) { queryRequest.destroy(); } if(allDeliveryIds!=null) { allDeliveryIds.dispose(); } if (queryResultTable !=null ) { queryResultTable.dispose(); } } } }

### `newCycleDatesInputTable`

```java
public static OLF_RETURN_CODE newCycleDatesInputTable( Table input_table) throws OException
```

creates the structure for the cycle date input table. Creates columns: "location_id" COL_INT, "cycle_label" COL_STRING, "cycle_date" COL_INT, "active_flag" COL_INT, "status" COL_INT, "err_msg" COL_STRING ASSOCIATED_GUI_PROCESS: Admin Mgr, Energy Admin, Cycle Dates Screen MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- input_table - An empty table created by the caller with tableNew() - its columns will be created within this method.

**Returns:** On success returns OLF_RETURN_SUCCEED

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_NewCycleDatesInputTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // 1. Cycle Date Updates // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = String sPipeline = "Colonial"; String sProduct = "M4"; String sLocation = "Pasadena"; String sCycle = "30-14"; String sDate = "07/01/2014" // Get Ids for for the pipeline, product and location. And convert the date to a jd. int iPipeline = Ref.getValue(SHM_USR_TABLES_ENUM.GAS_PHYS_PIPELINE_TABLE, sPipeline); int iProduct = Ref.getValue(SHM_USR_TABLES_ENUM.IDX_SUBGROUP_TABLE, sProduct); int iLocation = Location.getLocationIdFromName(iPipeline, iProduct, sLocation); int iDate = OCalendar.parseString(sDate); // Get the input table that will be used for entering cycle date changes. table = Table.tableNew(); CommScheduling.newCycleDatesInputTable(table); // fill the input table with the cycle date changes table.addRow(); table.setInt ("location_id", 1, iLocation); table.setString("cycle_label", 1, sCycle); table.setInt ("cycle_date", 1, iDate); table.viewTable(); // update the cycle dates int retval = CommScheduling.updateCycleDates(table); // The table will be filled in with return codes (FAIL/SUCCEED) and any error messages. table.viewTable(); table.destroy(); // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // 2. Deal Updates from Cycle Date Changes // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // Update any deals affected by these cycle date changes. // First create a table to hold the return results. This table will be passed in to the update function as an empty table. table = Table.tableNew(); // If desired, optional parameters can be passed ? via an ?options_table? ? itself, an optional parameter. // The options_table must have two string columns, named ?name? and ?value? (like environment variables) // Optional Parmams: // batch_size ? value is a string representing an integer - ie "1" // this is the number of deals to save together within a single db transaction ? // can be used to ?tune? performance. Default value is ?1? wheee each deal is inserted by itself. // Now run the deal updates - this call uses the Trade Update Service and can run on the grid. CommScheduling.runCycleDateDealUpdate(table); //, OPTIONAL options_table param // NOTE: if the Trade Update Service is not available, the local version of this call may be used. // This method WILL NOT run on the grid. It will run in this local process. // CommScheduling.runCycleDateDealUpdateLocal(table); //, OPTIONAL options_table param // The table will be filled in with return codes (FAIL/SUCCEED) and any error messages. // Columns: deal_tracking_num, leg (param_seq_num), parcel_id, ins_type, int_bunit, // pipeline_id, product (idx_subgroup), location_id, cycle_id, status, err_msg table.viewTable(); table.destroy(); } }

### `updateCycleDates`

```java
public static OLF_RETURN_CODE updateCycleDates( Table input_table) throws OException
```

updates cycle date "dates". A table is passed in with location_id (int), cycle_label (strintg), and date (int), and can contain multiple rows to update many cycle dates with one call. This input table is created by calling the (created by calling newCycleDatesInputTable(). Status (FAIL = 0, SUCCEED = 1) is returned with each row ("status" column), along with any error message (err_msg column). ASSOCIATED_GUI_PROCESS: Admin Mgr, Energy Admin, Cycle Dates Screen MINIMUM_SYSTEM_VERSION: V11 SECURITY: 1000257 (CYCLE_DATES_SAVE)

**Parameters**
- input_table - A table containing the cycle dates to update. Specifically containing location_id, cycle_label, and date (int) for each row. See newCycleDatesInputTable().

**Returns:** On success returns OLF_RETURN_SUCCEED

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_UpdateCycleDates

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // 1. Cycle Date Updates // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = String sPipeline = "Colonial"; String sProduct = "M4"; String sLocation = "Pasadena"; String sCycle = "30-14"; String sDate = "07/01/2014" // Get Ids for for the pipeline, product and location. And convert the date to a jd. int iPipeline = Ref.getValue(SHM_USR_TABLES_ENUM.GAS_PHYS_PIPELINE_TABLE, sPipeline); int iProduct = Ref.getValue(SHM_USR_TABLES_ENUM.IDX_SUBGROUP_TABLE, sProduct); int iLocation = Location.getLocationIdFromName(iPipeline, iProduct, sLocation); int iDate = OCalendar.parseString(sDate); // Get the input table that will be used for entering cycle date changes. table = Table.tableNew(); CommScheduling.newCycleDatesInputTable(table); // fill the input table with the cycle date changes table.addRow(); table.setInt ("location_id", 1, iLocation); table.setString("cycle_label", 1, sCycle); table.setInt ("cycle_date", 1, iDate); table.viewTable(); // update the cycle dates int retval = CommScheduling.updateCycleDates(table); // The table will be filled in with return codes (FAIL/SUCCEED) and any error messages. table.viewTable(); table.destroy(); // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // 2. Deal Updates from Cycle Date Changes // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // Update any deals affected by these cycle date changes. // First create a table to hold the return results. This table will be passed in to the update function as an empty table. table = Table.tableNew(); // If desired, optional parameters can be passed ? via an ?options_table? ? itself, an optional parameter. // The options_table must have two string columns, named ?name? and ?value? (like environment variables) // Optional Parmams: // batch_size ? value is a string representing an integer - ie "1" // this is the number of deals to save together within a single db transaction ? // can be used to ?tune? performance. Default value is ?1? wheee each deal is inserted by itself. // Now run the deal updates - this call uses the Trade Update Service and can run on the grid. CommScheduling.runCycleDateDealUpdate(table); //, OPTIONAL options_table param // NOTE: if the Trade Update Service is not available, the local version of this call may be used. // This method WILL NOT run on the grid. It will run in this local process. // CommScheduling.runCycleDateDealUpdateLocal(table); //, OPTIONAL options_table param // The table will be filled in with return codes (FAIL/SUCCEED) and any error messages. // Columns: deal_tracking_num, leg (param_seq_num), parcel_id, ins_type, int_bunit, // pipeline_id, product (idx_subgroup), location_id, cycle_id, status, err_msg table.viewTable(); table.destroy(); } }

### `runCycleDateDealUpdate`

```java
public static OLF_RETURN_CODE runCycleDateDealUpdate( Table affected_deals) throws OException
```

Runs the deal update process for deals affected by cycle date changes. This form of the method runs via the Trade Update Service and can use the grid. ASSOCIATED_GUI_PROCESS: Admin Mgr, Energy Admin, Cycle Dates Screen MINIMUM_SYSTEM_VERSION: V11 SECURITY: All standard deal updating security items are enforced.

**Parameters**
- affected_deals - An empty table created by the caller with tableNew() - its columns will be created within this method. It will be filled in with info for each update that occurs - deals info and status of the update - SUCCEED or FAIL as well as potential error message.

**Returns:** On success returns OLF_RETURN_SUCCEED

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_RunCycleDateDealUpdate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // 1. Cycle Date Updates // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = String sPipeline = "Colonial"; String sProduct = "M4"; String sLocation = "Pasadena"; String sCycle = "30-14"; String sDate = "07/01/2014" // Get Ids for for the pipeline, product and location. And convert the date to a jd. int iPipeline = Ref.getValue(SHM_USR_TABLES_ENUM.GAS_PHYS_PIPELINE_TABLE, sPipeline); int iProduct = Ref.getValue(SHM_USR_TABLES_ENUM.IDX_SUBGROUP_TABLE, sProduct); int iLocation = Location.getLocationIdFromName(iPipeline, iProduct, sLocation); int iDate = OCalendar.parseString(sDate); // Get the input table that will be used for entering cycle date changes. table = Table.tableNew(); CommScheduling.newCycleDatesInputTable(table); // fill the input table with the cycle date changes table.addRow(); table.setInt ("location_id", 1, iLocation); table.setString("cycle_label", 1, sCycle); table.setInt ("cycle_date", 1, iDate); table.viewTable(); // update the cycle dates int retval = CommScheduling.updateCycleDates(table); // The table will be filled in with return codes (FAIL/SUCCEED) and any error messages. table.viewTable(); table.destroy(); // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // 2. Deal Updates from Cycle Date Changes // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // Update any deals affected by these cycle date changes. // First create a table to hold the return results. This table will be passed in to the update function as an empty table. table = Table.tableNew(); // If desired, optional parameters can be passed ? via an ?options_table? ? itself, an optional parameter. // The options_table must have two string columns, named ?name? and ?value? (like environment variables) // Optional Parmams: // batch_size ? value is a string representing an integer - ie "1" // this is the number of deals to save together within a single db transaction ? // can be used to ?tune? performance. Default value is ?1? wheee each deal is inserted by itself. // Now run the deal updates - this call uses the Trade Update Service and can run on the grid. CommScheduling.runCycleDateDealUpdate(table); //, OPTIONAL options_table param // NOTE: if the Trade Update Service is not available, the local version of this call may be used. // This method WILL NOT run on the grid. It will run in this local process. // CommScheduling.runCycleDateDealUpdateLocal(table); //, OPTIONAL options_table param // The table will be filled in with return codes (FAIL/SUCCEED) and any error messages. // Columns: deal_tracking_num, leg (param_seq_num), parcel_id, ins_type, int_bunit, // pipeline_id, product (idx_subgroup), location_id, cycle_id, status, err_msg table.viewTable(); table.destroy(); } }

### `runCycleDateDealUpdate`

```java
public static OLF_RETURN_CODE runCycleDateDealUpdate( Table affected_deals, Table options_table) throws OException
```

Runs the deal update process for deals affected by cycle date changes. This form of the method runs via the Trade Update Service and can use the grid. ASSOCIATED_GUI_PROCESS: Admin Mgr, Energy Admin, Cycle Dates Screen MINIMUM_SYSTEM_VERSION: V11 SECURITY: All standard deal updating security items are enforced.

**Parameters**
- affected_deals - An empty table created by the caller with tableNew() - its columns will be created within this method. It will be filled in with info for each update that occurs - deals info and status of the update - SUCCEED or FAIL as well as potential error message.
- options_table - Optional parameters can be passed via an options_table, itself, an optional parameter. The options_table must have two string columns, named 'name' and 'value' (like environment variables) Optional Parmams: batch_size: value is a string representing an integer - ie "1" this is the number of deals to save together within a single db transaction can be used to tune performance. Default value is '1' wheee each deal is inserted by itself.

**Returns:** On success returns OLF_RETURN_SUCCEED

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_RunCycleDateDealUpdate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // 1. Cycle Date Updates // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = String sPipeline = "Colonial"; String sProduct = "M4"; String sLocation = "Pasadena"; String sCycle = "30-14"; String sDate = "07/01/2014" // Get Ids for for the pipeline, product and location. And convert the date to a jd. int iPipeline = Ref.getValue(SHM_USR_TABLES_ENUM.GAS_PHYS_PIPELINE_TABLE, sPipeline); int iProduct = Ref.getValue(SHM_USR_TABLES_ENUM.IDX_SUBGROUP_TABLE, sProduct); int iLocation = Location.getLocationIdFromName(iPipeline, iProduct, sLocation); int iDate = OCalendar.parseString(sDate); // Get the input table that will be used for entering cycle date changes. table = Table.tableNew(); CommScheduling.newCycleDatesInputTable(table); // fill the input table with the cycle date changes table.addRow(); table.setInt ("location_id", 1, iLocation); table.setString("cycle_label", 1, sCycle); table.setInt ("cycle_date", 1, iDate); table.viewTable(); // update the cycle dates int retval = CommScheduling.updateCycleDates(table); // The table will be filled in with return codes (FAIL/SUCCEED) and any error messages. table.viewTable(); table.destroy(); // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // 2. Deal Updates from Cycle Date Changes // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // Update any deals affected by these cycle date changes. // First create a table to hold the return results. This table will be passed in to the update function as an empty table. table = Table.tableNew(); // If desired, optional parameters can be passed ? via an ?options_table? ? itself, an optional parameter. // The options_table must have two string columns, named ?name? and ?value? (like environment variables) // Optional Parmams: // batch_size ? value is a string representing an integer - ie "1" // this is the number of deals to save together within a single db transaction ? // can be used to ?tune? performance. Default value is ?1? wheee each deal is inserted by itself. // Now run the deal updates - this call uses the Trade Update Service and can run on the grid. CommScheduling.runCycleDateDealUpdate(table); //, OPTIONAL options_table param // NOTE: if the Trade Update Service is not available, the local version of this call may be used. // This method WILL NOT run on the grid. It will run in this local process. // CommScheduling.runCycleDateDealUpdateLocal(table); //, OPTIONAL options_table param // The table will be filled in with return codes (FAIL/SUCCEED) and any error messages. // Columns: deal_tracking_num, leg (param_seq_num), parcel_id, ins_type, int_bunit, // pipeline_id, product (idx_subgroup), location_id, cycle_id, status, err_msg table.viewTable(); table.destroy(); } }

### `runCycleDateDealUpdateLocal`

```java
public static OLF_RETURN_CODE runCycleDateDealUpdateLocal( Table affected_deals) throws OException
```

Runs the deal update process for deals affected by cycle date changes. This form of the method runs locally - in the local caller's process and can be used if the grid-enabled Trade Update Service is unavailable. ASSOCIATED_GUI_PROCESS: Admin Mgr, Energy Admin, Cycle Dates Screen MINIMUM_SYSTEM_VERSION: V11 SECURITY: All standard deal updating security items are enforced.

**Parameters**
- affected_deals - An empty table created by the caller with tableNew() - its columns will be created within this method. It will be filled in with info for each update that occurs - deals info and status of the update - SUCCEED or FAIL as well as potential error message.

**Returns:** On success returns OLF_RETURN_SUCCEED

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_RunCycleDateDealUpdateLocal

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // 1. Cycle Date Updates // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = String sPipeline = "Colonial"; String sProduct = "M4"; String sLocation = "Pasadena"; String sCycle = "30-14"; String sDate = "07/01/2014" // Get Ids for for the pipeline, product and location. And convert the date to a jd. int iPipeline = Ref.getValue(SHM_USR_TABLES_ENUM.GAS_PHYS_PIPELINE_TABLE, sPipeline); int iProduct = Ref.getValue(SHM_USR_TABLES_ENUM.IDX_SUBGROUP_TABLE, sProduct); int iLocation = Location.getLocationIdFromName(iPipeline, iProduct, sLocation); int iDate = OCalendar.parseString(sDate); // Get the input table that will be used for entering cycle date changes. table = Table.tableNew(); CommScheduling.newCycleDatesInputTable(table); // fill the input table with the cycle date changes table.addRow(); table.setInt ("location_id", 1, iLocation); table.setString("cycle_label", 1, sCycle); table.setInt ("cycle_date", 1, iDate); table.viewTable(); // update the cycle dates int retval = CommScheduling.updateCycleDates(table); // The table will be filled in with return codes (FAIL/SUCCEED) and any error messages. table.viewTable(); table.destroy(); // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // 2. Deal Updates from Cycle Date Changes // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // Update any deals affected by these cycle date changes. // First create a table to hold the return results. This table will be passed in to the update function as an empty table. table = Table.tableNew(); // If desired, optional parameters can be passed ? via an ?options_table? ? itself, an optional parameter. // The options_table must have two string columns, named ?name? and ?value? (like environment variables) // Optional Parmams: // batch_size ? value is a string representing an integer - ie "1" // this is the number of deals to save together within a single db transaction ? // can be used to ?tune? performance. Default value is ?1? wheee each deal is inserted by itself. // Now run the deal updates - this call uses the Trade Update Service and can run on the grid. CommScheduling.runCycleDateDealUpdate(table); //, OPTIONAL options_table param // NOTE: if the Trade Update Service is not available, the local version of this call may be used. // This method WILL NOT run on the grid. It will run in this local process. // CommScheduling.runCycleDateDealUpdateLocal(table); //, OPTIONAL options_table param // The table will be filled in with return codes (FAIL/SUCCEED) and any error messages. // Columns: deal_tracking_num, leg (param_seq_num), parcel_id, ins_type, int_bunit, // pipeline_id, product (idx_subgroup), location_id, cycle_id, status, err_msg table.viewTable(); table.destroy(); } }

### `runCycleDateDealUpdateLocal`

```java
public static OLF_RETURN_CODE runCycleDateDealUpdateLocal( Table affected_deals, Table options_table) throws OException
```

Runs the deal update process for deals affected by cycle date changes. This form of the method runs locally - in the local caller's process and can be used if the grid-enabled Trade Update Service is unavailable. ASSOCIATED_GUI_PROCESS: Admin Mgr, Energy Admin, Cycle Dates Screen MINIMUM_SYSTEM_VERSION: V11 SECURITY: All standard deal updating security items are enforced.

**Parameters**
- affected_deals - An empty table created by the caller with tableNew() - its columns will be created within this method. It will be filled in with info for each update that occurs - deals info and status of the update - SUCCEED or FAIL as well as potential error message.
- options_table - Optional parameters can be passed via an options_table, itself, an optional parameter. The options_table must have two string columns, named 'name' and 'value' (like environment variables) Optional Parmams: batch_size: value is a string representing an integer - ie "1" this is the number of deals to save together within a single db transaction can be used to tune performance. Default value is '1' wheee each deal is inserted by itself.

**Returns:** On success returns OLF_RETURN_SUCCEED

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_RunCycleDateDealUpdateLocal

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // 1. Cycle Date Updates // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = String sPipeline = "Colonial"; String sProduct = "M4"; String sLocation = "Pasadena"; String sCycle = "30-14"; String sDate = "07/01/2014" // Get Ids for for the pipeline, product and location. And convert the date to a jd. int iPipeline = Ref.getValue(SHM_USR_TABLES_ENUM.GAS_PHYS_PIPELINE_TABLE, sPipeline); int iProduct = Ref.getValue(SHM_USR_TABLES_ENUM.IDX_SUBGROUP_TABLE, sProduct); int iLocation = Location.getLocationIdFromName(iPipeline, iProduct, sLocation); int iDate = OCalendar.parseString(sDate); // Get the input table that will be used for entering cycle date changes. table = Table.tableNew(); CommScheduling.newCycleDatesInputTable(table); // fill the input table with the cycle date changes table.addRow(); table.setInt ("location_id", 1, iLocation); table.setString("cycle_label", 1, sCycle); table.setInt ("cycle_date", 1, iDate); table.viewTable(); // update the cycle dates int retval = CommScheduling.updateCycleDates(table); // The table will be filled in with return codes (FAIL/SUCCEED) and any error messages. table.viewTable(); table.destroy(); // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // 2. Deal Updates from Cycle Date Changes // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // Update any deals affected by these cycle date changes. // First create a table to hold the return results. This table will be passed in to the update function as an empty table. table = Table.tableNew(); // If desired, optional parameters can be passed ? via an ?options_table? ? itself, an optional parameter. // The options_table must have two string columns, named ?name? and ?value? (like environment variables) // Optional Parmams: // batch_size ? value is a string representing an integer - ie "1" // this is the number of deals to save together within a single db transaction ? // can be used to ?tune? performance. Default value is ?1? wheee each deal is inserted by itself. // Now run the deal updates - this call uses the Trade Update Service and can run on the grid. CommScheduling.runCycleDateDealUpdate(table); //, OPTIONAL options_table param // NOTE: if the Trade Update Service is not available, the local version of this call may be used. // This method WILL NOT run on the grid. It will run in this local process. // CommScheduling.runCycleDateDealUpdateLocal(table); //, OPTIONAL options_table param // The table will be filled in with return codes (FAIL/SUCCEED) and any error messages. // Columns: deal_tracking_num, leg (param_seq_num), parcel_id, ins_type, int_bunit, // pipeline_id, product (idx_subgroup), location_id, cycle_id, status, err_msg table.viewTable(); table.destroy(); } }

### `addCycleDates`

```java
public static OLF_RETURN_CODE addCycleDates( Table input_table) throws OException
```

Adds one or more cycle dates to the db. The cycle dates must not already exists, as defined by the combination of location and cycle. ASSOCIATED_GUI_PROCESS: Admin Mgr, Energy Admin, Cycle Dates Screen MINIMUM_SYSTEM_VERSION: V11 SECURITY: 1000257 (CYCLE_DATES_SAVE)

**Parameters**
- input_table - A table containing the values for new cycle dates - must be created using newCycleDatesInputTable(). Specifically containing location_id, cycle_label, date (int), and active_flag for each row. See newCycleDatesInputTable().

**Returns:** On success returns OLF_RETURN_SUCCEED

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_AddCycleDates

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // 1. Add New Cycle Dates // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = String sPipeline = "Colonial"; String sProduct = "M4"; String sLocation = "Pasadena"; String sCycle = "30-14"; String sDate = "07/01/2014" // Get Ids for for the pipeline, product and location. And convert the date to a jd. int iPipeline = Ref.getValue(SHM_USR_TABLES_ENUM.GAS_PHYS_PIPELINE_TABLE, sPipeline); int iProduct = Ref.getValue(SHM_USR_TABLES_ENUM.IDX_SUBGROUP_TABLE, sProduct); int iLocation = Location.getLocationIdFromName(iPipeline, iProduct, sLocation); int iDate = OCalendar.parseString(sDate); int iActiveFlag = 1; // Get the input table that will be used for entering new cycle dates. table = Table.tableNew(); CommScheduling.newCycleDatesInputTable(table); // fill the input table with the cycle date changes int row = table.addRow(); table.setInt ("location_id", row, iLocation); table.setString("cycle_label", row, sCycle); table.setInt ("cycle_date", row, iDate); table.setInt ("active_flag", row, iActiveFlag); // add a 2nd cycle date row at the same location sCycle = "31-14"; sDate = "07/06/2014" iDate = OCalendar.parseString(sDate); row = table.addRow(); table.setString("cycle_label", row, sCycle); table.setInt ("cycle_date", row, iDate); // add the cycle dates CommScheduling.addCycleDates(table); // The table will be filled in with return codes (FAIL/SUCCEED) and any error messages. table.viewTable(); table.destroy(); // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // 2. Delete Cycle Dates // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // iLocation is still set to the id for "Pasadena" from above sCycle = "31-14"; // Get the input table that will be used for entering new cycle dates. table = Table.tableNew(); CommScheduling.newCycleDatesInputTable(table); // fill the input table with the cycle date - only need location and cycle to identify a unique cycle date int row = table.addRow(); table.setInt ("location_id", row, iLocation); table.setString("cycle_label", row, sCycle); // add the cycle dates CommScheduling.deleteCycleDates(table); // The table will be filled in with return codes (FAIL/SUCCEED) and any error messages. table.viewTable(); table.destroy(); } }

### `deleteCycleDates`

```java
public static OLF_RETURN_CODE deleteCycleDates( Table input_table) throws OException
```

Deletes one or more cycle dates from the db, as defined by the combination of location and cycle. ASSOCIATED_GUI_PROCESS: Admin Mgr, Energy Admin, Cycle Dates Screen MINIMUM_SYSTEM_VERSION: V11 SECURITY: 1000257 (CYCLE_DATES_SAVE)

**Parameters**
- input_table - A table containing the values to identify cycle dates to be deleted. Must be created using newCycleDatesInputTable(). Specifically containing location_id, cycle_label for each row. See newCycleDatesInputTable().

**Returns:** On success returns OLF_RETURN_SUCCEED

**Throws**
- OException - OException on failure

**AvsFunction:** COMM_DeleteCycleDates

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // 1. Add New Cycle Dates // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = String sPipeline = "Colonial"; String sProduct = "M4"; String sLocation = "Pasadena"; String sCycle = "30-14"; String sDate = "07/01/2014" // Get Ids for for the pipeline, product and location. And convert the date to a jd. int iPipeline = Ref.getValue(SHM_USR_TABLES_ENUM.GAS_PHYS_PIPELINE_TABLE, sPipeline); int iProduct = Ref.getValue(SHM_USR_TABLES_ENUM.IDX_SUBGROUP_TABLE, sProduct); int iLocation = Location.getLocationIdFromName(iPipeline, iProduct, sLocation); int iDate = OCalendar.parseString(sDate); int iActiveFlag = 1; // Get the input table that will be used for entering new cycle dates. table = Table.tableNew(); CommScheduling.newCycleDatesInputTable(table); // fill the input table with the cycle date changes int row = table.addRow(); table.setInt ("location_id", row, iLocation); table.setString("cycle_label", row, sCycle); table.setInt ("cycle_date", row, iDate); table.setInt ("active_flag", row, iActiveFlag); // add a 2nd cycle date row at the same location sCycle = "31-14"; sDate = "07/06/2014" iDate = OCalendar.parseString(sDate); row = table.addRow(); table.setString("cycle_label", row, sCycle); table.setInt ("cycle_date", row, iDate); // add the cycle dates CommScheduling.addCycleDates(table); // The table will be filled in with return codes (FAIL/SUCCEED) and any error messages. table.viewTable(); table.destroy(); // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // 2. Delete Cycle Dates // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // iLocation is still set to the id for "Pasadena" from above sCycle = "31-14"; // Get the input table that will be used for entering new cycle dates. table = Table.tableNew(); CommScheduling.newCycleDatesInputTable(table); // fill the input table with the cycle date - only need location and cycle to identify a unique cycle date int row = table.addRow(); table.setInt ("location_id", row, iLocation); table.setString("cycle_label", row, sCycle); // add the cycle dates CommScheduling.deleteCycleDates(table); // The table will be filled in with return codes (FAIL/SUCCEED) and any error messages. table.viewTable(); table.destroy(); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table vsl_table; vsl_table = Table.tableNew(); CommScheduling.createTransportCarriageVessel(vsl_table); vsl_table.viewTable(); vsl_table.addRow(); vsl_table.setString("vsl_name", 1, "VJVS1"); vsl_table.setString("vsl_desc", 1, "From OpenJVS"); vsl_table.addRow(); // Can insert more than one new row vsl_table.setString("vsl_name", 2, "VJVS2"); vsl_table.setString("vsl_desc", 2, "From OpenJVS"); CommScheduling.addNewTransportCarriageVessel(vsl_table); vsl_table.viewTable(); vsl_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table vsl_table; vsl_table = Table.tableNew(); CommScheduling.retrieveTransportCarriageVessel(vsl_table, 20052); vsl_table.viewTable(); vsl_table.setString("vsl_name", 1, "VJVS1"); vsl_table.setString("vsl_desc", 1, "From OpenJVS"); CommScheduling.updateTransportCarriageVessel(vsl_table); vsl_table.viewTable(); vsl_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.createCargoType(table); table.viewTable(); table.addRow(); table.setString("cargo_type_name", 1, "JVS1"); table.setString("cargo_type_description", 1, "From OpenJVS"); table.addRow(); // Can insert more than one new row table.setString("cargo_type_name", 2, "JVS2"); table.setString("cargo_type_description", 2, "From OpenJVS"); CommScheduling.addNewCargoType(table); table.viewTable(); table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveCargoType(table, 20002); table.viewTable(); table.setString("cargo_type_name", 1, "JVS1"); table.setString("cargo_type_description", 1, "From OpenJVS"); CommScheduling.updateCargoType(table); table.viewTable(); table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.createTransportCarriageType(table); table.viewTable(); table.addRow(); table.setString("carriage_type_name", 1, "JVS1"); table.setString("carriage_type_desc", 1, "From OpenJVS"); table.addRow(); // Can insert more than one new row table.setString("carriage_type_name", 2, "JVS2"); table.setString("carriage_type_desc", 2, "From OpenJVS"); CommScheduling.addNewTransportCarriageType(table); table.viewTable(); table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveTransportCarriageType(table, 2); table.viewTable(); table.setString("carriage_type_name", 1, "JVS1"); table.setString("carriage_type_desc", 1, "From OpenJVS"); CommScheduling.updateTransportCarriageType(table); table.viewTable(); table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.createTransportHullType(table); table.viewTable(); table.addRow(); table.setString("carriage_hull_name", 1, "JVS1"); table.setString("carriage_hull_desc", 1, "From OpenJVS"); table.addRow(); // Can insert more than one new row table.setString("carriage_hull_name", 2, "JVS2"); table.setString("carriage_hull_desc", 2, "From OpenJVS"); CommScheduling.addNewTransportHullType(table); table.viewTable(); table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveTransportHullType(table, 2); table.viewTable(); table.setString("carriage_hull_name", 1, "JVS1"); table.setString("carriage_hull_desc", 1, "From OpenJVS"); CommScheduling.updateTransportHullType(table); table.viewTable(); table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.createNomGroup(table); table.viewTable(); table.addRow(); table.setString("nom_group_name", 1, "JVS1"); table.setString("nom_group_desc", 1, "From OpenJVS"); table.addRow(); // Can insert more than one new row table.setString("nom_group_name", 2, "JVS2"); table.setString("nom_group_desc", 2, "From OpenJVS"); CommScheduling.addNewNomGroup(table); table.viewTable(); table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveNomGroup(table, 20002); table.viewTable(); table.setString("nom_group_name", 1, "JVS1"); table.setString("nom_group_desc", 1, "From OpenJVS"); CommScheduling.updateNomGroup(table); table.viewTable(); table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CommScheduling.deleteTransportCarriageVessel(20052); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CommScheduling.deleteCargoType(20002); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CommScheduling.deleteTransportCarriageType(20001); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CommScheduling.deleteTransportHullType(2); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CommScheduling.deleteNomGroup(20002); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveAllTransportCarriageVessel(table); table.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveAllCargoType(table); table.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveAllTransportCarriageType(table); table.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveAllTransportHullType(table); table.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveAllNomGroup(table); table.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveAllCargo(table); table.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.createCargo(table); table.viewTable(); table.addRow(); table.setString("cargo_short_name", 1, "JVS1"); table.addRow(); // Can insert more than one new row table.setString("cargo_short_name", 2, "JVS2"); CommScheduling.addNewCargo(table); table.viewTable(); table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveCargo(table, 20002); table.viewTable(); table.setString("cargo_short_name", 1, "JVS1"); CommScheduling.updateCargo(table); table.viewTable(); table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CommScheduling.deleteCargo(20002); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table = CommScheduling.createDeliveryTicketLink(); table.viewTable(); table.addRow(); table.setString("link_name", 1, "JVS1"); // Can insert more than one new row table.addRow(); table.setString("link_name", 2, "JVS2"); CommScheduling.addNewDeliveryTicketLink(table); table.viewTable(); table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CommScheduling.deleteDeliveryTicketLink(20002); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table = CommScheduling.retrieveAllDeliveryTicketLink(); table.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table = CommScheduling.retrieveDeliveryTicketLink(20002); table.viewTable(); table.setString("link_name", 1, "JVS1"); CommScheduling.updateDeliveryTicketLink(table); table.viewTable(); table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveDefaultLocationAdjustmentUDP(table); table.viewTable(); table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveDefaultLocationAdjustmentUDP(table); table.viewTable(); // update existing record int len = table.getNumRows(); for(int row = 1; row <= len; row++) { int location_id = table.getInt("location_id", row); if(40017 == location_id) { // set the flow direction to both rec and del (2) table.setInt("flow_direction", row, 2); } } // Delete a record - len is the index of last record table.delRow(len); // Add a new record - the id_number must be -1 to mark it as a new record int newRow = table.addRow(); table.setInt("id_number", newRow, -1); table.setInt("pipeline_id", newRow, 40010); table.setInt("zone_id", newRow, 40010); table.setInt("location_id", newRow, 40017); table.setInt("flow_direction", newRow, 2); table.setInt("sched_path_id", newRow, 20011); ODateTime start_date = new ODateTime(41273); table.setDateTime("start_date", newRow, start_date); CommScheduling.saveDefaultLocationAdjustmentUDP(table); table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.retrieveDefaultLocationAdjustmentUDP(table); table.viewTable(); // update existing record int len = table.getNumRows(); for(int row = 1; row <= len; row++) { int location_id = table.getInt("location_id", row); if(40017 == location_id) { // set the flow direction to both rec and del (2) table.setInt("flow_direction", row, 2); } } // Delete a record - len is the index of last record table.delRow(len); // Add a new record - the id_number must be -1 to mark it as a new record int newRow = table.addRow(); table.setInt("id_number", newRow, -1); table.setInt("pipeline_id", newRow, 40010); table.setInt("zone_id", newRow, 40010); table.setInt("location_id", newRow, 40017); table.setInt("flow_direction", newRow, 2); table.setInt("sched_path_id", newRow, 20011); ODateTime start_date = new ODateTime(41273); table.setDateTime("start_date", newRow, start_date); CommScheduling.saveDefaultLocationAdjustmentUDP(table, 0); // update only the deals where the UDP is manually overwritten table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew(); CommScheduling.createDefaultLocationAdjustmentUDPTable(table); // Add a new record int newRow = table.addRow(); table.setInt("id_number", newRow, -1); table.setInt("pipeline_id", newRow, 40010); table.setInt("zone_id", newRow, 40010); table.setInt("location_id", newRow, 40017); table.setInt("flow_direction", newRow, 2); table.setInt("sched_path_id", newRow, 20011); ODateTime start_date = new ODateTime(41273); table.setDateTime("start_date", newRow, start_date); table.viewTable(); table.destroy(); } }
```

```java
package com.customer.cmotionworkbench; import com.olf.openjvs.*; import com.olf.openjvs.cmotion_workbench.CMotionWorkbenchUtil; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class OpenCMotionScreensScript implements IScript { public void execute(IContainerContext context) throws OException { QueryRequest queryRequest = null; Table allDeliveryIds = null; Table queryResultTable = null; int queryId = 0; try { String desktopName = "cMotion BH"; String cMotionWorkbenchTabName = "cMotion Workbench"; String nomDetailsTabName = "Cargo/Nom Details"; int numRows = 10; // Create a query request object initialized as a delivery query queryRequest = QueryRequest.queryRequestNew(); queryRequest.initializeData(61); // QUERY_GROUP_ID_ENUM.DELIVERY_QUERY_GROUP_ID // retrieve all the delivery id's in the system allDeliveryIds = queryRequest.executeQueryWithResults(); int deliveryIdCol = allDeliveryIds.getColNum("delivery_id"); //take the first 10 delivery id's in the table and send them to the query result table in the DB queryResultTable = Table.tableNew("delivery ids"); queryResultTable.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); allDeliveryIds.copyColDistinctRange(deliveryIdCol, queryResultTable, 1, 1, numRows); queryId = Query.tableQueryInsert(queryResultTable, "delivery_id"); // Open the Nom Details panel in a desktop and send it the delivery id's through a query id CommScheduling.openNomDetailsWithQueryId(desktopName, nomDetailsTabName, queryId); } catch (OException oe) { OConsole.oprint(oe.getMessage() + '\n'); if (queryId>0) { Query.clear(queryId); } } finally { if (queryRequest!=null) { queryRequest.destroy(); } if(allDeliveryIds!=null) { allDeliveryIds.dispose(); } if (queryResultTable !=null ) { queryResultTable.dispose(); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // 1. Cycle Date Updates // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = String sPipeline = "Colonial"; String sProduct = "M4"; String sLocation = "Pasadena"; String sCycle = "30-14"; String sDate = "07/01/2014" // Get Ids for for the pipeline, product and location. And convert the date to a jd. int iPipeline = Ref.getValue(SHM_USR_TABLES_ENUM.GAS_PHYS_PIPELINE_TABLE, sPipeline); int iProduct = Ref.getValue(SHM_USR_TABLES_ENUM.IDX_SUBGROUP_TABLE, sProduct); int iLocation = Location.getLocationIdFromName(iPipeline, iProduct, sLocation); int iDate = OCalendar.parseString(sDate); // Get the input table that will be used for entering cycle date changes. table = Table.tableNew(); CommScheduling.newCycleDatesInputTable(table); // fill the input table with the cycle date changes table.addRow(); table.setInt ("location_id", 1, iLocation); table.setString("cycle_label", 1, sCycle); table.setInt ("cycle_date", 1, iDate); table.viewTable(); // update the cycle dates int retval = CommScheduling.updateCycleDates(table); // The table will be filled in with return codes (FAIL/SUCCEED) and any error messages. table.viewTable(); table.destroy(); // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // 2. Deal Updates from Cycle Date Changes // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // Update any deals affected by these cycle date changes. // First create a table to hold the return results. This table will be passed in to the update function as an empty table. table = Table.tableNew(); // If desired, optional parameters can be passed ? via an ?options_table? ? itself, an optional parameter. // The options_table must have two string columns, named ?name? and ?value? (like environment variables) // Optional Parmams: // batch_size ? value is a string representing an integer - ie "1" // this is the number of deals to save together within a single db transaction ? // can be used to ?tune? performance. Default value is ?1? wheee each deal is inserted by itself. // Now run the deal updates - this call uses the Trade Update Service and can run on the grid. CommScheduling.runCycleDateDealUpdate(table); //, OPTIONAL options_table param // NOTE: if the Trade Update Service is not available, the local version of this call may be used. // This method WILL NOT run on the grid. It will run in this local process. // CommScheduling.runCycleDateDealUpdateLocal(table); //, OPTIONAL options_table param // The table will be filled in with return codes (FAIL/SUCCEED) and any error messages. // Columns: deal_tracking_num, leg (param_seq_num), parcel_id, ins_type, int_bunit, // pipeline_id, product (idx_subgroup), location_id, cycle_id, status, err_msg table.viewTable(); table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // 1. Add New Cycle Dates // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = String sPipeline = "Colonial"; String sProduct = "M4"; String sLocation = "Pasadena"; String sCycle = "30-14"; String sDate = "07/01/2014" // Get Ids for for the pipeline, product and location. And convert the date to a jd. int iPipeline = Ref.getValue(SHM_USR_TABLES_ENUM.GAS_PHYS_PIPELINE_TABLE, sPipeline); int iProduct = Ref.getValue(SHM_USR_TABLES_ENUM.IDX_SUBGROUP_TABLE, sProduct); int iLocation = Location.getLocationIdFromName(iPipeline, iProduct, sLocation); int iDate = OCalendar.parseString(sDate); int iActiveFlag = 1; // Get the input table that will be used for entering new cycle dates. table = Table.tableNew(); CommScheduling.newCycleDatesInputTable(table); // fill the input table with the cycle date changes int row = table.addRow(); table.setInt ("location_id", row, iLocation); table.setString("cycle_label", row, sCycle); table.setInt ("cycle_date", row, iDate); table.setInt ("active_flag", row, iActiveFlag); // add a 2nd cycle date row at the same location sCycle = "31-14"; sDate = "07/06/2014" iDate = OCalendar.parseString(sDate); row = table.addRow(); table.setString("cycle_label", row, sCycle); table.setInt ("cycle_date", row, iDate); // add the cycle dates CommScheduling.addCycleDates(table); // The table will be filled in with return codes (FAIL/SUCCEED) and any error messages. table.viewTable(); table.destroy(); // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // 2. Delete Cycle Dates // = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = = // iLocation is still set to the id for "Pasadena" from above sCycle = "31-14"; // Get the input table that will be used for entering new cycle dates. table = Table.tableNew(); CommScheduling.newCycleDatesInputTable(table); // fill the input table with the cycle date - only need location and cycle to identify a unique cycle date int row = table.addRow(); table.setInt ("location_id", row, iLocation); table.setString("cycle_label", row, sCycle); // add the cycle dates CommScheduling.deleteCycleDates(table); // The table will be filled in with return codes (FAIL/SUCCEED) and any error messages. table.viewTable(); table.destroy(); } }
```

## Provenance

Embedded pages: `CommScheduling.html`, `CommScheduling_1.html`
