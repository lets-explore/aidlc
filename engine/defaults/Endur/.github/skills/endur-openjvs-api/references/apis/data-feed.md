# DataFeed

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class DataFeed extends java.lang.Object`

This class contains methods for interfacing to Bloombed rate feed.

## Constructors

### `DataFeed`

```java
public DataFeed()
```

No description documented.

## Methods

### `openConnection`

```java
public static int openConnection() throws OException
```

Opens a connection to an active Bloomberg Application. Prerequisites: A Bloomberg Session must be running on the machine that is attempting to call openConnection . GUI: The "Bloomberg Ins Importing" window (available through operations manager) performs this action MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** BLOOMBERG_OpenConnection

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblInstrumentData; int retval; OConsole.oprint("\n\n*******************************************\n"); OConsole.oprint("Bloomberg Script API Test Beginning\n"); OConsole.oprint("Openning Bloomberg Connection\n"); retval = DataFeed.openConnection(); if (DataFeed.isConnectionOpened() == 1){ OConsole.oprint("Bloomberg Connection Succesfully Opened!\n"); //Here we are attempting to retrieve information by giving a //CUSIP (912828FY1) for a US T Bond. The identifier (CUSIP in this example) //is the first argument. The second is the type of identifier //(715 is the Bloomberg code for CUSIP). OConsole.oprint("Retrieving Instrument Data From Bloomberg!\n"); tblInstrumentData = DataFeed.retrieveInstrumentInfo("912828FY1", 715); tblInstrumentData.viewTable(); OConsole.oprint("Closing Bloomberg Connection\n"); retval = DataFeed.closeConnection(); } else { OConsole.oprint("Failed To Open Bloomberg Connection\n"); } OConsole.oprint("Bloomberg Script API Test Completed\n"); OConsole.oprint("*******************************************\n"); } }

### `isConnectionOpened`

```java
public static int isConnectionOpened() throws OException
```

Checks if the connection to Bloomberg is opened. Useful because the Bloomberg connection is closed manually (see closeConnection ) so the connection does not have to be opened and closed in the same Script Engine multiple times. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** BLOOMBERG_IsConnectionOpened

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblInstrumentData; int retval; OConsole.oprint("\n\n*******************************************\n"); OConsole.oprint("Bloomberg Script API Test Beginning\n"); OConsole.oprint("Openning Bloomberg Connection\n"); retval = DataFeed.openConnection(); if (DataFeed.isConnectionOpened() == 1){ OConsole.oprint("Bloomberg Connection Succesfully Opened!\n"); //Here we are attempting to retrieve information by giving a //CUSIP (912828FY1) for a US T Bond. The identifier (CUSIP in this example) //is the first argument. The second is the type of identifier //(715 is the Bloomberg code for CUSIP). OConsole.oprint("Retrieving Instrument Data From Bloomberg!\n"); tblInstrumentData = DataFeed.retrieveInstrumentInfo("912828FY1", 715); tblInstrumentData.viewTable(); OConsole.oprint("Closing Bloomberg Connection\n"); retval = DataFeed.closeConnection(); } else { OConsole.oprint("Failed To Open Bloomberg Connection\n"); } OConsole.oprint("Bloomberg Script API Test Completed\n"); OConsole.oprint("*******************************************\n"); } }

### `retrieveInstrumentInfo`

```java
public static Table retrieveInstrumentInfo(java.lang.String sec_name, int sec_type) throws OException
```

Retrieves data from Bloomberg given a security identifier and a bloomberg type id for the identifier. Prerequisites: A Bloomberg Session must be running on the machine and openConnection needs to be succesfully called before retrieveInstrumentInfo will succeed. GUI: The "Bloomberg Ins Importing" window (available through operations manager) performs this action. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sec_name - The identifier for the security you are trying to retrieve data for (e.g. CUSIP ID).
- sec_type - int , The Bloomberg Type ID of identifier provided in the first argument (e.g. in the case of CUSIP the Bloomberg identifier is 715).

**Throws**
- OException

**AvsFunction:** BLOOMBERG_RetrieveInstrumentInfo

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblInstrumentData; int retval; OConsole.oprint("\n\n*******************************************\n"); OConsole.oprint("Bloomberg Script API Test Beginning\n"); OConsole.oprint("Openning Bloomberg Connection\n"); retval = DataFeed.openConnection(); if (DataFeed.isConnectionOpened() == 1){ OConsole.oprint("Bloomberg Connection Succesfully Opened!\n"); //Here we are attempting to retrieve information by giving a //CUSIP (912828FY1) for a US T Bond. The identifier (CUSIP in this example) //is the first argument. The second is the type of identifier //(715 is the Bloomberg code for CUSIP). OConsole.oprint("Retrieving Instrument Data From Bloomberg!\n"); tblInstrumentData = DataFeed.retrieveInstrumentInfo("912828FY1", 715); tblInstrumentData.viewTable(); OConsole.oprint("Closing Bloomberg Connection\n"); retval = DataFeed.closeConnection(); } else { OConsole.oprint("Failed To Open Bloomberg Connection\n"); } OConsole.oprint("Bloomberg Script API Test Completed\n"); OConsole.oprint("*******************************************\n"); } }

### `setInsFieldList`

```java
public static int setInsFieldList( Table tblFieldList) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tblFieldList -

**Throws**
- OException

**AvsFunction:** BLOOMBERG_SetInsFieldList

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tInsConfig, tFieldList, tblInstrumentData; String sWhat, sWhere, sDefName = "", sCusip = ""; int field_list_id, holding_ins, retval; DataFeed.openConnection(); if (DataFeed.isConnectionOpened() == 1){ OConsole.oprint("Bloomberg Connection Succesfully Opened!\n"); //Load table with def name from ins_import_cofig tInsConfig = Table.tableNew(); sWhat = "ins_imp_cfg_id, ins_imp_cfg_name, toolset_id, instrument_id, holding_base, field_list_id"; DBaseTable.loadFromDbWithSQL(tInsConfig, sWhat, "ins_import_config", "ins_imp_cfg_name = '" + sDefName + "'"); tFieldList = Table.tableNew(); if (tInsConfig.getNumRows() > 0){ field_list_id = tInsConfig.getInt("field_list_id", 1); holding_ins = tInsConfig.getInt("holding_base", 1); sWhat = "*"; sWhere = "field_list_id = " + field_list_id; DBaseTable.loadFromDbWithSQL(tFieldList, sWhat, "field_list_items", sWhere); retval = DataFeed.setInsFieldList(tFieldList); } else { OConsole.oprint("It's missing definition name. Unable to get list.\n"); } // Here we are attempting to retrieve information by giving a CUSIP OConsole.oprint("Retrieving Instrument Data From Bloomberg!\n"); tblInstrumentData = DataFeed.retrieveInstrumentInfo(sCusip, 729); OConsole.oprint("Closing Bloomberg Connection\n"); retval = DataFeed.closeConnection(); } } }

### `closeConnection`

```java
public static int closeConnection() throws OException
```

Closes an active connection to the locally running Bloomberg Application. This function does not do anything if a session was not previiously opened using openConnection . MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** BLOOMBERG_CloseConnection

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblInstrumentData; int retval; OConsole.oprint("\n\n*******************************************\n"); OConsole.oprint("Bloomberg Script API Test Beginning\n"); OConsole.oprint("Openning Bloomberg Connection\n"); retval = DataFeed.openConnection(); if (DataFeed.isConnectionOpened() == 1){ OConsole.oprint("Bloomberg Connection Succesfully Opened!\n"); //Here we are attempting to retrieve information by giving a //CUSIP (912828FY1) for a US T Bond. The identifier (CUSIP in this example) //is the first argument. The second is the type of identifier //(715 is the Bloomberg code for CUSIP). OConsole.oprint("Retrieving Instrument Data From Bloomberg!\n"); tblInstrumentData = DataFeed.retrieveInstrumentInfo("912828FY1", 715); tblInstrumentData.viewTable(); OConsole.oprint("Closing Bloomberg Connection\n"); retval = DataFeed.closeConnection(); } else { OConsole.oprint("Failed To Open Bloomberg Connection\n"); } OConsole.oprint("Bloomberg Script API Test Completed\n"); OConsole.oprint("*******************************************\n"); } }

### `retrieveHistoricalPrices`

```java
public static Table retrieveHistoricalPrices(java.lang.String sec_name, Table requestOptions) throws OException
```

Looks up Historical Prices from Bloomberg using the Bloomberg Server API. PREREQUISITES: The DataFeed connection must be Opened via the OpenConnection() method ASSOCIATED_GUI_PROCESS: no. MINIMUM_SYSTEM_VERSION: V91R2 SECURITY: The Bloomberg Instrument Import License Key must be installed SPECIFIC_CONTEXT: This only works in the context of the Bloomberg Ins Import API

**Parameters**
- sec_name - Bloomberg Security Name for which to lookup Historical Prices. Example: 'IBM US Equity'
- requestOptions - 2 Column Table of Historical Price Lookup Options. See Bloomberg Server API documentation for all possible options. The 1st column is the option name and the 2nd column is the option value Example: startDate 20080101 endDate 20081231

**Returns:** This Function returns a Table of the requested Bloomberg Historical Price Data

**Throws**
- OException - no exceptions are thrown.

**AvsFunction:** BLOOMBERG_RetrieveHistoricalPrices

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { DataFeed.openConnection(); Table fieldList = Table.tableNew("fieldlist"); fieldList.addCol("ext_field_id", COL_TYPE_ENUM.COL_STRING); fieldList.addCol("ext_name", COL_TYPE_ENUM.COL_STRING); fieldList.addRow(); fieldList.setString(1,1, "1"); fieldList.setString(2,1, "PX_LAST"); fieldList.addRow(); fieldList.setString(1,2, "2"); fieldList.setString(2,3, "OPEN"); DataFeed.setInsFieldList(fieldList); Table options = Table.tableNew("options"); options.addCol("option_name", COL_TYPE_ENUM.COL_STRING); options.addCol("option_value", COL_TYPE_ENUM.COL_STRING); options.addNumRows(5); options.setString(1, 1, "startDate"); options.setString(2, 1, "20080101"); options.setString(1, 2, "endDate"); options.setString(2, 2, "20090801"); options.setString(1, 3, "periodicitySelection"); options.setString(2, 3, "DAILY"); options.setString(1, 4, "periodicityAdjustment"); options.setString(2, 4, "ACTUAL"); options.setString(1, 5, "maxDataPoints"); options.setString(2, 5, "365"); Table returnVals = DataFeed.retrieveHistoricalPrices("IBM US Equity",options); returnVals.viewTable(); } }

### `retrieveHistoricalPrices`

```java
public static Table retrieveHistoricalPrices( Table securities, Table requestOptions) throws OException
```

Looks up Historical Prices from Bloomberg using the Bloomberg Server API PREREQUISITES: The DataFeed connection must be Opened via the OpenConnection() method MINIMUM_SYSTEM_VERSION: V91R2 SECURITY: The Bloomberg Instrument Import License Key must be installed SPECIFIC_CONTEXT: This only works in the context of the Bloomberg Ins Import API

**Parameters**
- securities - This is a 1 column table that contains the list of Bloomberg Security names for which to lookup Historical prices.
- requestOptions - 2 Column Table of Historical Price Lookup Options. See Bloomberg Server API documentation for all possible options. The 1st column is the option name and the 2nd column is the option value Example: startDate 20080101 endDate 20081231

**Returns:** This Function returns a Table of the requested Bloomberg Historical Price Data

**Throws**
- OException - no exceptions are thrown.

**AvsFunction:** BLOOMBERG_RetrieveHistoricalPriceForMultipleSecurities

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { DataFeed.openConnection(); Table fieldList = Table.tableNew("fieldlist"); fieldList.addCol("ext_field_id", COL_TYPE_ENUM.COL_STRING); fieldList.addCol("ext_name", COL_TYPE_ENUM.COL_STRING); fieldList.addRow(); fieldList.setString(1,1, "1"); fieldList.setString(2,1, "PX_LAST"); fieldList.addRow(); fieldList.setString(1,2, "2"); fieldList.setString(2,3, "OPEN"); DataFeed.setInsFieldList(fieldList); Table options = Table.tableNew("options"); options.addCol("option_name", COL_TYPE_ENUM.COL_STRING); options.addCol("option_value", COL_TYPE_ENUM.COL_STRING); options.addNumRows(5); options.setString(1, 1, "startDate"); options.setString(2, 1, "20080101"); options.setString(1, 2, "endDate"); options.setString(2, 2, "20090801"); options.setString(1, 3, "periodicitySelection"); options.setString(2, 3, "DAILY"); options.setString(1, 4, "periodicityAdjustment"); options.setString(2, 4, "ACTUAL"); options.setString(1, 5, "maxDataPoints"); options.setString(2, 5, "365"); Table tickers = Table.tableNew(); tickers.addCol("tickers", COL_TYPE_ENUM.COL_STRING); tickers.addNumRows(2); tickers.setString(1, 1, "IBM US Equity"); tickers.setString(1, 2, "GOOG US Equity"); Table returnVals = DataFeed.retrieveHistoricalPrices(tickers, options); returnVals.viewTable(); DataFeed.closeConnection(); } }

### `retrieveInstrumentInfo`

```java
public static Table retrieveInstrumentInfo( Table securities) throws OException
```

Retrieves data from Bloomberg given multiple security identifiers and types PREREQUISITES: A Bloomberg Session must be running on the machine and openConnection needs to be succesfully called before retrieveInstrumentInfo will succeed. MINIMUM_SYSTEM_VERSION: V91R2 SECURITY: The Bloomberg Instrument Import License Key must be installed SPECIFIC_CONTEXT: This only works in the context of the Bloomberg Ins Import API

**Parameters**
- securities - This is a 2 column table that contains the list of Bloomberg Security names for which to lookup Historical prices. The 1st column is the name of the Bloomberg Security (e.g. CUSIP ID). The 2nd column is the type of security specified in column 1 (e.g. in the case of CUSIP the Bloomberg identifier is 715).

**Returns:** A Table with the specified Bloomberg Data is returned on success. A NULL table is returned on failure

**Throws**
- OException - no exceptions are thrown

**AvsFunction:** BLOOMBERG_RetrieveInfoForMultipleSecurities

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { DataFeed.openConnection(); Table fieldList = Table.tableNew("fieldlist"); fieldList.addCol("ext_field_id", COL_TYPE_ENUM.COL_STRING); fieldList.addCol("ext_name", COL_TYPE_ENUM.COL_STRING); fieldList.addRow(); fieldList.setString(1,1, "1"); fieldList.setString(2,1, "PX_LAST"); fieldList.addRow(); fieldList.setString(1,2, "2"); fieldList.setString(2,3, "OPEN"); DataFeed.setInsFieldList(fieldList); Table tickers = Table.tableNew(); tickers.addCol("tickers", COL_TYPE_ENUM.COL_STRING); tickers.addCol("tickers", COL_TYPE_ENUM.COL_INT); tickers.addNumRows(2); tickers.setString(1, 1, "IBM US Equity"); tickers.setInt(2, 1, 0); tickers.setString(1, 2, "GOOG US Equity"); tickers.setInt(2, 2, 0); Table returnVals = DataFeed.retrieveInstrumentInfo(tickers); returnVals.viewTable(); DataFeed.closeConnection(); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblInstrumentData; int retval; OConsole.oprint("\n\n*******************************************\n"); OConsole.oprint("Bloomberg Script API Test Beginning\n"); OConsole.oprint("Openning Bloomberg Connection\n"); retval = DataFeed.openConnection(); if (DataFeed.isConnectionOpened() == 1){ OConsole.oprint("Bloomberg Connection Succesfully Opened!\n"); //Here we are attempting to retrieve information by giving a //CUSIP (912828FY1) for a US T Bond. The identifier (CUSIP in this example) //is the first argument. The second is the type of identifier //(715 is the Bloomberg code for CUSIP). OConsole.oprint("Retrieving Instrument Data From Bloomberg!\n"); tblInstrumentData = DataFeed.retrieveInstrumentInfo("912828FY1", 715); tblInstrumentData.viewTable(); OConsole.oprint("Closing Bloomberg Connection\n"); retval = DataFeed.closeConnection(); } else { OConsole.oprint("Failed To Open Bloomberg Connection\n"); } OConsole.oprint("Bloomberg Script API Test Completed\n"); OConsole.oprint("*******************************************\n"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tInsConfig, tFieldList, tblInstrumentData; String sWhat, sWhere, sDefName = "", sCusip = ""; int field_list_id, holding_ins, retval; DataFeed.openConnection(); if (DataFeed.isConnectionOpened() == 1){ OConsole.oprint("Bloomberg Connection Succesfully Opened!\n"); //Load table with def name from ins_import_cofig tInsConfig = Table.tableNew(); sWhat = "ins_imp_cfg_id, ins_imp_cfg_name, toolset_id, instrument_id, holding_base, field_list_id"; DBaseTable.loadFromDbWithSQL(tInsConfig, sWhat, "ins_import_config", "ins_imp_cfg_name = '" + sDefName + "'"); tFieldList = Table.tableNew(); if (tInsConfig.getNumRows() > 0){ field_list_id = tInsConfig.getInt("field_list_id", 1); holding_ins = tInsConfig.getInt("holding_base", 1); sWhat = "*"; sWhere = "field_list_id = " + field_list_id; DBaseTable.loadFromDbWithSQL(tFieldList, sWhat, "field_list_items", sWhere); retval = DataFeed.setInsFieldList(tFieldList); } else { OConsole.oprint("It's missing definition name. Unable to get list.\n"); } // Here we are attempting to retrieve information by giving a CUSIP OConsole.oprint("Retrieving Instrument Data From Bloomberg!\n"); tblInstrumentData = DataFeed.retrieveInstrumentInfo(sCusip, 729); OConsole.oprint("Closing Bloomberg Connection\n"); retval = DataFeed.closeConnection(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { DataFeed.openConnection(); Table fieldList = Table.tableNew("fieldlist"); fieldList.addCol("ext_field_id", COL_TYPE_ENUM.COL_STRING); fieldList.addCol("ext_name", COL_TYPE_ENUM.COL_STRING); fieldList.addRow(); fieldList.setString(1,1, "1"); fieldList.setString(2,1, "PX_LAST"); fieldList.addRow(); fieldList.setString(1,2, "2"); fieldList.setString(2,3, "OPEN"); DataFeed.setInsFieldList(fieldList); Table options = Table.tableNew("options"); options.addCol("option_name", COL_TYPE_ENUM.COL_STRING); options.addCol("option_value", COL_TYPE_ENUM.COL_STRING); options.addNumRows(5); options.setString(1, 1, "startDate"); options.setString(2, 1, "20080101"); options.setString(1, 2, "endDate"); options.setString(2, 2, "20090801"); options.setString(1, 3, "periodicitySelection"); options.setString(2, 3, "DAILY"); options.setString(1, 4, "periodicityAdjustment"); options.setString(2, 4, "ACTUAL"); options.setString(1, 5, "maxDataPoints"); options.setString(2, 5, "365"); Table returnVals = DataFeed.retrieveHistoricalPrices("IBM US Equity",options); returnVals.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { DataFeed.openConnection(); Table fieldList = Table.tableNew("fieldlist"); fieldList.addCol("ext_field_id", COL_TYPE_ENUM.COL_STRING); fieldList.addCol("ext_name", COL_TYPE_ENUM.COL_STRING); fieldList.addRow(); fieldList.setString(1,1, "1"); fieldList.setString(2,1, "PX_LAST"); fieldList.addRow(); fieldList.setString(1,2, "2"); fieldList.setString(2,3, "OPEN"); DataFeed.setInsFieldList(fieldList); Table options = Table.tableNew("options"); options.addCol("option_name", COL_TYPE_ENUM.COL_STRING); options.addCol("option_value", COL_TYPE_ENUM.COL_STRING); options.addNumRows(5); options.setString(1, 1, "startDate"); options.setString(2, 1, "20080101"); options.setString(1, 2, "endDate"); options.setString(2, 2, "20090801"); options.setString(1, 3, "periodicitySelection"); options.setString(2, 3, "DAILY"); options.setString(1, 4, "periodicityAdjustment"); options.setString(2, 4, "ACTUAL"); options.setString(1, 5, "maxDataPoints"); options.setString(2, 5, "365"); Table tickers = Table.tableNew(); tickers.addCol("tickers", COL_TYPE_ENUM.COL_STRING); tickers.addNumRows(2); tickers.setString(1, 1, "IBM US Equity"); tickers.setString(1, 2, "GOOG US Equity"); Table returnVals = DataFeed.retrieveHistoricalPrices(tickers, options); returnVals.viewTable(); DataFeed.closeConnection(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { DataFeed.openConnection(); Table fieldList = Table.tableNew("fieldlist"); fieldList.addCol("ext_field_id", COL_TYPE_ENUM.COL_STRING); fieldList.addCol("ext_name", COL_TYPE_ENUM.COL_STRING); fieldList.addRow(); fieldList.setString(1,1, "1"); fieldList.setString(2,1, "PX_LAST"); fieldList.addRow(); fieldList.setString(1,2, "2"); fieldList.setString(2,3, "OPEN"); DataFeed.setInsFieldList(fieldList); Table tickers = Table.tableNew(); tickers.addCol("tickers", COL_TYPE_ENUM.COL_STRING); tickers.addCol("tickers", COL_TYPE_ENUM.COL_INT); tickers.addNumRows(2); tickers.setString(1, 1, "IBM US Equity"); tickers.setInt(2, 1, 0); tickers.setString(1, 2, "GOOG US Equity"); tickers.setInt(2, 2, 0); Table returnVals = DataFeed.retrieveInstrumentInfo(tickers); returnVals.viewTable(); DataFeed.closeConnection(); } }
```

## Provenance

Embedded pages: `DataFeed.html`, `DataFeed_1.html`
