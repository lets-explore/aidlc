# NotesDoc

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class NotesDoc extends java.lang.Object`

This class contains methods for interfacing with Lotus Notes.

## Constructors

### `NotesDoc`

```java
public NotesDoc()
```

No description documented.

## Methods

### `setField`

```java
public static void setField(java.lang.String field_name, Table data_table, int data_col, int data_row) throws OException
```

Sets value from a table cell to a destination field in the Lotus Notes form. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in their place:

**Parameters**
- field_name - the destination field name in the Lotus Notes form
- data_table - the table variable
- data_col - the column number in the table
- data_row - the row number in the table

**Throws**
- OException

**AvsFunction:** NOTES_SetFieldFromTable

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `setField`

```java
public static void setField(java.lang.String field_name, Table data_table, java.lang.String data_col, int data_row) throws OException
```

Sets a double value to a destination field in the Lotus Notes form. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Parameters**
- field_name - the destination field name in the Lotus Notes form
- data_table -
- data_col -
- data_row -

**Throws**
- OException

**AvsFunction:** NOTES_SetFieldFromTableN

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `setField`

```java
public static void setField(java.lang.String field_name, double value) throws OException
```

Sets fields in the Lotus Notes form. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Parameters**
- field_name -
- value -

**Throws**
- OException

**AvsFunction:** NOTES_SetNumberField

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `setField`

```java
public static void setField( Table table) throws OException
```

No description documented.

**Parameters**
- table -

**Throws**
- OException

**AvsFunction:** NOTES_SetListFields

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `setField`

```java
public static void setField( Table table, int item_summary) throws OException
```

Sets a variable or a literal value (text or number) to a destination field in the Lotus Notes form. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Parameters**
- table -
- item_summary -

**Throws**
- OException

**AvsFunction:** NOTES_SetListFields

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `setField`

```java
public static void setField(java.lang.String field_name, java.lang.String value) throws OException
```

Sets value from a table cell to a destination field in the Lotus Notes form. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place: data_col - the row number in the table data_row - the column name in the table

**Parameters**
- field_name - the destination field name in the Lotus Notes form
- value -

**Throws**
- OException

**AvsFunction:** NOTES_SetTextField

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `setRichTextField`

```java
public static void setRichTextField(java.lang.String field_name, Table table) throws OException
```

Sets a table created in the OpenJVS scripting language to a destination rich text field in the Lotus Notes form. This function should be used only in Event Document scripts that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in their place.

**Parameters**
- field_name - the destination field name in the Lotus Notes form
- table - the name of the table created in the OpenJVS scripting language

**Throws**
- OException

**AvsFunction:** NOTES_SetRichTextField

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `docInit`

```java
public static void docInit(java.lang.String database_name, java.lang.String form_name) throws OException
```

Specifies the Lotus Notes database and Form that are to be updated when the docInsert , send , or updateStatus functions are used to interface with Lotus Notes. Use before docInit function. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in their place:

**Parameters**
- database_name - the name of the Lotus Notes database
- form_name - the Lotus Notes form to be used

**Throws**
- OException

**AvsFunction:** NOTES_DocInit

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `docInsert`

```java
public static void docInsert() throws OException
```

Use in Trading Manager to send information to Lotus Notes. Use after docInit function. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in their place:

**Throws**
- OException

**AvsFunction:** NOTES_DocInsert

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `docUpdate`

```java
public static void docUpdate() throws OException
```

Use in Trading Manager script to update the status from Lotus Notes. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in their place.

**Throws**
- OException

**AvsFunction:** NOTES_DocUpdate

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `getOptionPremium`

```java
public static double getOptionPremium() throws OException
```

Returns the amount of the option premium for the current side of the transaction. You must make sure you are on the correct side of the deal before you call this function. Use setSide (int side) to set the correct side. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Returns:** The amount of the option premium.

**Throws**
- OException

**AvsFunction:** NOTES_GetOptionPremium

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `getOptionPremiumDate`

```java
public static int getOptionPremiumDate() throws OException
```

Returns the date the option premium is to be paid. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Returns:** The date the option premium is to be paid.

**Throws**
- OException

**AvsFunction:** NOTES_GetOptionPremiumDate

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `getToolset`

```java
public static int getToolset() throws OException
```

Returns a number indicating the toolset ID of the current transaction. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Returns:** The toolset ID of the current transaction.

**Throws**
- OException

**AvsFunction:** NOTES_GetToolset

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `getBuySell`

```java
public static int getBuySell() throws OException
```

Returns whether the current side of a transaction is a buy or a sell side. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Returns:** 0 for buy, 1 for sell, NOT_FOUND for error.

**Throws**
- OException

**AvsFunction:** NOTES_GetBuySell

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `getPutCall`

```java
public static int getPutCall() throws OException
```

Returns whether the current transaction is a put or a call. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place: This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions.

**Returns:** 0 for put, 1 for call, NOT_FOUND on error.

**Throws**
- OException

**AvsFunction:** NOTES_GetPutCall

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `getInsType`

```java
public static int getInsType() throws OException
```

Returns a number that identifies the instrument type of the current transaction. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Returns:** A number that identifies the instrument type of the transaction.

**Throws**
- OException

**AvsFunction:** NOTES_GetInsType

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `getInsSubType`

```java
public static int getInsSubType() throws OException
```

Returns a number that identifies the instrument sub-type of the current transaction. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Returns:** A number that identifies the instrument sub-type of the transaction.

**Throws**
- OException

**AvsFunction:** NOTES_GetInsSubType

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `getIdxComponent`

```java
public static int getIdxComponent() throws OException
```

Returns the Index Component for the projection index on the current side of the transaction. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Returns:** A number representing the index component of the current projection index.

**Throws**
- OException

**AvsFunction:** NOTES_GetIdxComponent

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `getEventDate`

```java
public static int getEventDate() throws OException
```

Use only in Operation Manager confirmation script to get the event date of the confirmation. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Returns:** A Julian date

**Throws**
- OException

**AvsFunction:** NOTES_GetEventDate

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `getTranDataTable`

```java
public static Table getTranDataTable() throws OException
```

Returns a table that contains the current transaction data. This function should be used only in Event Document scripts that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. NOTE: This returns a copy of the table, the script is responsible for destroying the original table. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in their place:

**Returns:** The transaction data table, or NULL on error(or no data).

**Throws**
- OException

**AvsFunction:** NOTES_GetTranDataTable

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `getNumTrans`

```java
public static int getNumTrans() throws OException
```

Returns the number of transactions sent to the script engine for processing. This function should be used only in Event Document scripts that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Returns:** The number of transactions sent to the script engine for processing

**Throws**
- OException

**AvsFunction:** NOTES_GetNumTrans

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `setCurrentTran`

```java
public static int setCurrentTran(int number) throws OException
```

Sets a user-specified transaction as the current transaction. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Parameters**
- number - the number of the user-specified transaction

**Returns:** the transaction number, NOT_FOUND on error.

**Throws**
- OException

**AvsFunction:** NOTES_SetCurrentTran

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `getCurrentTran`

```java
public static Transaction getCurrentTran() throws OException
```

This function is to be used only in Event Document scripts that are used for processing advices in the Confirmations module of the Operations Manager. It creates a transaction pointer for the transaction associated with the event being processed. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Returns:** A transaction pointer for the transaction associated with the transaction event that is being processed.

**Throws**
- OException

**AvsFunction:** NOTES_GetCurrentTran

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `getSwapType`

```java
public static int getSwapType() throws OException
```

Returns a number indicating which type of swap the current transaction is. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Returns:** A number indicating the type of swap the current transaction is.

**Throws**
- OException

**AvsFunction:** NOTES_GetSwapType

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `getDailyVolume`

```java
public static int getDailyVolume() throws OException
```

Returns whether the volume entered for a transaction is the daily volume or a period volume. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Returns:** the volume on success, or NOT_FOUND on error.

**Throws**
- OException

**AvsFunction:** NOTES_GetDailyVolume

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `setSettleInstToInternal`

```java
public static void setSettleInstToInternal() throws OException
```

Sets a pointer in memory to the transaction's internal settlement instructions. This pointer should be set before using the addPartyField function to obtain internal settlement instruction data. This function should be used only in Event Document scripts that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. This function only works if used in Event Document scripts that are triggered via the Operations Manager Confirmation or Settlements modules. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Throws**
- OException

**AvsFunction:** NOTES_SetSettleInstToInternal

**Example:** The standard script STD_LN_PaymentNotification.mls illustrates the use of this function.

### `setSettleInstToExternal`

```java
public static void setSettleInstToExternal() throws OException
```

Sets a pointer in memory to the transaction's external settlement instructions. This pointer should be set before using the addPartyField function to obtain external settlement instruction data. This function should be used only in Event Document scripts that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. This function only works if used in Event Document scripts that are triggered via the Operations Manager Confirmation or Settlements modules. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Throws**
- OException

**AvsFunction:** NOTES_SetSettleInstToExternal

**Example:** The standard script STD_LN_PaymentNotification.mls illustrates the use of this function.

### `setSide`

```java
public static void setSide(int side) throws OException
```

Sets a particular side of the transaction as the current side. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Parameters**
- side - the side of the transaction you wish to set as the current side

**Throws**
- OException

**AvsFunction:** NOTES_SetSide

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `setPaySide`

```java
public static void setPaySide() throws OException
```

Sets the current side to the pay side of the transaction. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Only works for deals with ONE of the indicated side types (fixed, float, pay, receive). NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Throws**
- OException

**AvsFunction:** NOTES_SetPaySide

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `setReceiveSide`

```java
public static void setReceiveSide() throws OException
```

Sets the current side to the receive side of the transaction. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Only works for deals with ONE of the indicated side types (fixed, float, pay, receive). NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Throws**
- OException

**AvsFunction:** NOTES_SetReceiveSide

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `setFixedSide`

```java
public static void setFixedSide() throws OException
```

Sets the current side to the fixed side of the transaction. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Only works for deals with ONE of the indicated side types (fixed, float, pay, receive). NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Throws**
- OException

**AvsFunction:** NOTES_SetFixedSide

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `setFloatSide`

```java
public static void setFloatSide() throws OException
```

Sets the current side to the floating side of the transaction. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Only works for deals with ONE of the indicated side types (fixed, float, pay, receive). NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Throws**
- OException

**AvsFunction:** NOTES_SetFloatSide

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `addTranField`

```java
public static int addTranField( TRANSACTION_FIELD field_num, java.lang.String field_name) throws OException
```

Prepares data to be interfaced to Lotus Notes. Retrieves the "transaction" data specified by the field_num argument and designates its destination field in the Lotus Notes form that is to receive the data. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Parameters**
- field_num - the Lotus Notes field enumeration
- field_name - the destination field name in the Lotus Notes form

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** NOTES_AddTranField

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `addTranField`

```java
public static int addTranField( TRANSACTION_FIELD field_num, java.lang.String field_name, RANGE_FLAG range) throws OException
```

Prepares data to be interfaced to Lotus Notes. Retrieves the "transaction" data specified by the field_num argument and range indicator and designates its destination field in the Lotus Notes form that is to receive the data. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Parameters**
- field_num - the Lotus Notes field enumeration
- field_name - the destination field name in the Lotus Notes form
- range - the enumeration of the criteria for selecting the desired transactions

**Returns:** 1 on success 0 on error

**Throws**
- OException

**AvsFunction:** NOTES_AddTranFieldRange

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `addPartyField`

```java
public static int addPartyField( NOTES_FIELD field_num, java.lang.String field_name) throws OException
```

Prepares data to be interfaced to Lotus Notes. Retrieves the "party" data specified by the field_num argument and designates its destination field in the Lotus Notes form that is to receive the data. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Parameters**
- field_num - the Lotus Notes enumeration
- field_name - the destination field name in the Lotus Notes form

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** NOTES_AddPartyField

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `addParamField`

```java
public static int addParamField( INS_PARAM_FIELD field_num, java.lang.String field_name) throws OException
```

Prepares data to be interfaced to Lotus Notes. Retrieves the "parameter" data specified by the field_num argument and designates its destination field in the Lotus Notes form that is to receive the data. See notes_instrument_parameter_enumerations. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Parameters**
- field_num - the Lotus Notes field enumeration
- field_name - the destination field name in the Lotus Notes form

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** NOTES_AddParamField

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `addParamField`

```java
public static int addParamField( INS_PARAM_FIELD field_num, java.lang.String field_name, RANGE_FLAG range) throws OException
```

Prepares data to be interfaced to Lotus Notes. Retrieves the "parameter" data specified by the field_num argument and range indicator and designates its destination field in the Lotus Notes form that is to receive the data. See notes_instrument_parameter_enumerations and notes_range_flag_enumerations. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Parameters**
- field_num - the Lotus Notes field enumeration
- field_name - the destination field name in the Lotus Notes form
- range - the enumeration of the criteria for selecting the desired transactions

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** NOTES_AddParamFieldRange

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `addHeaderField`

```java
public static int addHeaderField( INS_HEADER_FIELD field_num, java.lang.String field_name) throws OException
```

Prepares data to be interfaced to Lotus Notes. Retrieves the "instrument header" data specified by the field_num argument and designates its destination field in the Lotus Notes form that is to receive the data. This function was designed for use in Event Document scripts. It is specifically designed for Confirmation Advices that are to be interfaced to Lotus Notes. It prepares a row in the argt table with a data value and its destination field name in a Lotus Notes form. The transaction for which data is retrieved is set through the Endur/Findur Confirmation API. The Lotus Notes form will be populated with the values in argt when the send function is called with the system argument set to OUTBOUND_SYSTEMS.OUTBOUND_NOTES. The docInit function is used to specify the Lotus Notes database and form that is to receive the data collected in argt. See notes_instrument_header_enumerations. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Parameters**
- field_num - the Lotus Notes field enumeration
- field_name - the destination field name in the Lotus Notes form

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** NOTES_AddHeaderField

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `addGeneralField`

```java
public static int addGeneralField( NOTES_FIELD field_num, java.lang.String field_name) throws OException
```

Prepares data to be interfaced to Lotus Notes. Retrieves the "general" data specified by the field_num argument and designates its destination field in the Lotus Notes form that is to receive the data. This function was designed for use in Event Document scripts. It is specifically designed for Confirmation Advices that are to be interfaced to Lotus Notes. It prepares a row in the argt table with a data value and its destination field name in a Lotus Notes form. The transaction for which data is retrieved is set through the Endur/Findur Confirmation API. The Lotus Notes form will be populated with the values in argt when the send function is called with the system argument set to OUTBOUND_SYSTEMS.OUTBOUND_NOTES. See notes_field_enumerations. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Parameters**
- field_num - The Lotus Notes field enumeration.
- field_name - The destination field name in the Lotus Notes form.

**Returns:** 1 on Success 0 on Failure

**Throws**
- OException

**AvsFunction:** NOTES_AddGeneralField

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `addPhysCashField`

```java
public static int addPhysCashField( INS_PHYSCASH_FIELD field_num, java.lang.String field_name) throws OException
```

Prepares data to be interfaced to Lotus Notes. Retrieves the "physical cash" data specified by the field_num argument and designates its destination field in the Lotus Notes form that is to receive the data. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. See notes_instrument_physcash_enumerations. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Parameters**
- field_num - the Lotus Notes enumeration
- field_name - the destination field name in the Lotus Notes form

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** NOTES_AddPhysCashField

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `addPhysCashField`

```java
public static int addPhysCashField( INS_PHYSCASH_FIELD field_num, java.lang.String field_name, RANGE_FLAG range) throws OException
```

Prepares data to be interfaced to Lotus Notes. Retrieves the "physical cash" data specified by the field_num argument and range indicator and designates its destination field in the Lotus Notes form that is to receive the data. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Parameters**
- field_num - the Lotus Notes enumeration
- field_name - the destination field name in the Lotus Notes form
- range - the enumeration of the criteria for selecting the desired transactions

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** NOTES_AddPhysCashFieldRange

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `addProfileField`

```java
public static int addProfileField( INS_PROFILE_FIELD field_num, java.lang.String field_name) throws OException
```

Prepares data to be interfaced to Lotus Notes. Retrieves the "profile" data specified by the field_num argument and designates its destination field in the Lotus Notes form that is to receive the data. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Parameters**
- field_num - the Lotus Notes enumeration
- field_name - the destination field name in the Lotus Notes form

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** NOTES_AddProfileField

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `addProfileField`

```java
public static int addProfileField( INS_PROFILE_FIELD field_num, java.lang.String field_name, RANGE_FLAG range) throws OException
```

Prepares data to be interfaced to Lotus Notes. Retrieves the "profile" data specified by the field_num argument and range indicator and designates its destination field in the Lotus Notes form that is to receive the data. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Parameters**
- field_num - the Lotus Notes enumeration
- field_name - the destination field name in the Lotus Notes form
- range - the enumeration of the criteria for selecting the desired transactions

**Returns:** 1 on Success 0 on Failure

**Throws**
- OException

**AvsFunction:** NOTES_AddProfileFieldRange

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `addOptionField`

```java
public static int addOptionField( INS_OPTION_FIELD field_num, java.lang.String field_name) throws OException
```

Prepares data to be interfaced to Lotus Notes. Retrieves the "option" data value specified by the field_num argument and designates its destination field in the Lotus Notes form that is to receive the data. This function was designed for use in Event Document scripts. It is specifically designed for Confirmation Advices that are to be interfaced to Lotus Notes. It prepares a row in the argt table with a data value and its destination field name in a Lotus Notes form. The transaction for which data is retrieved is set through the Endur/Findur Confirmation API. The Lotus Notes form will be populated with the values in argt when the send function is called with the system argument set to OUTBOUND_SYSTEMS.OUTBOUND_NOTES. See notes_instrument_option_enumerations. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Parameters**
- field_num - the Lotus Notes field enumeration
- field_name - the destination field name in the Lotus Notes form

**Returns:** 1 on Success 0 on Failure

**Throws**
- OException

**AvsFunction:** NOTES_AddOptionField

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `addOptionField`

```java
public static int addOptionField( INS_OPTION_FIELD field_num, java.lang.String field_name, RANGE_FLAG range) throws OException
```

Prepares data to be interfaced to Lotus Notes. Retrieves the "option" data specified by the field_num argument and range indicator and designates its destination field in the Lotus Notes form that is to receive the data. This function was designed for use in Event Document scripts. It is specifically designed for Confirmation Advices that are to be interfaced to Lotus Notes. It prepares a row in the argt table with a data value and its destination field name in a Lotus Notes form. The transaction for which data is retrieved is set through the Endur/Findur Confirmation API. The Lotus Notes form will be populated with the values in argt when the send function is called with the system argument set to OUTBOUND_SYSTEMS.OUTBOUND_NOTES. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place: See notes_instrument_option_enumerations. and notes_range_flag_enumerations.

**Parameters**
- field_num - the Lotus Notes field enumeration.
- field_name - the destination field name in the Lotus Notes form.
- range - the enumeration of the criteria for selecting the desired transactions.

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** NOTES_AddOptionFieldRange

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `addResetField`

```java
public static int addResetField( INS_RESET_FIELD field_num, java.lang.String field_name) throws OException
```

Prepares data to be interfaced to Lotus Notes. Retrieves the "reset" data specified by the field_num argument and designates its destination field in the Lotus Notes form that is to receive the data. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. See notes_instrument_reset_enumerations. Prerequisite: Use the NOTES_SetRateReset, NOTES_SetSpreadReset, and NOTES_SetStrikeResetfunctions to set the correct reset table before using this function. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Parameters**
- field_num - the Lotus Notes enumeration
- field_name - the destination field name in the Lotus Notes form

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** NOTES_AddResetField

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `addResetField`

```java
public static int addResetField( INS_RESET_FIELD field_num, java.lang.String field_name, RANGE_FLAG range) throws OException
```

Prepares data to be interfaced to Lotus Notes. Retrieves the "reset" data specified by the field_num argument and range indicator and designates its destination field in the Lotus Notes form that is to receive the data. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Parameters**
- field_num - the Lotus Notes field enumeration
- field_name - the destination field name in the Lotus Notes form
- range - the enumeration of the criteria for selecting the desired transactions

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** NOTES_AddResetFieldRange

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `addTranFieldList`

```java
public static int addTranFieldList( TRANSACTION_FIELD field_num, java.lang.String field_name, LIST_FLAG list) throws OException
```

Retrieves a field from the Abacus "Transaction" database table for one or more transactions that meet certain conditions. It then places the comma-delimited data in a destination field in the Lotus Notes form. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Parameters**
- field_num - the Lotus Notes field enumeration
- field_name - the destination field name in the Lotus Notes form
- list - the enumeration of the criteria for selecting the desired transactions

**Returns:** 1 on Success 0 on Failure

**Throws**
- OException

**AvsFunction:** NOTES_AddTranFieldList

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `addParamFieldList`

```java
public static int addParamFieldList( INS_PARAM_FIELD field_num, java.lang.String field_name, LIST_FLAG list) throws OException
```

Retrieves a field from the Abacus "Parameter" database table for one or more transactions that meet certain conditions. It then places the comma-delimited data in a destination field in the Lotus Notes form. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. See notes_instrument_parameter_enumerations and~ notes_list_flag_enumerations. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Parameters**
- field_num - the Lotus Notes field enumeration
- field_name - the destination field name in the Lotus Notes form
- list - the enumeration of the criteria for selecting the desired transactions

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** NOTES_AddParamFieldList

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `addPhysCashFieldList`

```java
public static int addPhysCashFieldList( INS_PHYSCASH_FIELD field_num, java.lang.String field_name, LIST_FLAG list) throws OException
```

Retrieves a field from the Abacus "Phys Cash" database table for one or more transactions that meet certain conditions. It then places the comma-delimited data in a destination field in the Lotus Notes form. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. See notes_instrument_physcash_enumerations and notes_list_flag_enumerations. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Parameters**
- field_num - the Lotus Notes enumeration
- field_name - the destination field name in the Lotus Notes form
- list - the enumeration of the criteria for selecting the desired transactions

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** NOTES_AddPhysCashFieldList

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `addProfileFieldList`

```java
public static int addProfileFieldList( INS_PROFILE_FIELD field_num, java.lang.String field_name, LIST_FLAG list) throws OException
```

Retrieves a field from the Abacus "Profile" database table for one or more transactions that meet certain conditions. It then places the comma-delimited data in a destination field in the Lotus Notes form. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Parameters**
- field_num - the Lotus Notes enumeration
- field_name - the destination field name in the Lotus Notes form
- list - the enumeration of the criteria for selecting the desired transactions

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** NOTES_AddProfileFieldList

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `addResetFieldList`

```java
public static int addResetFieldList( INS_RESET_FIELD field_num, java.lang.String field_name, LIST_FLAG list) throws OException
```

Retrieves a field from the Abacus "Reset" database table for one or more transactions that meet certain conditions. It then places the comma-delimited data in a destination field in the Lotus Notes form. This function should be used only in Event Document scripts for Confirmation Advices that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms. Instead use the following method to populate argt: 1) Get desired value from a database read or TRANF function call. 2) Add a row to the argt table using addRow . 3) Populate the row using TABLE_Set functions. NOTES_ functions should no longer be used, instead the OUTBOUND_ functions should be used in there place:

**Parameters**
- field_num - the Lotus Notes field enumeration
- field_name - the destination field name in the Lotus Notes form
- list - the enumeration of the criteria for selecting the desired transactions

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** NOTES_AddResetFieldList

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

## Source examples

```java
For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.
```

```java
The standard script STD_LN_PaymentNotification.mls illustrates the use of this function.
```

## Provenance

Embedded pages: `NotesDoc.html`, `NotesDoc_1.html`
