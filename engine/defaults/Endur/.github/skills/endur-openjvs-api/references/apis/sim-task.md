# SimTask

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class SimTask extends OIntPtr implements java.lang.AutoCloseable`

This class provides functionality to save, load, modify and execute a sim task.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static SimTask wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `dispose`

```java
public void dispose()
```

Dispose method, releases underlying C resources

### `close`

```java
public void close()
```

The Default method for cleaning up any resources owned by the object

**Specified by:** close in interface java.lang.AutoCloseable

### `save`

```java
public int save() throws OException
```

This function will save a simtask to the database. Use this method after you have made modifcations to simtask object or are creating a new simtask object. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** On success, this function returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED. On failure, this function returns OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE and an exception is thrown.

**Throws**
- OException - This function will throw an execption when required fields on the simtask are not set or when the simtask fails to save to the database.

**AvsFunction:** SCRIPT_SIMTASK_Save

**Example:** package com.customer.apisim; import javax.swing.Spring; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ApiSimScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. At least 1 Saved Sim Trade Snapshot with a type of EOD that was saved on the date "05-Jan-2004". // This script will retrieve the first snapshot name in the SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME picklist // that meets this criteria. // 2. A Simulation Definition with the name "MTM" public void execute(IContainerContext context) throws OException { Table resultsTable = Table.tableNew(); Table pickListTable; String simTaskId; // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), pickListTable.getString(2, 2), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_TYPE.toInt(), "EOD", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_DATE.toInt(), "05-Jan-2004", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), pickListTable.getString(2, 2), null); // save the sim task to the database testSimTask.save(); // get the sim task unique id simTaskId = testSimTask.getField(SIMTASKF_FIELD.SIMTASKF_ID.toInt(), null); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by id testSimTask = SimTask.getById(Integer.valueOf(simTaskId)); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test 2", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_MARKET_DATA_CFG.toInt(), "Universal", null); // save the new sim task to the database testSimTask.save(); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by name testSimTask = SimTask.getByName("Sim Task Test 2"); // execute the task testSimTask.execute(resultsTable); // view the sim results resultsTable.viewTable(); } }

### `setField`

```java
public int setField(int field, java.lang.String edit_string, java.lang.String name) throws OException
```

Sets the field in a simtask to a specified value. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- field - The field number to be retrieved, belonging to the enum SIMTASKF_FIELD, converted to an integer.
- edit_string - The field value to be set, this is in string format.
- name - The sub-name of the SIMTASKF_FIELD. This is only used for Sim Task Info fields.

**Returns:** On success, this function returns 1. On failure, this function returns 0.

**Throws**
- OException - This method does not throw any exceptions.

**AvsFunction:** SCRIPT_SIMTASK_SetField

**Example:** package com.customer.apisim; import javax.swing.Spring; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ApiSimScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. At least 1 Saved Sim Trade Snapshot with a type of EOD that was saved on the date "05-Jan-2004". // This script will retrieve the first snapshot name in the SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME picklist // that meets this criteria. // 2. A Simulation Definition with the name "MTM" public void execute(IContainerContext context) throws OException { Table resultsTable = Table.tableNew(); Table pickListTable; String simTaskId; // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), pickListTable.getString(2, 2), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_TYPE.toInt(), "EOD", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_DATE.toInt(), "05-Jan-2004", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), pickListTable.getString(2, 2), null); // save the sim task to the database testSimTask.save(); // get the sim task unique id simTaskId = testSimTask.getField(SIMTASKF_FIELD.SIMTASKF_ID.toInt(), null); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by id testSimTask = SimTask.getById(Integer.valueOf(simTaskId)); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test 2", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_MARKET_DATA_CFG.toInt(), "Universal", null); // save the new sim task to the database testSimTask.save(); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by name testSimTask = SimTask.getByName("Sim Task Test 2"); // execute the task testSimTask.execute(resultsTable); // view the sim results resultsTable.viewTable(); } }

### `setField`

```java
public int setField(int field, java.lang.String edit_string, java.lang.String name, int seq_num_1) throws OException
```

Sets the field in a simtask to a specified value. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- field - The field number to be retrieved, belonging to the enum SIMTASKF_FIELD, converted to an integer.
- edit_string - The field value to be set, this is in string format.
- name - The sub-name of the SIMTASKF_FIELD. This is only used for Sim Task Info fields.
- seq_num_1 - (optional, default = -1)The sequence number one of the Sim Task Field, if applicable.

**Returns:** On success, this function returns 1. On failure, this function returns 0.

**Throws**
- OException - This method does not throw any exceptions.

**AvsFunction:** SCRIPT_SIMTASK_SetField

**Example:** package com.customer.apisim; import javax.swing.Spring; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ApiSimScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. At least 1 Saved Sim Trade Snapshot with a type of EOD that was saved on the date "05-Jan-2004". // This script will retrieve the first snapshot name in the SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME picklist // that meets this criteria. // 2. A Simulation Definition with the name "MTM" public void execute(IContainerContext context) throws OException { Table resultsTable = Table.tableNew(); Table pickListTable; String simTaskId; // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), pickListTable.getString(2, 2), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_TYPE.toInt(), "EOD", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_DATE.toInt(), "05-Jan-2004", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), pickListTable.getString(2, 2), null); // save the sim task to the database testSimTask.save(); // get the sim task unique id simTaskId = testSimTask.getField(SIMTASKF_FIELD.SIMTASKF_ID.toInt(), null); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by id testSimTask = SimTask.getById(Integer.valueOf(simTaskId)); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test 2", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_MARKET_DATA_CFG.toInt(), "Universal", null); // save the new sim task to the database testSimTask.save(); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by name testSimTask = SimTask.getByName("Sim Task Test 2"); // execute the task testSimTask.execute(resultsTable); // view the sim results resultsTable.viewTable(); } }

### `setField`

```java
public int setField(int field, java.lang.String edit_string, java.lang.String name, int seq_num_1, int seq_num_2) throws OException
```

Sets the field in a simtask to a specified value. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- field - The field number to be retrieved, belonging to the enum SIMTASKF_FIELD, converted to an integer.
- edit_string - The field value to be set, this is in string format.
- name - The sub-name of the SIMTASKF_FIELD. This is only used for Sim Task Info fields.
- seq_num_1 - (optional, default = -1)The sequence number one of the Sim Task Field, if applicable.
- seq_num_2 - (optional, default = -1)The sequence number two of the Sim Task Field, if applicable.

**Returns:** On success, this function returns 1. On failure, this function returns 0.

**Throws**
- OException - This method does not throw any exceptions.

**AvsFunction:** SCRIPT_SIMTASK_SetField

**Example:** package com.customer.apisim; import javax.swing.Spring; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ApiSimScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. At least 1 Saved Sim Trade Snapshot with a type of EOD that was saved on the date "05-Jan-2004". // This script will retrieve the first snapshot name in the SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME picklist // that meets this criteria. // 2. A Simulation Definition with the name "MTM" public void execute(IContainerContext context) throws OException { Table resultsTable = Table.tableNew(); Table pickListTable; String simTaskId; // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), pickListTable.getString(2, 2), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_TYPE.toInt(), "EOD", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_DATE.toInt(), "05-Jan-2004", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), pickListTable.getString(2, 2), null); // save the sim task to the database testSimTask.save(); // get the sim task unique id simTaskId = testSimTask.getField(SIMTASKF_FIELD.SIMTASKF_ID.toInt(), null); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by id testSimTask = SimTask.getById(Integer.valueOf(simTaskId)); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test 2", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_MARKET_DATA_CFG.toInt(), "Universal", null); // save the new sim task to the database testSimTask.save(); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by name testSimTask = SimTask.getByName("Sim Task Test 2"); // execute the task testSimTask.execute(resultsTable); // view the sim results resultsTable.viewTable(); } }

### `setField`

```java
public int setField(int field, java.lang.String edit_string, java.lang.String name, int seq_num_1, int seq_num_2, int seq_num_3) throws OException
```

Sets the field in a simtask to a specified value. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- field - The field number to be retrieved, belonging to the enum SIMTASKF_FIELD, converted to an integer.
- edit_string - The field value to be set, this is in string format.
- name - The sub-name of the SIMTASKF_FIELD. This is only used for Sim Task Info fields.
- seq_num_1 - (optional, default = -1)The sequence number one of the Sim Task Field, if applicable.
- seq_num_2 - (optional, default = -1)The sequence number two of the Sim Task Field, if applicable.
- seq_num_3 - (optional, default = -1)The sequence number three of the Sim Task Field, if applicable.

**Returns:** On success, this function returns 1. On failure, this function returns 0.

**Throws**
- OException - This method does not throw any exceptions.

**AvsFunction:** SCRIPT_SIMTASK_SetField

**Example:** package com.customer.apisim; import javax.swing.Spring; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ApiSimScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. At least 1 Saved Sim Trade Snapshot with a type of EOD that was saved on the date "05-Jan-2004". // This script will retrieve the first snapshot name in the SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME picklist // that meets this criteria. // 2. A Simulation Definition with the name "MTM" public void execute(IContainerContext context) throws OException { Table resultsTable = Table.tableNew(); Table pickListTable; String simTaskId; // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), pickListTable.getString(2, 2), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_TYPE.toInt(), "EOD", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_DATE.toInt(), "05-Jan-2004", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), pickListTable.getString(2, 2), null); // save the sim task to the database testSimTask.save(); // get the sim task unique id simTaskId = testSimTask.getField(SIMTASKF_FIELD.SIMTASKF_ID.toInt(), null); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by id testSimTask = SimTask.getById(Integer.valueOf(simTaskId)); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test 2", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_MARKET_DATA_CFG.toInt(), "Universal", null); // save the new sim task to the database testSimTask.save(); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by name testSimTask = SimTask.getByName("Sim Task Test 2"); // execute the task testSimTask.execute(resultsTable); // view the sim results resultsTable.viewTable(); } }

### `setField`

```java
public int setField(int field, java.lang.String edit_string, java.lang.String name, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

Sets the field in a simtask to a specified value. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- field - The field number to be retrieved, belonging to the enum SIMTASKF_FIELD, converted to an integer.
- edit_string - The field value to be set, this is in string format.
- name - The sub-name of the SIMTASKF_FIELD. This is only used for Sim Task Info fields.
- seq_num_1 - (optional, default = -1)The sequence number one of the Sim Task Field, if applicable.
- seq_num_2 - (optional, default = -1)The sequence number two of the Sim Task Field, if applicable.
- seq_num_3 - (optional, default = -1)The sequence number three of the Sim Task Field, if applicable.
- seq_num_4 - (optional, default = -1)The sequence number four of the Sim Task Field, if applicable.

**Returns:** On success, this function returns 1. On failure, this function returns 0.

**Throws**
- OException - This method does not throw any exceptions.

**AvsFunction:** SCRIPT_SIMTASK_SetField

**Example:** package com.customer.apisim; import javax.swing.Spring; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ApiSimScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. At least 1 Saved Sim Trade Snapshot with a type of EOD that was saved on the date "05-Jan-2004". // This script will retrieve the first snapshot name in the SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME picklist // that meets this criteria. // 2. A Simulation Definition with the name "MTM" public void execute(IContainerContext context) throws OException { Table resultsTable = Table.tableNew(); Table pickListTable; String simTaskId; // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), pickListTable.getString(2, 2), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_TYPE.toInt(), "EOD", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_DATE.toInt(), "05-Jan-2004", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), pickListTable.getString(2, 2), null); // save the sim task to the database testSimTask.save(); // get the sim task unique id simTaskId = testSimTask.getField(SIMTASKF_FIELD.SIMTASKF_ID.toInt(), null); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by id testSimTask = SimTask.getById(Integer.valueOf(simTaskId)); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test 2", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_MARKET_DATA_CFG.toInt(), "Universal", null); // save the new sim task to the database testSimTask.save(); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by name testSimTask = SimTask.getByName("Sim Task Test 2"); // execute the task testSimTask.execute(resultsTable); // view the sim results resultsTable.viewTable(); } }

### `setField`

```java
public int setField(int field, java.lang.String edit_string, java.lang.String name, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

Sets the field in a simtask to a specified value. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- field - The field number to be retrieved, belonging to the enum SIMTASKF_FIELD, converted to an integer.
- edit_string - The field value to be set, this is in string format.
- name - The sub-name of the SIMTASKF_FIELD. This is only used for Sim Task Info fields.
- seq_num_1 - (optional, default = -1)The sequence number one of the Sim Task Field, if applicable.
- seq_num_2 - (optional, default = -1)The sequence number two of the Sim Task Field, if applicable.
- seq_num_3 - (optional, default = -1)The sequence number three of the Sim Task Field, if applicable.
- seq_num_4 - (optional, default = -1)The sequence number four of the Sim Task Field, if applicable.
- seq_num_5 - (optional, default = -1)The sequence number five of the Sim Task Field, if applicable.

**Returns:** On success, this function returns 1. On failure, this function returns 0.

**Throws**
- OException - This method throws no exceptions.

**AvsFunction:** SCRIPT_SIMTASK_SetField

**Example:** package com.customer.apisim; import javax.swing.Spring; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ApiSimScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. At least 1 Saved Sim Trade Snapshot with a type of EOD that was saved on the date "05-Jan-2004". // This script will retrieve the first snapshot name in the SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME picklist // that meets this criteria. // 2. A Simulation Definition with the name "MTM" public void execute(IContainerContext context) throws OException { Table resultsTable = Table.tableNew(); Table pickListTable; String simTaskId; // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), pickListTable.getString(2, 2), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_TYPE.toInt(), "EOD", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_DATE.toInt(), "05-Jan-2004", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), pickListTable.getString(2, 2), null); // save the sim task to the database testSimTask.save(); // get the sim task unique id simTaskId = testSimTask.getField(SIMTASKF_FIELD.SIMTASKF_ID.toInt(), null); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by id testSimTask = SimTask.getById(Integer.valueOf(simTaskId)); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test 2", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_MARKET_DATA_CFG.toInt(), "Universal", null); // save the new sim task to the database testSimTask.save(); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by name testSimTask = SimTask.getByName("Sim Task Test 2"); // execute the task testSimTask.execute(resultsTable); // view the sim results resultsTable.viewTable(); } }

### `getField`

```java
public java.lang.String getField(int field, java.lang.String name) throws OException
```

Gets the string value for the specified field in a simtask. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- field - The field number to be retrieved, belonging to the enum SIMTASKF_FIELD, converted to an integer.
- name - The sub-name for the SimTask field. This is only used for Sim Task info fields.

**Returns:** String representation of the field.

**Throws**
- OException - This method throws no exceptions.

**AvsFunction:** SCRIPT_SIMTASK_GetField

**Example:** package com.customer.apisim; import javax.swing.Spring; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ApiSimScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. At least 1 Saved Sim Trade Snapshot with a type of EOD that was saved on the date "05-Jan-2004". // This script will retrieve the first snapshot name in the SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME picklist // that meets this criteria. // 2. A Simulation Definition with the name "MTM" public void execute(IContainerContext context) throws OException { Table resultsTable = Table.tableNew(); Table pickListTable; String simTaskId; // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), pickListTable.getString(2, 2), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_TYPE.toInt(), "EOD", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_DATE.toInt(), "05-Jan-2004", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), pickListTable.getString(2, 2), null); // save the sim task to the database testSimTask.save(); // get the sim task unique id simTaskId = testSimTask.getField(SIMTASKF_FIELD.SIMTASKF_ID.toInt(), null); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by id testSimTask = SimTask.getById(Integer.valueOf(simTaskId)); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test 2", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_MARKET_DATA_CFG.toInt(), "Universal", null); // save the new sim task to the database testSimTask.save(); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by name testSimTask = SimTask.getByName("Sim Task Test 2"); // execute the task testSimTask.execute(resultsTable); // view the sim results resultsTable.viewTable(); } }

### `getField`

```java
public java.lang.String getField(int field, java.lang.String name, int seq_num_1) throws OException
```

Gets the string value for the specified field in a simtask. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- field - The field number to be retrieved, belonging to the enum SIMTASKF_FIELD, converted to an integer.
- name - The sub-name for the SimTask field. This is only used for Sim Task info fields.
- seq_num_1 - (optional, default = -1)The sequence number one of the Sim Task Field, if applicable.

**Returns:** String representation of the field.

**Throws**
- OException - This method throws no exceptions.

**AvsFunction:** SCRIPT_SIMTASK_GetField

**Example:** package com.customer.apisim; import javax.swing.Spring; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ApiSimScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. At least 1 Saved Sim Trade Snapshot with a type of EOD that was saved on the date "05-Jan-2004". // This script will retrieve the first snapshot name in the SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME picklist // that meets this criteria. // 2. A Simulation Definition with the name "MTM" public void execute(IContainerContext context) throws OException { Table resultsTable = Table.tableNew(); Table pickListTable; String simTaskId; // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), pickListTable.getString(2, 2), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_TYPE.toInt(), "EOD", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_DATE.toInt(), "05-Jan-2004", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), pickListTable.getString(2, 2), null); // save the sim task to the database testSimTask.save(); // get the sim task unique id simTaskId = testSimTask.getField(SIMTASKF_FIELD.SIMTASKF_ID.toInt(), null); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by id testSimTask = SimTask.getById(Integer.valueOf(simTaskId)); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test 2", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_MARKET_DATA_CFG.toInt(), "Universal", null); // save the new sim task to the database testSimTask.save(); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by name testSimTask = SimTask.getByName("Sim Task Test 2"); // execute the task testSimTask.execute(resultsTable); // view the sim results resultsTable.viewTable(); } }

### `getField`

```java
public java.lang.String getField(int field, java.lang.String name, int seq_num_1, int seq_num_2) throws OException
```

Gets the string value for the specified field in a simtask. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- field - The field number to be retrieved, belonging to the enum SIMTASKF_FIELD, converted to an integer.
- name - The sub-name for the SimTask field. This is only used for Sim Task info fields.
- seq_num_1 - (optional, default = -1)The sequence number one of the Sim Task Field, if applicable.
- seq_num_2 - (optional, default = -1)The sequence number two of the Sim Task Field, if applicable.

**Returns:** String representation of the field.

**Throws**
- OException - This method throws no exceptions.

**AvsFunction:** SCRIPT_SIMTASK_GetField

**Example:** package com.customer.apisim; import javax.swing.Spring; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ApiSimScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. At least 1 Saved Sim Trade Snapshot with a type of EOD that was saved on the date "05-Jan-2004". // This script will retrieve the first snapshot name in the SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME picklist // that meets this criteria. // 2. A Simulation Definition with the name "MTM" public void execute(IContainerContext context) throws OException { Table resultsTable = Table.tableNew(); Table pickListTable; String simTaskId; // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), pickListTable.getString(2, 2), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_TYPE.toInt(), "EOD", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_DATE.toInt(), "05-Jan-2004", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), pickListTable.getString(2, 2), null); // save the sim task to the database testSimTask.save(); // get the sim task unique id simTaskId = testSimTask.getField(SIMTASKF_FIELD.SIMTASKF_ID.toInt(), null); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by id testSimTask = SimTask.getById(Integer.valueOf(simTaskId)); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test 2", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_MARKET_DATA_CFG.toInt(), "Universal", null); // save the new sim task to the database testSimTask.save(); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by name testSimTask = SimTask.getByName("Sim Task Test 2"); // execute the task testSimTask.execute(resultsTable); // view the sim results resultsTable.viewTable(); } }

### `getField`

```java
public java.lang.String getField(int field, java.lang.String name, int seq_num_1, int seq_num_2, int seq_num_3) throws OException
```

Gets the string value for the specified field in a simtask. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- field - The field number to be retrieved, belonging to the enum SIMTASKF_FIELD, converted to an integer.
- name - The sub-name for the SimTask field. This is only used for Sim Task info fields.
- seq_num_1 - (optional, default = -1)The sequence number one of the Sim Task Field, if applicable.
- seq_num_2 - (optional, default = -1)The sequence number two of the Sim Task Field, if applicable.
- seq_num_3 - (optional, default = -1)The sequence number three of the Sim Task Field, if applicable.

**Returns:** String representation of the field.

**Throws**
- OException - This method throws no exceptions.

**AvsFunction:** SCRIPT_SIMTASK_GetField

**Example:** package com.customer.apisim; import javax.swing.Spring; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ApiSimScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. At least 1 Saved Sim Trade Snapshot with a type of EOD that was saved on the date "05-Jan-2004". // This script will retrieve the first snapshot name in the SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME picklist // that meets this criteria. // 2. A Simulation Definition with the name "MTM" public void execute(IContainerContext context) throws OException { Table resultsTable = Table.tableNew(); Table pickListTable; String simTaskId; // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), pickListTable.getString(2, 2), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_TYPE.toInt(), "EOD", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_DATE.toInt(), "05-Jan-2004", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), pickListTable.getString(2, 2), null); // save the sim task to the database testSimTask.save(); // get the sim task unique id simTaskId = testSimTask.getField(SIMTASKF_FIELD.SIMTASKF_ID.toInt(), null); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by id testSimTask = SimTask.getById(Integer.valueOf(simTaskId)); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test 2", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_MARKET_DATA_CFG.toInt(), "Universal", null); // save the new sim task to the database testSimTask.save(); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by name testSimTask = SimTask.getByName("Sim Task Test 2"); // execute the task testSimTask.execute(resultsTable); // view the sim results resultsTable.viewTable(); } }

### `getField`

```java
public java.lang.String getField(int field, java.lang.String name, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

Gets the string value for the specified field in a simtask. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- field - The field number to be retrieved, belonging to the enum SIMTASKF_FIELD, converted to an integer.
- name - The sub-name for the SimTask field. This is only used for Sim Task info fields.
- seq_num_1 - (optional, default = -1)The sequence number one of the Sim Task Field, if applicable.
- seq_num_2 - (optional, default = -1)The sequence number two of the Sim Task Field, if applicable.
- seq_num_3 - (optional, default = -1)The sequence number three of the Sim Task Field, if applicable.
- seq_num_4 - (optional, default = -1)The sequence number four of the Sim Task Field, if applicable.

**Returns:** String representation of the field.

**Throws**
- OException - This method throws no exceptions.

**AvsFunction:** SCRIPT_SIMTASK_GetField

**Example:** package com.customer.apisim; import javax.swing.Spring; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ApiSimScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. At least 1 Saved Sim Trade Snapshot with a type of EOD that was saved on the date "05-Jan-2004". // This script will retrieve the first snapshot name in the SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME picklist // that meets this criteria. // 2. A Simulation Definition with the name "MTM" public void execute(IContainerContext context) throws OException { Table resultsTable = Table.tableNew(); Table pickListTable; String simTaskId; // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), pickListTable.getString(2, 2), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_TYPE.toInt(), "EOD", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_DATE.toInt(), "05-Jan-2004", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), pickListTable.getString(2, 2), null); // save the sim task to the database testSimTask.save(); // get the sim task unique id simTaskId = testSimTask.getField(SIMTASKF_FIELD.SIMTASKF_ID.toInt(), null); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by id testSimTask = SimTask.getById(Integer.valueOf(simTaskId)); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test 2", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_MARKET_DATA_CFG.toInt(), "Universal", null); // save the new sim task to the database testSimTask.save(); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by name testSimTask = SimTask.getByName("Sim Task Test 2"); // execute the task testSimTask.execute(resultsTable); // view the sim results resultsTable.viewTable(); } }

### `getField`

```java
public java.lang.String getField(int field, java.lang.String name, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

Gets the string value for the specified field in a simtask. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- field - The field number to be retrieved, belonging to the enum SIMTASKF_FIELD, converted to an integer.
- name - The sub-name for the SimTask field. This is only used for Sim Task info fields.
- seq_num_1 - (optional, default = -1)The sequence number one of the Sim Task Field, if applicable.
- seq_num_2 - (optional, default = -1)The sequence number two of the Sim Task Field, if applicable.
- seq_num_3 - (optional, default = -1)The sequence number three of the Sim Task Field, if applicable.
- seq_num_4 - (optional, default = -1)The sequence number four of the Sim Task Field, if applicable.
- seq_num_5 - (optional, default = -1)The sequence number five of the Sim Task Field, if applicable.

**Returns:** String representation of the field.

**Throws**
- OException - This method throws no exceptions.

**AvsFunction:** SCRIPT_SIMTASK_GetField

**Example:** package com.customer.apisim; import javax.swing.Spring; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ApiSimScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. At least 1 Saved Sim Trade Snapshot with a type of EOD that was saved on the date "05-Jan-2004". // This script will retrieve the first snapshot name in the SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME picklist // that meets this criteria. // 2. A Simulation Definition with the name "MTM" public void execute(IContainerContext context) throws OException { Table resultsTable = Table.tableNew(); Table pickListTable; String simTaskId; // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), pickListTable.getString(2, 2), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_TYPE.toInt(), "EOD", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_DATE.toInt(), "05-Jan-2004", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), pickListTable.getString(2, 2), null); // save the sim task to the database testSimTask.save(); // get the sim task unique id simTaskId = testSimTask.getField(SIMTASKF_FIELD.SIMTASKF_ID.toInt(), null); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by id testSimTask = SimTask.getById(Integer.valueOf(simTaskId)); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test 2", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_MARKET_DATA_CFG.toInt(), "Universal", null); // save the new sim task to the database testSimTask.save(); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by name testSimTask = SimTask.getByName("Sim Task Test 2"); // execute the task testSimTask.execute(resultsTable); // view the sim results resultsTable.viewTable(); } }

### `getPickListTable`

```java
public Table getPickListTable(int field, java.lang.String name) throws OException
```

Returns an table of settable items for the specified menu field on the simtask. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- field - The field number to be retrieved, belonging to the enum SIMTASKF_FIELD, converted to an integer.
- name - The sub-name for the SimTask field. This is only used for Sim Task info fields.

**Returns:** This function will return an table of settable items if the specified field on the simtask is a menu selection. This function will return NULL if the specified field on the simtask is not a menu.

**Throws**
- OException - This method throws no exceptions.

**AvsFunction:** SCRIPT_SIMTASK_GetPickListTable

**Example:** package com.customer.apisim; import javax.swing.Spring; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ApiSimScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. At least 1 Saved Sim Trade Snapshot with a type of EOD that was saved on the date "05-Jan-2004". // This script will retrieve the first snapshot name in the SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME picklist // that meets this criteria. // 2. A Simulation Definition with the name "MTM" public void execute(IContainerContext context) throws OException { Table resultsTable = Table.tableNew(); Table pickListTable; String simTaskId; // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), pickListTable.getString(2, 2), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_TYPE.toInt(), "EOD", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_DATE.toInt(), "05-Jan-2004", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), pickListTable.getString(2, 2), null); // save the sim task to the database testSimTask.save(); // get the sim task unique id simTaskId = testSimTask.getField(SIMTASKF_FIELD.SIMTASKF_ID.toInt(), null); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by id testSimTask = SimTask.getById(Integer.valueOf(simTaskId)); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test 2", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_MARKET_DATA_CFG.toInt(), "Universal", null); // save the new sim task to the database testSimTask.save(); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by name testSimTask = SimTask.getByName("Sim Task Test 2"); // execute the task testSimTask.execute(resultsTable); // view the sim results resultsTable.viewTable(); } }

### `getPickListTable`

```java
public Table getPickListTable(int field, java.lang.String name, int seq_num_1) throws OException
```

Returns an table of settable items for the specified menu field on the simtask. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- field - The field number to be retrieved, belonging to the enum SIMTASKF_FIELD, converted to an integer.
- name - The sub-name for the SimTask field. This is only used for Sim Task info fields.
- seq_num_1 - (optional, default = -1)The sequence number one of the Sim Task Field, if applicable.

**Returns:** This function will return an table of settable items if the specified field on the simtask is a menu selection. This function will return NULL if the specified field on the simtask is not a menu.

**Throws**
- OException - This method throws no exceptions.

**AvsFunction:** SCRIPT_SIMTASK_GetPickListTable

**Example:** package com.customer.apisim; import javax.swing.Spring; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ApiSimScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. At least 1 Saved Sim Trade Snapshot with a type of EOD that was saved on the date "05-Jan-2004". // This script will retrieve the first snapshot name in the SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME picklist // that meets this criteria. // 2. A Simulation Definition with the name "MTM" public void execute(IContainerContext context) throws OException { Table resultsTable = Table.tableNew(); Table pickListTable; String simTaskId; // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), pickListTable.getString(2, 2), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_TYPE.toInt(), "EOD", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_DATE.toInt(), "05-Jan-2004", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), pickListTable.getString(2, 2), null); // save the sim task to the database testSimTask.save(); // get the sim task unique id simTaskId = testSimTask.getField(SIMTASKF_FIELD.SIMTASKF_ID.toInt(), null); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by id testSimTask = SimTask.getById(Integer.valueOf(simTaskId)); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test 2", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_MARKET_DATA_CFG.toInt(), "Universal", null); // save the new sim task to the database testSimTask.save(); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by name testSimTask = SimTask.getByName("Sim Task Test 2"); // execute the task testSimTask.execute(resultsTable); // view the sim results resultsTable.viewTable(); } }

### `getPickListTable`

```java
public Table getPickListTable(int field, java.lang.String name, int seq_num_1, int seq_num_2) throws OException
```

Returns an table of settable items for the specified menu field on the simtask. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- field - The field number to be retrieved, belonging to the enum SIMTASKF_FIELD, converted to an integer.
- name - The sub-name for the SimTask field. This is only used for Sim Task info fields.
- seq_num_1 - (optional, default = -1)The sequence number one of the Sim Task Field, if applicable.
- seq_num_2 - (optional, default = -1)The sequence number two of the Sim Task Field, if applicable.

**Returns:** This function will return an table of settable items if the specified field on the simtask is a menu selection. This function will return NULL if the specified field on the simtask is not a menu.

**Throws**
- OException - This method throws no exceptions.

**AvsFunction:** SCRIPT_SIMTASK_GetPickListTable

**Example:** package com.customer.apisim; import javax.swing.Spring; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ApiSimScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. At least 1 Saved Sim Trade Snapshot with a type of EOD that was saved on the date "05-Jan-2004". // This script will retrieve the first snapshot name in the SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME picklist // that meets this criteria. // 2. A Simulation Definition with the name "MTM" public void execute(IContainerContext context) throws OException { Table resultsTable = Table.tableNew(); Table pickListTable; String simTaskId; // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), pickListTable.getString(2, 2), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_TYPE.toInt(), "EOD", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_DATE.toInt(), "05-Jan-2004", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), pickListTable.getString(2, 2), null); // save the sim task to the database testSimTask.save(); // get the sim task unique id simTaskId = testSimTask.getField(SIMTASKF_FIELD.SIMTASKF_ID.toInt(), null); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by id testSimTask = SimTask.getById(Integer.valueOf(simTaskId)); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test 2", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_MARKET_DATA_CFG.toInt(), "Universal", null); // save the new sim task to the database testSimTask.save(); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by name testSimTask = SimTask.getByName("Sim Task Test 2"); // execute the task testSimTask.execute(resultsTable); // view the sim results resultsTable.viewTable(); } }

### `getPickListTable`

```java
public Table getPickListTable(int field, java.lang.String name, int seq_num_1, int seq_num_2, int seq_num_3) throws OException
```

Returns an table of settable items for the specified menu field on the simtask. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- field - The field number to be retrieved, belonging to the enum SIMTASKF_FIELD, converted to an integer.
- name - The sub-name for the SimTask field. This is only used for Sim Task info fields.
- seq_num_1 - (optional, default = -1)The sequence number one of the Sim Task Field, if applicable.
- seq_num_2 - (optional, default = -1)The sequence number two of the Sim Task Field, if applicable.
- seq_num_3 - (optional, default = -1)The sequence number three of the Sim Task Field, if applicable.

**Returns:** This function will return an table of settable items if the specified field on the simtask is a menu selection. This function will return NULL if the specified field on the simtask is not a menu.

**Throws**
- OException - This method throws no exceptions.

**AvsFunction:** SCRIPT_SIMTASK_GetPickListTable

**Example:** package com.customer.apisim; import javax.swing.Spring; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ApiSimScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. At least 1 Saved Sim Trade Snapshot with a type of EOD that was saved on the date "05-Jan-2004". // This script will retrieve the first snapshot name in the SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME picklist // that meets this criteria. // 2. A Simulation Definition with the name "MTM" public void execute(IContainerContext context) throws OException { Table resultsTable = Table.tableNew(); Table pickListTable; String simTaskId; // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), pickListTable.getString(2, 2), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_TYPE.toInt(), "EOD", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_DATE.toInt(), "05-Jan-2004", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), pickListTable.getString(2, 2), null); // save the sim task to the database testSimTask.save(); // get the sim task unique id simTaskId = testSimTask.getField(SIMTASKF_FIELD.SIMTASKF_ID.toInt(), null); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by id testSimTask = SimTask.getById(Integer.valueOf(simTaskId)); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test 2", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_MARKET_DATA_CFG.toInt(), "Universal", null); // save the new sim task to the database testSimTask.save(); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by name testSimTask = SimTask.getByName("Sim Task Test 2"); // execute the task testSimTask.execute(resultsTable); // view the sim results resultsTable.viewTable(); } }

### `getPickListTable`

```java
public Table getPickListTable(int field, java.lang.String name, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

Returns an table of settable items for the specified menu field on the simtask. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- field - The field number to be retrieved, belonging to the enum SIMTASKF_FIELD, converted to an integer.
- name - The sub-name for the SimTask field. This is only used for Sim Task info fields.
- seq_num_1 - (optional, default = -1)The sequence number one of the Sim Task Field, if applicable.
- seq_num_2 - (optional, default = -1)The sequence number two of the Sim Task Field, if applicable.
- seq_num_3 - (optional, default = -1)The sequence number three of the Sim Task Field, if applicable.
- seq_num_4 - (optional, default = -1)The sequence number four of the Sim Task Field, if applicable.

**Returns:** This function will return an table of settable items if the specified field on the simtask is a menu selection. This function will return NULL if the specified field on the simtask is not a menu.

**Throws**
- OException - This method throws no exceptions.

**AvsFunction:** SCRIPT_SIMTASK_GetPickListTable

**Example:** package com.customer.apisim; import javax.swing.Spring; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ApiSimScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. At least 1 Saved Sim Trade Snapshot with a type of EOD that was saved on the date "05-Jan-2004". // This script will retrieve the first snapshot name in the SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME picklist // that meets this criteria. // 2. A Simulation Definition with the name "MTM" public void execute(IContainerContext context) throws OException { Table resultsTable = Table.tableNew(); Table pickListTable; String simTaskId; // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), pickListTable.getString(2, 2), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_TYPE.toInt(), "EOD", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_DATE.toInt(), "05-Jan-2004", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), pickListTable.getString(2, 2), null); // save the sim task to the database testSimTask.save(); // get the sim task unique id simTaskId = testSimTask.getField(SIMTASKF_FIELD.SIMTASKF_ID.toInt(), null); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by id testSimTask = SimTask.getById(Integer.valueOf(simTaskId)); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test 2", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_MARKET_DATA_CFG.toInt(), "Universal", null); // save the new sim task to the database testSimTask.save(); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by name testSimTask = SimTask.getByName("Sim Task Test 2"); // execute the task testSimTask.execute(resultsTable); // view the sim results resultsTable.viewTable(); } }

### `getPickListTable`

```java
public Table getPickListTable(int field, java.lang.String name, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

Returns an table of settable items for the specified menu field on the simtask. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- field - The field number to be retrieved, belonging to the enum SIMTASKF_FIELD, converted to an integer.
- name - The sub-name for the SimTask field. This is only used for Sim Task info fields.
- seq_num_1 - (optional, default = -1)The sequence number one of the Sim Task Field, if applicable.
- seq_num_2 - (optional, default = -1)The sequence number two of the Sim Task Field, if applicable.
- seq_num_3 - (optional, default = -1)The sequence number three of the Sim Task Field, if applicable.
- seq_num_4 - (optional, default = -1)The sequence number four of the Sim Task Field, if applicable.
- seq_num_5 - (optional, default = -1)The sequence number five of the Sim Task Field, if applicable.

**Returns:** This function will return an table of settable items if the specified field on the simtask is a menu selection. This function will return NULL if the specified field on the simtask is not a menu.

**Throws**
- OException - This method throws no exceptions.

**AvsFunction:** SCRIPT_SIMTASK_GetPickListTable

**Example:** package com.customer.apisim; import javax.swing.Spring; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ApiSimScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. At least 1 Saved Sim Trade Snapshot with a type of EOD that was saved on the date "05-Jan-2004". // This script will retrieve the first snapshot name in the SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME picklist // that meets this criteria. // 2. A Simulation Definition with the name "MTM" public void execute(IContainerContext context) throws OException { Table resultsTable = Table.tableNew(); Table pickListTable; String simTaskId; // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), pickListTable.getString(2, 2), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_TYPE.toInt(), "EOD", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_DATE.toInt(), "05-Jan-2004", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), pickListTable.getString(2, 2), null); // save the sim task to the database testSimTask.save(); // get the sim task unique id simTaskId = testSimTask.getField(SIMTASKF_FIELD.SIMTASKF_ID.toInt(), null); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by id testSimTask = SimTask.getById(Integer.valueOf(simTaskId)); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test 2", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_MARKET_DATA_CFG.toInt(), "Universal", null); // save the new sim task to the database testSimTask.save(); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by name testSimTask = SimTask.getByName("Sim Task Test 2"); // execute the task testSimTask.execute(resultsTable); // view the sim results resultsTable.viewTable(); } }

### `execute`

```java
public int execute( Table resultsTable) throws OException
```

This function will run a sim reval according to the simtask record passed into this function. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- resultsTable - Table to be populated with simulation results upon execution of the simtask.

**Returns:** On success, this function returns 1. The resultsTable parameter will be populated with the simulation results. On failure, this function returns OLF_RETURN_APP_FAILURE and an exception is thrown.

**Throws**
- OException - This method throws an exception when a simtask could not be executed.

**AvsFunction:** SCRIPT_SIMTASK_Execute

**Example:** package com.customer.apisim; import javax.swing.Spring; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ApiSimScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. At least 1 Saved Sim Trade Snapshot with a type of EOD that was saved on the date "05-Jan-2004". // This script will retrieve the first snapshot name in the SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME picklist // that meets this criteria. // 2. A Simulation Definition with the name "MTM" public void execute(IContainerContext context) throws OException { Table resultsTable = Table.tableNew(); Table pickListTable; String simTaskId; // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), pickListTable.getString(2, 2), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_TYPE.toInt(), "EOD", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_DATE.toInt(), "05-Jan-2004", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), pickListTable.getString(2, 2), null); // save the sim task to the database testSimTask.save(); // get the sim task unique id simTaskId = testSimTask.getField(SIMTASKF_FIELD.SIMTASKF_ID.toInt(), null); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by id testSimTask = SimTask.getById(Integer.valueOf(simTaskId)); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test 2", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_MARKET_DATA_CFG.toInt(), "Universal", null); // save the new sim task to the database testSimTask.save(); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by name testSimTask = SimTask.getByName("Sim Task Test 2"); // execute the task testSimTask.execute(resultsTable); // view the sim results resultsTable.viewTable(); } }

### `execute`

```java
public int execute( Table resultsTable, boolean executeRemotely) throws OException
```

This function will run a sim reval according to the simtask record passed into this function. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- resultsTable - Table to be populated with simulation results upon execution of the simtask.
- executeRemotely - Flag indicating if the simulation should be run remotely in another process instead of the current executing process.

**Returns:** On success, this function returns 1. The resultsTable parameter will be populated with the simulation results. On failure, this function returns OLF_RETURN_APP_FAILURE and an exception is thrown.

**Throws**
- OException - This method throws an exception when a simtask could not be executed.

**AvsFunction:** SCRIPT_SIMTASK_Execute

**Example:** package com.customer.simtaskreturnresults; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimTaskReturnResultsScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. A saved query called "5 Deals". // 2. A Simulation Definition with the name "MTM+Detail" private void executeSimTask(String runSite, String revalType) throws OException { Table resultsTable = Table.tableNew(); // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM+Detail", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), "Query", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_QUERY.toInt(), "5 Deals", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_RUN_SERVICE_TYPE.toInt(), runSite, null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_REVAL_TYPE.toInt(), revalType, null); // execute the task remotely in another process - returning results by default testSimTask.execute(resultsTable, true); // view the sim results resultsTable.viewTable(); // destroy SimTask.SIMTASK_Destroy(testSimTask); } public void execute(IContainerContext context) throws OException { executeSimTask("Local", "EOD"); } }

### `execute`

```java
public int execute( Table resultsTable, boolean executeRemotely, boolean returnResults) throws OException
```

This function will run a sim reval according to the simtask record passed into this function. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- resultsTable - Table to be populated with simulation results upon execution of the simtask.
- executeRemotely - Flag indicating if the simulation should be run remotely in another process instead of the current executing process.
- returnResults - Flag indicating if the simulation results should be returned in the resultsTable.

**Returns:** On success, this function returns 1. The resultsTable parameter will be populated with the simulation results. On failure, this function returns OLF_RETURN_APP_FAILURE and an exception is thrown.

**Throws**
- OException - This method throws an exception when a simtask could not be executed.

**AvsFunction:** SCRIPT_SIMTASK_Execute

**Example:** package com.customer.simtaskreturnresults; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimTaskReturnResultsScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. A saved query called "5 Deals". // 2. A Simulation Definition with the name "MTM+Detail" private void executeSimTask(String runSite, String revalType) throws OException { Table resultsTable = Table.tableNew(); // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM+Detail", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), "Query", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_QUERY.toInt(), "5 Deals", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_RUN_SERVICE_TYPE.toInt(), runSite, null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_REVAL_TYPE.toInt(), revalType, null); // set the persistence to save the results to the database testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SAVE_AFTER_EXE.toInt(), "Save All to Database", null); // execute the task remotely in another process - not returning results, but saving to the database testSimTask.execute(resultsTable, true, false); // view the sim results resultsTable.viewTable(); // destroy SimTask.SIMTASK_Destroy(testSimTask); } public void execute(IContainerContext context) throws OException { executeSimTask("Local", "EOD"); } }

### `createNew`

```java
public static SimTask createNew() throws OException
```

No description documented.

**Throws**
- OException

### `getById`

```java
public static SimTask getById(int simTaskId) throws OException
```

This function retrieves a saved simtask from the database by id. Each simtask is assigned a unique numeric identifier. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- simTaskId - The unique id of the SimTask object to retrieve from the database.

**Returns:** On success, this function returns a simtask record if referenced by a valid id. If the id is invalid, then this function returns NULL. On failure, this function returns NULL and an exception is thrown.

**Throws**
- OException - This function will throw an execption when a simtask referenced by a valid id could not be retrieved.

**AvsFunction:** SCRIPT_SIMTASK_GetById

**Example:** package com.customer.apisim; import javax.swing.Spring; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ApiSimScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. At least 1 Saved Sim Trade Snapshot with a type of EOD that was saved on the date "05-Jan-2004". // This script will retrieve the first snapshot name in the SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME picklist // that meets this criteria. // 2. A Simulation Definition with the name "MTM" public void execute(IContainerContext context) throws OException { Table resultsTable = Table.tableNew(); Table pickListTable; String simTaskId; // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), pickListTable.getString(2, 2), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_TYPE.toInt(), "EOD", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_DATE.toInt(), "05-Jan-2004", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), pickListTable.getString(2, 2), null); // save the sim task to the database testSimTask.save(); // get the sim task unique id simTaskId = testSimTask.getField(SIMTASKF_FIELD.SIMTASKF_ID.toInt(), null); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by id testSimTask = SimTask.getById(Integer.valueOf(simTaskId)); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test 2", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_MARKET_DATA_CFG.toInt(), "Universal", null); // save the new sim task to the database testSimTask.save(); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by name testSimTask = SimTask.getByName("Sim Task Test 2"); // execute the task testSimTask.execute(resultsTable); // view the sim results resultsTable.viewTable(); } }

### `getByName`

```java
public static SimTask getByName(java.lang.String simTaskName) throws OException
```

This function retrieves a saved simtask from the database by id. Each simtask is assigned a unique name. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- simTaskName - The name of the SimTask to retrieve from the database.

**Returns:** On success, this function returns a simtask record if referenced by a valid name. If the name is invalid, then this function returns NULL. On failure, this function returns NULL and an exception is thrown.

**Throws**
- OException - This function will throw an execption when a simtask referenced by a valid name could not be retrieved.

**AvsFunction:** SCRIPT_SIMTASK_GetByName

**Example:** package com.customer.apisim; import javax.swing.Spring; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ApiSimScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. At least 1 Saved Sim Trade Snapshot with a type of EOD that was saved on the date "05-Jan-2004". // This script will retrieve the first snapshot name in the SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME picklist // that meets this criteria. // 2. A Simulation Definition with the name "MTM" public void execute(IContainerContext context) throws OException { Table resultsTable = Table.tableNew(); Table pickListTable; String simTaskId; // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), pickListTable.getString(2, 2), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_TYPE.toInt(), "EOD", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_DATE.toInt(), "05-Jan-2004", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), pickListTable.getString(2, 2), null); // save the sim task to the database testSimTask.save(); // get the sim task unique id simTaskId = testSimTask.getField(SIMTASKF_FIELD.SIMTASKF_ID.toInt(), null); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by id testSimTask = SimTask.getById(Integer.valueOf(simTaskId)); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test 2", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_MARKET_DATA_CFG.toInt(), "Universal", null); // save the new sim task to the database testSimTask.save(); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by name testSimTask = SimTask.getByName("Sim Task Test 2"); // execute the task testSimTask.execute(resultsTable); // view the sim results resultsTable.viewTable(); } }

### `SIMTASK_Destroy`

```java
public static void SIMTASK_Destroy( SimTask simTask)
```

No description documented.

### `delete`

```java
public static int delete(int simTaskId) throws OException
```

This function deletes a Sim Task from the database given the unique numeric identifier for that Sim Task. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- simTaskId - The unique id of the SimTask to delete.

**Returns:** On success, this function returns OLF_RETURN_SUCCEED. On failure, this function returns OLF_RETURN_APP_FAILURE and an exception is thrown.

**Throws**
- OException - This method throws an exception when a Sim Task could not be deleted.

**AvsFunction:** SCRIPT_SIMTASK_Delete

**Example:** package com.customer.apisim; import javax.swing.Spring; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ApiSimScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. At least 1 Saved Sim Trade Snapshot with a type of EOD that was saved on the date "05-Jan-2004". // This script will retrieve the first snapshot name in the SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME picklist // that meets this criteria. // 2. A Simulation Definition with the name "MTM" public void execute(IContainerContext context) throws OException { Table resultsTable = Table.tableNew(); Table pickListTable; String simTaskId; // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), pickListTable.getString(2, 2), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_TYPE.toInt(), "EOD", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_DATE.toInt(), "05-Jan-2004", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), pickListTable.getString(2, 2), null); // save the sim task to the database testSimTask.save(); // get the sim task unique id simTaskId = testSimTask.getField(SIMTASKF_FIELD.SIMTASKF_ID.toInt(), null); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by id testSimTask = SimTask.getById(Integer.valueOf(simTaskId)); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test 2", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_MARKET_DATA_CFG.toInt(), "Universal", null); // save the new sim task to the database testSimTask.save(); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by name testSimTask = SimTask.getByName("Sim Task Test 2"); // execute the task testSimTask.execute(resultsTable); // view the sim results resultsTable.viewTable(); // delete simtask from database SimTask.delete(Integer.valueOf(simTaskId)); // destroy SimTask.SIMTASK_Destroy(testSimTask); } }

## Source examples

```java
package com.customer.apisim; import javax.swing.Spring; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ApiSimScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. At least 1 Saved Sim Trade Snapshot with a type of EOD that was saved on the date "05-Jan-2004". // This script will retrieve the first snapshot name in the SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME picklist // that meets this criteria. // 2. A Simulation Definition with the name "MTM" public void execute(IContainerContext context) throws OException { Table resultsTable = Table.tableNew(); Table pickListTable; String simTaskId; // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), pickListTable.getString(2, 2), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_TYPE.toInt(), "EOD", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_DATE.toInt(), "05-Jan-2004", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), pickListTable.getString(2, 2), null); // save the sim task to the database testSimTask.save(); // get the sim task unique id simTaskId = testSimTask.getField(SIMTASKF_FIELD.SIMTASKF_ID.toInt(), null); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by id testSimTask = SimTask.getById(Integer.valueOf(simTaskId)); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test 2", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_MARKET_DATA_CFG.toInt(), "Universal", null); // save the new sim task to the database testSimTask.save(); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by name testSimTask = SimTask.getByName("Sim Task Test 2"); // execute the task testSimTask.execute(resultsTable); // view the sim results resultsTable.viewTable(); } }
```

```java
package com.customer.simtaskreturnresults; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimTaskReturnResultsScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. A saved query called "5 Deals". // 2. A Simulation Definition with the name "MTM+Detail" private void executeSimTask(String runSite, String revalType) throws OException { Table resultsTable = Table.tableNew(); // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM+Detail", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), "Query", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_QUERY.toInt(), "5 Deals", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_RUN_SERVICE_TYPE.toInt(), runSite, null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_REVAL_TYPE.toInt(), revalType, null); // execute the task remotely in another process - returning results by default testSimTask.execute(resultsTable, true); // view the sim results resultsTable.viewTable(); // destroy SimTask.SIMTASK_Destroy(testSimTask); } public void execute(IContainerContext context) throws OException { executeSimTask("Local", "EOD"); } }
```

```java
package com.customer.simtaskreturnresults; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimTaskReturnResultsScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. A saved query called "5 Deals". // 2. A Simulation Definition with the name "MTM+Detail" private void executeSimTask(String runSite, String revalType) throws OException { Table resultsTable = Table.tableNew(); // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM+Detail", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), "Query", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_QUERY.toInt(), "5 Deals", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_RUN_SERVICE_TYPE.toInt(), runSite, null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_REVAL_TYPE.toInt(), revalType, null); // set the persistence to save the results to the database testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SAVE_AFTER_EXE.toInt(), "Save All to Database", null); // execute the task remotely in another process - not returning results, but saving to the database testSimTask.execute(resultsTable, true, false); // view the sim results resultsTable.viewTable(); // destroy SimTask.SIMTASK_Destroy(testSimTask); } public void execute(IContainerContext context) throws OException { executeSimTask("Local", "EOD"); } }
```

```java
package com.customer.apisim; import javax.swing.Spring; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ApiSimScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. At least 1 Saved Sim Trade Snapshot with a type of EOD that was saved on the date "05-Jan-2004". // This script will retrieve the first snapshot name in the SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME picklist // that meets this criteria. // 2. A Simulation Definition with the name "MTM" public void execute(IContainerContext context) throws OException { Table resultsTable = Table.tableNew(); Table pickListTable; String simTaskId; // create a new sim task SimTask testSimTask = SimTask.createNew(); // set some fields testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_DEF.toInt(), "MTM", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_TRADE_SOURCE.toInt(), pickListTable.getString(2, 2), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_TYPE.toInt(), "EOD", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_DATE.toInt(), "05-Jan-2004", null); pickListTable = testSimTask.getPickListTable(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_SIM_TRADE_SNAPSHOT_REF_NAME.toInt(), pickListTable.getString(2, 2), null); // save the sim task to the database testSimTask.save(); // get the sim task unique id simTaskId = testSimTask.getField(SIMTASKF_FIELD.SIMTASKF_ID.toInt(), null); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by id testSimTask = SimTask.getById(Integer.valueOf(simTaskId)); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_NAME.toInt(), "Sim Task Test 2", null); testSimTask.setField(SIMTASKF_FIELD.SIMTASKF_MARKET_DATA_CFG.toInt(), "Universal", null); // save the new sim task to the database testSimTask.save(); // remove reference to our simtask object testSimTask = null; // get our saved simtask object from the database by name testSimTask = SimTask.getByName("Sim Task Test 2"); // execute the task testSimTask.execute(resultsTable); // view the sim results resultsTable.viewTable(); // delete simtask from database SimTask.delete(Integer.valueOf(simTaskId)); // destroy SimTask.SIMTASK_Destroy(testSimTask); } }
```

## Provenance

Embedded pages: `SimTask.html`, `SimTask_1.html`
