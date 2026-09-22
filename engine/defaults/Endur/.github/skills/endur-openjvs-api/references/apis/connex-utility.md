# ConnexUtility

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class ConnexUtility extends ConnexUtilityBase`

Class containing Connex helper methods to support the development of Connex method plugins.

## Constructors

### `ConnexUtility`

```java
public ConnexUtility()
```

No description documented.

## Methods

### `scriptSetTran`

```java
public static int scriptSetTran( Transaction tran) throws OException
```

Set a transaction pointer in the ORIEN Script Data. This allows a transaction pointer to be passed from the param script to the main script to the post process script. This function only works in Connex XML Engine. This function is only applicable to Connex XML Engine and only functions when being called from a Connex XML Engine. Prerequisites: A valid transaction pointer should be passed to this function. Context: This function only works in a Connex XML Engine.

**Parameters**
- tran - Transaction *, This should be a valid transaction pointer. A copy of the Transaction is made and stored as Script Data. Since a copy of the transaction is stored scriptSetTran should be called after all operations are done on the Transaction.

**Returns:** 1 on success -1 on failure

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_SetTran

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; int tran_num = 20001; //Retrieve A Transaction try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } //Store A Copy Of The Retrieved Transaction In Script Data ConnexUtility.scriptSetTran(tran); //Destroy Retrieved A Transaction tran.destroy(); //Retrieved Stored Copy Of Transaction In ScriptData tran = ConnexUtility.scriptGetTran(); } }

### `scriptGetTran`

```java
public static Transaction scriptGetTran() throws OException
```

Retrieves the transaction pointer in the ORIEN Script Data. This allows a transaction pointer to be passed from the param script to the main script to the post process script. This function only works in Connex XML Engine. Non Freeable Function This function is only applicable to Connex XML Engine and only functions when being called from a Connex XML Engine. This function returns the actuall pointer being stored in script data and the transaction returned should not be destroyed. Memory for the transaction will be freed when scriptSetTran is called again. Prerequisites: A valid transaction pointer needs to be set first using scriptSetTran . Context: This function only works in a Connex XML Engine.

**Returns:** Transaction Pointer To The Stored Transaction On Success. NULL on failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_Script_GetTran

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; int tran_num = 20001; //Retrieve A Transaction try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } //Store A Copy Of The Retrieved Transaction In Script Data ConnexUtility.scriptSetTran(tran); //Destroy Retrieved A Transaction tran.destroy(); //Retrieved Stored Copy Of Transaction In ScriptData tran = ConnexUtility.scriptGetTran(); } }

### `tradeBuilderToTran`

```java
public static Transaction tradeBuilderToTran( Table tran_builder_tbl) throws OException
```

No description documented.

**Throws**
- OException

### `tradeBuilderToTran`

```java
public static Transaction tradeBuilderToTran( Table tran_builder_tbl, int fail_when_invalid_field) throws OException
```

No description documented.

**Throws**
- OException

### `tradeBuilderToTran`

```java
public static Transaction tradeBuilderToTran( Table tran_builder_tbl, int fail_when_invalid_field, int enable_create_holding_from_template) throws OException
```

Creates or retrieves a transaction based on the field data provided by an OC trade builder table structure. OC Functions are licensed separately. You only get these if you license OC. This function is used during the execution of OC trade methods. It uses Endur/Findur "tranf" functionality to retrieve or create a transaction. The "tranf" functionality provides testing for applicable fields given the toolset of the transaction. Trade Fields that can be specified within the trade builder for a given toolset, can be found in the tranf_import_processing database table. The seq_num column of this table provides an order to the application of the fields by the "tranf" functionality. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- tran_builder_tbl - A table as created by the OC XML to table conversion process , specifically the conversion of a trade builder. This table must have a specific structure with rules applied from the OC DTDs.
- fail_when_invalid_field - An integer value that indicates to the function to return a failure message to the user indicating that invalid fields were specified in the tran_builder_tbl for the transaction that was created. The error message is set for return with a call to the setReturnStatus function.
- enable_create_holding_from_template - An integer value to enable creation of Holding Instrument from a template when tran_builder_tbl table passed contains a templateReference and the template exists in the database

**Returns:** Returns an Endur/Findur OpenJVS transaction structure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_TradeBuilderToTran

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Table argt; String errMsg; argt = context.getArgumentsTable(); // process the XML - TradeBuilder and List tran = ConnexUtility.tradeBuilderToTran(argt, 1); if (Transaction.isNull(tran) != 0){ errMsg = "TRADE ANALYTICS: Null Trade retrieved by Trade Builder!"; OConsole.oprint("\n" + errMsg + "\n"); // // Setting the Return Status here will overwrite valuable info. // // ConnexUtility.setReturnStatus(OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_INCORRECTLY_FORMED_ARG, errMsg, Util.NULL_TABLE); Util.exitFail(); } } }

### `creditRiskCheck`

```java
public static Table creditRiskCheck( Transaction tran, int credit_risk) throws OException
```

Perform a Credit or Risk check for a specified transaction, given the current Credit/Risk definitions that are currently on-line. The Credit/Risk definitions referred to are configured by the Endur/Findur Application. See the OC Method Documentation for further details regarding the returned data. OC Functions are licensed separately. You only get these if you license OC.

**Parameters**
- tran - An Endur/Findur OpenJVS transaction structure.
- credit_risk - An integer flag indicating whether a credit (=0) or risk (!= 0) check is to be performed.

**Returns:** A table with details about Credit/Risk lines and whether the transaction exceeds these lines. The table structure will vary depending on the Credit/Risk definitions.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_CreditRiskCheck

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table creditTbl, resultsTbl; Transaction tran = null; int retVal, dealNum, tran_num = 10001; String errMsg; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); fieldTbl.destroy(); Util.exitFail(); } // Run the credit check creditTbl = ConnexUtility.creditRiskCheck(tran, 0); tran.destroy(); retVal = creditTbl.getInt("retval", 1); dealNum = creditTbl.getInt("deal_num", 1); errMsg = creditTbl.getString("errmsg", 1); resultsTbl = creditTbl.getTable("results", 1); } }

### `defaultTradeBuilderToTable`

```java
public static Table defaultTradeBuilderToTable(int transport_type) throws OException
```

Retrieves a table that represents a default (empty) OC trade builder as described by the OC DTDs. The table has a single row in each table of the structure with either a "1" or "0" indicating whether the field is required or not as described by the DTDs. OC Functions are licensed separately. You only get these if you license OC. The default trade builder is currently used during the trade builder argument validation processing.

**Parameters**
- transport_type - An integer value that specifies whether the trade builder structure is for an orien request or response. The enumerations, OC_TRANSPORT_TYPES_ENUM.OC_REQUEST(=1), or OC_TRANSPORT_TYPES_ENUM.OC_RESPONSE (=0) can be used to specify a request or response, respectively.

**Returns:** A table that provides a default (empty) structure of an OC trade builder. This table structure is the same as the one created by OC when processing a request (XML to Table conversion process).

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_DefaultTradeBuilderToTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbTbl, tbFieldTbl, tbFieldTblCopy; // Retrieve a complete default tradeBuilder table. // The table is returned with the right column names all of type String and with one row. // The first row will contain a '1' if the column is a required column and a '0' if the // column is not required. tbTbl = ConnexUtility.defaultTradeBuilderToTable( OC_TRANSPORT_TYPES_ENUM.OC_RESPONSE.toInt()); tbFieldTbl = tbTbl.getTable( ConnexUtility.getArgumentColName( OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_TAG.toInt()), 1); tbFieldTblCopy = tbFieldTbl.copyTable(); } }

### `defaultTradeBuilderToTable`

```java
public static Table defaultTradeBuilderToTable(int transport_type, int full_field_values) throws OException
```

Retrieves a table that represents a default (empty) OC trade builder as described by the OC DTDs. The table has a single row in each table of the structure with either a "1" or "0" indicating whether the field is required or not as described by the DTDs. OC Functions are licensed separately. You only get these if you license OC. The default trade builder is currently used during the trade builder argument validation processing.

**Parameters**
- transport_type - An integer value that specifies whether the trade builder structure is for an orien request or response. The enumerations, OC_TRANSPORT_TYPES_ENUM.OC_REQUEST(=1), or OC_TRANSPORT_TYPES_ENUM.OC_RESPONSE (=0) can be used to specify a request or response, respectively.
- full_field_values - An integer value that specifies whether field side and value elements are to be required or not. A 1 (one) will return a "1" in the trade field sub table for the side and value columns, signifying that these values are required. Otherwise, a 0 (zero) will return a "0" in these cells.

**Returns:** A table that provides a default (empty) structure of an OC trade builder. This table structure is the same as the one created by OC when processing a request (XML to Table conversion process).

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_DefaultTradeBuilderToTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbTbl, tbFieldTbl, tbFieldTblCopy; // Retrieve a complete default tradeBuilder table. // The table is returned with the right column names all of type String and with one row. // The first row will contain a '1' if the column is a required column and a '0' if the // column is not required. tbTbl = ConnexUtility.defaultTradeBuilderToTable( OC_TRANSPORT_TYPES_ENUM.OC_RESPONSE.toInt(), 0); tbFieldTbl = tbTbl.getTable( ConnexUtility.getArgumentColName( OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_TAG.toInt()), 1); tbFieldTblCopy = tbFieldTbl.copyTable(); } }

### `getTradeBuilderFieldRow`

```java
public static int getTradeBuilderFieldRow( Table src_tbl, java.lang.String field_name, Table dest_tbl) throws OException
```

Retrieves the data for a specified trade field from a trade builder table. OC Functions are licensed separately. You only get these if you license OC. The dest_tbl will consist of a combination of the following columns in accordance with the tradeBuilder DTD: Name, value, side, label, readOnly, format, formatRequest, list, listRequest, seq2, seq3, datatype and activeFlag: The actual column names can be retrieved by using the function with the following enumerations: getArgumentColName , OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_NAME_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_SIDE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_VALUE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_LABEL_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_READONLY_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_FORMATREQUEST_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_FORMAT_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_LISTREQUEST_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_LIST_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_SEQ2_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_SEQ3_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_DATATYPE_TAG, OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_ACTIVEFLAG_TAG

**Parameters**
- src_tbl - A table as created by the ORIEN XML to table conversion process, specifically the conversion of a trade builder. This table must have a specific structure with rules applied from the OC DTDs.
- field_name - The name of an OC Trade Builder Trade Field. See the getTradeBuilderFieldName function.
- dest_tbl - A valid table pointer. Can be a pre-defined Trade Field table (Sub table of trade builder) or a table with no columns or rows (preferred). This table will be created/modified to provide a copy of the Trade Field sub table found within the src_tbl with one row of data as found for the specified field_name.

**Returns:** A 1 (one) for success and a 0 (zero) for failure. Failure will occur if an invalid source table is passed in (does not represent a trade builder) or if the field is not found.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_GetTradeBuilderFieldRow

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tmpFieldTbl, argt; int retVal; argt = context.getArgumentsTable(); // Retrieve the desired Tran Status from the passed in tradeBuilder tmpFieldTbl = Table.tableNew("tmpFieldTbl"); retVal = ConnexUtility.getTradeBuilderFieldRow(argt, ConnexUtility.getTradeBuilderFieldName(TRANF_FIELD.TRANF_TRAN_STATUS.toInt()), tmpFieldTbl); if (tmpFieldTbl.getColNum(ConnexUtility.getArgumentColName( OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_VALUE_TAG.toInt())) <= 0 || retVal == 0){ tmpFieldTbl.destroy(); //error_proc("TRADE PROCESS: NO Trade Status Value found in Trade Builder!", // OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); Util.exitFail(); } } }

### `createTradeBuilder`

```java
public static int createTradeBuilder( Transaction tran, java.lang.String template_reference, Table field_table, Table display_table) throws OException
```

Create a table with the specific trade builder structure from a transaction. This function is typically used to create a return trade builder for an OC Request. OC Functions are licensed Separately. You only get these if you license OC.

**Parameters**
- tran - An Endur/Findur OpenJVS transaction structure.
- template_reference - A string representing a valid reference of a saved template transaction. If not null or of zero length, will cause the insertion of a Trade Builder Template Reference column in the resultant table.
- field_table - A table with the specific Trade Builder Trade Field structure and row data for fields that are applicable to the specified transaction. The field_table will consist of a combination of the following columns in accordance with the trade Builder DTD: Name, value, side, label, read-Only, format, formatRequest, list, listRequest, seq2, seq3, datatype and activeFlag:The actual column names can be retrieved by using the getArgumentColName function.
- display_table - The resultant table, which will have the specific Trade Builder structure. Trade Field values of the Trade Field sub table will be as specified by the field_table.

**Returns:** A 1 (one) for success and a 0 (zero) for failure. Failure will occur if an invalid or empty field_table is passed in (does not represent a trade builder or specifies no trade fields).

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_CreateTradeBuilder

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbReturnTbl, fieldTbl; Transaction tran = null; int retVal, tran_num = 10001; fieldTbl = Table.tableNew(); try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); fieldTbl.destroy(); Util.exitFail(); } // Create the trade builder table. tbReturnTbl = Table.tableNew("tbReturnTbl"); retVal = ConnexUtility.createTradeBuilder(tran, "", fieldTbl, tbReturnTbl); // Clean-up memory as we go. fieldTbl.destroy(); tran.destroy(); } }

### `getTradeBuilderFieldName`

```java
public static java.lang.String getTradeBuilderFieldName(int field) throws OException
```

Retrieve the name of a Trade Builder Trade Field given an Endur/Findur "Tranf" enumeration. OC Functions are licensed separately. You only get these if you license OC.

**Parameters**
- field - An integer value representing the id of a "tranf" field. See the Endur/Findur OpenJVS programmers guide for the available enumeration values (i.e. TRANF_FIELD.TRANF_NOTNL).

**Returns:** A string with the field name for the given enumeration (i.e. Tran Status).

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_GetTradeBuilderFieldName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tempFieldTbl, fieldTbl = Util.NULL_TABLE; String nameColStr; int foundRow, newRow, toolsetId = 0; // Determine whether a tran number has been provided. // If so, then we do not need to force any fields, because they were inforced before. tempFieldTbl = fieldTbl.copyTable(); nameColStr = ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_NAME_TAG.toInt()); tempFieldTbl.sortCol( nameColStr); foundRow = tempFieldTbl.findString( nameColStr, ConnexUtility.getTradeBuilderFieldName(TRANF_FIELD.TRANF_TRAN_NUM.toInt()), SEARCH_ENUM.FIRST_IN_GROUP); if (foundRow <= 0){ if (toolsetId == TOOLSET_ENUM.BOND_TOOLSET.toInt() || toolsetId == TOOLSET_ENUM.MONEY_MARKET_TOOLSET.toInt()){ newRow = fieldTbl.addRow(); fieldTbl.setString("name", newRow, ConnexUtility.getTradeBuilderFieldName(TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt())); newRow = fieldTbl.addRow(); fieldTbl.setString("name", newRow, ConnexUtility.getTradeBuilderFieldName(TRANF_FIELD.TRANF_INTERNAL_PORTFOLIO.toInt())); newRow = fieldTbl.addRow(); fieldTbl.setString("name", newRow, ConnexUtility.getTradeBuilderFieldName(TRANF_FIELD.TRANF_EXTERNAL_BUNIT.toInt())); } } } }

### `tradeBuilderGetField`

```java
public static java.lang.String tradeBuilderGetField( Table tb_tbl, int field) throws OException
```

No description documented.

**Throws**
- OException

### `tradeBuilderGetField`

```java
public static java.lang.String tradeBuilderGetField( Table tb_tbl, int field, int side) throws OException
```

No description documented.

**Throws**
- OException

### `tradeBuilderGetField`

```java
public static java.lang.String tradeBuilderGetField( Table tb_tbl, int field, int side, java.lang.String name) throws OException
```

No description documented.

**Throws**
- OException

### `tradeBuilderGetField`

```java
public static java.lang.String tradeBuilderGetField( Table tb_tbl, int field, int side, java.lang.String name, int seq_num_2) throws OException
```

No description documented.

**Throws**
- OException

### `tradeBuilderGetField`

```java
public static java.lang.String tradeBuilderGetField( Table tb_tbl, int field, int side, java.lang.String name, int seq_num_2, int seq_num_3) throws OException
```

No description documented.

**Throws**
- OException

### `tradeBuilderGetField`

```java
public static java.lang.String tradeBuilderGetField( Table tb_tbl, int field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

No description documented.

**Throws**
- OException

### `tradeBuilderGetField`

```java
public static java.lang.String tradeBuilderGetField( Table tb_tbl, int field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

No description documented.

**Throws**
- OException

### `tradeBuilderGetField`

```java
public static java.lang.String tradeBuilderGetField( Table tb_tbl, int field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5, XString xstring) throws OException
```

This function is like the getField function that gets the value of a field off a transaction pointer, ecept that it gets the field value from a Connex tradeBuilder table. A tradebuilder is an object that represents a trade per the Connex schema. This function can be used in lieu of the getField function when trying to get field information from a Connex tradebuilder table.

**Parameters**
- tb_tbl - A table whose structure is formed by the conversion of tradebuilder XML to a table (see the createTradeBuilder function).
- field - The unique ID of a tranf field from the enumerated list of Tranf fields (eg TRANF_FIELD.TRANF_TRAN_NUM).
- side - A number that represents the side of a trade (eg 0,1,2).
- name -
- seq_num_2 - A number that represents an index into a specific structure of a side.
- seq_num_3 - A number that represents an index into a specific structure of a seq_num_2 structure.
- seq_num_4 - A number that represents an index into a specific structure of a seq_num_3 structure.
- seq_num_5 - A number that represents an index into a specific structure of a seq_num_4 structure.
- xstring - A xstring pointer used to return a generated error message.

**Returns:** Returns a string that is the value of the field as found in the tradebuilder table.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** SCRIPT_OC_TradeBuilderGetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran= null; int tran_num, retval; Table tb_table, field_table; XString xstring; String value_str, value_str2, value_str3; tran_num = 27670; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } xstring = Str.xstringNew(); tb_table = Table.tableNew("tb_tbl"); // Add a field table with no fields, but with a TRADEFIELD ID column. This will //indicate to return a column with the Tranf IDS for the retrieved fields. field_table = Table.tableNew("field_tbl"); field_table.addCol(ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_ID_TAG.toInt()), COL_TYPE_ENUM.COL_INT); // With no fields provided, the function will return all fields for the //tran as dictated by the tranf_import_processing database table. retval = ConnexUtility.createTradeBuilder(tran, "", field_table, tb_table); field_table.destroy(); if (retval != 1){ Str.xstringDestroy(xstring); tb_table.destroy(); Util.exitFail(); } retval = ConnexRefMapManager.applyReferenceMapInLine(tb_table, xstring); if (retval != 1){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } // Mimics the TRANF_GetField function but works off a table and not a tran. value_str = ConnexUtility.tradeBuilderGetField(tb_table, TRANF_FIELD.TRANF_TRAN_NUM.toInt(), 0, "Tran Num", -1, -1, -1, -1, xstring); if (Str.isEmpty(value_str) != 0){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } OConsole.oprint (value_str); // Get the Template or Ticker Name from the TemplateReference field value_str2 = ConnexUtility.tradeBuilderGetTemplateTickerName(tb_table); if (Str.isEmpty(value_str2) != 0){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } OConsole.oprint (value_str2); // Get the Template or Ticker Name from the Template Tran Num. tb_table.delCol( 1); value_str3 = ConnexUtility.tradeBuilderGetTemplateTickerName(tb_table, xstring); if (Str.isEmpty(value_str3) != 0){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } OConsole.oprint(value_str3); tb_table.viewTable(); tb_table.destroy(); Str.xstringDestroy(xstring); tran.destroy(); Util.exitSucceed(); } }

### `tradeBuilderGetFieldInt`

```java
public static int tradeBuilderGetFieldInt( Table tb_tbl, int field, int side) throws OException
```

No description documented.

**Throws**
- OException

### `tradeBuilderGetFieldInt`

```java
public static int tradeBuilderGetFieldInt( Table tb_tbl, int field, int side, java.lang.String name) throws OException
```

No description documented.

**Throws**
- OException

### `tradeBuilderGetFieldInt`

```java
public static int tradeBuilderGetFieldInt( Table tb_tbl, int field, int side, java.lang.String name, int seq_num_2) throws OException
```

No description documented.

**Throws**
- OException

### `tradeBuilderGetFieldInt`

```java
public static int tradeBuilderGetFieldInt( Table tb_tbl, int field, int side, java.lang.String name, int seq_num_2, int seq_num_3) throws OException
```

No description documented.

**Throws**
- OException

### `tradeBuilderGetFieldInt`

```java
public static int tradeBuilderGetFieldInt( Table tb_tbl, int field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

No description documented.

**Throws**
- OException

### `tradeBuilderGetFieldInt`

```java
public static int tradeBuilderGetFieldInt( Table tb_tbl, int field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

No description documented.

**Throws**
- OException

### `tradeBuilderGetFieldInt`

```java
public static int tradeBuilderGetFieldInt( Table tb_tbl, int field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5, XString xstring) throws OException
```

This function is like the getFieldInt function that gets the value of a field as an integer off a transaction pointer, except that it gets the value from a Connex tradeBuilder table. A tradebuilder is an object that represents a trade per the Connex schema. This function can be used in lieu of the getFieldInt function when trying to get field information from a Connex tradebuilder table. The appropriate columns needed to be requested in the tradebuilder (see the example code.)

**Parameters**
- tb_tbl - A table whose structure is formed by the conversion of tradebuilder XML to a table (see the createTradeBuilder function).
- field - The unique ID of a tranf field from the enumerated list of Tranf fields (eg TRANF_FIELD.TRANF_TRAN_NUM).
- side - A number that represents the side of a trade (eg 0,1,2).
- name -
- seq_num_2 - A number that represents an index into a specific structure of a side.
- seq_num_3 - A number that represents an index into a specific structure of a seq_num_2 structure.
- seq_num_4 - A number that represents an index into a specific structure of a seq_num_3 structure.
- seq_num_5 - A number that represents an index into a specific structure of a seq_num_4 structure.
- xstring - A xstring pointer used to return a generated error message.

**Returns:** Returns a integer that is the integer value of the field as found in the tradebuilder table.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** SCRIPT_OC_TradeBuilderGetFieldInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; int tran_num, retval, value_int; double value_dbl; Table tb_table, field_table; XString xstring; String value_str, value_str2, value_str3; tran_num = 27688; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } xstring = Str.xstringNew(); tb_table = Table.tableNew("tb_tbl"); // Add a field table with no fields, but with a TRADEFIELD ID column. This will //indicate to return a column with the Tranf IDS for the retrieved fields. field_table = Table.tableNew("field_tbl"); field_table.addCol(ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_ID_TAG.toInt()), COL_TYPE_ENUM.COL_INT); field_table.addCol(ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_VALUE_INT_TAG.toInt()), COL_TYPE_ENUM.COL_INT); field_table.addCol(ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_VALUE_DBL_TAG.toInt()), COL_TYPE_ENUM.COL_DOUBLE); // With no fields provided, the function will return all fields for the //tran as dictated by the tranf_import_processing database table. retval = ConnexUtility.createTradeBuilder(tran, "", field_table, tb_table); field_table.destroy(); if (retval != 1){ Str.xstringDestroy(xstring); tb_table.destroy(); Util.exitFail(); } retval = ConnexRefMapManager.applyReferenceMapInLine(tb_table, xstring); if (retval != 1){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } // Mimics the TRANF_GetField function but works off a table and not a tran. value_str = ConnexUtility.tradeBuilderGetField(tb_table, TRANF_FIELD.TRANF_TRAN_NUM.toInt(), 0, "Tran Num", -1, -1, -1, -1, xstring); if (Str.isEmpty(value_str) != 0){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } OConsole.oprint (value_str); value_int = ConnexUtility.tradeBuilderGetFieldInt(tb_table, TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt(), 0, "Tran Num", -1, -1, -1, -1, xstring); OConsole.oprint (value_int); value_dbl = ConnexUtility.tradeBuilderGetFieldDouble(tb_table, TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt(), 0, "Tran Num", -1, -1, -1, -1, xstring); OConsole.oprint (value_dbl); // Get the Template or Ticker Name from the TemplateReference field value_str2 = ConnexUtility.tradeBuilderGetTemplateTickerName(tb_table); if (Str.isEmpty(value_str2) != 0){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } OConsole.oprint (value_str2); // Get the Template or Ticker Name from the Template Tran Num. tb_table.delCol( 1); value_str3 = ConnexUtility.tradeBuilderGetTemplateTickerName(tb_table, xstring); if (Str.isEmpty(value_str3) != 0){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } OConsole.oprint(value_str3); tb_table.viewTable(); tb_table.destroy(); Str.xstringDestroy(xstring); tran.destroy(); Util.exitSucceed(); } }

### `tradeBuilderGetFieldDouble`

```java
public static double tradeBuilderGetFieldDouble( Table tb_tbl, int field, int side) throws OException
```

No description documented.

**Throws**
- OException

### `tradeBuilderGetFieldDouble`

```java
public static double tradeBuilderGetFieldDouble( Table tb_tbl, int field, int side, java.lang.String name) throws OException
```

No description documented.

**Throws**
- OException

### `tradeBuilderGetFieldDouble`

```java
public static double tradeBuilderGetFieldDouble( Table tb_tbl, int field, int side, java.lang.String name, int seq_num_2) throws OException
```

No description documented.

**Throws**
- OException

### `tradeBuilderGetFieldDouble`

```java
public static double tradeBuilderGetFieldDouble( Table tb_tbl, int field, int side, java.lang.String name, int seq_num_2, int seq_num_3) throws OException
```

No description documented.

**Throws**
- OException

### `tradeBuilderGetFieldDouble`

```java
public static double tradeBuilderGetFieldDouble( Table tb_tbl, int field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

No description documented.

**Throws**
- OException

### `tradeBuilderGetFieldDouble`

```java
public static double tradeBuilderGetFieldDouble( Table tb_tbl, int field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

No description documented.

**Throws**
- OException

### `tradeBuilderGetFieldDouble`

```java
public static double tradeBuilderGetFieldDouble( Table tb_tbl, int field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5, XString xstring) throws OException
```

This function is like the getFieldDouble function that gets the value as a double of a field off a transaction pointer, ecept that it gets the field value from a Connex tradeBuilder table. A tradebuilder is an object that represents a trade per the Connex schema. This function can be used in lieu of the getFieldDouble function when trying to get field information from a Connex tradebuilder table. The appropriate columns needed to be requested in the tradebuilder (see the example code.)

**Parameters**
- tb_tbl - A table whose structure is formed by the conversion of tradebuilder XML to a table (see the createTradeBuilder function).
- field - The unique ID of a tranf field from the enumerated list of Tranf fields (eg TRANF_FIELD.TRANF_TRAN_NUM).
- side - A number that represents the side of a trade (eg 0,1,2).
- name -
- seq_num_2 - A number that represents an index into a specific structure of a side.
- seq_num_3 - A number that represents an index into a specific structure of a seq_num_2 structure.
- seq_num_4 - A number that represents an index into a specific structure of a seq_num_3 structure.
- seq_num_5 - A number that represents an index into a specific structure of a seq_num_4 structure.
- xstring - A xstring pointer used to return a generated error message.

**Returns:** Returns a double that is the value as a double of the field as found in the tradebuilder table.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** SCRIPT_OC_TradeBuilderGetFieldDouble

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; int tran_num, retval, value_int; double value_dbl; Table tb_table, field_table; XString xstring; String value_str, value_str2, value_str3; tran_num = 27688; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } xstring = Str.xstringNew(); tb_table = Table.tableNew("tb_tbl"); // Add a field table with no fields, but with a TRADEFIELD ID column. This will //indicate to return a column with the Tranf IDS for the retrieved fields. field_table = Table.tableNew("field_tbl"); field_table.addCol(ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_ID_TAG.toInt()), COL_TYPE_ENUM.COL_INT); field_table.addCol(onnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_VALUE_INT_TAG.toInt()), COL_TYPE_ENUM.COL_INT); field_table.addCol(ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_VALUE_DBL_TAG.toInt()), COL_TYPE_ENUM.COL_DOUBLE); // With no fields provided, the function will return all fields for the //tran as dictated by the tranf_import_processing database table. retval = ConnexUtility.createTradeBuilder(tran, "", field_table, tb_table); field_table.destroy(); if (retval != 1){ Str.xstringDestroy(xstring); tb_table.destroy(); Util.exitFail(); } retval = ConnexRefMapManager.applyReferenceMapInLine(tb_table, xstring); if (retval != 1){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } // Mimics the TRANF_GetField function but works off a table and not a tran. value_str = ConnexUtility.tradeBuilderGetField(tb_table, TRANF_FIELD.TRANF_TRAN_NUM.toInt(), 0, "Tran Num", -1, -1, -1, -1, xstring); if (Str.isEmpty(value_str) != 0){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } OConsole.oprint (value_str); value_int = ConnexUtility.tradeBuilderGetFieldInt(tb_table, TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt(), 0, "Tran Num", -1, -1, -1, -1, xstring); OConsole.oprint (value_int); value_dbl = ConnexUtility.tradeBuilderGetFieldDouble(tb_table, TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt(), 0, "Tran Num", -1, -1, -1, -1, xstring); OConsole.oprint (value_dbl); // Get the Template or Ticker Name from the TemplateReference field value_str2 = ConnexUtility.tradeBuilderGetTemplateTickerName(tb_table); if (Str.isEmpty(value_str2) != 0){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } OConsole.oprint (value_str2); // Get the Template or Ticker Name from the Template Tran Num. tb_table.delCol( 1); value_str3 = ConnexUtility.tradeBuilderGetTemplateTickerName(tb_table, xstring); if (Str.isEmpty(value_str3) != 0){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } OConsole.oprint(value_str3); tb_table.viewTable(); tb_table.destroy(); Str.xstringDestroy(xstring); tran.destroy(); Util.exitSucceed(); } }

### `tradeBuilderGetTemplateTickerName`

```java
public static java.lang.String tradeBuilderGetTemplateTickerName( Table tb_tbl) throws OException
```

No description documented.

**Throws**
- OException

### `tradeBuilderGetTemplateTickerName`

```java
public static java.lang.String tradeBuilderGetTemplateTickerName( Table tb_tbl, XString xstring) throws OException
```

Helper function that retrieves the template or ticker that has been set in a Connex tradebuilder table. This function retrieves the template or ticker without knowing the structure of the tradebuilder table.

**Parameters**
- tb_tbl - A table that was created by converting tradebuilder XML into a table.
- xstring - A valid xstring pointer. This xstring will contain an error message when the retrieval of the template or ticker has failed (the return value is empty or null).

**Returns:** Returns a string that contains the name of the template or ticker that has been set in the tradebuilder table.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_TradeBuilderGetTemplateTickerName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; int tran_num, retval; Table tb_table, field_table; XString xstring; String value_str, value_str2, value_str3; tran_num = 27670; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } xstring = Str.xstringNew(); tb_table = Table.tableNew("tb_tbl"); // Add a field table with no fields, but with a TRADEFIELD ID column. This will //indicate to return a column with the Tranf IDS for the retrieved fields. field_table = Table.tableNew("field_tbl"); field_table.addCol(ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_ID_TAG.toInt()), COL_TYPE_ENUM.COL_INT); // With no fields provided, the function will return all fields for the //tran as dictated by the tranf_import_processing database table. retval = ConnexUtility.createTradeBuilder(tran, "", field_table, tb_table); field_table.destroy(); if (retval != 1){ Str.xstringDestroy(xstring); tb_table.destroy(); Util.exitFail(); } retval = ConnexRefMapManager.applyReferenceMapInLine(tb_table, xstring); if (retval != 1){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } // Mimics the TRANF_GetField function but works off a table and not a tran. value_str = ConnexUtility.tradeBuilderGetField(tb_table, TRANF_FIELD.TRANF_TRAN_NUM.toInt(), 0, "Tran Num", -1, -1, -1, -1, xstring); if (Str.isEmpty(value_str) != 0){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } OConsole.oprint (value_str); // Get the Template or Ticker Name from the TemplateReference field value_str2 = ConnexUtility.tradeBuilderGetTemplateTickerName(tb_table); if (Str.isEmpty(value_str2) != 0){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } OConsole.oprint (value_str2); // Get the Template or Ticker Name from the Template Tran Num. tb_table.delCol( 1); value_str3 = ConnexUtility.tradeBuilderGetTemplateTickerName(tb_table, xstring); if (Str.isEmpty(value_str3) != 0){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } OConsole.oprint(value_str3); tb_table.viewTable(); tb_table.destroy(); Str.xstringDestroy(xstring); tran.destroy(); Util.exitSucceed(); } }

### `getTradeQueryTranNums`

```java
public static java.lang.String getTradeQueryTranNums( Table tradeQuery, Table resultList) throws OException
```

Retrieve an OC list structure containing transaction numbers and their reference strings for transactions that were retrieved by the specified OC trade query structure. Both the list and trade query will be in accordance with the list and tradeQuery DTDs, respectively and as are built using the XML to table process of OC. OC Functions are licensed separately. You only get these if you license OC.

**Parameters**
- tradeQuery - A table with the specific OC trade query structure in accordance with the trade query DTD.
- resultList - A valid and empty table must be supplied. This table is the resultant of the function, and will be modified to the specific OC list structure. The id elements of the list will contain the unique transaction numbers that were retrieved given the query details. The value elements of the list will contain the reference values of the same transactions.

**Returns:** The returned string will be null indicating success or will have an error message describing the error that occurred. In the event of an error, the table supplied as the resultList will be unmodified.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_GetTradeQueryTranNums

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tran_nums, tradeQuery, argt; String errMsg; argt = context.getArgumentsTable(); tran_nums = Table.tableNew(); tradeQuery = argt.getTable(ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_TRADEQUERY_TAG.toInt()), 1); errMsg = ConnexUtility.getTradeQueryTranNums(tradeQuery, tran_nums); if (Str.isNotEmpty(errMsg) == 1){ OConsole.oprint("\n" + errMsg + "\n"); ConnexUtility.setReturnStatus(OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD.toInt(), errMsg, Util.NULL_TABLE); Util.exitFail(); } if (tran_nums.getNumRows() <= 0){ OConsole.oprint("\nLIST RETRIEVE: Trade Query List Contains No Rows\n"); } ConnexUtility.setReturnTable(tran_nums, OC_DATATYPES_ENUM.OC_DATATYPE_LIST.toInt()); Util.exitSucceed(); } }

### `setUserDataTblOnTran`

```java
public static int setUserDataTblOnTran( Transaction tran, ENUM_OC_USER_DATA_PROCESS_TYPES process_type, Table user_data_table) throws OException
```

Can be utilized to specify the contents of a user table on a transactiob, so that when the tran is processed to the database, the user table operation will be executed within the same Db transaction. This allows the saving of extra transaction data (extensions) without fear of partial data insertion becase it will be saved all or nothing along with the transaction. The user table that is placed on the tran will be saved to the database along with the tran in the same Db transaction. During the save process, the tran number of the insert will be populated in the first column of all the rows of the user table. The table.s schema must match that of the user table sopecified by the Table's name.

**Parameters**
- tran - A transaction pointer
- process_type - Indicates what User Table operation is to be performed (per the enum ENUM_OC_USER_DATA_PROCESS_TYPES). Operations supported are Insert, Update, Delete or "Update or Insert". "Update or Insert" will determine if an update (key field has been matched) or an insert )new data) is to be performed.
- user_data_table - The data table that contains the data of interest. The schema of this table must match the targetted user table with the first column being of type COL_TYPE_ENUM.COL_INT. This first column will be utilized during the trade booking process as it will be populated with the transaction number of the trade booked. The name of this table will also indicate the User table that is to be targetted.

**Returns:** The function returns an integer value indicating success (1) or failure (0).

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_SetUserDataTblOnTran

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; Transaction tran = null; int tran_num = 3128; // USER_Table1 must be already configured t = Table.tableNew("USER_Table1"); t.addCol("tran_num", COL_TYPE_ENUM.COL_INT); t.addCol("ExtraData", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(2, 1, "Extra Data To save"); try { tran.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); t.destroy(); Util.exitFail(); } ConnexUtility.setUserDataTblOnTran(tran, ENUM_OC_USER_DATA_PROCESS_TYPES.OC_USER_DATA_PROCESS_TYPE_INSERT, t.copyTable()); try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException exception){ OConsole.oprint("Insert by status failed."); t.destroy(); Util.exitFail(); } t.destory(); } }

### `getUserDataTblOnTran`

```java
public static Table getUserDataTblOnTran( Transaction tran, ENUM_OC_USER_DATA_PROCESS_TYPES process_type) throws OException
```

This functions provides the ability to retrieve backa copy of the data table that was placed on a transaction pointer with a setUserDataTblOnTran function call. Multiple calls can be made of the setUserDataTblOnTran function, one for each process type supported.Then multiple calls of the getUserDataTblOnTran can be executed to obtain copies of the data by process type. Prerequisites: See the setUserDataTblOnTran function.

**Parameters**
- tran - A transaction pointer.
- process_type - Specifies the data set that was put on a tran based on the process to be performed on the data (eg Insert, Update, Delete, Update or Insert). The process type is limited by the enumerated list ENUM_OC_USER_DATA_PROCESS_TYPES.

**Returns:** Returns a copy of the data table that was place on the tran with a setUserDataTblOnTran call or NULL_TABLE if there is none.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_GetUserDataTblOnTran

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, copy_of_t; Transaction tran = null; int tran_num = 3128; t = Table.tableNew("USER_Table1"); t.addCol("tran_num", COL_TYPE_ENUM.COL_INT); t.addCol("ExtraData", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString("ExtraData", 1, "Extra Data String"); try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); t.destroy(); Util.exitFail(); } ConnexUtility.setUserDataTblOnTran(tran, ENUM_OC_USER_DATA_PROCESS_TYPES.OC_USER_DATA_PROCESS_TYPE_INSERT, t.copyTable()); copy_of_t = ConnexUtility.getUserDataTblOnTran(tran, ENUM_OC_USER_DATA_PROCESS_TYPES.OC_USER_DATA_PROCESS_TYPE_INSERT); t.destroy(); } }

### `getUserData`

```java
public static int getUserData( Table user_data_table) throws OException
```

Retrieves back User table data. The first column of the user table must be of type COL_TYPE_ENUM.COL_INT. If values (keys) are provided in this first column, these values will be utilized to filter the returned data. If no values are provided, the entire contents of the user table will be returned. Prerequisites: The USER table specified must already be configured in the database. This USER table must have a first column of type COL_TYPE_ENUM.COL_INT. Security: Security privaleges as they pertain to the USER Table functionality.

**Parameters**
- user_data_table - Table , A valid table pointer. The name of the table needs to match the name of a already configured user table.

**Returns:** Returns an int signifying success (1) or failure (<= 0).

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_GetUserData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; // The USER table must be already in the database. t = Table.tableNew("USER_Table1"); ConnexUtility.getUserData(t); t.viewTable(); t.destroy(); } }

### `processUserData`

```java
public static int processUserData( ENUM_OC_USER_DATA_PROCESS_TYPES process_type, Table user_data_table) throws OException
```

Provide the ability to Update, Insert, or Delete data in a USER table that has been designed to support additional trade data (see the setUserDataTblOnTran function). This function supports the further processing of USER data saved by utilizing the setUserDataTblOnTran function. Prerequisites: The USER Table must already exist in the database.

**Parameters**
- process_type - Dictates the data process to be performed (Update, Insert, Delete) as defined by the ENUM_OC_USER_DATA_PROCESS_TYPES enumerated list.
- user_data_table - A table that contains the daa to be processed. The name of this table must match the name of a pre configutred user table in the database. The schema o this table must match the schema of the user table.

**Returns:** Returns an integer indication success (1) or failure (<= 0).

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OC_ProcessUserData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = Table.tableNew("USER_Table1"); t.addCol("tran_num", COL_TYPE_ENUM.COL_INT); t.addCol("ExtraData", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setInt(1, 1, 12345); // Existing trade's tran_num t.setString(2, 1, "New Extra Data String"); ConnexUtility.processUserData(ENUM_OC_USER_DATA_PROCESS_TYPES.OC_USER_DATA_PROCESS_TYPE_UPDATE, t); } }

### `retrieveOpServicesLogTable`

```java
public static int retrieveOpServicesLogTable(int iDefnId, int minutes, int processedRunId, Table log_table) throws OException
```

This method retrieve jobs from op services log table. It requires a table created from script otherwise it will send failure. It gets all op services log within specified minutes. For eg if minutes argument is set to 1440, then it gives you all connex push jobs from opservices log table of past 24 hours.

**Parameters**
- iDefnId -
- minutes -
- processedRunId -
- log_table -

**Returns:** On a success this method will return OLF_RETURN_SUCCEED and will throw OException for any failures.

**Throws**
- OException

**AvsFunction:** RetrieveOpServicesLogTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retVal; Table tblLog = Table.tableNew("Op Services Log Table"); try { retVal = ConnexUtility.retrieveOpServicesLogTable(20122, 4320, -1, tblLog); } catch(OException e){ tblLog.destroy(); throw e; } tblLog.destroy(); if (retVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Op Service Log Table could not be accessed. \n"); Util.exitFail(); } else { OConsole.oprint("Op Service Log Table accessed. \n"); Util.exitSucceed(); } } }

### `getHealth`

```java
public static Table getHealth() throws OException
```

Returns the current health of Connex as a table. MINIMUM_SYSTEM_VERSION: V11

**Returns:** A table which summarizes health statistics of the Connex framework.

**Throws**
- OException

**AvsFunction:** CX_GetHealth

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblHealth = ConnexUtility.getHealth(); tblHealth.viewTable(); tblHealth.destroy(); } }

### `getServicesDetail`

```java
public static Table getServicesDetail() throws OException
```

Returns the current services and status of Connex as a table.

**Returns:** A table which summarizes current services and running status of the Connex framework.

**Throws**
- OException

**AvsFunction:** CX_GetServicesTable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl = ConnexUtility.getServicesDetail(); tbl.viewTable(); tbl.destroy(); } }

### `getServicesDetail`

```java
public static Table getServicesDetail(int include_jbroker_job_info) throws OException
```

Returns the current services and status of Connex as a table. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- include_jbroker_job_info - The integer value is used to specify whether to include job data from JBroker QueueStat. To include, set the value to 1. Otherwise set to 0. Default is set to 0.

**Returns:** A table which summarizes current services and running status of the Connex framework.

**Throws**
- OException

**AvsFunction:** CX_GetServicesTable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl = ConnexUtility.getServicesDetail(); tbl.viewTable(); tbl.destroy(); } }

### `setDisableDatatype`

```java
public static void setDisableDatatype( CX_INTERFACE_DISABLE_DATATYPE_STATUS disable_datatype) throws OException
```

No description documented.

**Throws**
- OException

### `setAutoComplete`

```java
public static void setAutoComplete( CX_INTERFACE_AUTO_COMPLETE_STATUS auto_complete) throws OException
```

No description documented.

**Throws**
- OException

### `upgradeMarkitGatewayDefn`

```java
public static int upgradeMarkitGatewayDefn(java.lang.String defn_file)
```

For importing markit configuration file MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- defn_file - name of the markit configuration file

**Returns:** on success = OLF_RETURN_SUCCEED

**Throws**
- OException - If license doesn't exist, return OLF_FAIL

**AvsFunction:** UPGRADE_Markit_Gateway_Defn

**Example:** package COM.olf.cxplugins.packageInstaller; import com.olf.openjvs.*; import com.olf.openjvs.enums.SCRIPT_CATEGORY_ENUM; // // The Markit Gateway Package Installer // @InitialPluginCategory({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_AVAILABLE_PACKAGE}) public class markitInstall implements IScript { // // The name of the Package // public static final String PACKAGE_NAME = "markit_gateway"; // // This method performs the actual Package Installation // @param context The Connection to the System // @throws OException Exceptions thrown when interacting with the core. // public void execute(IContainerContext context) throws OException { try { Upgrades.installConnexPluginPackage(PACKAGE_NAME, 1); String markitPath = "markit\\Markit_TO_OC.csv"; int retval = ConnexUtility.upgradeMarkitGatewayDefn(markitPath); if (retval != 1) throw new OException("Error importing configuration. Please see console for additional information"); } catch (OException e) { OConsole.message("Exception encountered in installing " + PACKAGE_NAME + "\n" + e.getMessage()); throw e; } } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; int tran_num = 20001; //Retrieve A Transaction try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } //Store A Copy Of The Retrieved Transaction In Script Data ConnexUtility.scriptSetTran(tran); //Destroy Retrieved A Transaction tran.destroy(); //Retrieved Stored Copy Of Transaction In ScriptData tran = ConnexUtility.scriptGetTran(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Table argt; String errMsg; argt = context.getArgumentsTable(); // process the XML - TradeBuilder and List tran = ConnexUtility.tradeBuilderToTran(argt, 1); if (Transaction.isNull(tran) != 0){ errMsg = "TRADE ANALYTICS: Null Trade retrieved by Trade Builder!"; OConsole.oprint("\n" + errMsg + "\n"); // // Setting the Return Status here will overwrite valuable info. // // ConnexUtility.setReturnStatus(OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_INCORRECTLY_FORMED_ARG, errMsg, Util.NULL_TABLE); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table creditTbl, resultsTbl; Transaction tran = null; int retVal, dealNum, tran_num = 10001; String errMsg; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); fieldTbl.destroy(); Util.exitFail(); } // Run the credit check creditTbl = ConnexUtility.creditRiskCheck(tran, 0); tran.destroy(); retVal = creditTbl.getInt("retval", 1); dealNum = creditTbl.getInt("deal_num", 1); errMsg = creditTbl.getString("errmsg", 1); resultsTbl = creditTbl.getTable("results", 1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbTbl, tbFieldTbl, tbFieldTblCopy; // Retrieve a complete default tradeBuilder table. // The table is returned with the right column names all of type String and with one row. // The first row will contain a '1' if the column is a required column and a '0' if the // column is not required. tbTbl = ConnexUtility.defaultTradeBuilderToTable( OC_TRANSPORT_TYPES_ENUM.OC_RESPONSE.toInt()); tbFieldTbl = tbTbl.getTable( ConnexUtility.getArgumentColName( OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_TAG.toInt()), 1); tbFieldTblCopy = tbFieldTbl.copyTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbTbl, tbFieldTbl, tbFieldTblCopy; // Retrieve a complete default tradeBuilder table. // The table is returned with the right column names all of type String and with one row. // The first row will contain a '1' if the column is a required column and a '0' if the // column is not required. tbTbl = ConnexUtility.defaultTradeBuilderToTable( OC_TRANSPORT_TYPES_ENUM.OC_RESPONSE.toInt(), 0); tbFieldTbl = tbTbl.getTable( ConnexUtility.getArgumentColName( OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_TAG.toInt()), 1); tbFieldTblCopy = tbFieldTbl.copyTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tmpFieldTbl, argt; int retVal; argt = context.getArgumentsTable(); // Retrieve the desired Tran Status from the passed in tradeBuilder tmpFieldTbl = Table.tableNew("tmpFieldTbl"); retVal = ConnexUtility.getTradeBuilderFieldRow(argt, ConnexUtility.getTradeBuilderFieldName(TRANF_FIELD.TRANF_TRAN_STATUS.toInt()), tmpFieldTbl); if (tmpFieldTbl.getColNum(ConnexUtility.getArgumentColName( OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_VALUE_TAG.toInt())) <= 0 || retVal == 0){ tmpFieldTbl.destroy(); //error_proc("TRADE PROCESS: NO Trade Status Value found in Trade Builder!", // OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbReturnTbl, fieldTbl; Transaction tran = null; int retVal, tran_num = 10001; fieldTbl = Table.tableNew(); try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); fieldTbl.destroy(); Util.exitFail(); } // Create the trade builder table. tbReturnTbl = Table.tableNew("tbReturnTbl"); retVal = ConnexUtility.createTradeBuilder(tran, "", fieldTbl, tbReturnTbl); // Clean-up memory as we go. fieldTbl.destroy(); tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tempFieldTbl, fieldTbl = Util.NULL_TABLE; String nameColStr; int foundRow, newRow, toolsetId = 0; // Determine whether a tran number has been provided. // If so, then we do not need to force any fields, because they were inforced before. tempFieldTbl = fieldTbl.copyTable(); nameColStr = ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_NAME_TAG.toInt()); tempFieldTbl.sortCol( nameColStr); foundRow = tempFieldTbl.findString( nameColStr, ConnexUtility.getTradeBuilderFieldName(TRANF_FIELD.TRANF_TRAN_NUM.toInt()), SEARCH_ENUM.FIRST_IN_GROUP); if (foundRow <= 0){ if (toolsetId == TOOLSET_ENUM.BOND_TOOLSET.toInt() || toolsetId == TOOLSET_ENUM.MONEY_MARKET_TOOLSET.toInt()){ newRow = fieldTbl.addRow(); fieldTbl.setString("name", newRow, ConnexUtility.getTradeBuilderFieldName(TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt())); newRow = fieldTbl.addRow(); fieldTbl.setString("name", newRow, ConnexUtility.getTradeBuilderFieldName(TRANF_FIELD.TRANF_INTERNAL_PORTFOLIO.toInt())); newRow = fieldTbl.addRow(); fieldTbl.setString("name", newRow, ConnexUtility.getTradeBuilderFieldName(TRANF_FIELD.TRANF_EXTERNAL_BUNIT.toInt())); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran= null; int tran_num, retval; Table tb_table, field_table; XString xstring; String value_str, value_str2, value_str3; tran_num = 27670; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } xstring = Str.xstringNew(); tb_table = Table.tableNew("tb_tbl"); // Add a field table with no fields, but with a TRADEFIELD ID column. This will //indicate to return a column with the Tranf IDS for the retrieved fields. field_table = Table.tableNew("field_tbl"); field_table.addCol(ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_ID_TAG.toInt()), COL_TYPE_ENUM.COL_INT); // With no fields provided, the function will return all fields for the //tran as dictated by the tranf_import_processing database table. retval = ConnexUtility.createTradeBuilder(tran, "", field_table, tb_table); field_table.destroy(); if (retval != 1){ Str.xstringDestroy(xstring); tb_table.destroy(); Util.exitFail(); } retval = ConnexRefMapManager.applyReferenceMapInLine(tb_table, xstring); if (retval != 1){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } // Mimics the TRANF_GetField function but works off a table and not a tran. value_str = ConnexUtility.tradeBuilderGetField(tb_table, TRANF_FIELD.TRANF_TRAN_NUM.toInt(), 0, "Tran Num", -1, -1, -1, -1, xstring); if (Str.isEmpty(value_str) != 0){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } OConsole.oprint (value_str); // Get the Template or Ticker Name from the TemplateReference field value_str2 = ConnexUtility.tradeBuilderGetTemplateTickerName(tb_table); if (Str.isEmpty(value_str2) != 0){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } OConsole.oprint (value_str2); // Get the Template or Ticker Name from the Template Tran Num. tb_table.delCol( 1); value_str3 = ConnexUtility.tradeBuilderGetTemplateTickerName(tb_table, xstring); if (Str.isEmpty(value_str3) != 0){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } OConsole.oprint(value_str3); tb_table.viewTable(); tb_table.destroy(); Str.xstringDestroy(xstring); tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; int tran_num, retval, value_int; double value_dbl; Table tb_table, field_table; XString xstring; String value_str, value_str2, value_str3; tran_num = 27688; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } xstring = Str.xstringNew(); tb_table = Table.tableNew("tb_tbl"); // Add a field table with no fields, but with a TRADEFIELD ID column. This will //indicate to return a column with the Tranf IDS for the retrieved fields. field_table = Table.tableNew("field_tbl"); field_table.addCol(ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_ID_TAG.toInt()), COL_TYPE_ENUM.COL_INT); field_table.addCol(ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_VALUE_INT_TAG.toInt()), COL_TYPE_ENUM.COL_INT); field_table.addCol(ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_VALUE_DBL_TAG.toInt()), COL_TYPE_ENUM.COL_DOUBLE); // With no fields provided, the function will return all fields for the //tran as dictated by the tranf_import_processing database table. retval = ConnexUtility.createTradeBuilder(tran, "", field_table, tb_table); field_table.destroy(); if (retval != 1){ Str.xstringDestroy(xstring); tb_table.destroy(); Util.exitFail(); } retval = ConnexRefMapManager.applyReferenceMapInLine(tb_table, xstring); if (retval != 1){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } // Mimics the TRANF_GetField function but works off a table and not a tran. value_str = ConnexUtility.tradeBuilderGetField(tb_table, TRANF_FIELD.TRANF_TRAN_NUM.toInt(), 0, "Tran Num", -1, -1, -1, -1, xstring); if (Str.isEmpty(value_str) != 0){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } OConsole.oprint (value_str); value_int = ConnexUtility.tradeBuilderGetFieldInt(tb_table, TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt(), 0, "Tran Num", -1, -1, -1, -1, xstring); OConsole.oprint (value_int); value_dbl = ConnexUtility.tradeBuilderGetFieldDouble(tb_table, TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt(), 0, "Tran Num", -1, -1, -1, -1, xstring); OConsole.oprint (value_dbl); // Get the Template or Ticker Name from the TemplateReference field value_str2 = ConnexUtility.tradeBuilderGetTemplateTickerName(tb_table); if (Str.isEmpty(value_str2) != 0){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } OConsole.oprint (value_str2); // Get the Template or Ticker Name from the Template Tran Num. tb_table.delCol( 1); value_str3 = ConnexUtility.tradeBuilderGetTemplateTickerName(tb_table, xstring); if (Str.isEmpty(value_str3) != 0){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } OConsole.oprint(value_str3); tb_table.viewTable(); tb_table.destroy(); Str.xstringDestroy(xstring); tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; int tran_num, retval, value_int; double value_dbl; Table tb_table, field_table; XString xstring; String value_str, value_str2, value_str3; tran_num = 27688; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } xstring = Str.xstringNew(); tb_table = Table.tableNew("tb_tbl"); // Add a field table with no fields, but with a TRADEFIELD ID column. This will //indicate to return a column with the Tranf IDS for the retrieved fields. field_table = Table.tableNew("field_tbl"); field_table.addCol(ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_ID_TAG.toInt()), COL_TYPE_ENUM.COL_INT); field_table.addCol(onnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_VALUE_INT_TAG.toInt()), COL_TYPE_ENUM.COL_INT); field_table.addCol(ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_VALUE_DBL_TAG.toInt()), COL_TYPE_ENUM.COL_DOUBLE); // With no fields provided, the function will return all fields for the //tran as dictated by the tranf_import_processing database table. retval = ConnexUtility.createTradeBuilder(tran, "", field_table, tb_table); field_table.destroy(); if (retval != 1){ Str.xstringDestroy(xstring); tb_table.destroy(); Util.exitFail(); } retval = ConnexRefMapManager.applyReferenceMapInLine(tb_table, xstring); if (retval != 1){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } // Mimics the TRANF_GetField function but works off a table and not a tran. value_str = ConnexUtility.tradeBuilderGetField(tb_table, TRANF_FIELD.TRANF_TRAN_NUM.toInt(), 0, "Tran Num", -1, -1, -1, -1, xstring); if (Str.isEmpty(value_str) != 0){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } OConsole.oprint (value_str); value_int = ConnexUtility.tradeBuilderGetFieldInt(tb_table, TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt(), 0, "Tran Num", -1, -1, -1, -1, xstring); OConsole.oprint (value_int); value_dbl = ConnexUtility.tradeBuilderGetFieldDouble(tb_table, TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt(), 0, "Tran Num", -1, -1, -1, -1, xstring); OConsole.oprint (value_dbl); // Get the Template or Ticker Name from the TemplateReference field value_str2 = ConnexUtility.tradeBuilderGetTemplateTickerName(tb_table); if (Str.isEmpty(value_str2) != 0){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } OConsole.oprint (value_str2); // Get the Template or Ticker Name from the Template Tran Num. tb_table.delCol( 1); value_str3 = ConnexUtility.tradeBuilderGetTemplateTickerName(tb_table, xstring); if (Str.isEmpty(value_str3) != 0){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } OConsole.oprint(value_str3); tb_table.viewTable(); tb_table.destroy(); Str.xstringDestroy(xstring); tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; int tran_num, retval; Table tb_table, field_table; XString xstring; String value_str, value_str2, value_str3; tran_num = 27670; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } xstring = Str.xstringNew(); tb_table = Table.tableNew("tb_tbl"); // Add a field table with no fields, but with a TRADEFIELD ID column. This will //indicate to return a column with the Tranf IDS for the retrieved fields. field_table = Table.tableNew("field_tbl"); field_table.addCol(ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_TRADEBUILDER_TRADEFIELD_ID_TAG.toInt()), COL_TYPE_ENUM.COL_INT); // With no fields provided, the function will return all fields for the //tran as dictated by the tranf_import_processing database table. retval = ConnexUtility.createTradeBuilder(tran, "", field_table, tb_table); field_table.destroy(); if (retval != 1){ Str.xstringDestroy(xstring); tb_table.destroy(); Util.exitFail(); } retval = ConnexRefMapManager.applyReferenceMapInLine(tb_table, xstring); if (retval != 1){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } // Mimics the TRANF_GetField function but works off a table and not a tran. value_str = ConnexUtility.tradeBuilderGetField(tb_table, TRANF_FIELD.TRANF_TRAN_NUM.toInt(), 0, "Tran Num", -1, -1, -1, -1, xstring); if (Str.isEmpty(value_str) != 0){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } OConsole.oprint (value_str); // Get the Template or Ticker Name from the TemplateReference field value_str2 = ConnexUtility.tradeBuilderGetTemplateTickerName(tb_table); if (Str.isEmpty(value_str2) != 0){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } OConsole.oprint (value_str2); // Get the Template or Ticker Name from the Template Tran Num. tb_table.delCol( 1); value_str3 = ConnexUtility.tradeBuilderGetTemplateTickerName(tb_table, xstring); if (Str.isEmpty(value_str3) != 0){ OConsole.oprint (Str.xstringGetString(xstring)); tb_table.destroy(); Str.xstringDestroy(xstring); Util.exitFail(); } OConsole.oprint(value_str3); tb_table.viewTable(); tb_table.destroy(); Str.xstringDestroy(xstring); tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tran_nums, tradeQuery, argt; String errMsg; argt = context.getArgumentsTable(); tran_nums = Table.tableNew(); tradeQuery = argt.getTable(ConnexUtility.getArgumentColName(OC_ARGUMENT_TAGS_ENUM.OC_TRADEQUERY_TAG.toInt()), 1); errMsg = ConnexUtility.getTradeQueryTranNums(tradeQuery, tran_nums); if (Str.isNotEmpty(errMsg) == 1){ OConsole.oprint("\n" + errMsg + "\n"); ConnexUtility.setReturnStatus(OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD.toInt(), errMsg, Util.NULL_TABLE); Util.exitFail(); } if (tran_nums.getNumRows() <= 0){ OConsole.oprint("\nLIST RETRIEVE: Trade Query List Contains No Rows\n"); } ConnexUtility.setReturnTable(tran_nums, OC_DATATYPES_ENUM.OC_DATATYPE_LIST.toInt()); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; Transaction tran = null; int tran_num = 3128; // USER_Table1 must be already configured t = Table.tableNew("USER_Table1"); t.addCol("tran_num", COL_TYPE_ENUM.COL_INT); t.addCol("ExtraData", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(2, 1, "Extra Data To save"); try { tran.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); t.destroy(); Util.exitFail(); } ConnexUtility.setUserDataTblOnTran(tran, ENUM_OC_USER_DATA_PROCESS_TYPES.OC_USER_DATA_PROCESS_TYPE_INSERT, t.copyTable()); try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException exception){ OConsole.oprint("Insert by status failed."); t.destroy(); Util.exitFail(); } t.destory(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, copy_of_t; Transaction tran = null; int tran_num = 3128; t = Table.tableNew("USER_Table1"); t.addCol("tran_num", COL_TYPE_ENUM.COL_INT); t.addCol("ExtraData", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString("ExtraData", 1, "Extra Data String"); try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); t.destroy(); Util.exitFail(); } ConnexUtility.setUserDataTblOnTran(tran, ENUM_OC_USER_DATA_PROCESS_TYPES.OC_USER_DATA_PROCESS_TYPE_INSERT, t.copyTable()); copy_of_t = ConnexUtility.getUserDataTblOnTran(tran, ENUM_OC_USER_DATA_PROCESS_TYPES.OC_USER_DATA_PROCESS_TYPE_INSERT); t.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; // The USER table must be already in the database. t = Table.tableNew("USER_Table1"); ConnexUtility.getUserData(t); t.viewTable(); t.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = Table.tableNew("USER_Table1"); t.addCol("tran_num", COL_TYPE_ENUM.COL_INT); t.addCol("ExtraData", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setInt(1, 1, 12345); // Existing trade's tran_num t.setString(2, 1, "New Extra Data String"); ConnexUtility.processUserData(ENUM_OC_USER_DATA_PROCESS_TYPES.OC_USER_DATA_PROCESS_TYPE_UPDATE, t); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retVal; Table tblLog = Table.tableNew("Op Services Log Table"); try { retVal = ConnexUtility.retrieveOpServicesLogTable(20122, 4320, -1, tblLog); } catch(OException e){ tblLog.destroy(); throw e; } tblLog.destroy(); if (retVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Op Service Log Table could not be accessed. \n"); Util.exitFail(); } else { OConsole.oprint("Op Service Log Table accessed. \n"); Util.exitSucceed(); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblHealth = ConnexUtility.getHealth(); tblHealth.viewTable(); tblHealth.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl = ConnexUtility.getServicesDetail(); tbl.viewTable(); tbl.destroy(); } }
```

```java
package COM.olf.cxplugins.packageInstaller; import com.olf.openjvs.*; import com.olf.openjvs.enums.SCRIPT_CATEGORY_ENUM; // // The Markit Gateway Package Installer // @InitialPluginCategory({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_AVAILABLE_PACKAGE}) public class markitInstall implements IScript { // // The name of the Package // public static final String PACKAGE_NAME = "markit_gateway"; // // This method performs the actual Package Installation // @param context The Connection to the System // @throws OException Exceptions thrown when interacting with the core. // public void execute(IContainerContext context) throws OException { try { Upgrades.installConnexPluginPackage(PACKAGE_NAME, 1); String markitPath = "markit\\Markit_TO_OC.csv"; int retval = ConnexUtility.upgradeMarkitGatewayDefn(markitPath); if (retval != 1) throw new OException("Error importing configuration. Please see console for additional information"); } catch (OException e) { OConsole.message("Exception encountered in installing " + PACKAGE_NAME + "\n" + e.getMessage()); throw e; } } }
```

## Provenance

Embedded pages: `ConnexUtility.html`, `ConnexUtility_1.html`
