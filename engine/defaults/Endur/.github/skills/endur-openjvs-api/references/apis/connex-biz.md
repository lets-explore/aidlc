# ConnexBiz

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class ConnexBiz extends java.lang.Object`

Class containing Connex helper functions to support reporting, RTPE and reference data extracts.

## Constructors

### `ConnexBiz`

```java
public ConnexBiz()
```

No description documented.

## Methods

### `setCurrentDateLocally`

```java
public static int setCurrentDateLocally(int jd) throws OException
```

Sets the current date locally (local to the ConnexEngine Process) to a specified julian date value, without messaging to other managers (eg. Market Manager) that the date changed. This function allows the current date to be set locally within a Connex Engine to a vlaue that is different than the current date as specified by the system. This function must be used and not the setCurrentDate function whenever modifying a date within a Connex XML Engine (method, method pre and method post processing) as the Engine utilizes the same concept within the core code. Should be only used in the context of a Connex XML Engine.

**Parameters**
- jd - int , A julian day integer value (e.g. 34596) that will be the new local current date (current date local to a Connex Engine process).

**Returns:** Returns an integer value as follows: 1 - success, 0 = failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_SetCurrentDateLocally

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int currentJD, retval; currentJD = OCalendar.today(); retval = ConnexBiz.setCurrentDateLocally(currentJD); } }

### `verifyTradeBuilderForTradeBooking`

```java
public static int verifyTradeBuilderForTradeBooking( Transaction tran, Table tran_builder_tbl) throws OException
```

V91r1 Verify that the tran created from the tradebuilder is suitable for booking. In particular, it verifies that 1. buy_sell and position - if it is a buy then position must have a positive value 2. all required fields for trade booking exist 3. start date is not later than maturity date

**Parameters**
- tran - An Endur/Findur OpenJVS transaction structure.
- tran_builder_tbl - A table as created by the OC XML to table conversion process , specifically the conversion of a trade builder. This table must have a specific structure with rules applied from the OC DTDs

**Returns:** Return OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success and OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_VerifyTradeBuilderForTradeBooking

**Example:** See OC_Adapter_Trade_Process

### `createSharedInsStrips`

```java
public static int createSharedInsStrips( Table tran_builder_tbl, int add_gridpoint, Table field_tbl, Table return_tbl) throws OException
```

V91r1 - Create strips of ComFut or ComOptFut holding instruments based on the field data provided by an OC trade builder table structure. OC Functions are licensed separately. You only get these if you license OC. The templateReference of the trade_builder_tbl must have the reference value of the template instrument to be used and the trade field "Start Date" must exist in the trade_builder_tbl. Trade field "End Date" may be specified in the trade_builder_tbl. If it is not supplied then it will be set to be the same as the "Start Date". This field and other fields that are required for instrument creation will be taken from the template instrument if they are not included in the trade_builder_tbl. The "Start Date" and "End Date" indicates to the function the range of monthly contracts to create. The templateReference value is parsed for the symbolic strings NYMEXY or NYMEXYY or MMM-YY (all case insensitive). Any prefix or suffix of the symbolic strings is attached to the contract name to form the ticker. NYMEXY or NYMEXYY indicates that the contract month is to be converted to Nymex month, Y is one-digit year and YY double-digit year. All other templateReference value will be result in the default ticker name being used. For example, templateReference = NG_mmm-yy , possible contract NG_May-08 templateReference = NG_NYMEXYY , possible contract NG_K08 Note that this is applicable to ComFut ticker only. For ComOptFut, the default format <strike>/<put_call>/<underlying_future_ticker> applies. Only monthly contracts are supported.

**Parameters**
- tran_builder_tbl - A table as created by the OC XML to table conversion process , specifically the conversion of a trade builder. This table must have a specific structure with rules applied from the OC DTDs
- add_gridpoint - a integer value to indicate to the function if gridpoint should reacted as well
- field_tbl - A table with the specific Trade Builder Trade Field structure and row data for fields that are to be populated in the return_tbl. The field_table will consist of a combination of the following columns in accordance with the trade Builder DTD: Name, value, side, label, read-Only, format, formatRequest, list, listRequest, seq2, seq3, datatype and activeFlag:The actual column names can be retrieved by using the getArgumentColName function.
- return_tbl - A table consisting of information from the newly create instruments

**Returns:** Return OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success and OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_CreateSharedInsStrips

**Example:** See OC_Adapter_Trade_Process.mls

### `createSharedIns`

```java
public static int createSharedIns( Table tran_builder_tbl, int add_gridpoint, Table field_tbl, Table return_tbl) throws OException
```

V91r1 - Create a ComFut or ComOptFut holding instrument based on the field data provided by an OC trade builder table structure. OC Functions are licensed separately. You only get these if you license OC. The templateReference of the trade_builder_tbl must have the reference value of the template instrument to be used and the trade field "Expiration Date" must exist in the trade_builder_tbl. For ComOptFut, trade field "Future Expiration Date" may be specified in the trade_builder_tbl. This field and other fields that are required for instrument creation will be taken from the template instrument if they are not included in the trade_builder_tbl. The templateReference value is parsed for the symbolic strings NYMEXY or NYMEXYY or MMM-YY (all case insensitive). Any prefix or suffix of the symbolic strings is attached to the contract name to form the ticker. NYMEXY or NYMEXYY indicates that the contract month is to be converted to Nymex month, Y is one-digit year and YY double-digit year. All other templateReference value will be result in the default ticker name being used. For example, templateReference = NG_mmm-yy , possible contract NG_May-08 templateReference = NG_NYMEXYY , possible contract NG_K08 Note that this is applicable to ComFut ticker only. For ComOptFut, the default format <strike>/<put_call>/<underlying_future_ticker> applies. Only monthly contracts are supported.

**Parameters**
- tran_builder_tbl - A table as created by the OC XML to table conversion process , specifically the conversion of a trade builder. This table must have a specific structure with rules applied from the OC DTDs
- add_gridpoint - a integer value to indicate to the function if gridpoint should reacted as well
- field_tbl - A table with the specific Trade Builder Trade Field structure and row data for fields that are to be populated in the return_tbl. The field_table will consist of a combination of the following columns in accordance with the trade Builder DTD: Name, value, side, label, read-Only, format, formatRequest, list, listRequest, seq2, seq3, datatype and activeFlag:The actual column names can be retrieved by using the getArgumentColName function.
- return_tbl - A table consisting of information from the newly create instruments

**Returns:** Return OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success and OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_CreateSharedIns

**Example:** See OC_Adapter_Trade_Process

### `convertTranfTblToTradeFieldTbl`

```java
public static int convertTranfTblToTradeFieldTbl( Table tranf_trade_tbl) throws OException
```

V91R1 - Converts a tranf table to OC trade field table

**Parameters**
- tranf_trade_tbl - A valid tranf-structured table. It must have three (3) columns: field, side, and value, all of type (COL_TYPE_ENUM.COL_STRING).

**Returns:** Return OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success and OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ConvertTranfTblToTradeFieldTbl

**Example:** See OC_Adapter_Trade_Process

### `listRetrieve`

```java
public static Table listRetrieve(java.lang.String list_name) throws OException
```

Retrieve an OC list given the name of the list. OC Functions are licensed separately. You only get these if you license OC.

**Parameters**
- list_name - A valid list name for a supported OC list. Refer to the OC Method documentation for the valid list of list names.

**Returns:** A table with a specific OC list argument structure. Refer to the OC Method documentation for further details.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ListRetrieve

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, listTbl; String listName, errMsg; argt = context.getArgumentsTable(); // Retrive the List name. listName = argt.getString( 1, 1); // Check for a valid String. The list name validation is done elsewhere. if ((Str.isNull(listName) == 1) || (Str.isEmpty(listName) == 1)){ errMsg = "LIST RETRIEVE: Invalid List Name, " + listName + "!"; OConsole.oprint("\n" + errMsg + "\n"); ConnexUtility.setReturnStatus(OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_INVALID_IDENTIFIER.toInt(), errMsg, Util.NULL_TABLE); Util.exitFail(); } // Retrieve the List. listTbl = ConnexBiz.listRetrieve(listName); } }

### `refreshRTPEPages`

```java
public static Table refreshRTPEPages( Table page_table) throws OException
```

Retrieve the latest Real Time Position data currently stored by the Real Time Position Engine (RTPE) for all the current on-line definitions. The RTPE definitions referred to are configured by the Endur/Findur Application. OC Functions are licensed separately. You only get these if you license OC. The list of definition id and page subject combinations can be retrieved from the Real Time Position Engine (RTPE) by executing an OC listRetrieve request and specifying "RTPE_PAGE_LIST " as the name of the list to retrieve. This will return the list of currently available RTPE pages for on-line definitions. An empty list signifies that either the RTPE is down, no definitions are on-line or the specified definition is not on-line.

**Parameters**
- page_table - A two column table. The table should be built using code similar to the following code. The column names and types need to be specified in the exact manner. pageTable = tableNew ("Page Table"); addCol (pageTable, "rtp_defn_id", COL_TYPE_ENUM.COL_INT); addCol (pageTable, "page_subject", COL_TYPE_ENUM.COL_STRING);The "rtp_defn_id" is the unique id for the particular RTPE definition of interest. The "page_subject" is the name of a page that is being generated by the specified RTPE definition. This table can specify many pages to retrieve by specifying multiple rows with valid definition id and page subject combinations. The following code illustrates the addition of a page for retrieval.row = addRow (pageTable); setInt (pageTable, 1, row, 20012); setString (pageTable, 2, row, "SWAPS.MTM");If the first cell of the "rtp_defn_id" contains a 0 (zero), this will indicate that the retrieval of all pages for all currently running definitions is to be returned.

**Returns:** A copy of the page_table with a COL_TYPE_ENUM.COL_TABLE column called "page" added to it. The page column will contain a sub table for each definition id and page subject combination. These sub tables will have the same structure as they have when displayed by the RTPE page viewer. When all pages are retrieved, the page column will contain as many rows as pages that were returned.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_RefreshRTPEPages

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table retTable, pageTable; int row; pageTable = Table.tableNew("Page Table"); pageTable.addCol("rtp_defn_id", COL_TYPE_ENUM.COL_INT); pageTable.addCol("page_subject", COL_TYPE_ENUM.COL_STRING); row = pageTable.addRow(); pageTable.setInt(1, row, 20012); pageTable.setString(2, row, "SWAPS.MTM"); // Get pages from RTPE. retTable = ConnexBiz.refreshRTPEPages(pageTable); if (retTable == Util.NULL_TABLE){ pageTable.destroy(); //error_proc("ANALYSIS POSITION PAGE: RTPE not responding!", // OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); Util.exitFail(); } } }

### `defaultAnalysisToTable`

```java
public static Table defaultAnalysisToTable() throws OException
```

Retrieves a table that represents a default (empty) OC analysis as described by the OC DTDs. The table has a single row in each table of the structure with either a "1" or "0" indicating whether the field is required or not as described by the DTDs. The default analysis is currently used during the analysis argument validation processing. OC Functions are licensed separately. You only get these if you license OC.

**Returns:** A table that provides a default (empty) structure of an OC analysis. This table structure is the same as the one created by OC when processing a request (XML to Table conversion process).

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_DefaultAnalysisToTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table defaultTbl, analysisTbl = Util.NULL_TABLE; // Retrieve a default analysis table. // The table is returned with the right column names all of type String and with one row. // The first row will contain a '1' if the column is a required column and a '0' if the // column is not required. // defaultTbl = ConnexBiz.defaultAnalysisToTable(); // // Verify the number of objects against the default number. // If the XML supplied contained two analysis structures, the resultant table will have two rows not two columns. // For requests to supply two different analysis structures, a different multiple analysis object must be created. // if (defaultTbl.getNumRows() != analysisTbl.getNumRows()){ defaultTbl.destroy(); //error_proc("ANALYSIS VALIDATE: Multiple analysis content specified for a single analysis object.", // OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_INCORRECTLY_FORMED_ARG); Util.exitFail(); } } }

### `partyQuery`

```java
public static java.lang.String partyQuery( Table partyQuery, Table resultList) throws OException
```

Used in Open Connect. Provides party_ids that match an input query. Query can be a form of a saved query or list of query fields and values. Context: Should only be used as part of Open Connect framework.

**Parameters**
- partyQuery - contains a table with ONE of the following: string col containing saved query name or table col containing the list of query fields and values
- resultList - empty table which will be filled with query result (party ids) after the function returns

**Returns:** empty string on success error string on failure

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_PartyQuery

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table id_list, partyQuery, argt; String errMsg; argt = context.getArgumentsTable(); id_list = Table.tableNew(); partyQuery = argt.getTable(ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_PARTYQUERY_TAG.toInt()), 1); errMsg = ConnexBiz.partyQuery(partyQuery, id_list); if (Str.isNotEmpty(errMsg) != 0){ OConsole.oprint("\n" + errMsg + "\n"); ConnexUtility.setReturnStatus(OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD.toInt(), errMsg, Util.NULL_TABLE); Util.exitFail(); } if (id_list.getNumRows() <= 0){ OConsole.oprint("\nLIST RETRIEVE: Party Query List Contains No Rows\n"); } ConnexUtility.setReturnTable(id_list, OC_DATATYPES_ENUM.OC_DATATYPE_LIST.toInt()); Util.exitSucceed(); } }

### `rtpeDrillDown`

```java
public static Table rtpeDrillDown(int rtp_defn_id, java.lang.String page_subject, int row, int col) throws OException
```

Retrieve the details for a particular cell, designated by the row and col arguments, of a RTPE page. Details are defined as the deals and specific calculations that were used to generate a displayed group sum or sum. This function can only be called for pages that have details, designated with the RTPE_PAGE_TYPE_WITH_DETAILS enumeration. This function was developed to meet a highly specialized need in a custom RTPE script. As a rule, custom RTPE scripts are not supported by OpenLink, and (as such) this function is not supported. OC Functions are licensed separately. You only get these if you license OC. The list of definition id and page subject combinations can be retrieved from the Real Time Position Engine (RTPE) by executing an OC listRetrieve request and specifying "RTPE_PAGE_LIST " as the name of the list to retrieve. This will return the list of currently available RTPE pages for on-line definitions. An empty list signifies that either the RTPE is down, no definitions are on-line or the specified definition is not on-line..

**Parameters**
- rtp_defn_id - The unique id for the particular RTPE definition of interest.
- page_subject - The name of a page that is being generated by the specified RTPE definition.
- row - The row number of a cell of an RTPE page.
- col - The column number of a cell of an RTPE page.

**Returns:** A table containing a row for each deal number and the particular calculations (i.e.. MTM) that were used to generate the value of the cell specified.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_RtpeDrillDown

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table drillDown; int defnId = 0, row = 0, col = 0; String strSubject = ""; drillDown = ConnexBiz.rtpeDrillDown(defnId, strSubject, row, col); // Retrieve the Drill Down if (drillDown == Util.NULL_TABLE){ //error_proc("ANALYSIS POSITION PAGE DETAILS: RTPE not responding!", // OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); Util.exitFail(); } } }

### `rtpeOnlinePageDetails`

```java
public static Table rtpeOnlinePageDetails() throws OException
```

Retrieve the details for all the RTPE pages that are currently "On-Line". This refers to all pages that are currently being serviced by the RTPE engine. Retrieve details include the definition id, definition name, page name and page type (RTPE_PAGE_TYPE_NO_DETAILS and RTPE_PAGE_TYPE_WITH_DETAILS) for each of the on-line pages. OC Functions are licensed separately. You only get these if you license OC. This function provides a quick retrieval of all details for the available RTPE pages. The page type is very important since it provides information for the type of GUI object needed for display (i.e.. No Details -- Table, With Details -- Tree View).

**Returns:** A table containing the definition id, definition name, page name and page type of each of the pages that are currently on-line (available).

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_RtpeOnlinePageDetails

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table retTable; retTable = ConnexBiz.rtpeOnlinePageDetails(); // Get pages from RTPE. if (retTable == Util.NULL_TABLE){ //error_proc("RTPE ONLINE PAGE DETAILS: RTPE not responding or no pages on-line!", // OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); Util.exitFail(); } } }

### `retrievePluginNames`

```java
public static Table retrievePluginNames() throws OException
```

This function retrieves a table containing the id, name and long name of all the plugins( avs and jvs) configured within the system.

**Returns:** A three column table containing plugin ids, names and long names.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_RetrievePluginNames

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retVal; String scriptName; Table pluginNames; scriptName = "analysisExample"; pluginNames = ConnexBiz.retrievePluginNames(); // Retrieve plugin names table. if (pluginNames.getNumRows() <= 0){ OConsole.oprint("\nRetrieve Plugins: Table Returned Contains No Rows\n"); } else { retVal = pluginNames.unsortedFindString(2, scriptName, SEARCH_CASE_ENUM.CASE_SENSITIVE); } pluginNames.destroy(); } }

### `tableInsertTranByStatus`

```java
public static int tableInsertTranByStatus(int oc_component_id, Table tran_table, TRAN_STATUS_ENUM status) throws OException
```

Apply Flex Map 2nd stage Logic for the adapter if any and process transactions specified by transaction handles in the transaction table to specified status . Transactions should be of the same toolset. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- oc_component_id - Adapter id
- tran_table - a transaction table with the first column of type COL_TYPE_ENUM.COL_TRAN
- status - an applicable status from TRANS_STATUS enumeration.

**Returns:** OLF_RETURN_SUCCEED if the transaction is successfully inserted into the database.

**Throws**
- OException

**AvsFunction:** OC_TableInsertTranByStatus

**Example:** package com.customer.cxsample; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CXTradeInsertScript implements IScript { public void execute(IContainerContext context) throws OException { Table tranTbl = Util.NULL_TABLE; Transaction tranData = Util.NULL_TRAN; int tranNum = 31424; int retval; String errStr; String adapterName = "LMEGateway"; String ref = "2nd_Stage_FlexMap"; String trader = "trader1"; try { tranData = Transaction.retrieveCopy(tranNum); } catch (OException exception) { OConsole.oprint("Failed to retrieve copy of transaction " + tranNum); Util.exitFail(); } retval = tranData.setField(TRANF_FIELD.TRANF_REFERENCE.toInt(), 0, "", ref); if (retval <= 0) { errStr = "ERROR: Unable to update TRANF_FIELD.TRANF_REFERENCE"; OConsole.oprint(errStr); Util.exitFail(); } OConsole.oprint("Deal reference:" + ref); retval = tranData.setField(TRANF_FIELD.TRANF_INTERNAL_CONTACT.toInt(), 0, "", trader); if (retval <= 0) { errStr = "ERROR: Unable to update TRANF_FIELD.TRANF_INTERNAL_CONTACT"; OConsole.oprint(errStr); Util.exitFail(); } OConsole.oprint("Trader:" + trader); try { tranTbl = Table.tableNew("TranTbl"); tranTbl.addCol("tranData", COL_TYPE_ENUM.COL_TRAN); tranTbl.addRow(); tranTbl.setTran("tranData", 1, tranData); ConnexBiz.tableInsertTranByStatus(ConnexUtility.getComponentIdForName(adapterName), tranTbl, TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException oerr) { errStr = "ERROR: Unable to ConnexBiz.tableInsertTranByStatus "; OConsole.oprint(errStr); Util.exitFail(); } tranTbl.destroy(); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int currentJD, retval; currentJD = OCalendar.today(); retval = ConnexBiz.setCurrentDateLocally(currentJD); } }
```

```java
See OC_Adapter_Trade_Process
```

```java
See OC_Adapter_Trade_Process.mls
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, listTbl; String listName, errMsg; argt = context.getArgumentsTable(); // Retrive the List name. listName = argt.getString( 1, 1); // Check for a valid String. The list name validation is done elsewhere. if ((Str.isNull(listName) == 1) || (Str.isEmpty(listName) == 1)){ errMsg = "LIST RETRIEVE: Invalid List Name, " + listName + "!"; OConsole.oprint("\n" + errMsg + "\n"); ConnexUtility.setReturnStatus(OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_INVALID_IDENTIFIER.toInt(), errMsg, Util.NULL_TABLE); Util.exitFail(); } // Retrieve the List. listTbl = ConnexBiz.listRetrieve(listName); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table retTable, pageTable; int row; pageTable = Table.tableNew("Page Table"); pageTable.addCol("rtp_defn_id", COL_TYPE_ENUM.COL_INT); pageTable.addCol("page_subject", COL_TYPE_ENUM.COL_STRING); row = pageTable.addRow(); pageTable.setInt(1, row, 20012); pageTable.setString(2, row, "SWAPS.MTM"); // Get pages from RTPE. retTable = ConnexBiz.refreshRTPEPages(pageTable); if (retTable == Util.NULL_TABLE){ pageTable.destroy(); //error_proc("ANALYSIS POSITION PAGE: RTPE not responding!", // OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table defaultTbl, analysisTbl = Util.NULL_TABLE; // Retrieve a default analysis table. // The table is returned with the right column names all of type String and with one row. // The first row will contain a '1' if the column is a required column and a '0' if the // column is not required. // defaultTbl = ConnexBiz.defaultAnalysisToTable(); // // Verify the number of objects against the default number. // If the XML supplied contained two analysis structures, the resultant table will have two rows not two columns. // For requests to supply two different analysis structures, a different multiple analysis object must be created. // if (defaultTbl.getNumRows() != analysisTbl.getNumRows()){ defaultTbl.destroy(); //error_proc("ANALYSIS VALIDATE: Multiple analysis content specified for a single analysis object.", // OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_INCORRECTLY_FORMED_ARG); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table id_list, partyQuery, argt; String errMsg; argt = context.getArgumentsTable(); id_list = Table.tableNew(); partyQuery = argt.getTable(ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_PARTYQUERY_TAG.toInt()), 1); errMsg = ConnexBiz.partyQuery(partyQuery, id_list); if (Str.isNotEmpty(errMsg) != 0){ OConsole.oprint("\n" + errMsg + "\n"); ConnexUtility.setReturnStatus(OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD.toInt(), errMsg, Util.NULL_TABLE); Util.exitFail(); } if (id_list.getNumRows() <= 0){ OConsole.oprint("\nLIST RETRIEVE: Party Query List Contains No Rows\n"); } ConnexUtility.setReturnTable(id_list, OC_DATATYPES_ENUM.OC_DATATYPE_LIST.toInt()); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table drillDown; int defnId = 0, row = 0, col = 0; String strSubject = ""; drillDown = ConnexBiz.rtpeDrillDown(defnId, strSubject, row, col); // Retrieve the Drill Down if (drillDown == Util.NULL_TABLE){ //error_proc("ANALYSIS POSITION PAGE DETAILS: RTPE not responding!", // OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table retTable; retTable = ConnexBiz.rtpeOnlinePageDetails(); // Get pages from RTPE. if (retTable == Util.NULL_TABLE){ //error_proc("RTPE ONLINE PAGE DETAILS: RTPE not responding or no pages on-line!", // OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retVal; String scriptName; Table pluginNames; scriptName = "analysisExample"; pluginNames = ConnexBiz.retrievePluginNames(); // Retrieve plugin names table. if (pluginNames.getNumRows() <= 0){ OConsole.oprint("\nRetrieve Plugins: Table Returned Contains No Rows\n"); } else { retVal = pluginNames.unsortedFindString(2, scriptName, SEARCH_CASE_ENUM.CASE_SENSITIVE); } pluginNames.destroy(); } }
```

```java
package com.customer.cxsample; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CXTradeInsertScript implements IScript { public void execute(IContainerContext context) throws OException { Table tranTbl = Util.NULL_TABLE; Transaction tranData = Util.NULL_TRAN; int tranNum = 31424; int retval; String errStr; String adapterName = "LMEGateway"; String ref = "2nd_Stage_FlexMap"; String trader = "trader1"; try { tranData = Transaction.retrieveCopy(tranNum); } catch (OException exception) { OConsole.oprint("Failed to retrieve copy of transaction " + tranNum); Util.exitFail(); } retval = tranData.setField(TRANF_FIELD.TRANF_REFERENCE.toInt(), 0, "", ref); if (retval <= 0) { errStr = "ERROR: Unable to update TRANF_FIELD.TRANF_REFERENCE"; OConsole.oprint(errStr); Util.exitFail(); } OConsole.oprint("Deal reference:" + ref); retval = tranData.setField(TRANF_FIELD.TRANF_INTERNAL_CONTACT.toInt(), 0, "", trader); if (retval <= 0) { errStr = "ERROR: Unable to update TRANF_FIELD.TRANF_INTERNAL_CONTACT"; OConsole.oprint(errStr); Util.exitFail(); } OConsole.oprint("Trader:" + trader); try { tranTbl = Table.tableNew("TranTbl"); tranTbl.addCol("tranData", COL_TYPE_ENUM.COL_TRAN); tranTbl.addRow(); tranTbl.setTran("tranData", 1, tranData); ConnexBiz.tableInsertTranByStatus(ConnexUtility.getComponentIdForName(adapterName), tranTbl, TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException oerr) { errStr = "ERROR: Unable to ConnexBiz.tableInsertTranByStatus "; OConsole.oprint(errStr); Util.exitFail(); } tranTbl.destroy(); } }
```

## Provenance

Embedded pages: `ConnexBiz.html`, `ConnexBiz_1.html`
