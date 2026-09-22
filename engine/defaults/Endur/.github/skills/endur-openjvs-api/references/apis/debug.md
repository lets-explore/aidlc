# Debug

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Debug extends java.lang.Object`

This class provides functionality for enabling/disabling OpenLink debug types as well as changing their status and the general debug level.

## Constructors

### `Debug`

```java
public Debug()
```

No description documented.

## Methods

### `sleep`

```java
public static void sleep() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** intsleep

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Test"); Debug.sleep(); OConsole.oprint("End Test"); } }

### `sleep`

```java
public static void sleep(int len) throws OException
```

Suspends script processing for the specified number of milliseconds. For versions 5.2 and up, the time unit is milliseconds. Prior versions use seconds as the unit of time. The function behaves in a slightly different fashion on Windows and Unix. Consider the following examples: values from 1 to 1000 sleep 1 second on Unix. values from 1001 to 2000 sleep 2 seconds on Unix. values from 2001 to 3000 sleep 3 seconds on Unix. and so on... values passed to Windows sleep for exactly the number of milliseconds supplied, so... a value of 1 sleeps for 1 millisecond a value of 50 sleeps for 50 milliseconds a value of 1000 sleeps for 1000 milliseconds or 1 second. (This is the same as Windows or UNIX) a value of 1500 sleeps for 1500 milliseconds or 1.5 seconds a value of 2000 sleeps for 2000 milliseconds or 2 seconds. (This is the same as Windows or UNIX) and so on~ MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- len - (Optional, default=10) The number of milliseconds that script processing will be suspended.

**Throws**
- OException

**AvsFunction:** intsleep

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Test"); Debug.sleep(10000); OConsole.oprint("End Test"); } }

### `getDEBUG`

```java
public static int getDEBUG()
```

Retrieves the debugging level active in the SCRENG. The debugging level in the SCRENG is independent of the debugging levels active in other system modules. See debug_level_enumerations. MINIMUM_SYSTEM_VERSION: V82R1

**AvsFunction:** GET_DEBUG

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int dbg; int depid; int eid; int retval; double salary; String errlog; String err; String what; String from; String where; Table t_employees; SQLHandle ssql; dbg = Debug.getDEBUG(); if (dbg < 2){ dbg = 2; Debug.setDEBUG(DEBUG_LEVEL_ENUM.DEBUG_MEDIUM); } OConsole.oprint("Debugging is set to level" + dbg + "\n"); //intsleep(1000); // let Debug.sleep for a while. // I can't get it compiled, error message 'bad function reference' errlog = "errmsg.log"; Util.errorInitLog(errlog); // Now let's assume you have a database table EMP with columns of // // column name column type // ================================ // eid COL_TYPE_ENUM.COL_INT // ename COL_TYPE_ENUM.COL_STRING // salary COL_TYPE_ENUM.COL_DOUBLE // depid COL_TYPE_ENUM.COL_INT // t_employees = Table.tableNew(); depid = 20; what = "eid, ename, salary"; from = "EMP"; where = "depid = " + Str.intToStr(depid); DBaseTable.loadFromDbWithSQL(t_employees, what, from, where); // If any database error, you'll see on the console. t_employees.printTable(); // see table on the console. t_employees.viewTable(); // see table on window thru viewer. t_employees.setDebugOn(); // Set table debug on. salary = t_employees.getDouble(4, 10); // incorrect column number, and row number may be out of the range. // You'll see error message on the console. t_employees.setDebugOff(); // Set table debug off. Now you won't see any table error on the console. // Now you want to handle errors by yourself. But you must realize that // not all the errors can be handled in the script. t_employees.sortCol(1); eid = 20001; retval = t_employees.findInt(1, eid, SEARCH_ENUM.FIRST_IN_GROUP); if ((retval != 1) && (t_employees.isDebugOn() == 0)){ err = "data not found in the table"; Util.errorWriteString(errlog, err); //ReportError(err); // I can't get it compiled, error message 'bad function reference' ssql = DBMaint.ssqlNew(); DBMaint.displayErrorInfo(ssql, retval, err); // Do necessary cleanup. Util.exitFail(); } else { // Do something further, and cleanup. Util.exitSucceed(); } } }

### `setDEBUG`

```java
public static void setDEBUG( DEBUG_LEVEL_ENUM level) throws OException
```

Activates the specified debugging level in the SCRENG. The debugging level in the SCRENG is independent of the debugging levels active in other system modules. See debug_level_enumerations. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- level - An integer code indicating the level of debugging to be activated. See debug_level_enumerations for valid values and their definitions.

**Throws**
- OException

**AvsFunction:** SET_DEBUG

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int dbg; int depid; int eid; int retval; double salary; String errlog; String err; String what; String from; String where; Table t_employees; SQLHandle ssql; dbg = Debug.getDEBUG(); if (dbg < 2){ dbg = 2; Debug.setDEBUG(DEBUG_LEVEL_ENUM.DEBUG_MEDIUM); } OConsole.oprint("Debugging is set to level" + dbg + "\n"); //intsleep(1000); // let Debug.sleep for a while. // I can't get it compiled, error message 'bad function reference' errlog = "errmsg.log"; Util.errorInitLog(errlog); // Now let's assume you have a database table EMP with columns of // // column name column type // ================================ // eid COL_TYPE_ENUM.COL_INT // ename COL_TYPE_ENUM.COL_STRING // salary COL_TYPE_ENUM.COL_DOUBLE // depid COL_TYPE_ENUM.COL_INT // t_employees = Table.tableNew(); depid = 20; what = "eid, ename, salary"; from = "EMP"; where = "depid = " + Str.intToStr(depid); DBaseTable.loadFromDbWithSQL(t_employees, what, from, where); // If any database error, you'll see on the console. t_employees.printTable(); // see table on the console. t_employees.viewTable(); // see table on window thru viewer. t_employees.setDebugOn(); // Set table debug on. salary = t_employees.getDouble(4, 10); // incorrect column number, and row number may be out of the range. // You'll see error message on the console. t_employees.setDebugOff(); // Set table debug off. Now you won't see any table error on the console. // Now you want to handle errors by yourself. But you must realize that // not all the errors can be handled in the script. t_employees.sortCol(1); eid = 20001; retval = t_employees.findInt(1, eid, SEARCH_ENUM.FIRST_IN_GROUP); if ((retval != 1) && (t_employees.isDebugOn() == 0)){ err = "data not found in the table"; Util.errorWriteString(errlog, err); //ReportError(err); // I can't get it compiled, error message 'bad function reference' ssql = DBMaint.ssqlNew(); DBMaint.displayErrorInfo(ssql, retval, err); // Do necessary cleanup. Util.exitFail(); } else { // Do something further, and cleanup. Util.exitSucceed(); } } }

### `setLevel`

```java
public static void setLevel( DEBUG_LEVEL_ENUM level) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- level -

**Throws**
- OException

**AvsFunction:** DEBUG_SetLevel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; Debug.setLevel(DEBUG_LEVEL_ENUM.DEBUG_MEDIUM); table = Table.tableNew("Server Date Time Table"); table.addCols("S(temp)"); table.addRow(); table.viewTable(); table.destroy(); } }

### `setLevel`

```java
public static void setLevel( DEBUG_LEVEL_ENUM level, MODULE_NAME_TAG moduleNum) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- level -
- moduleNum -

**Throws**
- OException

**AvsFunction:** DEBUG_SetLevel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; Debug.setLevel(DEBUG_LEVEL_ENUM.DEBUG_MEDIUM, MODULE_NAME_TAG.CURRENT_MODULE); table = Table.tableNew("Server Date Time Table"); table.addCols("S(temp)"); table.addRow(); table.viewTable(); table.destroy(); } }

### `setLevel`

```java
public static void setLevel( DEBUG_LEVEL_ENUM level, MODULE_NAME_TAG moduleNum, java.lang.String node_name) throws OException
```

This function sets the Debug Level. It allows the user to set the Debug Level for a specified node, giving the user greater control of the messages that are logged. This function differs from the setDEBUG by allowing the Debug Level to be set on a specified module on a specified node (assuming correct username). This function is available though the Debug Settings GUI window. The function must be used in conjunction with setTypeStatus . MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- level - DEBUG_LEVEL_ENUM , Debug Level to set module to. Possible values are: 1.DEBUG_LEVEL_ENUM.DEBUG_DISABLED 2.DEBUG_LEVEL_ENUM.DEBUG_LOW 3.DEBUG_LEVEL_ENUM.DEBUG_MEDIUM 4.DEBUG_LEVEL_ENUM.DEBUG_HIGH
- moduleNum - MODULE_NAME_TAG , Module to set Debug Level on. By default, the current module ( -2 ) is set. Possible values are: 1.Current Module -2 2.All Modules -1 3.Master 0 4.Trading Manager 1 5.Market Manager 2 6.Operations Manager 3 7.Reference Manager 4 8.Credit Manager 5 9.Risk Manager 6 10.Accounting Manager 7 11.Admin Manager 8 12.Credit Engine 11 13.Risk Engine 12 14.Market Data Distributor 13 15.Market Data Updater 14 16.Automatic Notification Engine 15 17.Notes Manager 16 18.Automatic Import Facility 18 19.Asset Liability Manager 19 20.time Position Engine 20 21.Local Real-time Position Engine 21 22.Ticket Output Feed Engine 29 23.Current Interest Feed Engine 30 24.Orien Engine 1, 31 25.Orien Engine 2,32 26.Orien Engine 3,33 27.Orien Engine 4,34 28.Orien Engine 5,35 29.Orien Engine 6,36 30.Orien Engine 7,37 31.Orien Engine 8,38 32.Orien Engine 9,39 33.Orien Engine 10,40 34.Orien Server 1,41 35.Orien Server 2,42 36.Cluster Engine 1,43 37.Cluster Engine 2,44 38.Cluster Engine 3,45 39.Cluster Engine 4,46 40.Cluster Engine 5,47 41.Script Engine 1,48 42.Script Engine 2,49 43.Script Engine 3,50 44.Script Engine 4,51 45.Script Engine 5,52
- node_name - name of node to set the Debug Level on. By default, the node_name is the current node ("localhost").

**Throws**
- OException

**AvsFunction:** DEBUG_SetLevel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; Debug.setLevel(DEBUG_LEVEL_ENUM.DEBUG_MEDIUM, MODULE_NAME_TAG.CURRENT_MODULE, "localhost"); table = Table.tableNew("Server Date Time Table"); table.addCols("S(temp)"); table.addRow(); table.viewTable(); table.destroy(); } }

### `setTypeStatus`

```java
public static void setTypeStatus(int dbgType, DEBUG_STATE active) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dbgType -
- active -

**Throws**
- OException

**AvsFunction:** DEBUG_SetTypeStatus

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // set UTIL_DEBUG_TYPE.DebugType_DB to a state of DEBUG_STATE.DEBUG_ACTIVE on current module Debug.setTypeStatus(UTIL_DEBUG_TYPE.DebugType_DB.toInt(), DEBUG_STATE.DEBUG_ACTIVE); } }

### `setTypeStatus`

```java
public static void setTypeStatus(int dbgType, DEBUG_STATE active, MODULE_NAME_TAG moduleNum) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dbgType -
- active -
- moduleNum -

**Throws**
- OException

**AvsFunction:** DEBUG_SetTypeStatus

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // set UTIL_DEBUG_TYPE.DebugType_DB to a state of DEBUG_STATE.DEBUG_ACTIVE on Test Module Debug.setTypeStatus(UTIL_DEBUG_TYPE.DebugType_DB.toInt(), DEBUG_STATE.DEBUG_ACTIVE, MODULE_NAME_TAG.TEST_MODULE); } }

### `setTypeStatus`

```java
public static void setTypeStatus(int dbgType, DEBUG_STATE active, MODULE_NAME_TAG moduleNum, java.lang.String node_name) throws OException
```

This function sets the Debug State of a Debug Type for a specified module. By toggling the Debug State of Debug Types, the user will have greater control of debug messages that are logged. This function allows the user to Activate/Deactivate Debug Types for any/all modules. DEBUG_TYPE and DEBUG_STATE enumerations are exposed in olf_api_enum.h MODULE_NAME_TAG is located in proc_pub.h, but not exposed to OpenJVS. An integer value needs to be used when setting a module other than the current module. This function must be used in conjunction with setLevel . The debug level can be set in the GUI using the following procedure: Admin Manager > Security/System Administration tab > Error Log Viewer tab > DEBUG level button MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dbgType - DEBUG_TYPE , Debug Type to set state on. Set to UTIL_DEBUG_TYPE.DebugType_ALL ( 0 ) to set all Debug Types. Possible values are: UTIL_DEBUG_TYPE.DebugType_GENERAL: Miscellaneous (i.e. everything not covered by other debug types) UTIL_DEBUG_TYPE.DebugType_DB: Database error messages Rendezvous error messages OLF_DEBUG_TYPE.DebugType_TRANF: Messages related to specific transaction fields UTIL_DEBUG_TYPE.DebugType_ELOG: Messages captured in the system error log OLF_DEBUG_TYPE.DebugType_OP_SRV: Messages generated by the Operations Services module UTIL_DEBUG_TYPE.DebugType_IMP_EXP: Messages generated during the import and export of files into or out of the system OLF_DEBUG_TYPE.DebugType_SECURITY: Messages related to security privileges. OLF_DEBUG_TYPE.DebugType_TBL_PROC: Internal use only OLF_DEBUG_TYPE.DebugType_TRAN_PROC: Internal use only OLF_DEBUG_TYPE.DebugType_PRINTING: Printing services messages OLF_DEBUG_TYPE.DebugType_SIM_RST: Messages related to the generation of simulation results. OLF_DEBUG_TYPE.DebugType_STATIC_DATA: Messages related to static data, as contained in the Admin Manager. OLF_DEBUG_TYPE.DebugType_MQ: Messages related to the IBM MQSeries queue manager.
- active - DEBUG_STATE , Debug State to set Debug Type. Possible values are: DEBUG_STATE.DEBUG_INACTIVE DEBUG_STATE.DEBUG_ACTIVE
- moduleNum - MODULE_NAME_TAG , Module to set the Debug Type. By default, the current module (-2) is set. Possible values are: Current Module, -2 All Modules, -1 Master, 0 Trading Manager,1 Market Manager,2 Operations Manager,3 Reference Manager,4 Credit Manager,5 Risk Manager,6 Accounting Manager,7 Admin Manager,8 Credit Engine,11 Risk Engine,12 Market Data Distributor,13 Market Data Updater,14 Automatic Notification Engine,15 Notes Manager,16 Automatic Import Facility,18 Asset Liability Manager,19 time Position Engine,20 Local , time Position Engine,21 Ticket Output Feed Engine,29 Current Interest Feed Engine, 30 Orien Engine 1,31 Orien Engine 2,32 Orien Engine 3,33 Orien Engine 4,34 Orien Engine 5,35 Orien Engine 6,36 Orien Engine 7,37 Orien Engine 8,38 Orien Engine 9,39 Orien Engine 10,40 Orien Server 1,41 Orien Server 2,42 Cluster Engine 1,43 Cluster Engine 2,44 Cluster Engine 3,45 Cluster Engine 4,46 Cluster Engine 5,47 Script Engine 1,48 Script Engine 2,49 Script Engine 3,50 Script Engine 4,51 Script Engine 5, 52
- node_name - name of node to set the Debug Level on. By default, the node_name is the current node ("localhost").

**Throws**
- OException

**AvsFunction:** DEBUG_SetTypeStatus

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String node_name = "olfdev88"; // set UTIL_DEBUG_TYPE.DebugType_DB to a state of DEBUG_STATE.DEBUG_ACTIVE on Test Module on node olfdev88 Debug.setTypeStatus(UTIL_DEBUG_TYPE.DebugType_DB.toInt(), DEBUG_STATE.DEBUG_ACTIVE, MODULE_NAME_TAG.TEST_MODULE, node_name); } }

### `isAtLeastLow`

```java
public static boolean isAtLeastLow(int type)
```

This is a helper function that is useful for checking whether the debug level for the current process is at least low and the debug status is on for the passed in debug type. For valid debug types see the DEBUG_TYPE enumerations like UTIL_DEBUG_TYPE and OLF_DEBUG_TYPE. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- type - A valid debug type. For possible values see the DEBUG_TYPE enumerations like OLF_DEBUG_TYPE and UTIL_DEBUG_TYPE

**Returns:** true if the debug level is at least low and the debug type status is on. false otherwise

**Throws**
- OException - OException on error

**AvsFunction:** DEBUG_IsAtLeastLow

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DebugTest implements IScript { @Override public void execute(IContainerContext context) throws OException { if (Debug.isAtLeastLow(UTIL_DEBUG_TYPE.DebugType_GENERAL.toInt())) { OConsole.oprint("Loading data from the databse\n"); } Table tbl = Table.tableNew(); DBase.runSqlFillTable("select * from states", tbl); if (Debug.isAtLeastLow(UTIL_DEBUG_TYPE.DebugType_GENERAL.toInt())) { OConsole.oprint("Data was Loaded Succefully\n"); } } }

### `isAtLeastMedium`

```java
public static boolean isAtLeastMedium(int type)
```

This is a helper function that is useful for checking whether the debug level for the current process is at least medium and the debug status is on for the passed in debug type. For valid debug types see the DEBUG_TYPE enumerations like UTIL_DEBUG_TYPE and OLF_DEBUG_TYPE. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- type - A valid debug type. For possible values see the DEBUG_TYPE enumerations like OLF_DEBUG_TYPE and UTIL_DEBUG_TYPE

**Returns:** true if the debug level is at least medium and the debug type status is on. false otherwise

**Throws**
- OException - OException on error

**AvsFunction:** DEBUG_IsAtLeastMedium

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DebugTest implements IScript { @Override public void execute(IContainerContext context) throws OException { if (Debug.isAtLeastMedium(UTIL_DEBUG_TYPE.DebugType_GENERAL.toInt())) { OConsole.oprint("Loading data from the databse\n"); } Table tbl = Table.tableNew(); DBase.runSqlFillTable("select * from states", tbl); if (Debug.isAtLeastMedium(UTIL_DEBUG_TYPE.DebugType_GENERAL.toInt())) { OConsole.oprint("Data was Loaded Succefully\n"); } } }

### `isAtLeastHigh`

```java
public static boolean isAtLeastHigh(int type)
```

This is a helper function that is useful for checking whether the debug level for the current process is at least high and the debug status is on for the passed in debug type. For valid debug types see the DEBUG_TYPE enumerations like UTIL_DEBUG_TYPE and OLF_DEBUG_TYPE. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- type - A valid debug type. For possible values see the DEBUG_TYPE enumerations like OLF_DEBUG_TYPE and UTIL_DEBUG_TYPE

**Returns:** true if the debug level is at least high and the debug type status is on. false otherwise

**Throws**
- OException - OException on error

**AvsFunction:** DEBUG_IsAtLeastHigh

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DebugTest implements IScript { @Override public void execute(IContainerContext context) throws OException { if (Debug.isAtLeastHigh(UTIL_DEBUG_TYPE.DebugType_GENERAL.toInt())) { OConsole.oprint("Loading data from the databse\n"); } Table tbl = Table.tableNew(); DBase.runSqlFillTable("select * from states", tbl); if (Debug.isAtLeastHigh(UTIL_DEBUG_TYPE.DebugType_GENERAL.toInt())) { OConsole.oprint("Data was Loaded Succefully\n"); } } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Test"); Debug.sleep(); OConsole.oprint("End Test"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Test"); Debug.sleep(10000); OConsole.oprint("End Test"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int dbg; int depid; int eid; int retval; double salary; String errlog; String err; String what; String from; String where; Table t_employees; SQLHandle ssql; dbg = Debug.getDEBUG(); if (dbg < 2){ dbg = 2; Debug.setDEBUG(DEBUG_LEVEL_ENUM.DEBUG_MEDIUM); } OConsole.oprint("Debugging is set to level" + dbg + "\n"); //intsleep(1000); // let Debug.sleep for a while. // I can't get it compiled, error message 'bad function reference' errlog = "errmsg.log"; Util.errorInitLog(errlog); // Now let's assume you have a database table EMP with columns of // // column name column type // ================================ // eid COL_TYPE_ENUM.COL_INT // ename COL_TYPE_ENUM.COL_STRING // salary COL_TYPE_ENUM.COL_DOUBLE // depid COL_TYPE_ENUM.COL_INT // t_employees = Table.tableNew(); depid = 20; what = "eid, ename, salary"; from = "EMP"; where = "depid = " + Str.intToStr(depid); DBaseTable.loadFromDbWithSQL(t_employees, what, from, where); // If any database error, you'll see on the console. t_employees.printTable(); // see table on the console. t_employees.viewTable(); // see table on window thru viewer. t_employees.setDebugOn(); // Set table debug on. salary = t_employees.getDouble(4, 10); // incorrect column number, and row number may be out of the range. // You'll see error message on the console. t_employees.setDebugOff(); // Set table debug off. Now you won't see any table error on the console. // Now you want to handle errors by yourself. But you must realize that // not all the errors can be handled in the script. t_employees.sortCol(1); eid = 20001; retval = t_employees.findInt(1, eid, SEARCH_ENUM.FIRST_IN_GROUP); if ((retval != 1) && (t_employees.isDebugOn() == 0)){ err = "data not found in the table"; Util.errorWriteString(errlog, err); //ReportError(err); // I can't get it compiled, error message 'bad function reference' ssql = DBMaint.ssqlNew(); DBMaint.displayErrorInfo(ssql, retval, err); // Do necessary cleanup. Util.exitFail(); } else { // Do something further, and cleanup. Util.exitSucceed(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; Debug.setLevel(DEBUG_LEVEL_ENUM.DEBUG_MEDIUM); table = Table.tableNew("Server Date Time Table"); table.addCols("S(temp)"); table.addRow(); table.viewTable(); table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; Debug.setLevel(DEBUG_LEVEL_ENUM.DEBUG_MEDIUM, MODULE_NAME_TAG.CURRENT_MODULE); table = Table.tableNew("Server Date Time Table"); table.addCols("S(temp)"); table.addRow(); table.viewTable(); table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; Debug.setLevel(DEBUG_LEVEL_ENUM.DEBUG_MEDIUM, MODULE_NAME_TAG.CURRENT_MODULE, "localhost"); table = Table.tableNew("Server Date Time Table"); table.addCols("S(temp)"); table.addRow(); table.viewTable(); table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // set UTIL_DEBUG_TYPE.DebugType_DB to a state of DEBUG_STATE.DEBUG_ACTIVE on current module Debug.setTypeStatus(UTIL_DEBUG_TYPE.DebugType_DB.toInt(), DEBUG_STATE.DEBUG_ACTIVE); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // set UTIL_DEBUG_TYPE.DebugType_DB to a state of DEBUG_STATE.DEBUG_ACTIVE on Test Module Debug.setTypeStatus(UTIL_DEBUG_TYPE.DebugType_DB.toInt(), DEBUG_STATE.DEBUG_ACTIVE, MODULE_NAME_TAG.TEST_MODULE); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String node_name = "olfdev88"; // set UTIL_DEBUG_TYPE.DebugType_DB to a state of DEBUG_STATE.DEBUG_ACTIVE on Test Module on node olfdev88 Debug.setTypeStatus(UTIL_DEBUG_TYPE.DebugType_DB.toInt(), DEBUG_STATE.DEBUG_ACTIVE, MODULE_NAME_TAG.TEST_MODULE, node_name); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DebugTest implements IScript { @Override public void execute(IContainerContext context) throws OException { if (Debug.isAtLeastLow(UTIL_DEBUG_TYPE.DebugType_GENERAL.toInt())) { OConsole.oprint("Loading data from the databse\n"); } Table tbl = Table.tableNew(); DBase.runSqlFillTable("select * from states", tbl); if (Debug.isAtLeastLow(UTIL_DEBUG_TYPE.DebugType_GENERAL.toInt())) { OConsole.oprint("Data was Loaded Succefully\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DebugTest implements IScript { @Override public void execute(IContainerContext context) throws OException { if (Debug.isAtLeastMedium(UTIL_DEBUG_TYPE.DebugType_GENERAL.toInt())) { OConsole.oprint("Loading data from the databse\n"); } Table tbl = Table.tableNew(); DBase.runSqlFillTable("select * from states", tbl); if (Debug.isAtLeastMedium(UTIL_DEBUG_TYPE.DebugType_GENERAL.toInt())) { OConsole.oprint("Data was Loaded Succefully\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DebugTest implements IScript { @Override public void execute(IContainerContext context) throws OException { if (Debug.isAtLeastHigh(UTIL_DEBUG_TYPE.DebugType_GENERAL.toInt())) { OConsole.oprint("Loading data from the databse\n"); } Table tbl = Table.tableNew(); DBase.runSqlFillTable("select * from states", tbl); if (Debug.isAtLeastHigh(UTIL_DEBUG_TYPE.DebugType_GENERAL.toInt())) { OConsole.oprint("Data was Loaded Succefully\n"); } } }
```

## Provenance

Embedded pages: `Debug.html`, `Debug_1.html`
