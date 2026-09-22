# CommInventory

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class CommInventory extends java.lang.Object`

This class provides functions for dealing with commodity inventory processing and management.

## Constructors

### `CommInventory`

```java
public CommInventory()
```

No description documented.

## Methods

### `enableProcessing`

```java
public static void enableProcessing( Transaction tran) throws OException
```

This function is used in a pre-process plugin to enable commodity inventory processing on a transaction. Which transactions this function should be called on is up to the user. Commodity inventory processing is disabled by default. MINIMUM_SYSTEM_VERSION: V10 SPECIFIC_CONTEXT: This method should be called only from a pre-process plugin

**Parameters**
- tran - Pointer to the transaction for which commodity inventory processing is to be enabled

**Throws**
- OException - throws an OException on failure

**AvsFunction:** COMMINV_EnableProcessing

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Transaction tran = null; int numTrans = OpService.retrieveNumTrans(); for (int i = 1; i <= numTrans; i++) { try { tran = OpService.retrieveOriginalTran(i); } catch (OException exception) { OConsole.oprint("Failed to retrieve copy of transaction " + i); Util.exitFail(); } CommInventory.enableProcessing(tran); } } }

### `enableProcessingForDelete`

```java
public static void enableProcessingForDelete( Transaction tran) throws OException
```

This function is used in a pre-process plugin to instruct the system to delete all existing commodity inventory data belonging to the specified transaction. Which transactions this function should be called on is up to the user. Commodity inventory processing is disabled by default. MINIMUM_SYSTEM_VERSION: V10 SPECIFIC_CONTEXT: This method should be called only from a pre-process plugin

**Parameters**
- tran - Pointer to the transaction for which commodity inventory processing is to be enabled

**Throws**
- OException - throws an OException on failure

**AvsFunction:** COMMINV_EnableProcessingForDelete

**Example:** package com.customer.comm_inv; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CommInvPreprocess implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); int i; int numTrans = OpService.retrieveNumTrans(); for (i = 1; i <= numTrans; i++) { Transaction tran = OpService.retrieveOriginalTran(i); CommInventory.enableProcessingForDelete(tran); } } }

### `calcSummaryData`

```java
public static Table calcSummaryData( Table param) throws OException
```

This functions takes a table that contains a cic_id and a position date in each row. A cic_id (commodity inventory criteria id) is a unique number that identifies a unique combination of transaction fields used to summarize the commodity inventory ledger data, which is stored in the database table comm_inv_ledger. The link between these fields and cic_ids is maintained in the database table comm_inv_criteria. The class CommInvCriteria could also be used for obtaining a cic_id corresponding to a certain grouping criteria combination and vice versa. For each row in the parameter table, the function looks into the database table comm_inv_summary table to see if the record exists and is up to date. If that is the case it reads it without further processing, otherwise it calculates the summary positions directly from the ledger table, then it updates the summary table before returning the record. The function returns a table with the results. one record for each row in the parameter table. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- param - A table with 2 columns: cic_id(COL_INT) - the commodity inventory criteria id position_date(COL_DATE_TIME) - the position date for which the summary position is to be calculated This table can be created by calling the function CommInventory.createSummaryParamTable

**Returns:** A table with the following structure: cic_id - COL_INT position_date - COL_DATE_TIME quantity - COL_DOUBLE adj_quantity - COL_DOUBLE user_id - int last_update - COL_DATE_TIME

**Throws**
- OException - OException on error

**AvsFunction:** OTK_COMMINV_GetSummaryData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int cic_id = 20055; Table param = CommInventory.createSummaryParamTable(); param.addRow(); param.setInt(1, 1, cic_id); param.setDateTimeByParts(2, 1, OCalendar.parseString("08/03/2008"), 0); param.addRow(); param.setInt(1, 2, cic_id); param.setDateTimeByParts(2, 2, OCalendar.parseString("08/04/2008"), 0); Table results = CommInventory.calcSummaryData(param); results.viewTableForDebugging(); } }

### `createSummaryParamTable`

```java
public static Table createSummaryParamTable() throws OException
```

Helper function used to create the right structure of the parameter table to be filled and passed as an argument to the function CommInventory.calcSummaryData. MINIMUM_SYSTEM_VERSION: V10

**Returns:** A table with the following structure: cic_id - COL_INT position_date - COL_DATE_TIME

**Throws**
- OException - OException on error

**AvsFunction:** COMMINV_CreateSummaryParamTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int cic_id = 20055; Table param = CommInventory.createSummaryParamTable(); param.addRow(); param.setInt(1, 1, cic_id); param.setDateTimeByParts(2, 1, OCalendar.parseString("08/03/2008"), 0); param.addRow(); param.setInt(1, 2, cic_id); param.setDateTimeByParts(2, 2, OCalendar.parseString("08/04/2008"), 0); Table results = CommInventory.calcSummaryData(param); results.viewTableForDebugging(); } }

### `getNewCriteriaIdsAddedByTran`

```java
public static Table getNewCriteriaIdsAddedByTran( Table tranUserDataTable) throws OException
```

This function should be called only from a post-process plugin. It gets the list of the cic_ids (commodity inventory criteria ids) that have been generated by the transaction that called the currently running post-process plugin. A cic_id (commodity inventory criteria id) is a unique number that identifies a unique combination of transaction fields used to summarize the commodity inventory ledger data, which is stored in the database table comm_inv_ledger. The link between these fields and cic_ids is maintained in the database table comm_inv_criteria. The class CommInvCriteria could also be used for obtaining a cic_id corresponding to a certain grouping criteria combination and vice versa. Knowing the newly added cic_ids is usefull if the user needs for example to book new inventory deals associated with these cic_ids in the post-process plugin. MINIMUM_SYSTEM_VERSION: V10 SPECIFIC_CONTEXT: Can be run only from a post-process plugin

**Parameters**
- tranUserDataTable - the tran user data table read from argt

**Returns:** A table with one column : cic_id of type COL_INT.

**Throws**
- OException - OException on failure

**AvsFunction:** OTK_COMMINV_GetNewCriteriaIdsAddedByTranFromArgTable

**Example:** package com.customer.comm_inv; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CommInvPostprocess implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); if (argt.getColNum("Deal Info") <= 0) { throw new OException("Attempt to run a post process plugin in a wrong context"); } Table all_deals = argt.getTable("Deal Info", 1); if (Table.isTableValid(all_deals) <= 0) { throw new OException("Attempt to run a post process plugin in a wrong context"); } for (int row = 1; row <= all_deals.getNumRows(); row++) { Table userData = all_deals.getTable("tran_user_data", row); Table newIdsTbl = CommInventory.getNewCriteriaIdsAddedByTran(userData); Table modPosTbl = CommInventory.getSummaryPositionsInvalidatedByTran(userData); //Book new deals for the newly added inventory criteria combination if desired bookNewInventoryDeals(newIdsTbl); //Update summary positions for desired dates updateSummaryPositions(modPosTbl); //Trigger RTPE updates for affected inventory deals if desired updateInventoryRtpePositions(modPosTbl); } } private void updateInventoryRtpePositions(Table modPositionsTable) throws OException { if (Table.isTableValid(modPositionsTable) <= 0) { return; } int posDate = OCalendar.today(); int numRows = modPositionsTable.getNumRows(); int tranNum = 0; //To trigger RTPE updates, we just have to touch the desired deals. // That will trigger RTPE automatically for (int row = 1; row <= numRows; row++) { int cicId = modPositionsTable.getInt(1,row); int minimum_flow_date = modPositionsTable.getDate(2,row); if (minimum_flow_date <= posDate) { //get the deal number corresponding to cicId try { tranNum = CommInventory.getInvTranNumFromCicId(cicId); } catch (OException exception) { OConsole.oprint("Function Failure\n"); Util.exitFail(); } CommInventory.touchInvDeal(tranNum); } } } private void bookNewInventoryDeals(Table newCriteriasTable) throws OException { if (Table.isTableValid(newCriteriasTable) <= 0) { return; } newCriteriasTable.viewTableForDebugging(); int numRows = newCriteriasTable.getNumRows(); for (int row = 1; row <= numRows; row++) { //Book inventory deal here if does not already exist int cicId = newCriteriasTable.getInt(1, row); try { CommInventory.getInvTranNumFromCicId(cicId); } catch (OException exception) { CommInvCriteria cic = CommInvCriteria.create(cicId); bookInventoryDealForCriteria(cic); OConsole.oprint("Function Failure.\n"); Util.exitFail(); } } } private void updateSummaryPositions(Table modPosTbl) throws OException { if (Table.isTableValid(modPosTbl) <= 0) { return; } modPosTbl.viewTableForDebugging(); //As an example, update summary positions for today //This can be done for any desired date or list of dates int posDate = OCalendar.today(); //Create the summary parameter table. It will contain the list of positions we need to calculate Table paramTable = CommInventory.createSummaryParamTable(); int num_rows = modPosTbl.getNumRows(); for (int row = 1; row <= num_rows; row++) { int cicId = modPosTbl.getInt(1,row); int minFlowDate = modPosTbl.getDate(2, row); if (minFlowDate <= posDate) { int prow = paramTable.addRow(); paramTable.setInt(1,prow, cicId); paramTable.setDateTimeByParts(2,prow,posDate,0); } } //Calculate the summary positions Table outputTable = CommInventory.calcSummaryData(paramTable); outputTable.viewTableForDebugging(); } private void bookInventoryDealForCriteria(CommInvCriteria cic) throws OException { int internal_portfolio = cic.getPortfolio(); int internal_strategy = cic.getStrategy(); int location_id = cic.getLocation(); int unit = cic.getUnit(); Transaction tran = Transaction.defaultTranForToolset(TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()); tran.setField(TRANF_FIELD.TRANF_INS_TYPE.toInt(), 0, "", "COMM-INV"); tran.setField(TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt(), 0, "", "STUSCO_CRD_DOM_FF"); tran.setField(TRANF_FIELD.TRANF_EXTERNAL_BUNIT.toInt(), 0, "", "STUSCO_CRD_DOM_FF"); //Set all the tranf fields needed here try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception) { OConsole.oprint("Insert by status failed."); Util.exitFail(); } int deal_num = tran.getFieldInt(TRANF_FIELD.TRANF_TRAN_NUM.toInt()); OConsole.oprint("COMM-INV deal # " + deal_num + "created."); } }

### `getSummaryPositionsInvalidatedByTran`

```java
public static Table getSummaryPositionsInvalidatedByTran( Table tranUserDataTable) throws OException
```

This function should be called only from post-process plugin. It gets the list of the commodity inventory summary positions that are no longer valid due to the processing of the transaction that triggered the currently running post-process plugin. The list is provided in the form of a table with 2 columns: cic_id and minimum_flow_date. All position dates associated with the cic_id, that are greater or equal to the minimum flow date are basically invalid. A cic_id (commodity inventory criteria id) is a unique number that identifies a unique combination of transaction fields used to summarize the commodity inventory ledger data, which is stored in the database table comm_inv_ledger. The link between these fields and cic_ids is maintained in the database table comm_inv_criteria. The class CommInvCriteria could also be used for obtaining a cic_id corresponding to a certain grouping criteria combination and vice versa. Knowing this list is useful if the user wants for example to keep the summary positions, stored in the table comm_inv_summary, up to date by calcaulting them in the post-process plugin using the function CommInventory.calcSummaryData for each desired postion date and cic_id. MINIMUM_SYSTEM_VERSION: V10 SPECIFIC_CONTEXT: Can be run from a post-process plugin only

**Parameters**
- tranUserDataTable - tran user data table read from argt

**Returns:** A table with the following columns: cic_id - COL_INT min_flow_date - COL_DATE_TIME

**Throws**
- OException - OException on failure

**AvsFunction:** OTK_COMMINV_GetSummaryPositionsInvalidatedByTranFromArgt

**Example:** package com.customer.comm_inv; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CommInvPostprocess implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); if (argt.getColNum("Deal Info") <= 0) { throw new OException("Attempt to run a post process plugin in a wrong context"); } Table all_deals = argt.getTable("Deal Info", 1); if (Table.isTableValid(all_deals) <= 0) { throw new OException("Attempt to run a post process plugin in a wrong context"); } for (int row = 1; row <= all_deals.getNumRows(); row++) { Table userData = all_deals.getTable("tran_user_data", row); Table newIdsTbl = CommInventory.getNewCriteriaIdsAddedByTran(userData); Table modPosTbl = CommInventory.getSummaryPositionsInvalidatedByTran(userData); //Book new deals for the newly added inventory criteria combination if desired bookNewInventoryDeals(newIdsTbl); //Update summary positions for desired dates updateSummaryPositions(modPosTbl); //Trigger RTPE updates for affected inventory deals if desired updateInventoryRtpePositions(modPosTbl); } } private void updateInventoryRtpePositions(Table modPositionsTable) throws OException { if (Table.isTableValid(modPositionsTable) <= 0) { return; } int posDate = OCalendar.today(); int numRows = modPositionsTable.getNumRows(); int tranNum = 0; //To trigger RTPE updates, we just have to touch the desired deals. // That will trigger RTPE automatically for (int row = 1; row <= numRows; row++) { int cicId = modPositionsTable.getInt(1,row); int minimum_flow_date = modPositionsTable.getDate(2,row); if (minimum_flow_date <= posDate) { //get the deal number corresponding to cicId try { tranNum = CommInventory.getInvTranNumFromCicId(cicId); } catch (OException exception) { OConsole.oprint("Function Failure\n"); Util.exitFail(); } CommInventory.touchInvDeal(tranNum); } } } private void bookNewInventoryDeals(Table newCriteriasTable) throws OException { if (Table.isTableValid(newCriteriasTable) <= 0) { return; } newCriteriasTable.viewTableForDebugging(); int numRows = newCriteriasTable.getNumRows(); for (int row = 1; row <= numRows; row++) { //Book inventory deal here if does not already exist int cicId = newCriteriasTable.getInt(1, row); try { CommInventory.getInvTranNumFromCicId(cicId); } catch (OException exception) { CommInvCriteria cic = CommInvCriteria.create(cicId); bookInventoryDealForCriteria(cic); OConsole.oprint("Function Failure.\n"); Util.exitFail(); } } } private void updateSummaryPositions(Table modPosTbl) throws OException { if (Table.isTableValid(modPosTbl) <= 0) { return; } modPosTbl.viewTableForDebugging(); //As an example, update summary positions for today //This can be done for any desired date or list of dates int posDate = OCalendar.today(); //Create the summary parameter table. It will contain the list of positions we need to calculate Table paramTable = CommInventory.createSummaryParamTable(); int num_rows = modPosTbl.getNumRows(); for (int row = 1; row <= num_rows; row++) { int cicId = modPosTbl.getInt(1,row); int minFlowDate = modPosTbl.getDate(2, row); if (minFlowDate <= posDate) { int prow = paramTable.addRow(); paramTable.setInt(1,prow, cicId); paramTable.setDateTimeByParts(2,prow,posDate,0); } } //Calculate the summary positions Table outputTable = CommInventory.calcSummaryData(paramTable); outputTable.viewTableForDebugging(); } private void bookInventoryDealForCriteria(CommInvCriteria cic) throws OException { int internal_portfolio = cic.getPortfolio(); int internal_strategy = cic.getStrategy(); int location_id = cic.getLocation(); int unit = cic.getUnit(); Transaction tran = Transaction.defaultTranForToolset(TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()); tran.setField(TRANF_FIELD.TRANF_INS_TYPE.toInt(), 0, "", "COMM-INV"); tran.setField(TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt(), 0, "", "STUSCO_CRD_DOM_FF"); tran.setField(TRANF_FIELD.TRANF_EXTERNAL_BUNIT.toInt(), 0, "", "STUSCO_CRD_DOM_FF"); //Set all the tranf fields needed here try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception) { OConsole.oprint("Insert by status failed."); Util.exitFail(); } int deal_num = tran.getFieldInt(TRANF_FIELD.TRANF_TRAN_NUM.toInt()); OConsole.oprint("COMM-INV deal # " + deal_num + "created."); } }

### `updateLedger`

```java
public static int updateLedger(int tran_num) throws OException
```

This function creates or updates the commodity inventory ledger data for the specified deal by causing it to go through the normal booking process for the sole purpose of generating its commodity ledger data. The deal version number is incremented as part of this process but nothing else gets changed. This function is particularly usefull for processing the commodity inventory for existing deals in bulk. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- tran_num - The transaction number to process

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success or an error code otherwise.

**Throws**
- OException - OException on error

**AvsFunction:** COMMINV_UpdateLedger

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num = 22064; CommInventory.updateLedger(tran_num); } }

### `touchInvDeal`

```java
public static int touchInvDeal(int tran_num) throws OException
```

This function is used to to touch a commodity inventory deal by incrementing its version. It does not change any thing else in the deal. This is usually done to trigger RTPE updates for the deal to reflect changes in the commodity inventory that is associated with it. For example a post-process plugin could be setup to do this each time a commodity deal, that impacts the inventory is processed. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- tran_num - The number of the inventory transaction to touch

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success or an error code on failure.

**Throws**
- OException - OException on failure

**AvsFunction:** COMMINV_TouchInventoryDeal

**Example:** package com.customer.comm_inv; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Create a table that contain the summary positions to calculate Table param = CommInventory.createSummaryParamTable(); param.addRow(); param.setInt(1, 1, 20055); param.setDateTimeByParts(2, 1, OCalendar.parseString("08/03/2008"), 0); param.addRow(); param.setInt(1, 2, 20055); param.setDateTimeByParts(2, 2, OCalendar.parseString("08/04/2008"), 0); //Update summary positions for desired cic_ids and dates CommInventory.calcSummaryData(param); //Trigger RTPE updates for deals associated with the specified cic_ids if desired updateInventoryRtpePositions(param); } private void updateInventoryRtpePositions(Table modPositionsTable) throws OException { if (Table.isTableValid(modPositionsTable) <= 0) { return; } int posDate = OCalendar.today(); int numRows = modPositionsTable.getNumRows(); int tranNum = 0; //To trigger RTPE updates, we just have to touch the desired deals. // That will trigger RTPE automatically for (int row = 1; row <= numRows; row++) { int cicId = modPositionsTable.getInt(1, row); int minimum_flow_date = modPositionsTable.getDate(2, row); if (minimum_flow_date <= posDate) { //get the deal number corresponding to cicId try { tranNum = CommInventory.getInvTranNumFromCicId(cicId); } catch (OException exception) { OConsole.oprint("Function Failure\n"); Util.exitFail(); } CommInventory.touchInvDeal(tranNum); } } } }

### `getInvTranNumFromCicId`

```java
public static int getInvTranNumFromCicId(int cic_id) throws OException
```

Gets the tran number of the comm inventory deal associated with the passed in cic_id. A cic_id (commodity inventory criteria id) is a unique number that identifies a unique combination of criteria fields (transaction fields) used to summarize the commodity inventory ledger data, which is stored in the database table comm_inv_ledger. Commodity inventory deals are used to do valuation on these summarized inventory records. The function gets the grouping criteria fields (portolio, strategy, location, unit . ) associated with cic_id by looking into the table comm_inv_criteria. It then looks for a commodity inventory deal that matches these criteria. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- cic_id - comm inventory criteria id

**Returns:** Return the tran number corresponding to cic_id O if none was found

**Throws**
- OException - OException on error

**AvsFunction:** OTK_COMMINV_GetInvTranNumFromCicId

**Example:** package com.customer.comm_inv; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Create a table that contain the summary positions to calculate Table param = CommInventory.createSummaryParamTable(); param.addRow(); param.setInt(1, 1, 20055); param.setDateTimeByParts(2, 1, OCalendar.parseString("08/03/2008"), 0); param.addRow(); param.setInt(1, 2, 20055); param.setDateTimeByParts(2, 2, OCalendar.parseString("08/04/2008"), 0); //Update summary positions for desired cic_ids and dates CommInventory.calcSummaryData(param); //Trigger RTPE updates for deals associated with the specified cic_ids if desired updateInventoryRtpePositions(param); } private void updateInventoryRtpePositions(Table modPositionsTable) throws OException { if (Table.isTableValid(modPositionsTable) <= 0) { return; } int posDate = OCalendar.today(); int numRows = modPositionsTable.getNumRows(); int tranNum = 0; //To trigger RTPE updates, we just have to touch the desired deals. // That will trigger RTPE automatically for (int row = 1; row <= numRows; row++) { int cicId = modPositionsTable.getInt(1,row); int minimum_flow_date = modPositionsTable.getDate(2,row); if (minimum_flow_date <= posDate) { //get the deal number corresponding to cicId try { tranNum = CommInventory.getInvTranNumFromCicId(cicId); } catch (OException exception) { OConsole.oprint("Function Failure\n"); Util.exitFail(); } CommInventory.touchInvDeal(tranNum); } } } }

### `getCicIdFromInvTranNum`

```java
public static int getCicIdFromInvTranNum(int inv_tran_num) throws OException
```

Gets the cic_id associated with a commodity inventory deal. A cic_id (commodity inventory criteria id) is a unique number that identifies a unique combination of criteria fields (transaction fields) used to summarize the commodity inventory ledger data, which is stored in the database table comm_inv_ledger. Commodity inventory deals are used to do valuation on these summarized inventory records. The function gets the grouping criteria fields (portolio, strategy, location, unit . ) from the deal and finds the corresponding cic_id by looking up the table comm_inv_criteria. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- inv_tran_num - int - the transaction number of a comm inventory deal

**Returns:** The cic_id corresponding to the inventory deal. 0 if there is no such record.

**Throws**
- OException - OException on error

**AvsFunction:** OTK_COMMINV_GetCicIdFromInvTranNum

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num = 20001; int cic_id = CommInventory.getCicIdFromInvTranNum(tran_num); OConsole.oprint(cic_id); //Create a table that contain the summary positions to calculate Table param = CommInventory.createSummaryParamTable(); param.addRow(); param.setInt(1, 1, cic_id); param.setDateTimeByParts(2, 1, OCalendar.parseString("08/03/2008"), 0); param.addRow(); param.setInt(1, 2, cic_id); param.setDateTimeByParts(2, 2, OCalendar.parseString("08/04/2008"), 0); //Update summary positions for desired cic_ids and dates CommInventory.calcSummaryData(param); } }

### `rollup`

```java
public static int rollup(int deal_num, ODateTime rollup_date, COMM_INV_ROLLUP_LEVEL_ENUM rollup_level) throws OException
```

When the comm_inv_ledger table becomes too big, it is recommended to roll up old records by summarizing them and removing the nolonger needed details. This is the purpose of this function. The function takes a deal number, a roll up date and a roll up level as input. It loads all the inventory ledger data associated with the deal from the database. It summarizes it based on the roll up date and roll up level specified. It then deletes all the old data from the database and replace it with the summarized one. The roll up level controls how the data is summarized. possible values are the ones in the enumeration COMM_INV_ROLLUP_LEVEL_ENUM. Below is a description of how the data get summarized for each level: -CI_ROLLUP_LEVEL_NONE: If this is the first time the deal is being rolled up, calling the function with this level will have no impact. If however the deal has already been rolled up, calling this function will cause the deal to get unrolled. All the detail data will be regenerated for it. In both cases the roll up date is ignored. -CI_ROLLUP_LEVEL_PROFILE: At this level, data within each cic_id (comm inventory criteria id), deal unit, param and profile in the deal ledger data, loaded from the database, will be summarized if all the flow dates in it are equal or less than the roll up date. If there is one single flow date that is greater than the rollup date, the records will not get rolled up. The result of the rollup will be one single row for each cic_id, deal_unit, param and profile sequence number. the flow date in this roll up row will be the maximum flow date in all the rolled up records. The inventory quantities and deal quantities are the sum of the corresponding quantities in all the rolled up records. -CI_ROLLUP_LEVEL_PARAM: At this level, data within each cic_id (comm inventory criteria id), deal unit and param in the deal ledger data, loaded from the database, will be summarized if all the flow dates in it are equal or less than the roll up date. If there is one single flow date that is greater than the rollup date, the records will not get rolled up. The result of the rollup will be one single row for each cic_id, deal unit and param. The flow date in this roll up row will be the maximum flow date in all the rolled up records. The inventory quantities and deal quantities are the sum of the corresponding quantities in all the rolled up records. The profile sequence number will be set to -1 since all detail data at the profile level is nolonger available. -CI_ROLLUP_LEVEL_DEAL: At this level, data within each cic_id (comm inventory criteria id), deal unit in the deal ledger data, loaded from the database, will be summarized if all the flow dates in it are equal or less than the roll up date. If there is one single flow date that is greater than the rollup date, the records will not get rolled up. The result of the rollup will be one single row for each cic_id and deal unit. The flow date in this roll up row will be the maximum flow date in all the rolled up records. The inventory quantities and deal quantities are the sum of the corresponding quantities in all the rolled up records. The param and profile sequence numbers will be set to -1 since all data at the param and profile level is nolonger available. -CI_ROLLUP_LEVEL_CIC_ID: Rolling up at this level requires the deal to be purged first from the database. This is because once a deal is rolled up at this level, all of its inventory details get lost including the deal number itself. there is no way to unroll its ledger data or fix it after a possible amendement. At this level, data within each cic_id (comm inventory criteria id) in the deal ledger data, loaded from the database, will be summarized. The roll up date is ignored in this case. The result of the rollup will be one single row for each cic_id. The flow date in this roll up row will be the maximum flow date in all the rolled up records. The inventory quantities are the sum of the corresponding quantities in all the rolled up records. The deal unit will be set to -1 since all details at the deal level are nolong available. The deal quantities will be set to 0.0 since they cannot be summarized due to the fact that the summary row might contain records from different deal units. The deal, param and profile sequence numbers will be set to -1 since all data at the deal, param and profile level is nolonger available. Each cic_id can have at most one single row where deal_num = -1. this row holds the inventory quantities for all purged deals. the flow date in this row is the maximum flow date from all the summarized deals. The row is updated each time a purged deal gets rolled up at this level. Note: Rolling up a deal that has already been rolled up is equivalent to unrolling it first and then rolling it up again to the new level and date.

**Parameters**
- deal_num - the number of the deal to roll up
- rollup_date - rollup target date. Only records that have a flow date equal or earlier than this date will be considered for rollup
- rollup_level - rollup level. It specifies at what level the deal inventory records should be rolled up. possible levels are the values in the enum COMM_INV_ROLLUP_LEVEL_ENUM

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success an error code otherwise

**Throws**
- OException - OException

**AvsFunction:** OTK_COMMINV_LedgerRollup

**Example:** package com.customer.comm_inv; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RollupTest implements IScript { public void execute(IContainerContext context) throws OException { int dealNum = 22084; ODateTime rollupDate = ODateTime.strToDateTime("09/30/2008"); CommInventory.rollup(dealNum, rollupDate, COMM_INV_ROLLUP_LEVEL_ENUM.CI_ROLLUP_LEVEL_DEAL); rollupDate.destroy(); } }

### `calcMonthlySummaryData`

```java
public static int calcMonthlySummaryData( Table param_table, Table summary_table, Table monthly_summary_table) throws OException
```

This functions takes three table arguments in its parameter list. The first argument is a table that contains a cic_id and a position date in each row. The second and third arguments are tables initialized with TABLE.tableNew() function. Allocating and deallocating these tables is the responsibility of the caller. A cic_id (commodity inventory criteria id) is a unique number that identifies a unique combination of transaction fields used to summarize the commodity inventory ledger data, which is stored in the database table comm_inv_ledger. The link between these fields and cic_ids is maintained in the database table comm_inv_criteria. The class CommInvCriteria could also be used for obtaining a cic_id corresponding to a certain grouping criteria combination and vice versa. For each row in the parameter table, the function looks into the database table comm_inv_summary table to see if the record exists and is up to date. If that is the case it reads it without further processing, otherwise it calculates the summary positions directly from the ledger table, then it updates the summary table, which is passed as the second argument before returning the record. The summary table contains one record for each row in the parameter table. The Summary Table has the following structure on function return: cic_id - COL_INT position_date - COL_DATE_TIME quantity - COL_DOUBLE adj_quantity - COL_DOUBLE user_id - int last_update - COL_DATE_TIME The third table argument contains a Monthly Summary Table after the fucntion return. This table has records which are already present in the Summary Table, which is the second argument of the function. Only the records are further classified into different months depending upon their flow dates. This data is also populated in the comm_inv_summary_monthly table. The Monthly Summary Table has the same structure as the Summary Table with two extra columns namely flow_date_start and flow_date_end, indicating the range of flow dates which are accumulated in one record. The Monthly Summary Table has the following structure on function return: cic_id - COL_INT quantity - COL_DOUBLE adj_quantity - COL_DOUBLE flow_date_start - COL_DATE_TIME flow_date_end - COL_DATE_TIME user_id - int last_update - COL_DATE_TIME MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- param_table - A table with 2 columns: cic_id(COL_INT) - the commodity inventory criteria id position_date(COL_DATE_TIME) - the position date for which the summary position is to be calculated
- summary_table - A table initialized with TABLE.tableNew()
- monthly_summary_table - A table initialized with TABLE.tableNew()

**Returns:** OLF_RETURN_SUCCEED on success and OException on Failure

**Throws**
- OException

**AvsFunction:** OTK_COMMINV_GetMonthlySummaryData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int cic_id = 20055; Table param = CommInventory.createSummaryParamTable(); param.addRow(); param.setInt(1, 1, cic_id); param.setDateTimeByParts(2, 1, OCalendar.parseString("08/03/2008"), 0); param.addRow(); param.setInt(1, 2, cic_id); param.setDateTimeByParts(2, 2, OCalendar.parseString("08/04/2008"), 0); Table summary = Table.tableNew(); Table monthlySummary = Table.tableNew(); try { CommInventory.calcMonthlySummaryData(param, summary, monthlySummary); } catch (OException e) { OConsole.oprint("\nFAILED \nError = " + e.getMessage() + "\n"); } summary.viewTableForDebugging(); monthlySummary.viewTableForDebugging(); param.destroy(); summary.destroy(); monthlySummary.destroy(); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Transaction tran = null; int numTrans = OpService.retrieveNumTrans(); for (int i = 1; i <= numTrans; i++) { try { tran = OpService.retrieveOriginalTran(i); } catch (OException exception) { OConsole.oprint("Failed to retrieve copy of transaction " + i); Util.exitFail(); } CommInventory.enableProcessing(tran); } } }
```

```java
package com.customer.comm_inv; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CommInvPreprocess implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); int i; int numTrans = OpService.retrieveNumTrans(); for (i = 1; i <= numTrans; i++) { Transaction tran = OpService.retrieveOriginalTran(i); CommInventory.enableProcessingForDelete(tran); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int cic_id = 20055; Table param = CommInventory.createSummaryParamTable(); param.addRow(); param.setInt(1, 1, cic_id); param.setDateTimeByParts(2, 1, OCalendar.parseString("08/03/2008"), 0); param.addRow(); param.setInt(1, 2, cic_id); param.setDateTimeByParts(2, 2, OCalendar.parseString("08/04/2008"), 0); Table results = CommInventory.calcSummaryData(param); results.viewTableForDebugging(); } }
```

```java
package com.customer.comm_inv; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CommInvPostprocess implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); if (argt.getColNum("Deal Info") <= 0) { throw new OException("Attempt to run a post process plugin in a wrong context"); } Table all_deals = argt.getTable("Deal Info", 1); if (Table.isTableValid(all_deals) <= 0) { throw new OException("Attempt to run a post process plugin in a wrong context"); } for (int row = 1; row <= all_deals.getNumRows(); row++) { Table userData = all_deals.getTable("tran_user_data", row); Table newIdsTbl = CommInventory.getNewCriteriaIdsAddedByTran(userData); Table modPosTbl = CommInventory.getSummaryPositionsInvalidatedByTran(userData); //Book new deals for the newly added inventory criteria combination if desired bookNewInventoryDeals(newIdsTbl); //Update summary positions for desired dates updateSummaryPositions(modPosTbl); //Trigger RTPE updates for affected inventory deals if desired updateInventoryRtpePositions(modPosTbl); } } private void updateInventoryRtpePositions(Table modPositionsTable) throws OException { if (Table.isTableValid(modPositionsTable) <= 0) { return; } int posDate = OCalendar.today(); int numRows = modPositionsTable.getNumRows(); int tranNum = 0; //To trigger RTPE updates, we just have to touch the desired deals. // That will trigger RTPE automatically for (int row = 1; row <= numRows; row++) { int cicId = modPositionsTable.getInt(1,row); int minimum_flow_date = modPositionsTable.getDate(2,row); if (minimum_flow_date <= posDate) { //get the deal number corresponding to cicId try { tranNum = CommInventory.getInvTranNumFromCicId(cicId); } catch (OException exception) { OConsole.oprint("Function Failure\n"); Util.exitFail(); } CommInventory.touchInvDeal(tranNum); } } } private void bookNewInventoryDeals(Table newCriteriasTable) throws OException { if (Table.isTableValid(newCriteriasTable) <= 0) { return; } newCriteriasTable.viewTableForDebugging(); int numRows = newCriteriasTable.getNumRows(); for (int row = 1; row <= numRows; row++) { //Book inventory deal here if does not already exist int cicId = newCriteriasTable.getInt(1, row); try { CommInventory.getInvTranNumFromCicId(cicId); } catch (OException exception) { CommInvCriteria cic = CommInvCriteria.create(cicId); bookInventoryDealForCriteria(cic); OConsole.oprint("Function Failure.\n"); Util.exitFail(); } } } private void updateSummaryPositions(Table modPosTbl) throws OException { if (Table.isTableValid(modPosTbl) <= 0) { return; } modPosTbl.viewTableForDebugging(); //As an example, update summary positions for today //This can be done for any desired date or list of dates int posDate = OCalendar.today(); //Create the summary parameter table. It will contain the list of positions we need to calculate Table paramTable = CommInventory.createSummaryParamTable(); int num_rows = modPosTbl.getNumRows(); for (int row = 1; row <= num_rows; row++) { int cicId = modPosTbl.getInt(1,row); int minFlowDate = modPosTbl.getDate(2, row); if (minFlowDate <= posDate) { int prow = paramTable.addRow(); paramTable.setInt(1,prow, cicId); paramTable.setDateTimeByParts(2,prow,posDate,0); } } //Calculate the summary positions Table outputTable = CommInventory.calcSummaryData(paramTable); outputTable.viewTableForDebugging(); } private void bookInventoryDealForCriteria(CommInvCriteria cic) throws OException { int internal_portfolio = cic.getPortfolio(); int internal_strategy = cic.getStrategy(); int location_id = cic.getLocation(); int unit = cic.getUnit(); Transaction tran = Transaction.defaultTranForToolset(TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()); tran.setField(TRANF_FIELD.TRANF_INS_TYPE.toInt(), 0, "", "COMM-INV"); tran.setField(TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt(), 0, "", "STUSCO_CRD_DOM_FF"); tran.setField(TRANF_FIELD.TRANF_EXTERNAL_BUNIT.toInt(), 0, "", "STUSCO_CRD_DOM_FF"); //Set all the tranf fields needed here try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception) { OConsole.oprint("Insert by status failed."); Util.exitFail(); } int deal_num = tran.getFieldInt(TRANF_FIELD.TRANF_TRAN_NUM.toInt()); OConsole.oprint("COMM-INV deal # " + deal_num + "created."); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num = 22064; CommInventory.updateLedger(tran_num); } }
```

```java
package com.customer.comm_inv; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Create a table that contain the summary positions to calculate Table param = CommInventory.createSummaryParamTable(); param.addRow(); param.setInt(1, 1, 20055); param.setDateTimeByParts(2, 1, OCalendar.parseString("08/03/2008"), 0); param.addRow(); param.setInt(1, 2, 20055); param.setDateTimeByParts(2, 2, OCalendar.parseString("08/04/2008"), 0); //Update summary positions for desired cic_ids and dates CommInventory.calcSummaryData(param); //Trigger RTPE updates for deals associated with the specified cic_ids if desired updateInventoryRtpePositions(param); } private void updateInventoryRtpePositions(Table modPositionsTable) throws OException { if (Table.isTableValid(modPositionsTable) <= 0) { return; } int posDate = OCalendar.today(); int numRows = modPositionsTable.getNumRows(); int tranNum = 0; //To trigger RTPE updates, we just have to touch the desired deals. // That will trigger RTPE automatically for (int row = 1; row <= numRows; row++) { int cicId = modPositionsTable.getInt(1, row); int minimum_flow_date = modPositionsTable.getDate(2, row); if (minimum_flow_date <= posDate) { //get the deal number corresponding to cicId try { tranNum = CommInventory.getInvTranNumFromCicId(cicId); } catch (OException exception) { OConsole.oprint("Function Failure\n"); Util.exitFail(); } CommInventory.touchInvDeal(tranNum); } } } }
```

```java
package com.customer.comm_inv; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Create a table that contain the summary positions to calculate Table param = CommInventory.createSummaryParamTable(); param.addRow(); param.setInt(1, 1, 20055); param.setDateTimeByParts(2, 1, OCalendar.parseString("08/03/2008"), 0); param.addRow(); param.setInt(1, 2, 20055); param.setDateTimeByParts(2, 2, OCalendar.parseString("08/04/2008"), 0); //Update summary positions for desired cic_ids and dates CommInventory.calcSummaryData(param); //Trigger RTPE updates for deals associated with the specified cic_ids if desired updateInventoryRtpePositions(param); } private void updateInventoryRtpePositions(Table modPositionsTable) throws OException { if (Table.isTableValid(modPositionsTable) <= 0) { return; } int posDate = OCalendar.today(); int numRows = modPositionsTable.getNumRows(); int tranNum = 0; //To trigger RTPE updates, we just have to touch the desired deals. // That will trigger RTPE automatically for (int row = 1; row <= numRows; row++) { int cicId = modPositionsTable.getInt(1,row); int minimum_flow_date = modPositionsTable.getDate(2,row); if (minimum_flow_date <= posDate) { //get the deal number corresponding to cicId try { tranNum = CommInventory.getInvTranNumFromCicId(cicId); } catch (OException exception) { OConsole.oprint("Function Failure\n"); Util.exitFail(); } CommInventory.touchInvDeal(tranNum); } } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num = 20001; int cic_id = CommInventory.getCicIdFromInvTranNum(tran_num); OConsole.oprint(cic_id); //Create a table that contain the summary positions to calculate Table param = CommInventory.createSummaryParamTable(); param.addRow(); param.setInt(1, 1, cic_id); param.setDateTimeByParts(2, 1, OCalendar.parseString("08/03/2008"), 0); param.addRow(); param.setInt(1, 2, cic_id); param.setDateTimeByParts(2, 2, OCalendar.parseString("08/04/2008"), 0); //Update summary positions for desired cic_ids and dates CommInventory.calcSummaryData(param); } }
```

```java
package com.customer.comm_inv; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RollupTest implements IScript { public void execute(IContainerContext context) throws OException { int dealNum = 22084; ODateTime rollupDate = ODateTime.strToDateTime("09/30/2008"); CommInventory.rollup(dealNum, rollupDate, COMM_INV_ROLLUP_LEVEL_ENUM.CI_ROLLUP_LEVEL_DEAL); rollupDate.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int cic_id = 20055; Table param = CommInventory.createSummaryParamTable(); param.addRow(); param.setInt(1, 1, cic_id); param.setDateTimeByParts(2, 1, OCalendar.parseString("08/03/2008"), 0); param.addRow(); param.setInt(1, 2, cic_id); param.setDateTimeByParts(2, 2, OCalendar.parseString("08/04/2008"), 0); Table summary = Table.tableNew(); Table monthlySummary = Table.tableNew(); try { CommInventory.calcMonthlySummaryData(param, summary, monthlySummary); } catch (OException e) { OConsole.oprint("\nFAILED \nError = " + e.getMessage() + "\n"); } summary.viewTableForDebugging(); monthlySummary.viewTableForDebugging(); param.destroy(); summary.destroy(); monthlySummary.destroy(); } }
```

## Provenance

Embedded pages: `CommInventory.html`, `CommInventory_1.html`
