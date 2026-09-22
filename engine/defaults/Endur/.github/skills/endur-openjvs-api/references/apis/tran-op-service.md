# TranOpService

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class TranOpService extends java.lang.Object`

This class provides functionality for dealing with trade transactions objects specifically during Operation Service Procesing.

## Constructors

### `TranOpService`

```java
public TranOpService()
```

No description documented.

## Methods

### `reEvaluateTrades`

```java
public static int reEvaluateTrades(int qid) throws OException
```

This method takes a Query Id and processes all trades in that Query to TSIP_REEVALUATE_TRADES. No changes are made to the trades. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- qid - Query Id

**Returns:** OLF_RETURN_SUCCEED on success

**Throws**
- OException

**AvsFunction:** TRAN_OPSERVICE_ReEvaluateTradesByQid

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid; Table tblTrades; tblTrades = Table.tableNew(); tblTrades.addCol("deal_num", COL_TYPE_ENUM.COL_INT); tblTrades.addNumRows(2); tblTrades.setInt(1, 1, 36621); tblTrades.setInt(1, 1, 36624); qid = Query.tableQueryInsert(tblTrades, "deal_num", "query_result"); try { TranOpService.reEvaluateTrades(qid); OConsole.oprint("reEvaluate Trade\n"); } catch (OException oe){ OConsole.oprint("Failed to reEvaluate Trade\n"); } } }

### `reEvaluateTrade`

```java
public static int reEvaluateTrade( Transaction tran) throws OException
```

This method takes a Transaction and processes the trade to TSIP_REEVALUATE_TRADES. No changes are made to the trade. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- tran - A valid Transaction Pointer

**Throws**
- OException

**AvsFunction:** TRAN_OPSERVICE_ReEvaluateTrade

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReEvaluateTradeByTran implements IScript { @Override public void execute(IContainerContext context) throws OException { Transaction tran; tran = Transaction.retrieve(154125); try { TranOpService.reEvaluateTrade(tran); OConsole.oprint("reEvaluate Trade\n"); } catch (OException oe){ OConsole.oprint("Failed to reEvaluate Trade\n"); } } }

### `syncDealVersions`

```java
public static int syncDealVersions() throws OException
```

This method can be used only in a Trading Opservice Pre-Process script. It checks if each tran is either up to date, or out of date and all version changes since our version are due only to deal locking/unlocking. If so, it updates the tran in memory with the new version number. This allows trans to be processed that are out of date only due to deal locking/unlocking, which does not change any deal parameters except for the version number, the lock type and lock user. This method returns 1 if all deals are either up to date or were successfully synced to the current version, and 0 otherwise. An exception is not thrown in this case. MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: This method can be used only in a Trading Opservice Pre-Process script.

**Returns:** 1 on success. 0 if one or more deals are out of date and cannot be synced. < 0 on database error

**Throws**
- OException - OException if invalid arguments or database errors occur. OException is not thrown if function returns 0.

**AvsFunction:** TRAN_OPSERVICE_SyncDealVersions

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class helloworld2 implements IScript { public void execute(IContainerContext context) throws OException { try { int ret = TranOpService.syncDealVersions(); if (ret == 0) { OpService.serviceFail("Unable to sync out-of-date deals. Information must be refreshed.", 0); } else if (ret == 2) // Deals not changed, but are locked by Settlement Desktop. This condition should resolve itself shortly { OpService.serviceFail("Deal is temporarily locked while a Settlement Desktop Document is being processed. Please wait a moment and try again.", 0); } } catch (OException e) { OpService.serviceFail(e.getMessage(), 0); } } }

### `setAPMRequestPriority`

```java
public static int setAPMRequestPriority(int Priority) throws OException
```

Sets the Request Priority for an individual deal update (post-process job). Set the Request Priority from the pre-process script specified in the APM Service->General->Incremental->Ops Pre-Process Script property. This priority will be sent with the grid request for running the post-process scripts. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- Priority - This priority will be sent with the grid request for running the post-process scripts. Must be a positive number > 0 and the greater the number the higher the priority.

**Returns:** OLF_RETURN_SUCCEED on success < 0 on errors

**Throws**
- OException - OException if an invalid priority is specified.

**AvsFunction:** TRAN_OPSERVICE_SetAPMRequestPriority

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { TranOpService.setAPMRequestPriority(5); OConsole.oprint("SetAPMRequestPriority Done\n"); } catch (OException oe) { OConsole.oprint("Failed to SetAPMRequestPriority\n"); } } }

### `setAPMRequestPriority`

```java
public static int setAPMRequestPriority(int Priority, SERVICE_MGR_ENGINES_ENUM service_type) throws OException
```

Sets the Request Priority for an individual deal update (post-process job). Set the Request Priority from the pre-process script specified in the APM Service->General->Incremental->Ops Pre-Process Script property. This priority will be sent with the grid request for running the post-process scripts. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- Priority - This priority will be sent with the grid request for running the post-process scripts. Must be a positive number > 0 and the greater the number the higher the priority.
- service_type - This is the APM service type (ie. SERVICE_MGR_ENGINES_ENUM.APM_SERVICE_ID or SERVICE_MGR_ENGINES_ENUM.APM_NOM_SERVICE_ID).

**Returns:** OLF_RETURN_SUCCEED on success < 0 on errors

**Throws**
- OException - OException if an invalid priority is specified.

**AvsFunction:** TRAN_OPSERVICE_SetAPMRequestPriority

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { TranOpService.setAPMRequestPriority(5, SERVICE_MGR_ENGINES_ENUM.APM_NOM_SERVICE_ID); OConsole.oprint("SetAPMRequestPriority Done\n"); } catch (OException oe) { OConsole.oprint("Failed to SetAPMRequestPriority\n"); } } }

### `reEvaluateTradesForMarketDataChange`

```java
public static int reEvaluateTradesForMarketDataChange( Table dealData, int marketDataType) throws OException
```

Trading Operation Services definition Post Processing will be invoked for each ops_defn_id and all corresponding deals specified in the dealData table. Deals are processed with TSIP_REEVALUATE_TRADES_FOR_MARKET_DATA status. The method will not be booking deals. It will load all the deal information from the DB and invoke the Post Processing directly bypassing the processing performed during deal booking. Can be called from 'Market Index' or 'Market Vol/Corr' Ops Service to trigger APM Incremental processing on Market Data changes. MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- dealData - A flat table with 'deal_tracking_num' and 'ops_defn_id' columns. Each deal_tracking_num can have multiple ops_defn_ids associated with it.
- marketDataType - An id representing the market data (universal, close, user defined close, etc.) The value should be an entry from the idx_market_data_type DB table.

**Returns:** OLF_RETURN_SUCCEED on success

**Throws**
- OException

**AvsFunction:** TRAN_OPSERVICE_ReEvaluateTradesForMarketDataChange

**Example:** package com.customer.reevaluatetradesformarketdatachange; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReEvaluateTradesForMarketDataChangeScript implements IScript { public void execute(IContainerContext context) throws OException { Table dealData = null; try { OConsole.oprint("Start ReEvaluateTradesForMarketDataChange Script Processing\n"); dealData = Table.tableNew(); dealData.addCols("I('deal_tracking_num'), I(ops_defn_id)"); dealData.setRowValues(dealData.addRow(), "40188, 20048"); dealData.setRowValues(dealData.addRow(), "40188, 20049"); dealData.setRowValues(dealData.addRow(), "40187, 20049"); int marketDataType = 2; //Closing=1, Universal=2 int retVal = TranOpService.reEvaluateTradesForMarketDataChange(dealData, marketDataType); OConsole.oprint("End ReEvaluateTradesForMarketDataChange Script Processing\n"); } catch (Exception e) { Util.exitFail("Error reevaluating trades for Market Data change..." + e.toString()); } finally { dealData.destroy(); } } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid; Table tblTrades; tblTrades = Table.tableNew(); tblTrades.addCol("deal_num", COL_TYPE_ENUM.COL_INT); tblTrades.addNumRows(2); tblTrades.setInt(1, 1, 36621); tblTrades.setInt(1, 1, 36624); qid = Query.tableQueryInsert(tblTrades, "deal_num", "query_result"); try { TranOpService.reEvaluateTrades(qid); OConsole.oprint("reEvaluate Trade\n"); } catch (OException oe){ OConsole.oprint("Failed to reEvaluate Trade\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReEvaluateTradeByTran implements IScript { @Override public void execute(IContainerContext context) throws OException { Transaction tran; tran = Transaction.retrieve(154125); try { TranOpService.reEvaluateTrade(tran); OConsole.oprint("reEvaluate Trade\n"); } catch (OException oe){ OConsole.oprint("Failed to reEvaluate Trade\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class helloworld2 implements IScript { public void execute(IContainerContext context) throws OException { try { int ret = TranOpService.syncDealVersions(); if (ret == 0) { OpService.serviceFail("Unable to sync out-of-date deals. Information must be refreshed.", 0); } else if (ret == 2) // Deals not changed, but are locked by Settlement Desktop. This condition should resolve itself shortly { OpService.serviceFail("Deal is temporarily locked while a Settlement Desktop Document is being processed. Please wait a moment and try again.", 0); } } catch (OException e) { OpService.serviceFail(e.getMessage(), 0); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { TranOpService.setAPMRequestPriority(5); OConsole.oprint("SetAPMRequestPriority Done\n"); } catch (OException oe) { OConsole.oprint("Failed to SetAPMRequestPriority\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { TranOpService.setAPMRequestPriority(5, SERVICE_MGR_ENGINES_ENUM.APM_NOM_SERVICE_ID); OConsole.oprint("SetAPMRequestPriority Done\n"); } catch (OException oe) { OConsole.oprint("Failed to SetAPMRequestPriority\n"); } } }
```

```java
package com.customer.reevaluatetradesformarketdatachange; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ReEvaluateTradesForMarketDataChangeScript implements IScript { public void execute(IContainerContext context) throws OException { Table dealData = null; try { OConsole.oprint("Start ReEvaluateTradesForMarketDataChange Script Processing\n"); dealData = Table.tableNew(); dealData.addCols("I('deal_tracking_num'), I(ops_defn_id)"); dealData.setRowValues(dealData.addRow(), "40188, 20048"); dealData.setRowValues(dealData.addRow(), "40188, 20049"); dealData.setRowValues(dealData.addRow(), "40187, 20049"); int marketDataType = 2; //Closing=1, Universal=2 int retVal = TranOpService.reEvaluateTradesForMarketDataChange(dealData, marketDataType); OConsole.oprint("End ReEvaluateTradesForMarketDataChange Script Processing\n"); } catch (Exception e) { Util.exitFail("Error reevaluating trades for Market Data change..." + e.toString()); } finally { dealData.destroy(); } } }
```

## Provenance

Embedded pages: `TranOpService.html`, `TranOpService_1.html`
