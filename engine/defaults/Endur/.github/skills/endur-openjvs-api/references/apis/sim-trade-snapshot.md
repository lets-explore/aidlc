# SimTradeSnapshot

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class SimTradeSnapshot extends java.lang.Object`

This class provides functionality to retrieve information about simulation trade snapshots.

## Constructors

### `SimTradeSnapshot`

```java
public SimTradeSnapshot()
```

No description documented.

## Methods

### `getDefIdFromName`

```java
public static int getDefIdFromName(java.lang.String simTradeSnapShotDefName) throws OException
```

Use this function to get the unique sim trade snapshot def id given the corresponding name. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- simTradeSnapShotDefName - The Name of the Simulation Trade Snapshot Definition.

**Returns:** On sucess, this function returns the sim trade snapshot def id. On failure, this function throws an OException.

**Throws**
- OException - This function throws an OException when no name is found for the passed sim trade snapshot def id.

**AvsFunction:** SCRIPT_SimTSDef_GetSimTradeSnapshotDefIdFromName

**Example:** package com.customer.simtask_trades; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimTask_TradesScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. A Saved Trade Query of group type "Transaction Query Transaction" with the name "TradeSourceQuery". // 2. A Saved Simulation Trade Snapshot Definition with the name "EOD Power QA". // 3. Saved Simulation Trade Snapshots with the reference name "EOD Power QA" and "EOD Findur QA". // Both of these saved snapshots should have a type of EOD and have a date of 1-5-2004. // 4. A Saved Ad-Hoc Simulation Trade Snapshot with the name "Ad-Hoc 1". // Be sure to save this plugin to the database as type "Sim Task - Trade Input". public void execute(IContainerContext context) throws OException { int retval; int tranNum; int queryTableNumRows; int simTradeSnapshotDefId; int simTradeSnapshotId; int jd; int type; int row; Transaction tran = null; Table tradeSnapshotTypeTable = null; Table tradeSnapshotDetailsTable = null; Table tradeSnapshotDefTable = null; Table tradeSnapshotTable = null; Table returnTable = context.getReturnTable(); Table queryTable = Table.tableNew("query_results"); // this will run a saved query, and return the results in a table retval = Query.executeDirect("TradeSourceQuery", null, queryTable, "ab_tran.tran_num", null, null); queryTableNumRows = queryTable.getNumRows(); returnTable.addNumRows(queryTableNumRows); for(int i = 1; i <= queryTableNumRows; i++) { // get the tran num from query tranNum = queryTable.getInt(1, i); // get the transaction tran = Transaction.retrieve(tranNum); // put the tran in the return table returnTable.setTran("tran", i, tran); } // get EOD type tradeSnapshotTypeTable = Table.tableNew("trade_snapshot_type"); Ref.loadFromRef(tradeSnapshotTypeTable, SHM_USR_TABLES_ENUM.TRADE_SNAPSHOT_TYPE_TABLE); row = tradeSnapshotTypeTable.unsortedFindString(2, "EOD", SEARCH_CASE_ENUM.CASE_SENSITIVE); type = tradeSnapshotTypeTable.getInt(1, row); // get jd jd = ODateTime.strDateTimeToDate("05-Jan-2004"); // Get The "EOD Power QA" Snapshot Details tradeSnapshotDetailsTable = Table.tableNew("trade_snapshot_details"); simTradeSnapshotDefId = SimTradeSnapshot.getDefIdFromName("EOD Power QA"); simTradeSnapshotId = SimTradeSnapshot.getId(simTradeSnapshotDefId, type, jd); SimTradeSnapshot.returnDetails(simTradeSnapshotId, 1, tradeSnapshotDetailsTable); // append the trans in the snapshot to the return table tradeSnapshotDetailsTable.copyColAppend("tran", returnTable, "tran"); // Get The "Ad-Hoc" Snapshot Details simTradeSnapshotId = SimTradeSnapshot.getIdAdHoc(type, "Ad-Hoc 1"); SimTradeSnapshot.returnDetails(simTradeSnapshotId, 1, tradeSnapshotDetailsTable); // append the trans in the snapshot to the return table tradeSnapshotDetailsTable.copyColAppend("tran", returnTable, "tran"); // Get the "EOD Findur QA" Snapshot Details (second method) tradeSnapshotDefTable = Table.tableNew("trade_snapshot_def"); tradeSnapshotTable = Table.tableNew("trade_snapshot"); SimTradeSnapshot.getDefTbl(tradeSnapshotDefTable); row = tradeSnapshotDefTable.unsortedFindString("snapshot_name", "EOD Findur QA", SEARCH_CASE_ENUM.CASE_SENSITIVE); // find row with def id simTradeSnapshotDefId = tradeSnapshotDefTable.getInt("snapshot_def_id", row); // get def id SimTradeSnapshot.getTbl(tradeSnapshotTable); row = tradeSnapshotTable.unsortedFindInt("snapshot_def_id", simTradeSnapshotDefId); // find row with id simTradeSnapshotId = tradeSnapshotTable.getInt("snapshot_header_id", row); // get id SimTradeSnapshot.returnDetails(simTradeSnapshotId, 1, tradeSnapshotDetailsTable); // append the trans in the snapshot to the return table tradeSnapshotDetailsTable.copyColAppend("tran", returnTable, "tran"); } }

### `getDefTbl`

```java
public static int getDefTbl( Table simTradeSnapshotDefTbl) throws OException
```

This function returns a table with the saved sim trade snapshot definitions. The returned table contains 2 columns of information, snapshot_def_id and snapshot_name. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- simTradeSnapshotDefTbl - Simulation Trade Snapshot Definition Table

**Returns:** On sucess, this function returns OLF_RETURN_SUCCEED. On failure, this function throws an OException.

**Throws**
- OException - This function throws an OException when an invalid simTradeSnapshotDefTbl is passed in.

**AvsFunction:** SCRIPT_SimTSDef_GetSimTradeSnapshotDefTbl

**Example:** package com.customer.simtask_trades; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimTask_TradesScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. A Saved Trade Query of group type "Transaction Query Transaction" with the name "TradeSourceQuery". // 2. A Saved Simulation Trade Snapshot Definition with the name "EOD Power QA". // 3. Saved Simulation Trade Snapshots with the reference name "EOD Power QA" and "EOD Findur QA". // Both of these saved snapshots should have a type of EOD and have a date of 1-5-2004. // 4. A Saved Ad-Hoc Simulation Trade Snapshot with the name "Ad-Hoc 1". // Be sure to save this plugin to the database as type "Sim Task - Trade Input". public void execute(IContainerContext context) throws OException { int retval; int tranNum; int queryTableNumRows; int simTradeSnapshotDefId; int simTradeSnapshotId; int jd; int type; int row; Transaction tran = null; Table tradeSnapshotTypeTable = null; Table tradeSnapshotDetailsTable = null; Table tradeSnapshotDefTable = null; Table tradeSnapshotTable = null; Table returnTable = context.getReturnTable(); Table queryTable = Table.tableNew("query_results"); // this will run a saved query, and return the results in a table retval = Query.executeDirect("TradeSourceQuery", null, queryTable, "ab_tran.tran_num", null, null); queryTableNumRows = queryTable.getNumRows(); returnTable.addNumRows(queryTableNumRows); for(int i = 1; i <= queryTableNumRows; i++) { // get the tran num from query tranNum = queryTable.getInt(1, i); // get the transaction tran = Transaction.retrieve(tranNum); // put the tran in the return table returnTable.setTran("tran", i, tran); } // get EOD type tradeSnapshotTypeTable = Table.tableNew("trade_snapshot_type"); Ref.loadFromRef(tradeSnapshotTypeTable, SHM_USR_TABLES_ENUM.TRADE_SNAPSHOT_TYPE_TABLE); row = tradeSnapshotTypeTable.unsortedFindString(2, "EOD", SEARCH_CASE_ENUM.CASE_SENSITIVE); type = tradeSnapshotTypeTable.getInt(1, row); // get jd jd = ODateTime.strDateTimeToDate("05-Jan-2004"); // Get The "EOD Power QA" Snapshot Details tradeSnapshotDetailsTable = Table.tableNew("trade_snapshot_details"); simTradeSnapshotDefId = SimTradeSnapshot.getDefIdFromName("EOD Power QA"); simTradeSnapshotId = SimTradeSnapshot.getId(simTradeSnapshotDefId, type, jd); SimTradeSnapshot.returnDetails(simTradeSnapshotId, 1, tradeSnapshotDetailsTable); // append the trans in the snapshot to the return table tradeSnapshotDetailsTable.copyColAppend("tran", returnTable, "tran"); // Get The "Ad-Hoc" Snapshot Details simTradeSnapshotId = SimTradeSnapshot.getIdAdHoc(type, "Ad-Hoc 1"); SimTradeSnapshot.returnDetails(simTradeSnapshotId, 1, tradeSnapshotDetailsTable); // append the trans in the snapshot to the return table tradeSnapshotDetailsTable.copyColAppend("tran", returnTable, "tran"); // Get the "EOD Findur QA" Snapshot Details (second method) tradeSnapshotDefTable = Table.tableNew("trade_snapshot_def"); tradeSnapshotTable = Table.tableNew("trade_snapshot"); SimTradeSnapshot.getDefTbl(tradeSnapshotDefTable); row = tradeSnapshotDefTable.unsortedFindString("snapshot_name", "EOD Findur QA", SEARCH_CASE_ENUM.CASE_SENSITIVE); // find row with def id simTradeSnapshotDefId = tradeSnapshotDefTable.getInt("snapshot_def_id", row); // get def id SimTradeSnapshot.getTbl(tradeSnapshotTable); row = tradeSnapshotTable.unsortedFindInt("snapshot_def_id", simTradeSnapshotDefId); // find row with id simTradeSnapshotId = tradeSnapshotTable.getInt("snapshot_header_id", row); // get id SimTradeSnapshot.returnDetails(simTradeSnapshotId, 1, tradeSnapshotDetailsTable); // append the trans in the snapshot to the return table tradeSnapshotDetailsTable.copyColAppend("tran", returnTable, "tran"); } }

### `getTbl`

```java
public static int getTbl( Table simTradeSnapshotTbl) throws OException
```

This function returns a table with the saved sim trade snapshot. The returned table contains 5 columns of information, snapshot_def_id, snapshot_header_id, snapshot_ref_name, snapshot_type, and snapshot_date. If a snapshot is ad-hoc, then its type is -1. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- simTradeSnapshotTbl - Simulation Trade Snapshot Table

**Returns:** On sucess, this function returns OLF_RETURN_SUCCEED. On failure, this function throws an OException.

**Throws**
- OException - This function throws an OException when an invalid simTradeSnapshotTbl is passed in.

**AvsFunction:** SCRIPT_SimTS_GetSimTradeSnapshotTbl

**Example:** package com.customer.simtask_trades; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimTask_TradesScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. A Saved Trade Query of group type "Transaction Query Transaction" with the name "TradeSourceQuery". // 2. A Saved Simulation Trade Snapshot Definition with the name "EOD Power QA". // 3. Saved Simulation Trade Snapshots with the reference name "EOD Power QA" and "EOD Findur QA". // Both of these saved snapshots should have a type of EOD and have a date of 1-5-2004. // 4. A Saved Ad-Hoc Simulation Trade Snapshot with the name "Ad-Hoc 1". // Be sure to save this plugin to the database as type "Sim Task - Trade Input". public void execute(IContainerContext context) throws OException { int retval; int tranNum; int queryTableNumRows; int simTradeSnapshotDefId; int simTradeSnapshotId; int jd; int type; int row; Transaction tran = null; Table tradeSnapshotTypeTable = null; Table tradeSnapshotDetailsTable = null; Table tradeSnapshotDefTable = null; Table tradeSnapshotTable = null; Table returnTable = context.getReturnTable(); Table queryTable = Table.tableNew("query_results"); // this will run a saved query, and return the results in a table retval = Query.executeDirect("TradeSourceQuery", null, queryTable, "ab_tran.tran_num", null, null); queryTableNumRows = queryTable.getNumRows(); returnTable.addNumRows(queryTableNumRows); for(int i = 1; i <= queryTableNumRows; i++) { // get the tran num from query tranNum = queryTable.getInt(1, i); // get the transaction tran = Transaction.retrieve(tranNum); // put the tran in the return table returnTable.setTran("tran", i, tran); } // get EOD type tradeSnapshotTypeTable = Table.tableNew("trade_snapshot_type"); Ref.loadFromRef(tradeSnapshotTypeTable, SHM_USR_TABLES_ENUM.TRADE_SNAPSHOT_TYPE_TABLE); row = tradeSnapshotTypeTable.unsortedFindString(2, "EOD", SEARCH_CASE_ENUM.CASE_SENSITIVE); type = tradeSnapshotTypeTable.getInt(1, row); // get jd jd = ODateTime.strDateTimeToDate("05-Jan-2004"); // Get The "EOD Power QA" Snapshot Details tradeSnapshotDetailsTable = Table.tableNew("trade_snapshot_details"); simTradeSnapshotDefId = SimTradeSnapshot.getDefIdFromName("EOD Power QA"); simTradeSnapshotId = SimTradeSnapshot.getId(simTradeSnapshotDefId, type, jd); SimTradeSnapshot.returnDetails(simTradeSnapshotId, 1, tradeSnapshotDetailsTable); // append the trans in the snapshot to the return table tradeSnapshotDetailsTable.copyColAppend("tran", returnTable, "tran"); // Get The "Ad-Hoc" Snapshot Details simTradeSnapshotId = SimTradeSnapshot.getIdAdHoc(type, "Ad-Hoc 1"); SimTradeSnapshot.returnDetails(simTradeSnapshotId, 1, tradeSnapshotDetailsTable); // append the trans in the snapshot to the return table tradeSnapshotDetailsTable.copyColAppend("tran", returnTable, "tran"); // Get the "EOD Findur QA" Snapshot Details (second method) tradeSnapshotDefTable = Table.tableNew("trade_snapshot_def"); tradeSnapshotTable = Table.tableNew("trade_snapshot"); SimTradeSnapshot.getDefTbl(tradeSnapshotDefTable); row = tradeSnapshotDefTable.unsortedFindString("snapshot_name", "EOD Findur QA", SEARCH_CASE_ENUM.CASE_SENSITIVE); // find row with def id simTradeSnapshotDefId = tradeSnapshotDefTable.getInt("snapshot_def_id", row); // get def id SimTradeSnapshot.getTbl(tradeSnapshotTable); row = tradeSnapshotTable.unsortedFindInt("snapshot_def_id", simTradeSnapshotDefId); // find row with id simTradeSnapshotId = tradeSnapshotTable.getInt("snapshot_header_id", row); // get id SimTradeSnapshot.returnDetails(simTradeSnapshotId, 1, tradeSnapshotDetailsTable); // append the trans in the snapshot to the return table tradeSnapshotDetailsTable.copyColAppend("tran", returnTable, "tran"); } }

### `getId`

```java
public static int getId(int simSnapshotDefId, int type, int jd) throws OException
```

Use this method to get the unique sim trade snapshot id. You must supply the simulation trade snapshot def id, the type and the julian date. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- simSnapshotDefId - Simulation Trade Snapshot Definition Id
- type - Simulation Trade Snapshot Type.
- jd - Simulation Trade Snapshot Julian Date.

**Returns:** On sucess, this function returns the sim trade snapshot id. On failure, this function throws an OException.

**Throws**
- OException - This function throws an OException when a sim trade snapshot id could not be found with the given parameters.

**AvsFunction:** SCRIPT_SimTS_GetSimTradeSnapshotId

**Example:** package com.customer.simtask_trades; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimTask_TradesScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. A Saved Trade Query of group type "Transaction Query Transaction" with the name "TradeSourceQuery". // 2. A Saved Simulation Trade Snapshot Definition with the name "EOD Power QA". // 3. Saved Simulation Trade Snapshots with the reference name "EOD Power QA" and "EOD Findur QA". // Both of these saved snapshots should have a type of EOD and have a date of 1-5-2004. // 4. A Saved Ad-Hoc Simulation Trade Snapshot with the name "Ad-Hoc 1". // Be sure to save this plugin to the database as type "Sim Task - Trade Input". public void execute(IContainerContext context) throws OException { int retval; int tranNum; int queryTableNumRows; int simTradeSnapshotDefId; int simTradeSnapshotId; int jd; int type; int row; Transaction tran = null; Table tradeSnapshotTypeTable = null; Table tradeSnapshotDetailsTable = null; Table tradeSnapshotDefTable = null; Table tradeSnapshotTable = null; Table returnTable = context.getReturnTable(); Table queryTable = Table.tableNew("query_results"); // this will run a saved query, and return the results in a table retval = Query.executeDirect("TradeSourceQuery", null, queryTable, "ab_tran.tran_num", null, null); queryTableNumRows = queryTable.getNumRows(); returnTable.addNumRows(queryTableNumRows); for(int i = 1; i <= queryTableNumRows; i++) { // get the tran num from query tranNum = queryTable.getInt(1, i); // get the transaction tran = Transaction.retrieve(tranNum); // put the tran in the return table returnTable.setTran("tran", i, tran); } // get EOD type tradeSnapshotTypeTable = Table.tableNew("trade_snapshot_type"); Ref.loadFromRef(tradeSnapshotTypeTable, SHM_USR_TABLES_ENUM.TRADE_SNAPSHOT_TYPE_TABLE); row = tradeSnapshotTypeTable.unsortedFindString(2, "EOD", SEARCH_CASE_ENUM.CASE_SENSITIVE); type = tradeSnapshotTypeTable.getInt(1, row); // get jd jd = ODateTime.strDateTimeToDate("05-Jan-2004"); // Get The "EOD Power QA" Snapshot Details tradeSnapshotDetailsTable = Table.tableNew("trade_snapshot_details"); simTradeSnapshotDefId = SimTradeSnapshot.getDefIdFromName("EOD Power QA"); simTradeSnapshotId = SimTradeSnapshot.getId(simTradeSnapshotDefId, type, jd); SimTradeSnapshot.returnDetails(simTradeSnapshotId, 1, tradeSnapshotDetailsTable); // append the trans in the snapshot to the return table tradeSnapshotDetailsTable.copyColAppend("tran", returnTable, "tran"); // Get The "Ad-Hoc" Snapshot Details simTradeSnapshotId = SimTradeSnapshot.getIdAdHoc(type, "Ad-Hoc 1"); SimTradeSnapshot.returnDetails(simTradeSnapshotId, 1, tradeSnapshotDetailsTable); // append the trans in the snapshot to the return table tradeSnapshotDetailsTable.copyColAppend("tran", returnTable, "tran"); // Get the "EOD Findur QA" Snapshot Details (second method) tradeSnapshotDefTable = Table.tableNew("trade_snapshot_def"); tradeSnapshotTable = Table.tableNew("trade_snapshot"); SimTradeSnapshot.getDefTbl(tradeSnapshotDefTable); row = tradeSnapshotDefTable.unsortedFindString("snapshot_name", "EOD Findur QA", SEARCH_CASE_ENUM.CASE_SENSITIVE); // find row with def id simTradeSnapshotDefId = tradeSnapshotDefTable.getInt("snapshot_def_id", row); // get def id SimTradeSnapshot.getTbl(tradeSnapshotTable); row = tradeSnapshotTable.unsortedFindInt("snapshot_def_id", simTradeSnapshotDefId); // find row with id simTradeSnapshotId = tradeSnapshotTable.getInt("snapshot_header_id", row); // get id SimTradeSnapshot.returnDetails(simTradeSnapshotId, 1, tradeSnapshotDetailsTable); // append the trans in the snapshot to the return table tradeSnapshotDetailsTable.copyColAppend("tran", returnTable, "tran"); } }

### `getIdAdHoc`

```java
public static int getIdAdHoc(int type, java.lang.String refName) throws OException
```

Use this method to get the unique sim trade snapshot id of ad-hoc snapshots. You must supply the type and the reference name. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- type - Simulation Trade Snapshot Type.
- refName - Simulation Trade Snapshot Reference Name.

**Returns:** On sucess, this function returns the sim trade snapshot id. On failure, this function throws an OException.

**Throws**
- OException - This function throws an OException when a sim trade snapshot id could not be found with the given parameters.

**AvsFunction:** SCRIPT_SimTS_GetSimTradeSnapshotIdAdHoc

**Example:** package com.customer.simtask_trades; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimTask_TradesScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. A Saved Trade Query of group type "Transaction Query Transaction" with the name "TradeSourceQuery". // 2. A Saved Simulation Trade Snapshot Definition with the name "EOD Power QA". // 3. Saved Simulation Trade Snapshots with the reference name "EOD Power QA" and "EOD Findur QA". // Both of these saved snapshots should have a type of EOD and have a date of 1-5-2004. // 4. A Saved Ad-Hoc Simulation Trade Snapshot with the name "Ad-Hoc 1". // Be sure to save this plugin to the database as type "Sim Task - Trade Input". public void execute(IContainerContext context) throws OException { int retval; int tranNum; int queryTableNumRows; int simTradeSnapshotDefId; int simTradeSnapshotId; int jd; int type; int row; Transaction tran = null; Table tradeSnapshotTypeTable = null; Table tradeSnapshotDetailsTable = null; Table tradeSnapshotDefTable = null; Table tradeSnapshotTable = null; Table returnTable = context.getReturnTable(); Table queryTable = Table.tableNew("query_results"); // this will run a saved query, and return the results in a table retval = Query.executeDirect("TradeSourceQuery", null, queryTable, "ab_tran.tran_num", null, null); queryTableNumRows = queryTable.getNumRows(); returnTable.addNumRows(queryTableNumRows); for(int i = 1; i <= queryTableNumRows; i++) { // get the tran num from query tranNum = queryTable.getInt(1, i); // get the transaction tran = Transaction.retrieve(tranNum); // put the tran in the return table returnTable.setTran("tran", i, tran); } // get EOD type tradeSnapshotTypeTable = Table.tableNew("trade_snapshot_type"); Ref.loadFromRef(tradeSnapshotTypeTable, SHM_USR_TABLES_ENUM.TRADE_SNAPSHOT_TYPE_TABLE); row = tradeSnapshotTypeTable.unsortedFindString(2, "EOD", SEARCH_CASE_ENUM.CASE_SENSITIVE); type = tradeSnapshotTypeTable.getInt(1, row); // get jd jd = ODateTime.strDateTimeToDate("05-Jan-2004"); // Get The "EOD Power QA" Snapshot Details tradeSnapshotDetailsTable = Table.tableNew("trade_snapshot_details"); simTradeSnapshotDefId = SimTradeSnapshot.getDefIdFromName("EOD Power QA"); simTradeSnapshotId = SimTradeSnapshot.getId(simTradeSnapshotDefId, type, jd); SimTradeSnapshot.returnDetails(simTradeSnapshotId, 1, tradeSnapshotDetailsTable); // append the trans in the snapshot to the return table tradeSnapshotDetailsTable.copyColAppend("tran", returnTable, "tran"); // Get The "Ad-Hoc" Snapshot Details simTradeSnapshotId = SimTradeSnapshot.getIdAdHoc(type, "Ad-Hoc 1"); SimTradeSnapshot.returnDetails(simTradeSnapshotId, 1, tradeSnapshotDetailsTable); // append the trans in the snapshot to the return table tradeSnapshotDetailsTable.copyColAppend("tran", returnTable, "tran"); // Get the "EOD Findur QA" Snapshot Details (second method) tradeSnapshotDefTable = Table.tableNew("trade_snapshot_def"); tradeSnapshotTable = Table.tableNew("trade_snapshot"); SimTradeSnapshot.getDefTbl(tradeSnapshotDefTable); row = tradeSnapshotDefTable.unsortedFindString("snapshot_name", "EOD Findur QA", SEARCH_CASE_ENUM.CASE_SENSITIVE); // find row with def id simTradeSnapshotDefId = tradeSnapshotDefTable.getInt("snapshot_def_id", row); // get def id SimTradeSnapshot.getTbl(tradeSnapshotTable); row = tradeSnapshotTable.unsortedFindInt("snapshot_def_id", simTradeSnapshotDefId); // find row with id simTradeSnapshotId = tradeSnapshotTable.getInt("snapshot_header_id", row); // get id SimTradeSnapshot.returnDetails(simTradeSnapshotId, 1, tradeSnapshotDetailsTable); // append the trans in the snapshot to the return table tradeSnapshotDetailsTable.copyColAppend("tran", returnTable, "tran"); } }

### `getIdAdHoc`

```java
public static int getIdAdHoc(int type, java.lang.String refName, int snapshotDate) throws OException
```

Use this method to get the unique sim trade snapshot id of ad-hoc snapshots. You must supply the type, reference name, and julian date. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- type - Id of the Simulation Trade Snapshot Type. Users can Add custom Snapshot Types from the Snapshot Static Data Screen.
- refName - Simulation Trade Snapshot Reference Name.
- snapshotDate - The date of the Ad-Hoc Simulation Trade Snapshot.

**Returns:** On sucess, this function returns the sim trade snapshot id. On failure, this function throws an OException.

**Throws**
- OException - This function throws an OException when a sim trade snapshot id could not be found with the given parameters.

**AvsFunction:** SCRIPT_SimTS_GetSimTradeSnapshotIdAdHocWithDate

**Example:** package com.customer.simtask_trades; import com.olf.openjvs.*; public class testSimTradeSnapshotJVSScript implements IScript { public void execute(IContainerContext context) throws OException { int snapshotType = 2; //intra day int simTradeSnapshotId1 = SimTradeSnapshot.createEmptyAdHoc("test adhoc", snapshotType); int simTradeSnapshotId2 = SimTradeSnapshot.createEmptyAdHoc("test adhoc", snapshotType, OCalendar.today()+1); if (SimTradeSnapshot.getIdAdHoc(snapshotType, "test adhoc", OCalendar.today()) == simTradeSnapshotId1) { SimTradeSnapshot.delete(simTradeSnapshotId1); OConsole.print("found the correct snapshot"); } if (SimTradeSnapshot.getIdAdHoc(snapshotType, "test adhoc", OCalendar.today()+1) == simTradeSnapshotId2) { SimTradeSnapshot.delete(simTradeSnapshotId2); OConsole.print("found the correct snapshot"); } } }

### `returnDetails`

```java
public static int returnDetails(int simSnapshotId, int retrieveTranRecs, Table simTradeSnapShotDetailsTbl) throws OException
```

Use this method to get the details of the simulation trade snapshot id that is supplied. This function populates the simTradeSnapShotDetailsTbl with 5 columns of information, tran_id, tran_version, user_id, version_num, and last_update. If the retrieveTranRecs parameter of this function is set to true, then an addition column called tran is added to the table. This column contains the packed tran for the row. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- simSnapshotId - Simulation Trade Snapshot ID.
- retrieveTranRecs - Retrive Transaction Records Flag.
- simTradeSnapShotDetailsTbl - Simulation Trade Snapshot Details Table.

**Returns:** On sucess, this function returns OLF_RETURN_SUCCEED. On failure, this function throws an OException.

**Throws**
- OException - This function throws an OException under the following conditions: 1. When an invalid sim trade snapshot id is passed in. 2. When an invalid sim trade snapshot details table is passed in. 3. If a transaction could not be retrieved when the retrieveTranRecs flag is set to true.

**AvsFunction:** SCRIPT_SimTS_ReturnSnapshotDetails

**Example:** package com.customer.simtask_trades; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimTask_TradesScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. A Saved Trade Query of group type "Transaction Query Transaction" with the name "TradeSourceQuery". // 2. A Saved Simulation Trade Snapshot Definition with the name "EOD Power QA". // 3. Saved Simulation Trade Snapshots with the reference name "EOD Power QA" and "EOD Findur QA". // Both of these saved snapshots should have a type of EOD and have a date of 1-5-2004. // 4. A Saved Ad-Hoc Simulation Trade Snapshot with the name "Ad-Hoc 1". // Be sure to save this plugin to the database as type "Sim Task - Trade Input". public void execute(IContainerContext context) throws OException { int retval; int tranNum; int queryTableNumRows; int simTradeSnapshotDefId; int simTradeSnapshotId; int jd; int type; int row; Transaction tran = null; Table tradeSnapshotTypeTable = null; Table tradeSnapshotDetailsTable = null; Table tradeSnapshotDefTable = null; Table tradeSnapshotTable = null; Table returnTable = context.getReturnTable(); Table queryTable = Table.tableNew("query_results"); // this will run a saved query, and return the results in a table retval = Query.executeDirect("TradeSourceQuery", null, queryTable, "ab_tran.tran_num", null, null); queryTableNumRows = queryTable.getNumRows(); returnTable.addNumRows(queryTableNumRows); for(int i = 1; i <= queryTableNumRows; i++) { // get the tran num from query tranNum = queryTable.getInt(1, i); // get the transaction tran = Transaction.retrieve(tranNum); // put the tran in the return table returnTable.setTran("tran", i, tran); } // get EOD type tradeSnapshotTypeTable = Table.tableNew("trade_snapshot_type"); Ref.loadFromRef(tradeSnapshotTypeTable, SHM_USR_TABLES_ENUM.TRADE_SNAPSHOT_TYPE_TABLE); row = tradeSnapshotTypeTable.unsortedFindString(2, "EOD", SEARCH_CASE_ENUM.CASE_SENSITIVE); type = tradeSnapshotTypeTable.getInt(1, row); // get jd jd = ODateTime.strDateTimeToDate("05-Jan-2004"); // Get The "EOD Power QA" Snapshot Details tradeSnapshotDetailsTable = Table.tableNew("trade_snapshot_details"); simTradeSnapshotDefId = SimTradeSnapshot.getDefIdFromName("EOD Power QA"); simTradeSnapshotId = SimTradeSnapshot.getId(simTradeSnapshotDefId, type, jd); SimTradeSnapshot.returnDetails(simTradeSnapshotId, 1, tradeSnapshotDetailsTable); // append the trans in the snapshot to the return table tradeSnapshotDetailsTable.copyColAppend("tran", returnTable, "tran"); // Get The "Ad-Hoc" Snapshot Details simTradeSnapshotId = SimTradeSnapshot.getIdAdHoc(type, "Ad-Hoc 1"); SimTradeSnapshot.returnDetails(simTradeSnapshotId, 1, tradeSnapshotDetailsTable); // append the trans in the snapshot to the return table tradeSnapshotDetailsTable.copyColAppend("tran", returnTable, "tran"); // Get the "EOD Findur QA" Snapshot Details (second method) tradeSnapshotDefTable = Table.tableNew("trade_snapshot_def"); tradeSnapshotTable = Table.tableNew("trade_snapshot"); SimTradeSnapshot.getDefTbl(tradeSnapshotDefTable); row = tradeSnapshotDefTable.unsortedFindString("snapshot_name", "EOD Findur QA", SEARCH_CASE_ENUM.CASE_SENSITIVE); // find row with def id simTradeSnapshotDefId = tradeSnapshotDefTable.getInt("snapshot_def_id", row); // get def id SimTradeSnapshot.getTbl(tradeSnapshotTable); row = tradeSnapshotTable.unsortedFindInt("snapshot_def_id", simTradeSnapshotDefId); // find row with id simTradeSnapshotId = tradeSnapshotTable.getInt("snapshot_header_id", row); // get id SimTradeSnapshot.returnDetails(simTradeSnapshotId, 1, tradeSnapshotDetailsTable); // append the trans in the snapshot to the return table tradeSnapshotDetailsTable.copyColAppend("tran", returnTable, "tran"); } }

### `create`

```java
public static int create(int simTradeSnapshotDefId, int type) throws OException
```

Use this method to take a sim trade snapshot using a sim trade snapshot definition. You must supply an already saved simulation trade snapshot def id, and the type of snapshot to take. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- simTradeSnapshotDefId - Simulation Trade Snapshot Definition Id
- type - Simulation Trade Snapshot Type

**Returns:** On sucess, this function returns the sim trade snapshot id. On failure, this function throws an OException.

**Throws**
- OException

**AvsFunction:** SCRIPT_SimTSDef_CreateSimTradeSnapshot

**Example:** package com.customer.simtradesnapshot; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimTradeSnapshotScript implements IScript { public void execute(IContainerContext context) throws OException { int simTradeSnapShotDefId; int simTradeSnapShotId; int row; int type; Table tradeSnapshotTypeTable = null; Table tradeSnapshotDetailsTable = null; Table tranNumVersionTable = Table.tableNew("tran number version"); // saved query number (database dependent) int QUERY_ID = 20023; // specify 3 trans in the query and their versions (query dependent) tranNumVersionTable.addCols("I(tran_num), I(tran_version)"); tranNumVersionTable.addRowsWithValues("22466, 10, 22467, 7, 22468, 7"); // get EOD type tradeSnapshotTypeTable = Table.tableNew("trade_snapshot_type"); Ref.loadFromRef(tradeSnapshotTypeTable, SHM_USR_TABLES_ENUM.TRADE_SNAPSHOT_TYPE_TABLE); row = tradeSnapshotTypeTable.unsortedFindString(2, "EOD", SEARCH_CASE_ENUM.CASE_SENSITIVE); type = tradeSnapshotTypeTable.getInt(1, row); // -------- REGULAR SNAPSHOTS ------------- // create a snapshot def simTradeSnapShotDefId = SimTradeSnapshot.createDef("Snapshot Def Test Tmp", 2000); // change the name and query SimTradeSnapshot.updateDef(simTradeSnapShotDefId, "Snapshot Def Test", QUERY_ID); // take the snapshot simTradeSnapShotId = SimTradeSnapshot.create(simTradeSnapShotDefId, type); // delete the snapshot definition SimTradeSnapshot.deleteDef(simTradeSnapShotDefId); // delete the trans listed in the tran number version table SimTradeSnapshot.deleteDetails(simTradeSnapShotId, tranNumVersionTable); // Verify the snapshot by getting the details tradeSnapshotDetailsTable = Table.tableNew("trade_snapshot_details"); SimTradeSnapshot.returnDetails(simTradeSnapShotId, 1, tradeSnapshotDetailsTable); // view the table tradeSnapshotDetailsTable.viewTable(); // add the trans back in SimTradeSnapshot.addDetails(simTradeSnapShotId, tranNumVersionTable); // delete the snapshot SimTradeSnapshot.delete(simTradeSnapShotId); // -------- REGULAR SNAPSHOTS ------------- // -------- AD-HOC SNAPSHOTS ------------- // create an ad-hoc snapshot simTradeSnapShotId = SimTradeSnapshot.createEmptyAdHoc("Ad-Hoc Temp", 2); // change the name and type SimTradeSnapshot.updateAdHoc(simTradeSnapShotId, "Ad-Hoc", type); // add the the trans listed in the tran number version table SimTradeSnapshot.addDetails(simTradeSnapShotId, tranNumVersionTable); // delete the snapshot SimTradeSnapshot.delete(simTradeSnapShotId); // -------- AD-HOC SNAPSHOTS ------------- } }

### `createDef`

```java
public static int createDef(java.lang.String simTradeSnapShotDefName, int queryId) throws OException
```

Use this method create a sim trade snapshot using a sim trade snapshot definition. You must supply a name and a saved query id. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- simTradeSnapShotDefName - Simulation Trade Snapshot Definition Name
- queryId - Saved Query Id

**Returns:** On sucess, this function returns the sim trade snapshot definition id. On failure, this function throws an OException.

**Throws**
- OException

**AvsFunction:** SCRIPT_SimTSDef_CreateSimTradeSnapshotDef

**Example:** package com.customer.simtradesnapshot; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimTradeSnapshotScript implements IScript { public void execute(IContainerContext context) throws OException { int simTradeSnapShotDefId; int simTradeSnapShotId; int row; int type; Table tradeSnapshotTypeTable = null; Table tradeSnapshotDetailsTable = null; Table tranNumVersionTable = Table.tableNew("tran number version"); // saved query number (database dependent) int QUERY_ID = 20023; // specify 3 trans in the query and their versions (query dependent) tranNumVersionTable.addCols("I(tran_num), I(tran_version)"); tranNumVersionTable.addRowsWithValues("22466, 10, 22467, 7, 22468, 7"); // get EOD type tradeSnapshotTypeTable = Table.tableNew("trade_snapshot_type"); Ref.loadFromRef(tradeSnapshotTypeTable, SHM_USR_TABLES_ENUM.TRADE_SNAPSHOT_TYPE_TABLE); row = tradeSnapshotTypeTable.unsortedFindString(2, "EOD", SEARCH_CASE_ENUM.CASE_SENSITIVE); type = tradeSnapshotTypeTable.getInt(1, row); // -------- REGULAR SNAPSHOTS ------------- // create a snapshot def simTradeSnapShotDefId = SimTradeSnapshot.createDef("Snapshot Def Test Tmp", 2000); // change the name and query SimTradeSnapshot.updateDef(simTradeSnapShotDefId, "Snapshot Def Test", QUERY_ID); // take the snapshot simTradeSnapShotId = SimTradeSnapshot.create(simTradeSnapShotDefId, type); // delete the snapshot definition SimTradeSnapshot.deleteDef(simTradeSnapShotDefId); // delete the trans listed in the tran number version table SimTradeSnapshot.deleteDetails(simTradeSnapShotId, tranNumVersionTable); // Verify the snapshot by getting the details tradeSnapshotDetailsTable = Table.tableNew("trade_snapshot_details"); SimTradeSnapshot.returnDetails(simTradeSnapShotId, 1, tradeSnapshotDetailsTable); // view the table tradeSnapshotDetailsTable.viewTable(); // add the trans back in SimTradeSnapshot.addDetails(simTradeSnapShotId, tranNumVersionTable); // delete the snapshot SimTradeSnapshot.delete(simTradeSnapShotId); // -------- REGULAR SNAPSHOTS ------------- // -------- AD-HOC SNAPSHOTS ------------- // create an ad-hoc snapshot simTradeSnapShotId = SimTradeSnapshot.createEmptyAdHoc("Ad-Hoc Temp", 2); // change the name and type SimTradeSnapshot.updateAdHoc(simTradeSnapShotId, "Ad-Hoc", type); // add the the trans listed in the tran number version table SimTradeSnapshot.addDetails(simTradeSnapShotId, tranNumVersionTable); // delete the snapshot SimTradeSnapshot.delete(simTradeSnapShotId); // -------- AD-HOC SNAPSHOTS ------------- } }

### `createEmptyAdHoc`

```java
public static int createEmptyAdHoc(java.lang.String refName, int type) throws OException
```

Use this method to create an empty ad-hoc simulation trade snapshot. You must supply an a name and a snapshot type. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- refName - The Name of the Ad-Hoc Simulation Trade Snapshot.
- type - Simulation Trade Snapshot Type.

**Returns:** On sucess, this function returns the ad-hoc sim trade snapshot id. On failure, this function throws an OException.

**Throws**
- OException

**AvsFunction:** SCRIPT_SimTS_CreateEmptyAdHocSimTradeSnapshot

**Example:** package com.customer.simtradesnapshot; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimTradeSnapshotScript implements IScript { public void execute(IContainerContext context) throws OException { int simTradeSnapShotDefId; int simTradeSnapShotId; int row; int type; Table tradeSnapshotTypeTable = null; Table tradeSnapshotDetailsTable = null; Table tranNumVersionTable = Table.tableNew("tran number version"); // saved query number (database dependent) int QUERY_ID = 20023; // specify 3 trans in the query and their versions (query dependent) tranNumVersionTable.addCols("I(tran_num), I(tran_version)"); tranNumVersionTable.addRowsWithValues("22466, 10, 22467, 7, 22468, 7"); // get EOD type tradeSnapshotTypeTable = Table.tableNew("trade_snapshot_type"); Ref.loadFromRef(tradeSnapshotTypeTable, SHM_USR_TABLES_ENUM.TRADE_SNAPSHOT_TYPE_TABLE); row = tradeSnapshotTypeTable.unsortedFindString(2, "EOD", SEARCH_CASE_ENUM.CASE_SENSITIVE); type = tradeSnapshotTypeTable.getInt(1, row); // -------- REGULAR SNAPSHOTS ------------- // create a snapshot def simTradeSnapShotDefId = SimTradeSnapshot.createDef("Snapshot Def Test Tmp", 2000); // change the name and query SimTradeSnapshot.updateDef(simTradeSnapShotDefId, "Snapshot Def Test", QUERY_ID); // take the snapshot simTradeSnapShotId = SimTradeSnapshot.create(simTradeSnapShotDefId, type); // delete the snapshot definition SimTradeSnapshot.deleteDef(simTradeSnapShotDefId); // delete the trans listed in the tran number version table SimTradeSnapshot.deleteDetails(simTradeSnapShotId, tranNumVersionTable); // Verify the snapshot by getting the details tradeSnapshotDetailsTable = Table.tableNew("trade_snapshot_details"); SimTradeSnapshot.returnDetails(simTradeSnapShotId, 1, tradeSnapshotDetailsTable); // view the table tradeSnapshotDetailsTable.viewTable(); // add the trans back in SimTradeSnapshot.addDetails(simTradeSnapShotId, tranNumVersionTable); // delete the snapshot SimTradeSnapshot.delete(simTradeSnapShotId); // -------- REGULAR SNAPSHOTS ------------- // -------- AD-HOC SNAPSHOTS ------------- // create an ad-hoc snapshot simTradeSnapShotId = SimTradeSnapshot.createEmptyAdHoc("Ad-Hoc Temp", 2); // change the name and type SimTradeSnapshot.updateAdHoc(simTradeSnapShotId, "Ad-Hoc", type); // add the the trans listed in the tran number version table SimTradeSnapshot.addDetails(simTradeSnapShotId, tranNumVersionTable); // delete the snapshot SimTradeSnapshot.delete(simTradeSnapShotId); // -------- AD-HOC SNAPSHOTS ------------- } }

### `createEmptyAdHoc`

```java
public static int createEmptyAdHoc(java.lang.String refName, int type, int snapshotDate) throws OException
```

Use this method to create an empty ad-hoc simulation trade snapshot. You must supply an a name, a snapshot type, and a julian date. ASSOCIATED_GUI_PROCESS: In Reference Explorer an adhoc SimTradeSnapshot can be manually created from the Sim Trade Snapshot Main Group MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- refName - The Name of the Ad-Hoc Simulation Trade Snapshot.
- type - Id of the Simulation Trade Snapshot Type. Users can Add custom Snapshot Types from the Snapshot Static Data Screen.
- snapshotDate - The date of the Ad-Hoc Simulation Trade Snapshot.

**Returns:** On sucess, this function returns the ad-hoc sim trade snapshot id. On failure, this function throws an OException.

**Throws**
- OException - OExceptions can be thrown if an error occurs

**AvsFunction:** SCRIPT_SimTS_CreateEmptyAdHocSimTradeSnapshotWithDate

**Example:** package com.customer.simtradesnapshot; import com.olf.openjvs.*; public class testSimTradeSnapshotJVSScript implements IScript { public void execute(IContainerContext context) throws OException { int snapshotType = 2; //intra day int simTradeSnapshotId1 = SimTradeSnapshot.createEmptyAdHoc("test adhoc", snapshotType); int simTradeSnapshotId2 = SimTradeSnapshot.createEmptyAdHoc("test adhoc", snapshotType, OCalendar.today()+1); if (SimTradeSnapshot.getIdAdHoc(snapshotType, "test adhoc", OCalendar.today()) == simTradeSnapshotId1) { SimTradeSnapshot.delete(simTradeSnapshotId1); OConsole.print("found the correct snapshot"); } if (SimTradeSnapshot.getIdAdHoc(snapshotType, "test adhoc", OCalendar.today()+1) == simTradeSnapshotId2) { SimTradeSnapshot.delete(simTradeSnapshotId2); OConsole.print("found the correct snapshot"); } } }

### `updateDef`

```java
public static int updateDef(int simTradeSnapShotDefId, java.lang.String simTradeSnapShotDefName, int queryId) throws OException
```

Use this method to modify a sim trade snapshot defintion. The name or query id can be changed. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- simTradeSnapShotDefId - Simulation Trade Snapshot Definition Id
- simTradeSnapShotDefName - Simulation Trade Snapshot Definition Name
- queryId - Saved Query Id

**Returns:** On sucess, this function returns OLF_RETURN_SUCCEED. On failure, this function throws an OException.

**Throws**
- OException

**AvsFunction:** SCRIPT_SimTSDef_UpdateSimTradeSnapshotDef

**Example:** package com.customer.simtradesnapshot; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimTradeSnapshotScript implements IScript { public void execute(IContainerContext context) throws OException { int simTradeSnapShotDefId; int simTradeSnapShotId; int row; int type; Table tradeSnapshotTypeTable = null; Table tradeSnapshotDetailsTable = null; Table tranNumVersionTable = Table.tableNew("tran number version"); // saved query number (database dependent) int QUERY_ID = 20023; // specify 3 trans in the query and their versions (query dependent) tranNumVersionTable.addCols("I(tran_num), I(tran_version)"); tranNumVersionTable.addRowsWithValues("22466, 10, 22467, 7, 22468, 7"); // get EOD type tradeSnapshotTypeTable = Table.tableNew("trade_snapshot_type"); Ref.loadFromRef(tradeSnapshotTypeTable, SHM_USR_TABLES_ENUM.TRADE_SNAPSHOT_TYPE_TABLE); row = tradeSnapshotTypeTable.unsortedFindString(2, "EOD", SEARCH_CASE_ENUM.CASE_SENSITIVE); type = tradeSnapshotTypeTable.getInt(1, row); // -------- REGULAR SNAPSHOTS ------------- // create a snapshot def simTradeSnapShotDefId = SimTradeSnapshot.createDef("Snapshot Def Test Tmp", 2000); // change the name and query SimTradeSnapshot.updateDef(simTradeSnapShotDefId, "Snapshot Def Test", QUERY_ID); // take the snapshot simTradeSnapShotId = SimTradeSnapshot.create(simTradeSnapShotDefId, type); // delete the snapshot definition SimTradeSnapshot.deleteDef(simTradeSnapShotDefId); // delete the trans listed in the tran number version table SimTradeSnapshot.deleteDetails(simTradeSnapShotId, tranNumVersionTable); // Verify the snapshot by getting the details tradeSnapshotDetailsTable = Table.tableNew("trade_snapshot_details"); SimTradeSnapshot.returnDetails(simTradeSnapShotId, 1, tradeSnapshotDetailsTable); // view the table tradeSnapshotDetailsTable.viewTable(); // add the trans back in SimTradeSnapshot.addDetails(simTradeSnapShotId, tranNumVersionTable); // delete the snapshot SimTradeSnapshot.delete(simTradeSnapShotId); // -------- REGULAR SNAPSHOTS ------------- // -------- AD-HOC SNAPSHOTS ------------- // create an ad-hoc snapshot simTradeSnapShotId = SimTradeSnapshot.createEmptyAdHoc("Ad-Hoc Temp", 2); // change the name and type SimTradeSnapshot.updateAdHoc(simTradeSnapShotId, "Ad-Hoc", type); // add the the trans listed in the tran number version table SimTradeSnapshot.addDetails(simTradeSnapShotId, tranNumVersionTable); // delete the snapshot SimTradeSnapshot.delete(simTradeSnapShotId); // -------- AD-HOC SNAPSHOTS ------------- } }

### `deleteDef`

```java
public static int deleteDef(int simTradeSnapShotDefId) throws OException
```

Use this function to delete a sim trade snapshot defintion. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- simTradeSnapShotDefId - Simulation Trade Snapshot Definition Id

**Returns:** On sucess, this function returns OLF_RETURN_SUCCEED. On failure, this function throws an OException.

**Throws**
- OException

**AvsFunction:** SCRIPT_SimTSDef_DeleteSimTradeSnapshotDef

**Example:** package com.customer.simtradesnapshot; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimTradeSnapshotScript implements IScript { public void execute(IContainerContext context) throws OException { int simTradeSnapShotDefId; int simTradeSnapShotId; int row; int type; Table tradeSnapshotTypeTable = null; Table tradeSnapshotDetailsTable = null; Table tranNumVersionTable = Table.tableNew("tran number version"); // saved query number (database dependent) int QUERY_ID = 20023; // specify 3 trans in the query and their versions (query dependent) tranNumVersionTable.addCols("I(tran_num), I(tran_version)"); tranNumVersionTable.addRowsWithValues("22466, 10, 22467, 7, 22468, 7"); // get EOD type tradeSnapshotTypeTable = Table.tableNew("trade_snapshot_type"); Ref.loadFromRef(tradeSnapshotTypeTable, SHM_USR_TABLES_ENUM.TRADE_SNAPSHOT_TYPE_TABLE); row = tradeSnapshotTypeTable.unsortedFindString(2, "EOD", SEARCH_CASE_ENUM.CASE_SENSITIVE); type = tradeSnapshotTypeTable.getInt(1, row); // -------- REGULAR SNAPSHOTS ------------- // create a snapshot def simTradeSnapShotDefId = SimTradeSnapshot.createDef("Snapshot Def Test Tmp", 2000); // change the name and query SimTradeSnapshot.updateDef(simTradeSnapShotDefId, "Snapshot Def Test", QUERY_ID); // take the snapshot simTradeSnapShotId = SimTradeSnapshot.create(simTradeSnapShotDefId, type); // delete the snapshot definition SimTradeSnapshot.deleteDef(simTradeSnapShotDefId); // delete the trans listed in the tran number version table SimTradeSnapshot.deleteDetails(simTradeSnapShotId, tranNumVersionTable); // Verify the snapshot by getting the details tradeSnapshotDetailsTable = Table.tableNew("trade_snapshot_details"); SimTradeSnapshot.returnDetails(simTradeSnapShotId, 1, tradeSnapshotDetailsTable); // view the table tradeSnapshotDetailsTable.viewTable(); // add the trans back in SimTradeSnapshot.addDetails(simTradeSnapShotId, tranNumVersionTable); // delete the snapshot SimTradeSnapshot.delete(simTradeSnapShotId); // -------- REGULAR SNAPSHOTS ------------- // -------- AD-HOC SNAPSHOTS ------------- // create an ad-hoc snapshot simTradeSnapShotId = SimTradeSnapshot.createEmptyAdHoc("Ad-Hoc Temp", 2); // change the name and type SimTradeSnapshot.updateAdHoc(simTradeSnapShotId, "Ad-Hoc", type); // add the the trans listed in the tran number version table SimTradeSnapshot.addDetails(simTradeSnapShotId, tranNumVersionTable); // delete the snapshot SimTradeSnapshot.delete(simTradeSnapShotId); // -------- AD-HOC SNAPSHOTS ------------- } }

### `delete`

```java
public static int delete(int simTradeSnapShotId) throws OException
```

Use this function to delete a sim trade snapshot. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- simTradeSnapShotId - Simulation Trade Snapshot Id

**Returns:** On sucess, this function returns OLF_RETURN_SUCCEED. On failure, this function throws an OException.

**Throws**
- OException

**AvsFunction:** SCRIPT_SimTS_DeleteSimTradeSnapshot

**Example:** package com.customer.simtradesnapshot; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimTradeSnapshotScript implements IScript { public void execute(IContainerContext context) throws OException { int simTradeSnapShotDefId; int simTradeSnapShotId; int row; int type; Table tradeSnapshotTypeTable = null; Table tradeSnapshotDetailsTable = null; Table tranNumVersionTable = Table.tableNew("tran number version"); // saved query number (database dependent) int QUERY_ID = 20023; // specify 3 trans in the query and their versions (query dependent) tranNumVersionTable.addCols("I(tran_num), I(tran_version)"); tranNumVersionTable.addRowsWithValues("22466, 10, 22467, 7, 22468, 7"); // get EOD type tradeSnapshotTypeTable = Table.tableNew("trade_snapshot_type"); Ref.loadFromRef(tradeSnapshotTypeTable, SHM_USR_TABLES_ENUM.TRADE_SNAPSHOT_TYPE_TABLE); row = tradeSnapshotTypeTable.unsortedFindString(2, "EOD", SEARCH_CASE_ENUM.CASE_SENSITIVE); type = tradeSnapshotTypeTable.getInt(1, row); // -------- REGULAR SNAPSHOTS ------------- // create a snapshot def simTradeSnapShotDefId = SimTradeSnapshot.createDef("Snapshot Def Test Tmp", 2000); // change the name and query SimTradeSnapshot.updateDef(simTradeSnapShotDefId, "Snapshot Def Test", QUERY_ID); // take the snapshot simTradeSnapShotId = SimTradeSnapshot.create(simTradeSnapShotDefId, type); // delete the snapshot definition SimTradeSnapshot.deleteDef(simTradeSnapShotDefId); // delete the trans listed in the tran number version table SimTradeSnapshot.deleteDetails(simTradeSnapShotId, tranNumVersionTable); // Verify the snapshot by getting the details tradeSnapshotDetailsTable = Table.tableNew("trade_snapshot_details"); SimTradeSnapshot.returnDetails(simTradeSnapShotId, 1, tradeSnapshotDetailsTable); // view the table tradeSnapshotDetailsTable.viewTable(); // add the trans back in SimTradeSnapshot.addDetails(simTradeSnapShotId, tranNumVersionTable); // delete the snapshot SimTradeSnapshot.delete(simTradeSnapShotId); // -------- REGULAR SNAPSHOTS ------------- // -------- AD-HOC SNAPSHOTS ------------- // create an ad-hoc snapshot simTradeSnapShotId = SimTradeSnapshot.createEmptyAdHoc("Ad-Hoc Temp", 2); // change the name and type SimTradeSnapshot.updateAdHoc(simTradeSnapShotId, "Ad-Hoc", type); // add the the trans listed in the tran number version table SimTradeSnapshot.addDetails(simTradeSnapShotId, tranNumVersionTable); // delete the snapshot SimTradeSnapshot.delete(simTradeSnapShotId); // -------- AD-HOC SNAPSHOTS ------------- } }

### `addDetails`

```java
public static int addDetails(int simTradeSnapShotId, Table tranNumTbl) throws OException
```

Use this method to add transactions to a sim trade snapshot. You must supply a table with a tran_num column that lists the transcations you wish to add to the snapshot. The lastest version of the each transaction to add is saved to the snapshot. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- simTradeSnapShotId - Simulation Trade Snapshot Id
- tranNumTbl - Transaction Number Table

**Returns:** On sucess, this function returns OLF_RETURN_SUCCEED. On failure, this function throws an OException.

**Throws**
- OException

**AvsFunction:** SCRIPT_SimTS_AddSimTradeSnapshotDetails

**Example:** package com.customer.simtradesnapshot; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimTradeSnapshotScript implements IScript { public void execute(IContainerContext context) throws OException { int simTradeSnapShotDefId; int simTradeSnapShotId; int row; int type; Table tradeSnapshotTypeTable = null; Table tradeSnapshotDetailsTable = null; Table tranNumVersionTable = Table.tableNew("tran number version"); // saved query number (database dependent) int QUERY_ID = 20023; // specify 3 trans in the query and their versions (query dependent) tranNumVersionTable.addCols("I(tran_num), I(tran_version)"); tranNumVersionTable.addRowsWithValues("22466, 10, 22467, 7, 22468, 7"); // get EOD type tradeSnapshotTypeTable = Table.tableNew("trade_snapshot_type"); Ref.loadFromRef(tradeSnapshotTypeTable, SHM_USR_TABLES_ENUM.TRADE_SNAPSHOT_TYPE_TABLE); row = tradeSnapshotTypeTable.unsortedFindString(2, "EOD", SEARCH_CASE_ENUM.CASE_SENSITIVE); type = tradeSnapshotTypeTable.getInt(1, row); // -------- REGULAR SNAPSHOTS ------------- // create a snapshot def simTradeSnapShotDefId = SimTradeSnapshot.createDef("Snapshot Def Test Tmp", 2000); // change the name and query SimTradeSnapshot.updateDef(simTradeSnapShotDefId, "Snapshot Def Test", QUERY_ID); // take the snapshot simTradeSnapShotId = SimTradeSnapshot.create(simTradeSnapShotDefId, type); // delete the snapshot definition SimTradeSnapshot.deleteDef(simTradeSnapShotDefId); // delete the trans listed in the tran number version table SimTradeSnapshot.deleteDetails(simTradeSnapShotId, tranNumVersionTable); // Verify the snapshot by getting the details tradeSnapshotDetailsTable = Table.tableNew("trade_snapshot_details"); SimTradeSnapshot.returnDetails(simTradeSnapShotId, 1, tradeSnapshotDetailsTable); // view the table tradeSnapshotDetailsTable.viewTable(); // add the trans back in SimTradeSnapshot.addDetails(simTradeSnapShotId, tranNumVersionTable); // delete the snapshot SimTradeSnapshot.delete(simTradeSnapShotId); // -------- REGULAR SNAPSHOTS ------------- // -------- AD-HOC SNAPSHOTS ------------- // create an ad-hoc snapshot simTradeSnapShotId = SimTradeSnapshot.createEmptyAdHoc("Ad-Hoc Temp", 2); // change the name and type SimTradeSnapshot.updateAdHoc(simTradeSnapShotId, "Ad-Hoc", type); // add the the trans listed in the tran number version table SimTradeSnapshot.addDetails(simTradeSnapShotId, tranNumVersionTable); // delete the snapshot SimTradeSnapshot.delete(simTradeSnapShotId); // -------- AD-HOC SNAPSHOTS ------------- } }

### `deleteDetails`

```java
public static int deleteDetails(int simTradeSnapShotId, Table tranNumVersionTbl) throws OException
```

Use this method to remove transactions from a sim trade snapshot. You must supply a table with tran_num and tran_version columns that list the transaction versions you wish to remove from the snapshot. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- simTradeSnapShotId - Simulation Trade Snapshot Id
- tranNumVersionTbl - Transaction Number and Version Table

**Returns:** On sucess, this function returns OLF_RETURN_SUCCEED. On failure, this function throws an OException.

**Throws**
- OException

**AvsFunction:** SCRIPT_SimTS_DeleteSimTradeSnapshotDetails

**Example:** package com.customer.simtradesnapshot; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimTradeSnapshotScript implements IScript { public void execute(IContainerContext context) throws OException { int simTradeSnapShotDefId; int simTradeSnapShotId; int row; int type; Table tradeSnapshotTypeTable = null; Table tradeSnapshotDetailsTable = null; Table tranNumVersionTable = Table.tableNew("tran number version"); // saved query number (database dependent) int QUERY_ID = 20023; // specify 3 trans in the query and their versions (query dependent) tranNumVersionTable.addCols("I(tran_num), I(tran_version)"); tranNumVersionTable.addRowsWithValues("22466, 10, 22467, 7, 22468, 7"); // get EOD type tradeSnapshotTypeTable = Table.tableNew("trade_snapshot_type"); Ref.loadFromRef(tradeSnapshotTypeTable, SHM_USR_TABLES_ENUM.TRADE_SNAPSHOT_TYPE_TABLE); row = tradeSnapshotTypeTable.unsortedFindString(2, "EOD", SEARCH_CASE_ENUM.CASE_SENSITIVE); type = tradeSnapshotTypeTable.getInt(1, row); // -------- REGULAR SNAPSHOTS ------------- // create a snapshot def simTradeSnapShotDefId = SimTradeSnapshot.createDef("Snapshot Def Test Tmp", 2000); // change the name and query SimTradeSnapshot.updateDef(simTradeSnapShotDefId, "Snapshot Def Test", QUERY_ID); // take the snapshot simTradeSnapShotId = SimTradeSnapshot.create(simTradeSnapShotDefId, type); // delete the snapshot definition SimTradeSnapshot.deleteDef(simTradeSnapShotDefId); // delete the trans listed in the tran number version table SimTradeSnapshot.deleteDetails(simTradeSnapShotId, tranNumVersionTable); // Verify the snapshot by getting the details tradeSnapshotDetailsTable = Table.tableNew("trade_snapshot_details"); SimTradeSnapshot.returnDetails(simTradeSnapShotId, 1, tradeSnapshotDetailsTable); // view the table tradeSnapshotDetailsTable.viewTable(); // add the trans back in SimTradeSnapshot.addDetails(simTradeSnapShotId, tranNumVersionTable); // delete the snapshot SimTradeSnapshot.delete(simTradeSnapShotId); // -------- REGULAR SNAPSHOTS ------------- // -------- AD-HOC SNAPSHOTS ------------- // create an ad-hoc snapshot simTradeSnapShotId = SimTradeSnapshot.createEmptyAdHoc("Ad-Hoc Temp", 2); // change the name and type SimTradeSnapshot.updateAdHoc(simTradeSnapShotId, "Ad-Hoc", type); // add the the trans listed in the tran number version table SimTradeSnapshot.addDetails(simTradeSnapShotId, tranNumVersionTable); // delete the snapshot SimTradeSnapshot.delete(simTradeSnapShotId); // -------- AD-HOC SNAPSHOTS ------------- } }

### `updateAdHoc`

```java
public static int updateAdHoc(int simTradeSnapShotId, java.lang.String refName, int type) throws OException
```

Use this method to modify an ad-hoc sim trade snapshot. The name or type can be changed. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- simTradeSnapShotId - Ad-Hoc Simulation Trade Snapshot Id
- refName - Simulation Trade Snapshot Name
- type - Simulation Trade Snapshot Type

**Returns:** On sucess, this function returns OLF_RETURN_SUCCEED. On failure, this function throws an OException.

**Throws**
- OException

**AvsFunction:** SCRIPT_SimTS_UpdateAdHocSimTradeSnapshot

**Example:** package com.customer.simtradesnapshot; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimTradeSnapshotScript implements IScript { public void execute(IContainerContext context) throws OException { int simTradeSnapShotDefId; int simTradeSnapShotId; int row; int type; Table tradeSnapshotTypeTable = null; Table tradeSnapshotDetailsTable = null; Table tranNumVersionTable = Table.tableNew("tran number version"); // saved query number (database dependent) int QUERY_ID = 20023; // specify 3 trans in the query and their versions (query dependent) tranNumVersionTable.addCols("I(tran_num), I(tran_version)"); tranNumVersionTable.addRowsWithValues("22466, 10, 22467, 7, 22468, 7"); // get EOD type tradeSnapshotTypeTable = Table.tableNew("trade_snapshot_type"); Ref.loadFromRef(tradeSnapshotTypeTable, SHM_USR_TABLES_ENUM.TRADE_SNAPSHOT_TYPE_TABLE); row = tradeSnapshotTypeTable.unsortedFindString(2, "EOD", SEARCH_CASE_ENUM.CASE_SENSITIVE); type = tradeSnapshotTypeTable.getInt(1, row); // -------- REGULAR SNAPSHOTS ------------- // create a snapshot def simTradeSnapShotDefId = SimTradeSnapshot.createDef("Snapshot Def Test Tmp", 2000); // change the name and query SimTradeSnapshot.updateDef(simTradeSnapShotDefId, "Snapshot Def Test", QUERY_ID); // take the snapshot simTradeSnapShotId = SimTradeSnapshot.create(simTradeSnapShotDefId, type); // delete the snapshot definition SimTradeSnapshot.deleteDef(simTradeSnapShotDefId); // delete the trans listed in the tran number version table SimTradeSnapshot.deleteDetails(simTradeSnapShotId, tranNumVersionTable); // Verify the snapshot by getting the details tradeSnapshotDetailsTable = Table.tableNew("trade_snapshot_details"); SimTradeSnapshot.returnDetails(simTradeSnapShotId, 1, tradeSnapshotDetailsTable); // view the table tradeSnapshotDetailsTable.viewTable(); // add the trans back in SimTradeSnapshot.addDetails(simTradeSnapShotId, tranNumVersionTable); // delete the snapshot SimTradeSnapshot.delete(simTradeSnapShotId); // -------- REGULAR SNAPSHOTS ------------- // -------- AD-HOC SNAPSHOTS ------------- // create an ad-hoc snapshot simTradeSnapShotId = SimTradeSnapshot.createEmptyAdHoc("Ad-Hoc Temp", 2); // change the name and type SimTradeSnapshot.updateAdHoc(simTradeSnapShotId, "Ad-Hoc", type); // add the the trans listed in the tran number version table SimTradeSnapshot.addDetails(simTradeSnapShotId, tranNumVersionTable); // delete the snapshot SimTradeSnapshot.delete(simTradeSnapShotId); // -------- AD-HOC SNAPSHOTS ------------- } }

## Source examples

```java
package com.customer.simtask_trades; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimTask_TradesScript implements IScript { // Note: In order to run this script successfully, you must have the following set up in your database: // 1. A Saved Trade Query of group type "Transaction Query Transaction" with the name "TradeSourceQuery". // 2. A Saved Simulation Trade Snapshot Definition with the name "EOD Power QA". // 3. Saved Simulation Trade Snapshots with the reference name "EOD Power QA" and "EOD Findur QA". // Both of these saved snapshots should have a type of EOD and have a date of 1-5-2004. // 4. A Saved Ad-Hoc Simulation Trade Snapshot with the name "Ad-Hoc 1". // Be sure to save this plugin to the database as type "Sim Task - Trade Input". public void execute(IContainerContext context) throws OException { int retval; int tranNum; int queryTableNumRows; int simTradeSnapshotDefId; int simTradeSnapshotId; int jd; int type; int row; Transaction tran = null; Table tradeSnapshotTypeTable = null; Table tradeSnapshotDetailsTable = null; Table tradeSnapshotDefTable = null; Table tradeSnapshotTable = null; Table returnTable = context.getReturnTable(); Table queryTable = Table.tableNew("query_results"); // this will run a saved query, and return the results in a table retval = Query.executeDirect("TradeSourceQuery", null, queryTable, "ab_tran.tran_num", null, null); queryTableNumRows = queryTable.getNumRows(); returnTable.addNumRows(queryTableNumRows); for(int i = 1; i <= queryTableNumRows; i++) { // get the tran num from query tranNum = queryTable.getInt(1, i); // get the transaction tran = Transaction.retrieve(tranNum); // put the tran in the return table returnTable.setTran("tran", i, tran); } // get EOD type tradeSnapshotTypeTable = Table.tableNew("trade_snapshot_type"); Ref.loadFromRef(tradeSnapshotTypeTable, SHM_USR_TABLES_ENUM.TRADE_SNAPSHOT_TYPE_TABLE); row = tradeSnapshotTypeTable.unsortedFindString(2, "EOD", SEARCH_CASE_ENUM.CASE_SENSITIVE); type = tradeSnapshotTypeTable.getInt(1, row); // get jd jd = ODateTime.strDateTimeToDate("05-Jan-2004"); // Get The "EOD Power QA" Snapshot Details tradeSnapshotDetailsTable = Table.tableNew("trade_snapshot_details"); simTradeSnapshotDefId = SimTradeSnapshot.getDefIdFromName("EOD Power QA"); simTradeSnapshotId = SimTradeSnapshot.getId(simTradeSnapshotDefId, type, jd); SimTradeSnapshot.returnDetails(simTradeSnapshotId, 1, tradeSnapshotDetailsTable); // append the trans in the snapshot to the return table tradeSnapshotDetailsTable.copyColAppend("tran", returnTable, "tran"); // Get The "Ad-Hoc" Snapshot Details simTradeSnapshotId = SimTradeSnapshot.getIdAdHoc(type, "Ad-Hoc 1"); SimTradeSnapshot.returnDetails(simTradeSnapshotId, 1, tradeSnapshotDetailsTable); // append the trans in the snapshot to the return table tradeSnapshotDetailsTable.copyColAppend("tran", returnTable, "tran"); // Get the "EOD Findur QA" Snapshot Details (second method) tradeSnapshotDefTable = Table.tableNew("trade_snapshot_def"); tradeSnapshotTable = Table.tableNew("trade_snapshot"); SimTradeSnapshot.getDefTbl(tradeSnapshotDefTable); row = tradeSnapshotDefTable.unsortedFindString("snapshot_name", "EOD Findur QA", SEARCH_CASE_ENUM.CASE_SENSITIVE); // find row with def id simTradeSnapshotDefId = tradeSnapshotDefTable.getInt("snapshot_def_id", row); // get def id SimTradeSnapshot.getTbl(tradeSnapshotTable); row = tradeSnapshotTable.unsortedFindInt("snapshot_def_id", simTradeSnapshotDefId); // find row with id simTradeSnapshotId = tradeSnapshotTable.getInt("snapshot_header_id", row); // get id SimTradeSnapshot.returnDetails(simTradeSnapshotId, 1, tradeSnapshotDetailsTable); // append the trans in the snapshot to the return table tradeSnapshotDetailsTable.copyColAppend("tran", returnTable, "tran"); } }
```

```java
package com.customer.simtask_trades; import com.olf.openjvs.*; public class testSimTradeSnapshotJVSScript implements IScript { public void execute(IContainerContext context) throws OException { int snapshotType = 2; //intra day int simTradeSnapshotId1 = SimTradeSnapshot.createEmptyAdHoc("test adhoc", snapshotType); int simTradeSnapshotId2 = SimTradeSnapshot.createEmptyAdHoc("test adhoc", snapshotType, OCalendar.today()+1); if (SimTradeSnapshot.getIdAdHoc(snapshotType, "test adhoc", OCalendar.today()) == simTradeSnapshotId1) { SimTradeSnapshot.delete(simTradeSnapshotId1); OConsole.print("found the correct snapshot"); } if (SimTradeSnapshot.getIdAdHoc(snapshotType, "test adhoc", OCalendar.today()+1) == simTradeSnapshotId2) { SimTradeSnapshot.delete(simTradeSnapshotId2); OConsole.print("found the correct snapshot"); } } }
```

```java
package com.customer.simtradesnapshot; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimTradeSnapshotScript implements IScript { public void execute(IContainerContext context) throws OException { int simTradeSnapShotDefId; int simTradeSnapShotId; int row; int type; Table tradeSnapshotTypeTable = null; Table tradeSnapshotDetailsTable = null; Table tranNumVersionTable = Table.tableNew("tran number version"); // saved query number (database dependent) int QUERY_ID = 20023; // specify 3 trans in the query and their versions (query dependent) tranNumVersionTable.addCols("I(tran_num), I(tran_version)"); tranNumVersionTable.addRowsWithValues("22466, 10, 22467, 7, 22468, 7"); // get EOD type tradeSnapshotTypeTable = Table.tableNew("trade_snapshot_type"); Ref.loadFromRef(tradeSnapshotTypeTable, SHM_USR_TABLES_ENUM.TRADE_SNAPSHOT_TYPE_TABLE); row = tradeSnapshotTypeTable.unsortedFindString(2, "EOD", SEARCH_CASE_ENUM.CASE_SENSITIVE); type = tradeSnapshotTypeTable.getInt(1, row); // -------- REGULAR SNAPSHOTS ------------- // create a snapshot def simTradeSnapShotDefId = SimTradeSnapshot.createDef("Snapshot Def Test Tmp", 2000); // change the name and query SimTradeSnapshot.updateDef(simTradeSnapShotDefId, "Snapshot Def Test", QUERY_ID); // take the snapshot simTradeSnapShotId = SimTradeSnapshot.create(simTradeSnapShotDefId, type); // delete the snapshot definition SimTradeSnapshot.deleteDef(simTradeSnapShotDefId); // delete the trans listed in the tran number version table SimTradeSnapshot.deleteDetails(simTradeSnapShotId, tranNumVersionTable); // Verify the snapshot by getting the details tradeSnapshotDetailsTable = Table.tableNew("trade_snapshot_details"); SimTradeSnapshot.returnDetails(simTradeSnapShotId, 1, tradeSnapshotDetailsTable); // view the table tradeSnapshotDetailsTable.viewTable(); // add the trans back in SimTradeSnapshot.addDetails(simTradeSnapShotId, tranNumVersionTable); // delete the snapshot SimTradeSnapshot.delete(simTradeSnapShotId); // -------- REGULAR SNAPSHOTS ------------- // -------- AD-HOC SNAPSHOTS ------------- // create an ad-hoc snapshot simTradeSnapShotId = SimTradeSnapshot.createEmptyAdHoc("Ad-Hoc Temp", 2); // change the name and type SimTradeSnapshot.updateAdHoc(simTradeSnapShotId, "Ad-Hoc", type); // add the the trans listed in the tran number version table SimTradeSnapshot.addDetails(simTradeSnapShotId, tranNumVersionTable); // delete the snapshot SimTradeSnapshot.delete(simTradeSnapShotId); // -------- AD-HOC SNAPSHOTS ------------- } }
```

```java
package com.customer.simtradesnapshot; import com.olf.openjvs.*; public class testSimTradeSnapshotJVSScript implements IScript { public void execute(IContainerContext context) throws OException { int snapshotType = 2; //intra day int simTradeSnapshotId1 = SimTradeSnapshot.createEmptyAdHoc("test adhoc", snapshotType); int simTradeSnapshotId2 = SimTradeSnapshot.createEmptyAdHoc("test adhoc", snapshotType, OCalendar.today()+1); if (SimTradeSnapshot.getIdAdHoc(snapshotType, "test adhoc", OCalendar.today()) == simTradeSnapshotId1) { SimTradeSnapshot.delete(simTradeSnapshotId1); OConsole.print("found the correct snapshot"); } if (SimTradeSnapshot.getIdAdHoc(snapshotType, "test adhoc", OCalendar.today()+1) == simTradeSnapshotId2) { SimTradeSnapshot.delete(simTradeSnapshotId2); OConsole.print("found the correct snapshot"); } } }
```

## Provenance

Embedded pages: `SimTradeSnapshot.html`, `SimTradeSnapshot_1.html`
