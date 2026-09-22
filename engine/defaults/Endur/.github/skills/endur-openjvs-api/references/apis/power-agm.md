# PowerAgm

**Package:** `com.olf.openjvs.PowerAgm`  
**Kind:** class  
**Declaration:** `public class PowerAgm extends java.lang.Object`

A class to aggregate trades.

## Constructors

### `PowerAgm`

```java
public PowerAgm()
```

No description documented.

## Methods

### `AddAggregationDefinition`

```java
public static int AddAggregationDefinition(com.olf.openjvs.Table agg_definition) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `createAggregationDefinitionTable`

```java
public static int createAggregationDefinitionTable(com.olf.openjvs.Table agg_definition) throws com.olf.openjvs.OException
```

Table is adjusted to be used to create, modify, delete Aggregation Definitions. MINIMUM_SYSTEM_VERSION: V24

**Parameters**
- agg_definition - Table is adjusted to be used to create, modify, delete Aggregation Definitions.

**Returns:** On Success OLF_RETURN_SUCEED

**Throws**
- com.olf.openjvs.OException - Various.

**AvsFunction:** POWER_AGM_CreateAggregationDefinitionTable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.PowerAgm.*; import com.olf.openjvs.PowerAgm.enums.*; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; public class POWER_AGM_AddAggregationConfiguration implements IScript { public void execute(IContainerContext context) throws OException { try { Table dbTable = Table.tableNew("db_table"); String sqlQuery = "select tran_num from ab_tran where reference = 'AGM Deal Processing Test'" + " and current_flag = 1 and tran_status = " + Integer.toString(TRAN_STATUS_ENUM.TRAN_STATUS_TEMPLATE.toInt()); DBaseTable.execISql(dbTable, sqlQuery); int templateReferenceDealTrackingNum = dbTable.getInt(1, 1); Table definition = Table.tableNew("Agg config definition"); PowerAgm.createAggregationDefinitionTable(definition); definition.addRow(); definition.setString( POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_AGG_DEFINITION_NAME.toInt(), 1, "SampleScriptConfig2"); definition.setString( POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_AGG_DEFINITION_DESC.toInt(), 1, "SampleScriptConfigDescription2"); definition.setString(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_SOURCE_SYS_ID.toInt(), 1, "Source System"); definition.setString(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_PRODUCT_ID.toInt(), 1, "Product"); definition.setDateTime( POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_DEFINITION_START_DATE.toInt(), 1, ODateTime.strToDateTime("1/01/2020 0:00:01am")); definition.setDateTime( POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_DEFINITION_END_DATE.toInt(), 1, ODateTime.strToDateTime("12/31/2025 12:59:59pm")); definition.setString(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_TIME_ZONE.toInt(), 1, "GMT"); definition.setInt(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_DURATION.toInt(), 1, 0); definition.setInt(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_START_TIME.toInt(), 1, 0); definition.setInt(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_END_TIME.toInt(), 1, 86400); definition.setInt(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_DELIVERY_SHIFT.toInt(), 1, 0); definition.setInt( POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_XMIT_FREQUENCY_MINUTES.toInt(), 1, 0); definition.setInt( POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_TEMPLATE_DEAL_TRACKING_NUM.toInt(), 1, templateReferenceDealTrackingNum); definition.setInt(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_IGNORE_TRADER.toInt(), 1, 0); definition.setInt(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_IGNORE_EXTERNAL_BUNIT.toInt(), 1, 0); definition.setInt(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_IGNORE_INTERNAL_BUNIT.toInt(), 1, 0); definition.setInt(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_IGNORE_BUY_SELL.toInt(), 1, 0); definition.setInt(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_IGNORE_TIME_ZONE.toInt(), 1, 0); definition.setInt(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_DEFINITION_STATUS.toInt(), 1, 1); definition.setInt(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_IS_MODIFIED.toInt(), 1, 1); PowerAgm.AddAggregationDefinition(definition); int aggConfigID = definition .getInt(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_AGG_DEFINITION_ID.toInt(), 1); ODateTime lastUpdate = definition .getDateTime(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_LAST_UPDATE.toInt(), 1); int userID = definition.getInt(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_USER_ID.toInt(), 1); OConsole.oprint("\nConfigID = "); OConsole.oprint(aggConfigID); OConsole.oprint("\ntemplateDealTrackingNum = "); OConsole.oprint(templateReferenceDealTrackingNum); OConsole.oprint("\nlastUpdate = "); OConsole.oprint(lastUpdate); OConsole.oprint("\nuserID = "); OConsole.oprint(userID); OConsole.oprint("\n"); } catch (OException e) { OConsole.oprint(e.getMessage()); } } }

### `process`

```java
public static int process(java.lang.String incoming) throws com.olf.openjvs.OException
```

Aggregate a JSON trade message

**Parameters**
- incoming - Trade in JSON format

**Returns:** On failure an exception is generated with a message describing the error.

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** POWER_AGM_process_incoming

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.PowerAgm.*; import com.olf.openjvs.PowerAgm.enums.*; public class Aggregate implements IScript { String test_message = "{" + "\"SystemId\": \"Peter's JVS External System\"," + "\"TradeDateTime\" : \"7/2/2023 0:01\"," + "\"TradeStatus\" : \"executed\"," + "\"Reference\" : \"Peter's first trade\"," + "\"InternalTrader\" : \"administrator\"," + "\"ExternalBU\" : \"ABC INC - BU\"," + "\"ProductId\" : \"pwr-phys\"," + "\"InternalBU\" : \"DEMO - BU\"," + "\"TradeDirection\" : \"SELL\"," + "\"TimeZone\" : \"GMT\"," + "\"StartDateTime\" : \"7/10/2019 00:00\"," + "\"EndDateTime\" : \"7/10/2020 00:15\"," + "\"Quantity\" : \"10\"," + "\"Price\" : \"2.5\"," + "\"UTI\" : \"Peter's JVS trade\"" + "}"; public void execute(IContainerContext context) throws OException { OConsole.oprint("Hello World!\n"); PowerAgm.process(test_message); OConsole.oprint("Processed.\n"); } }

### `process`

```java
public static int process(java.lang.String incoming, com.olf.openjvs.Table return_table) throws com.olf.openjvs.OException
```

Aggregate a JSON trade message MINIMUM_SYSTEM_VERSION: V24

**Parameters**
- incoming - Trade in JSON format
- return_table - contains two columns: "orig_trade_id" "agg_trade_id" which are set for the processed trade.

**Returns:** On failure an exception is generated with a message describing the error.

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** POWER_AGM_process_incoming

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.PowerAgm.*; import com.olf.openjvs.PowerAgm.enums.*; public class Aggregate implements IScript { String test_message = "{" + "\"SystemId\": \"Peter's JVS External System\"," + "\"TradeDateTime\" : \"7/2/2023 0:01\"," + "\"TradeStatus\" : \"executed\"," + "\"Reference\" : \"Peter's first trade\"," + "\"InternalTrader\" : \"administrator\"," + "\"ExternalBU\" : \"ABC INC - BU\"," + "\"ProductId\" : \"pwr-phys\"," + "\"InternalBU\" : \"DEMO - BU\"," + "\"TradeDirection\" : \"SELL\"," + "\"TimeZone\" : \"GMT\"," + "\"StartDateTime\" : \"7/10/2019 00:00\"," + "\"EndDateTime\" : \"7/10/2020 00:15\"," + "\"Quantity\" : \"10\"," + "\"Price\" : \"2.5\"," + "\"UTI\" : \"Peter's JVS trade\"" + "}"; public void execute(IContainerContext context) throws OException { OConsole.oprint("Hello World!\n"); PowerAgm.process(test_message); OConsole.oprint("Processed.\n"); } }

### `retrieveAgmOriginalTradesFromDealNums`

```java
public static com.olf.openjvs.Table retrieveAgmOriginalTradesFromDealNums(com.olf.openjvs.Table endur_deals_table) throws com.olf.openjvs.OException
```

The method returns a table that contains all agm original trade deals that associated with the endur deals in the input table MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- endur_deals_table - List of Endur deal tracking number

**Returns:** On Success return a table that contains agm original trade data On Failure return null

**Throws**
- com.olf.openjvs.OException - N/A

**AvsFunction:** POWER_AGM_GetOriginalTradeDealsFromEndurDeals

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.PowerAgm.*; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class RetrieveAgmOriginalTrades implements IScript { public void execute(IContainerContext context) throws OException { Table endur_deals_table = Table.tableNew("endur_deals"); Table original_trade_table = null; endur_deals_table.addCol("deal_num", COL_TYPE_ENUM.COL_INT); endur_deals_table.addNumRows(3); endur_deals_table.setInt(1, 1, 451459); endur_deals_table.setInt(1, 2, 451461); endur_deals_table.setInt(1, 3, 451462); try { original_trade_table = PowerAgm.retrieveAgmOriginalTradesFromDealNums(endur_deals_table); original_trade_table.viewTable(); } catch (OException ex) { OConsole.oprint(ex.getMessage()); } finally { if(endur_deals_table != null) endur_deals_table.destroy(); } } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.PowerAgm.*; import com.olf.openjvs.PowerAgm.enums.*; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; public class POWER_AGM_AddAggregationConfiguration implements IScript { public void execute(IContainerContext context) throws OException { try { Table dbTable = Table.tableNew("db_table"); String sqlQuery = "select tran_num from ab_tran where reference = 'AGM Deal Processing Test'" + " and current_flag = 1 and tran_status = " + Integer.toString(TRAN_STATUS_ENUM.TRAN_STATUS_TEMPLATE.toInt()); DBaseTable.execISql(dbTable, sqlQuery); int templateReferenceDealTrackingNum = dbTable.getInt(1, 1); Table definition = Table.tableNew("Agg config definition"); PowerAgm.createAggregationDefinitionTable(definition); definition.addRow(); definition.setString( POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_AGG_DEFINITION_NAME.toInt(), 1, "SampleScriptConfig2"); definition.setString( POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_AGG_DEFINITION_DESC.toInt(), 1, "SampleScriptConfigDescription2"); definition.setString(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_SOURCE_SYS_ID.toInt(), 1, "Source System"); definition.setString(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_PRODUCT_ID.toInt(), 1, "Product"); definition.setDateTime( POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_DEFINITION_START_DATE.toInt(), 1, ODateTime.strToDateTime("1/01/2020 0:00:01am")); definition.setDateTime( POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_DEFINITION_END_DATE.toInt(), 1, ODateTime.strToDateTime("12/31/2025 12:59:59pm")); definition.setString(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_TIME_ZONE.toInt(), 1, "GMT"); definition.setInt(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_DURATION.toInt(), 1, 0); definition.setInt(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_START_TIME.toInt(), 1, 0); definition.setInt(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_END_TIME.toInt(), 1, 86400); definition.setInt(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_DELIVERY_SHIFT.toInt(), 1, 0); definition.setInt( POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_XMIT_FREQUENCY_MINUTES.toInt(), 1, 0); definition.setInt( POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_TEMPLATE_DEAL_TRACKING_NUM.toInt(), 1, templateReferenceDealTrackingNum); definition.setInt(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_IGNORE_TRADER.toInt(), 1, 0); definition.setInt(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_IGNORE_EXTERNAL_BUNIT.toInt(), 1, 0); definition.setInt(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_IGNORE_INTERNAL_BUNIT.toInt(), 1, 0); definition.setInt(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_IGNORE_BUY_SELL.toInt(), 1, 0); definition.setInt(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_IGNORE_TIME_ZONE.toInt(), 1, 0); definition.setInt(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_DEFINITION_STATUS.toInt(), 1, 1); definition.setInt(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_IS_MODIFIED.toInt(), 1, 1); PowerAgm.AddAggregationDefinition(definition); int aggConfigID = definition .getInt(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_AGG_DEFINITION_ID.toInt(), 1); ODateTime lastUpdate = definition .getDateTime(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_LAST_UPDATE.toInt(), 1); int userID = definition.getInt(POWER_AGM_AGG_DEFINITION_COLS_ENUM.AGM_AGG_DEFINITION_TABLE_USER_ID.toInt(), 1); OConsole.oprint("\nConfigID = "); OConsole.oprint(aggConfigID); OConsole.oprint("\ntemplateDealTrackingNum = "); OConsole.oprint(templateReferenceDealTrackingNum); OConsole.oprint("\nlastUpdate = "); OConsole.oprint(lastUpdate); OConsole.oprint("\nuserID = "); OConsole.oprint(userID); OConsole.oprint("\n"); } catch (OException e) { OConsole.oprint(e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.PowerAgm.*; import com.olf.openjvs.PowerAgm.enums.*; public class Aggregate implements IScript { String test_message = "{" + "\"SystemId\": \"Peter's JVS External System\"," + "\"TradeDateTime\" : \"7/2/2023 0:01\"," + "\"TradeStatus\" : \"executed\"," + "\"Reference\" : \"Peter's first trade\"," + "\"InternalTrader\" : \"administrator\"," + "\"ExternalBU\" : \"ABC INC - BU\"," + "\"ProductId\" : \"pwr-phys\"," + "\"InternalBU\" : \"DEMO - BU\"," + "\"TradeDirection\" : \"SELL\"," + "\"TimeZone\" : \"GMT\"," + "\"StartDateTime\" : \"7/10/2019 00:00\"," + "\"EndDateTime\" : \"7/10/2020 00:15\"," + "\"Quantity\" : \"10\"," + "\"Price\" : \"2.5\"," + "\"UTI\" : \"Peter's JVS trade\"" + "}"; public void execute(IContainerContext context) throws OException { OConsole.oprint("Hello World!\n"); PowerAgm.process(test_message); OConsole.oprint("Processed.\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.PowerAgm.*; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class RetrieveAgmOriginalTrades implements IScript { public void execute(IContainerContext context) throws OException { Table endur_deals_table = Table.tableNew("endur_deals"); Table original_trade_table = null; endur_deals_table.addCol("deal_num", COL_TYPE_ENUM.COL_INT); endur_deals_table.addNumRows(3); endur_deals_table.setInt(1, 1, 451459); endur_deals_table.setInt(1, 2, 451461); endur_deals_table.setInt(1, 3, 451462); try { original_trade_table = PowerAgm.retrieveAgmOriginalTradesFromDealNums(endur_deals_table); original_trade_table.viewTable(); } catch (OException ex) { OConsole.oprint(ex.getMessage()); } finally { if(endur_deals_table != null) endur_deals_table.destroy(); } } }
```

## Provenance

Embedded pages: `PowerAgm.html`, `PowerAgm_1.html`
