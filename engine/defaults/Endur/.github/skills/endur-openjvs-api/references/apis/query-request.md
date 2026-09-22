# QueryRequest

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class QueryRequest extends OIntPtr`

This class provides functionality for manipulating, executing, and reading results of query requests Query requests are the underlying structure behind the Query Manager

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static QueryRequest wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `destroy`

```java
public void destroy() throws OException
```

This method frees the memory associated with that QueryRequest object. MINIMUM_SYSTEM_VERSION: V12

**Throws**
- OException

**AvsFunction:** QUERY_REQUEST_Destroy

**Example:** package com.customer.perfengineering; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class eodQueryCopy implements IScript { public void execute(IContainerContext context) throws OException { QueryRequest qreq; int x, numRows,savedQueryId=0; Table pfolioList; String sqlStr, pfolioName, queryName; pfolioList = Table.tableNew(); sqlStr = "select name from portfolio where id_number > 0"; DBaseTable.execISql(pfolioList, sqlStr); numRows = pfolioList.getNumRows(); for(x=1;x<=numRows;x++) { pfolioName = pfolioList.getString("name", x); queryName = "EOD_" + pfolioName; try { savedQueryId = QueryRequest.getSavedQidFromName(queryName); qreq = QueryRequest.loadSavedQuery(savedQueryId); } catch (OException e) { qreq = QueryRequest.queryRequestNew(); qreq.initializeData(QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt()); qreq.addpage(0); } qreq.setFieldValueString(0, "Transaction", "Int Pfolio", pfolioName); qreq.setFieldValueString(0, "Transaction", "Tran Status", "New, Validated"); qreq.setFieldValueString(0, "Transaction", "Trade Date", "<=today"); if (savedQueryId <= 0) qreq.saveAs(queryName); else qreq.save(); qreq.destroy(); } pfolioList.destroy(); return; } }

### `initializeData`

```java
public int initializeData(int group_id) throws OException
```

This method initializes the query object with the appropriate properties to create a query if a specific type. The QUERY_GROUP_ID_ENUM contains all of the possible types. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- group_id - The type of query to create. This should be a QUERY_GROUP_ID_ENUM converted to an integer.

**Returns:** The method returns one on success or throws an OException on a failure.

**Throws**
- OException

**AvsFunction:** QUERY_REQUEST_InitializeData

**Example:** package com.customer.perfengineering; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class eodQueryCopy implements IScript { public void execute(IContainerContext context) throws OException { QueryRequest qreq; int x, numRows,savedQueryId=0; Table pfolioList; String sqlStr, pfolioName, queryName; pfolioList = Table.tableNew(); sqlStr = "select name from portfolio where id_number > 0"; DBaseTable.execISql(pfolioList, sqlStr); numRows = pfolioList.getNumRows(); for(x=1;x<=numRows;x++) { pfolioName = pfolioList.getString("name", x); queryName = "EOD_" + pfolioName; try { savedQueryId = QueryRequest.getSavedQidFromName(queryName); qreq = QueryRequest.loadSavedQuery(savedQueryId); } catch (OException e) { qreq = QueryRequest.queryRequestNew(); qreq.initializeData(QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt()); qreq.addpage(0); } qreq.setFieldValueString(0, "Transaction", "Int Pfolio", pfolioName); qreq.setFieldValueString(0, "Transaction", "Tran Status", "New, Validated"); qreq.setFieldValueString(0, "Transaction", "Trade Date", "<=today"); if (savedQueryId <= 0) qreq.saveAs(queryName); else qreq.save(); qreq.destroy(); } pfolioList.destroy(); return; } }

### `addpage`

```java
public int addpage(int exclude) throws OException
```

This method adds a page to a QueryRequest object. ASSOCIATED_GUI_PROCESS: This is the equivalent of adding a page using the Query Manager. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- exclude - A flag to indicate whether or not items in the query should be removed from the query (0=include, 1=exclude)

**Returns:** This method returns one on success and zero on failure.

**Throws**
- OException

**AvsFunction:** QUERY_REQUEST_AddPage

**Example:** package com.customer.perfengineering; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class eodQueryCopy implements IScript { public void execute(IContainerContext context) throws OException { QueryRequest qreq; int x, numRows,savedQueryId=0; Table pfolioList; String sqlStr, pfolioName, queryName; pfolioList = Table.tableNew(); sqlStr = "select name from portfolio where id_number > 0"; DBaseTable.execISql(pfolioList, sqlStr); numRows = pfolioList.getNumRows(); for(x=1;x<=numRows;x++) { pfolioName = pfolioList.getString("name", x); queryName = "EOD_" + pfolioName; try { savedQueryId = QueryRequest.getSavedQidFromName(queryName); qreq = QueryRequest.loadSavedQuery(savedQueryId); } catch (OException e) { qreq = QueryRequest.queryRequestNew(); qreq.initializeData(QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt()); qreq.addpage(0); } qreq.setFieldValueString(0, "Transaction", "Int Pfolio", pfolioName); qreq.setFieldValueString(0, "Transaction", "Tran Status", "New, Validated"); qreq.setFieldValueString(0, "Transaction", "Trade Date", "<=today"); if (savedQueryId <= 0) qreq.saveAs(queryName); else qreq.save(); qreq.destroy(); } pfolioList.destroy(); return; } }

### `setFieldValueString`

```java
public int setFieldValueString(int page, java.lang.String table_label, java.lang.String field_label, java.lang.String edit_string) throws OException
```

This method assigns a value to a specific table and field combination in the QueryRequest object. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- page - The page of the query containing the field to set.
- table_label - The label of the table containing the field to set.
- field_label - The label of the field to set.
- edit_string - The new value for the field.

**Returns:** This method returns 1 on success or throws an OException on a failure.

**Throws**
- OException

**AvsFunction:** QUERY_REQUEST_SetFieldValueString

**Example:** package com.customer.perfengineering; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class eodQueryCopy implements IScript { public void execute(IContainerContext context) throws OException { QueryRequest qreq; int x, numRows,savedQueryId=0; Table pfolioList; String sqlStr, pfolioName, queryName; pfolioList = Table.tableNew(); sqlStr = "select name from portfolio where id_number > 0"; DBaseTable.execISql(pfolioList, sqlStr); numRows = pfolioList.getNumRows(); for(x=1;x<=numRows;x++) { pfolioName = pfolioList.getString("name", x); queryName = "EOD_" + pfolioName; try { savedQueryId = QueryRequest.getSavedQidFromName(queryName); qreq = QueryRequest.loadSavedQuery(savedQueryId); } catch (OException e) { qreq = QueryRequest.queryRequestNew(); qreq.initializeData(QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt()); qreq.addpage(0); } qreq.setFieldValueString(0, "Transaction", "Int Pfolio", pfolioName); qreq.setFieldValueString(0, "Transaction", "Tran Status", "New, Validated"); qreq.setFieldValueString(0, "Transaction", "Trade Date", "<=today"); if (savedQueryId <= 0) qreq.saveAs(queryName); else qreq.save(); qreq.destroy(); } pfolioList.destroy(); return; } }

### `setFieldValueTable`

```java
public int setFieldValueTable(int page, java.lang.String table_label, java.lang.String field_label, Table value_table) throws OException
```

This method assigns a table of values to a specific table and field combination in the QueryRequest object. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- page - The page of the query containing the field to set.
- table_label - The label of the table containing the field to set.
- field_label - The label of the field to set.
- value_table - A single column table of type COL_TYPE_ENUM.COL_STRING containing the values for the field.

**Returns:** This method returns 1 on success or throws an OException on a failure.

**Throws**
- OException

**AvsFunction:** QUERY_REQUEST_SetFieldValueTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table results, values; int row; QueryRequest qreq = QueryRequest.queryRequestNew(); qreq.initializeData(QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt()); qreq.addpage(0); values = qreq.getFieldValueTable(0, "Transaction", "Toolset"); row = values.addRow(); values.setString(1, row, "swap"); row = values.addRow(); values.setString(1, row, "option"); qreq.setFieldValueTable(0, "Transaction", "Toolset", values); results = qreq.executeQueryWithResults(); results.viewTable(); results.destroy(); values.destroy(); qreq.destroy(); } }

### `getFieldValueString`

```java
public java.lang.String getFieldValueString(int page, java.lang.String table_label, java.lang.String field_label) throws OException
```

This method gets the field value for a particular query page and table. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- page - The page containing the field.
- table_label - The table associated with the field.
- field_label - The label for the field.

**Returns:** This method returns the field value on success or throws an OException on a failure.

**Throws**
- OException

**AvsFunction:** QUERY_REQUEST_GetFieldValueString

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String value_string, new_value_string; Table results; QueryRequest qreq = QueryRequest.queryRequestNew(); qreq.initializeData(QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt()); qreq.addpage(0); qreq.setFieldValueString(0, "Transaction", "Toolset", "Commodity, Power"); value_string = qreq.getFieldValueString(0, "transaction", "toolset"); OConsole.oprint("\nValues:\n"); OConsole.oprint(value_string); OConsole.oprint("\n\n"); new_value_string = Str.concat(value_string, ", ComSwap, ComOpt"); qreq.setFieldValueString(0, "Transaction", "Toolset", new_value_string); results = qreq.executeQueryWithResults(); results.viewTable(); results.destroy(); qreq.destroy(); } }

### `getFieldValueTable`

```java
public Table getFieldValueTable(int page, java.lang.String table_label, java.lang.String field_label) throws OException
```

This gets the values stored on a particular page and field and puts them in a table. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- page - The page containing the field.
- table_label - The table associated with the field.
- field_label - The label for the field.

**Returns:** A table containing the field values on success or throws an OException on a failure.

**Throws**
- OException

**AvsFunction:** QUERY_REQUEST_GetFieldValueTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table results, values; int row; QueryRequest qreq = QueryRequest.queryRequestNew(); qreq.initializeData(QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt(); // TRANSACTION_QUERY_TRANSACTION_GROUP_ID qreq.addpage(0); values = qreq.getFieldValueTable(0, "Transaction", "Toolset"); row = values.addRow(); values.setString(1, row, "swap"); row = values.addRow(); values.setString(1, row, "option"); qreq.setFieldValueTable(0, "Transaction", "Toolset", values); results = qreq.executeQueryWithResults(); results.viewTable(); results.destroy(); values.destroy(); qreq.destroy(); } }

### `executeQuery`

```java
public int executeQuery() throws OException
```

This method executed the query described by the QueryRequest object. MINIMUM_SYSTEM_VERSION: V12

**Returns:** This method returns the query id for the results of the query on success and throws an OException on failure.

**Throws**
- OException

**AvsFunction:** QUERY_REQUEST_ExecuteQuery

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { QueryRequest qreq; int query_id; qreq = QueryRequest.loadSavedQuery(20106); query_id = qreq.executeQuery(); // Execute code that uses the query_id qreq.clearQueryId(); // perform other QREQ related functionality qreq.destroy(); } }

### `executeQueryWithResults`

```java
public Table executeQueryWithResults() throws OException
```

This method executes the query associated with the QueryRequest object and returns the results of the query in a table object. MINIMUM_SYSTEM_VERSION: V12

**Returns:** This method returns a table containing the results on success or throws an OException on a failure.

**Throws**
- OException

**AvsFunction:** QUERY_REQUEST_ExecuteQueryWithResults

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table results; // Create a query request object QueryRequest qreq = QueryRequest.queryRequestNew(); // Initialize the query request object for transaction queries qreq.initializeData(QUERY_GROUP_ID_ENUM.PERSONNEL_QUERY_GROUP_ID.toInt()); // Add a page to the query request object qreq.addpage(0); // Set filter for the Personnel Status field qreq.setFieldValueString(0, "Personnel", "Status", "Authorized"); // Execute the query results = qreq.executeQueryWithResults(); // View the results results.viewTable(); // Destroy the query request object when it is no longer needed qreq.destroy(); } }

### `getQueryId`

```java
public int getQueryId() throws OException
```

This method gets the unique id containing the results of the query. MINIMUM_SYSTEM_VERSION: V11

**Returns:** This method returns a valid query result id on success and throws an OException on a failure.

**Throws**
- OException

**AvsFunction:** QUERY_REQUEST_GetQueryId

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int query_id, query_id_2; QueryRequest qreq = QueryRequest.loadSavedQuery(20106); query_id = qreq.executeQuery(); query_id_2 = qreq.getQueryId(); // In this example, both query_id and query_id_2 will be the same if (query_id == query_id_2){ OConsole.oprint("Query Ids are equivalent as expected.\n"); } qreq.destroy(); } }

### `clearQueryId`

```java
public void clearQueryId() throws OException
```

This method deletes the entires in the query result table associated with the executed query request object. MINIMUM_SYSTEM_VERSION: V12

**Throws**
- OException

**AvsFunction:** QUERY_REQUEST_ClearQueryId

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { QueryRequest qreq; int query_id; qreq = QueryRequest.loadSavedQuery(20106); query_id = qreq.executeQuery(); // Execute code that uses the query_id qreq.clearQueryId(); // perform other QREQ related functionality qreq.destroy(); } }

### `getTableNameFromTableLabel`

```java
public java.lang.String getTableNameFromTableLabel(java.lang.String table_label) throws OException
```

This method gets the table for a specific table label in query. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- table_label - The label of the table.

**Returns:** This method returns the table name on success and throws an OException on a failure.

**Throws**
- OException

**AvsFunction:** QUERY_REQUEST_GetTableNameFromTableLabel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String table_name, field_name; // Create a query request object QueryRequest qreq = QueryRequest.queryRequestNew(); qreq.initializeData(QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt()); // This should retrieve 'ab_tran' as the table name table_name = qreq.getTableNameFromTableLabel("Transaction"); field_name = qreq.getFieldNameFromFieldLabel("Transaction", "Tran Status"); OConsole.oprint("Table Name:\n"); OConsole.oprint(table_name); OConsole.oprint("\n"); OConsole.oprint("Field Name:\n"); OConsole.oprint(field_name); OConsole.oprint("\n"); // Destroy the query request object when it is no longer needed qreq.destroy(); } }

### `getTableLabelFromTableName`

```java
public java.lang.String getTableLabelFromTableName(java.lang.String table_name) throws OException
```

This method gets the label for a specific table names. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- table_name - The name of the table to access.

**Returns:** This method returns the label on success or throws an OException on a failure.

**Throws**
- OException

**AvsFunction:** QUERY_REQUEST_GetTableLabelFromTableName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table results; String table_label, field_label; // Create a query request object QueryRequest qreq = QueryRequest.queryRequestNew(); qreq.initializeData(QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt()); qreq.addpage(0); table_label = qreq.getTableLabelFromTableName("ab_tran"); field_label = qreq.getFieldLabelFromFieldName("ab_tran", "toolset"); qreq.setFieldValueString(0, table_label, field_label, "Commodity, Power"); results = qreq.executeQueryWithResults(); results.viewTable(); results.destroy(); // Destroy the query request object when it is no longer needed qreq.destroy(); } }

### `getFieldNameFromFieldLabel`

```java
public java.lang.String getFieldNameFromFieldLabel(java.lang.String table_label, java.lang.String field_label) throws OException
```

This method returns the field name for a specific field label. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- table_label - The label of the table containing the field.
- field_label - The label of the field to access.

**Returns:** This method returns the field on success or throws an OException on a failure.

**Throws**
- OException

**AvsFunction:** QUERY_REQUEST_GetFieldNameFromFieldLabel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String table_name, field_name; // Create a query request object QueryRequest qreq = QueryRequest.queryRequestNew(); qreq.initializeData(QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt()); // This should retrieve 'ab_tran' as the table name table_name = qreq.getTableNameFromTableLabel("Transaction"); field_name = qreq.getFieldNameFromFieldLabel("Transaction", "Tran Status"); OConsole.oprint("Table Name:\n"); OConsole.oprint(table_name); OConsole.oprint("\n"); OConsole.oprint("Field Name:\n"); OConsole.oprint(field_name); OConsole.oprint("\n"); // Destroy the query request object when it is no longer needed qreq.destroy(); } }

### `getFieldLabelFromFieldName`

```java
public java.lang.String getFieldLabelFromFieldName(java.lang.String table_name, java.lang.String field_name) throws OException
```

This method retrieve the label for a specific query field name. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- table_name - The name of the query table containing the field label to retrieve.
- field_name - The name of the field to access.

**Returns:** This method returns the field label on success or throws an OException on a failure.

**Throws**
- OException

**AvsFunction:** QUERY_REQUEST_GetFieldLabelFromFieldName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table results; String table_label, field_label; // Create a query request object QueryRequest qreq = QueryRequest.queryRequestNew(); qreq.initializeData(QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt()); qreq.addpage(0); table_label = qreq.getTableLabelFromTableName("ab_tran"); field_label = qreq.getFieldLabelFromFieldName("ab_tran", "toolset"); qreq.setFieldValueString(0, table_label, field_label, "Commodity, Power"); results = qreq.executeQueryWithResults(); results.viewTable(); results.destroy(); // Destroy the query request object when it is no longer needed qreq.destroy(); } }

### `getBaseQueryDate`

```java
public int getBaseQueryDate() throws OException
```

Method may be used to retrieve base date used on a Query Request during parsing or building a Query. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** On success the method returns base date as an integer value. On failure or in case when a base date is not set on a Query Request the return value is 0.

**Throws**
- OException

**AvsFunction:** QUERY_REQUEST_GetBaseQueryDate

**Example:** package jvs.scripts; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Qreq implements IScript { public void execute(IContainerContext context) throws OException { int date; Table argt = context.getArgumentsTable(); QueryRequest qreq = QueryRequest.retrieveQueryRequestPtrN(argt, "query_request", 1); date = qreq.getBaseQueryDate(); } }

### `getNumPages`

```java
public int getNumPages() throws OException
```

Gets the number of pages in the Query request. MINIMUM_SYSTEM_VERSION: V11

**Returns:** The number of pages in the Query request.

**Throws**
- OException - Throws OException on failure

**AvsFunction:** QUERY_REQUEST_GetNumPages

**Example:** import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.QueryRequest; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Create a query request object QueryRequest qreq = QueryRequest.queryRequestNew(); // Initialize the query request object for transaction queries qreq.initializeData(QUERY_GROUP_ID_ENUM.PERSONNEL_QUERY_GROUP_ID.toInt()); // Add a page to the query request object qreq.addpage(0); // Print out the number of pages OConsole.oprint(qreq.getNumPages() + "\n"); // Set filter for the Personnel Status field qreq.setFieldValueString(0, "Personnel", "Status", "Authorized"); // Save the query qreq.save(); // Destroy the query request object when it is no longer needed qreq.destroy(); } }

### `save`

```java
public int save() throws OException
```

Saves the QueryRequest object to the database. MINIMUM_SYSTEM_VERSION: V11

**Returns:** This method returns one on success or throws an OException on a failure.

**Throws**
- OException - Throws OException on failure

**AvsFunction:** QUERY_REQUEST_Save

**Example:** package com.customer.perfengineering; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class eodQueryCopy implements IScript { public void execute(IContainerContext context) throws OException { QueryRequest qreq; int x, numRows,savedQueryId=0; Table pfolioList; String sqlStr, pfolioName, queryName; pfolioList = Table.tableNew(); sqlStr = "select name from portfolio where id_number > 0"; DBaseTable.execISql(pfolioList, sqlStr); numRows = pfolioList.getNumRows(); for(x=1;x<=numRows;x++) { pfolioName = pfolioList.getString("name", x); queryName = "EOD_" + pfolioName; try { savedQueryId = QueryRequest.getSavedQidFromName(queryName); qreq = QueryRequest.loadSavedQuery(savedQueryId); } catch (OException e) { qreq = QueryRequest.queryRequestNew(); qreq.initializeData(QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt()); qreq.addpage(0); } qreq.setFieldValueString(0, "Transaction", "Int Pfolio", pfolioName); qreq.setFieldValueString(0, "Transaction", "Tran Status", "New, Validated"); qreq.setFieldValueString(0, "Transaction", "Trade Date", "<=today"); if (savedQueryId <= 0) qreq.saveAs(queryName); else qreq.save(); qreq.destroy(); } pfolioList.destroy(); return; } }

### `saveAs`

```java
public int saveAs(java.lang.String saveAsName) throws OException
```

Saves the QueryRequest object to the database with a specified name. This method fails if a QueryRequest object already exists with the same name. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- saveAsName - The name to save the query request as.

**Returns:** This method returns one on success or throws an OException on a failure.

**Throws**
- OException - Throws OException on failure

**AvsFunction:** QUERY_REQUEST_SaveAs

**Example:** package com.customer.perfengineering; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class eodQueryCopy implements IScript { public void execute(IContainerContext context) throws OException { QueryRequest qreq; int x, numRows,savedQueryId=0; Table pfolioList; String sqlStr, pfolioName, queryName; pfolioList = Table.tableNew(); sqlStr = "select name from portfolio where id_number > 0"; DBaseTable.execISql(pfolioList, sqlStr); numRows = pfolioList.getNumRows(); for(x=1;x<=numRows;x++) { pfolioName = pfolioList.getString("name", x); queryName = "EOD_" + pfolioName; try { savedQueryId = QueryRequest.getSavedQidFromName(queryName); qreq = QueryRequest.loadSavedQuery(savedQueryId); } catch (OException e) { qreq = QueryRequest.queryRequestNew(); qreq.initializeData(QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt()); qreq.addpage(0); } qreq.setFieldValueString(0, "Transaction", "Int Pfolio", pfolioName); qreq.setFieldValueString(0, "Transaction", "Tran Status", "New, Validated"); qreq.setFieldValueString(0, "Transaction", "Trade Date", "<=today"); if (savedQueryId <= 0) qreq.saveAs(queryName); else qreq.save(); qreq.destroy(); } pfolioList.destroy(); return; } }

### `getPageExcluded`

```java
public int getPageExcluded(int page) throws OException
```

Determines the type of the given query page. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- page - Which page of the query to use

**Returns:** Returns 0 for include, 1 for exclude.

**Throws**
- OException

**AvsFunction:** QUERY_REQUEST_GetPageExcluded

**Example:** public class QueryTest implements IScript { public void execute(IContainerContext context) throws OException { QueryRequest qreq = QueryRequest.queryRequestNew(); int queryExcluded = qreq.getPageExcluded(qreq, 1); if(pageExcluded == 0) { //code unique to include pages } else { //code unique to exclude pages } } }

### `queryRequestNew`

```java
public static QueryRequest queryRequestNew() throws OException
```

This method created a new QueryRequest object. MINIMUM_SYSTEM_VERSION: V12

**Returns:** A new QueryRequest object on success or throws an OException on failure.

**Throws**
- OException

**AvsFunction:** QUERY_REQUEST_New

**Example:** package com.customer.perfengineering; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class eodQueryCopy implements IScript { public void execute(IContainerContext context) throws OException { QueryRequest qreq; int x, numRows,savedQueryId=0; Table pfolioList; String sqlStr, pfolioName, queryName; pfolioList = Table.tableNew(); sqlStr = "select name from portfolio where id_number > 0"; DBaseTable.execISql(pfolioList, sqlStr); numRows = pfolioList.getNumRows(); for(x=1;x<=numRows;x++) { pfolioName = pfolioList.getString("name", x); queryName = "EOD_" + pfolioName; try { savedQueryId = QueryRequest.getSavedQidFromName(queryName); qreq = QueryRequest.loadSavedQuery(savedQueryId); } catch (OException e) { qreq = QueryRequest.queryRequestNew(); qreq.initializeData(QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt()); qreq.addpage(0); } qreq.setFieldValueString(0, "Transaction", "Int Pfolio", pfolioName); qreq.setFieldValueString(0, "Transaction", "Tran Status", "New, Validated"); qreq.setFieldValueString(0, "Transaction", "Trade Date", "<=today"); if (savedQueryId <= 0) qreq.saveAs(queryName); else qreq.save(); qreq.destroy(); } pfolioList.destroy(); return; } }

### `loadSavedQuery`

```java
public static QueryRequest loadSavedQuery(int saved_query_id) throws OException
```

The method loads a saved query from the database. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- saved_query_id - The unique id of the saved query to retrieve.

**Returns:** This method returns a new QueryRequest object on success or throws an OException on a failure.

**Throws**
- OException

**AvsFunction:** QUERY_REQUEST_LoadSavedQuery

**Example:** package com.customer.perfengineering; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class eodQueryCopy implements IScript { public void execute(IContainerContext context) throws OException { QueryRequest qreq; int x, numRows,savedQueryId=0; Table pfolioList; String sqlStr, pfolioName, queryName; pfolioList = Table.tableNew(); sqlStr = "select name from portfolio where id_number > 0"; DBaseTable.execISql(pfolioList, sqlStr); numRows = pfolioList.getNumRows(); for(x=1;x<=numRows;x++) { pfolioName = pfolioList.getString("name", x); queryName = "EOD_" + pfolioName; try { savedQueryId = QueryRequest.getSavedQidFromName(queryName); qreq = QueryRequest.loadSavedQuery(savedQueryId); } catch (OException e) { qreq = QueryRequest.queryRequestNew(); qreq.initializeData(QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt()); qreq.addpage(0); } qreq.setFieldValueString(0, "Transaction", "Int Pfolio", pfolioName); qreq.setFieldValueString(0, "Transaction", "Tran Status", "New, Validated"); qreq.setFieldValueString(0, "Transaction", "Trade Date", "<=today"); if (savedQueryId <= 0) qreq.saveAs(queryName); else qreq.save(); qreq.destroy(); } pfolioList.destroy(); return; } }

### `retrieveQueryRequestPtr`

```java
public static QueryRequest retrieveQueryRequestPtr( Table table, int col, int row) throws OException
```

This method gets the QueryRequest object from a Table object. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- table - A table containing a QueryRequest object
- col - The number of the column containing the QueryRequest object.
- row - The number of the row containing the QueryRequest object.

**Returns:** A valid QueryRequest object on success, NULL on failure.

**Throws**
- OException

**AvsFunction:** QUERY_REQUEST_RetrieveQueryRequestPtr

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt; argt = context.getArgumentsTable(); QueryRequest qreq = QueryRequest.retrieveQueryRequestPtr(argt, 9, 1); } }

### `retrieveQueryRequestPtrN`

```java
public static QueryRequest retrieveQueryRequestPtrN( Table table, java.lang.String col, int row) throws OException
```

MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- table - A table containing the QueryRequest object.
- col - The name of the column containing the QueryRequest object.
- row - The number of the row containing the QueryRequest object

**Returns:** A valid QUERY_REQUEST_PTR on success, NULL on failure.

**Throws**
- OException

**AvsFunction:** QUERY_REQUEST_RetrieveQueryRequestPtrN

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt; argt = context.getArgumentsTable(); QueryRequest qreq = QueryRequest.retrieveQueryRequestPtrN(argt, "query_request", 1); } }

### `getSavedQidFromName`

```java
public static int getSavedQidFromName(java.lang.String saved_query_name) throws OException
```

This method is used to get query reference ID from saved query name. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- saved_query_name - Saved query name

**Returns:** Returns query reference id on success and 0 on failure

**Throws**
- OException - Throws oException on failure

**AvsFunction:** SCRIPT_QUERY_REQUEST_GetSavedQidFromName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { QueryRequest qreq; string query_name = "TestQuery"; int query_ref_id; query_ref_id = QueryRequest.getSavedQidFromName(query_name); qreq = QueryRequest.loadSavedQuery(query_ref_id); query_id = qreq.executeQuery(); // Execute code that uses the query_id qreq.clearQueryId(); // perform other QREQ related functionality qreq.destroy(); } }

## Source examples

```java
package com.customer.perfengineering; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class eodQueryCopy implements IScript { public void execute(IContainerContext context) throws OException { QueryRequest qreq; int x, numRows,savedQueryId=0; Table pfolioList; String sqlStr, pfolioName, queryName; pfolioList = Table.tableNew(); sqlStr = "select name from portfolio where id_number > 0"; DBaseTable.execISql(pfolioList, sqlStr); numRows = pfolioList.getNumRows(); for(x=1;x<=numRows;x++) { pfolioName = pfolioList.getString("name", x); queryName = "EOD_" + pfolioName; try { savedQueryId = QueryRequest.getSavedQidFromName(queryName); qreq = QueryRequest.loadSavedQuery(savedQueryId); } catch (OException e) { qreq = QueryRequest.queryRequestNew(); qreq.initializeData(QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt()); qreq.addpage(0); } qreq.setFieldValueString(0, "Transaction", "Int Pfolio", pfolioName); qreq.setFieldValueString(0, "Transaction", "Tran Status", "New, Validated"); qreq.setFieldValueString(0, "Transaction", "Trade Date", "<=today"); if (savedQueryId <= 0) qreq.saveAs(queryName); else qreq.save(); qreq.destroy(); } pfolioList.destroy(); return; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table results, values; int row; QueryRequest qreq = QueryRequest.queryRequestNew(); qreq.initializeData(QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt()); qreq.addpage(0); values = qreq.getFieldValueTable(0, "Transaction", "Toolset"); row = values.addRow(); values.setString(1, row, "swap"); row = values.addRow(); values.setString(1, row, "option"); qreq.setFieldValueTable(0, "Transaction", "Toolset", values); results = qreq.executeQueryWithResults(); results.viewTable(); results.destroy(); values.destroy(); qreq.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String value_string, new_value_string; Table results; QueryRequest qreq = QueryRequest.queryRequestNew(); qreq.initializeData(QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt()); qreq.addpage(0); qreq.setFieldValueString(0, "Transaction", "Toolset", "Commodity, Power"); value_string = qreq.getFieldValueString(0, "transaction", "toolset"); OConsole.oprint("\nValues:\n"); OConsole.oprint(value_string); OConsole.oprint("\n\n"); new_value_string = Str.concat(value_string, ", ComSwap, ComOpt"); qreq.setFieldValueString(0, "Transaction", "Toolset", new_value_string); results = qreq.executeQueryWithResults(); results.viewTable(); results.destroy(); qreq.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table results, values; int row; QueryRequest qreq = QueryRequest.queryRequestNew(); qreq.initializeData(QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt(); // TRANSACTION_QUERY_TRANSACTION_GROUP_ID qreq.addpage(0); values = qreq.getFieldValueTable(0, "Transaction", "Toolset"); row = values.addRow(); values.setString(1, row, "swap"); row = values.addRow(); values.setString(1, row, "option"); qreq.setFieldValueTable(0, "Transaction", "Toolset", values); results = qreq.executeQueryWithResults(); results.viewTable(); results.destroy(); values.destroy(); qreq.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { QueryRequest qreq; int query_id; qreq = QueryRequest.loadSavedQuery(20106); query_id = qreq.executeQuery(); // Execute code that uses the query_id qreq.clearQueryId(); // perform other QREQ related functionality qreq.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table results; // Create a query request object QueryRequest qreq = QueryRequest.queryRequestNew(); // Initialize the query request object for transaction queries qreq.initializeData(QUERY_GROUP_ID_ENUM.PERSONNEL_QUERY_GROUP_ID.toInt()); // Add a page to the query request object qreq.addpage(0); // Set filter for the Personnel Status field qreq.setFieldValueString(0, "Personnel", "Status", "Authorized"); // Execute the query results = qreq.executeQueryWithResults(); // View the results results.viewTable(); // Destroy the query request object when it is no longer needed qreq.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int query_id, query_id_2; QueryRequest qreq = QueryRequest.loadSavedQuery(20106); query_id = qreq.executeQuery(); query_id_2 = qreq.getQueryId(); // In this example, both query_id and query_id_2 will be the same if (query_id == query_id_2){ OConsole.oprint("Query Ids are equivalent as expected.\n"); } qreq.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String table_name, field_name; // Create a query request object QueryRequest qreq = QueryRequest.queryRequestNew(); qreq.initializeData(QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt()); // This should retrieve 'ab_tran' as the table name table_name = qreq.getTableNameFromTableLabel("Transaction"); field_name = qreq.getFieldNameFromFieldLabel("Transaction", "Tran Status"); OConsole.oprint("Table Name:\n"); OConsole.oprint(table_name); OConsole.oprint("\n"); OConsole.oprint("Field Name:\n"); OConsole.oprint(field_name); OConsole.oprint("\n"); // Destroy the query request object when it is no longer needed qreq.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table results; String table_label, field_label; // Create a query request object QueryRequest qreq = QueryRequest.queryRequestNew(); qreq.initializeData(QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt()); qreq.addpage(0); table_label = qreq.getTableLabelFromTableName("ab_tran"); field_label = qreq.getFieldLabelFromFieldName("ab_tran", "toolset"); qreq.setFieldValueString(0, table_label, field_label, "Commodity, Power"); results = qreq.executeQueryWithResults(); results.viewTable(); results.destroy(); // Destroy the query request object when it is no longer needed qreq.destroy(); } }
```

```java
package jvs.scripts; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Qreq implements IScript { public void execute(IContainerContext context) throws OException { int date; Table argt = context.getArgumentsTable(); QueryRequest qreq = QueryRequest.retrieveQueryRequestPtrN(argt, "query_request", 1); date = qreq.getBaseQueryDate(); } }
```

```java
import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.QueryRequest; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Create a query request object QueryRequest qreq = QueryRequest.queryRequestNew(); // Initialize the query request object for transaction queries qreq.initializeData(QUERY_GROUP_ID_ENUM.PERSONNEL_QUERY_GROUP_ID.toInt()); // Add a page to the query request object qreq.addpage(0); // Print out the number of pages OConsole.oprint(qreq.getNumPages() + "\n"); // Set filter for the Personnel Status field qreq.setFieldValueString(0, "Personnel", "Status", "Authorized"); // Save the query qreq.save(); // Destroy the query request object when it is no longer needed qreq.destroy(); } }
```

```java
public class QueryTest implements IScript { public void execute(IContainerContext context) throws OException { QueryRequest qreq = QueryRequest.queryRequestNew(); int queryExcluded = qreq.getPageExcluded(qreq, 1); if(pageExcluded == 0) { //code unique to include pages } else { //code unique to exclude pages } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt; argt = context.getArgumentsTable(); QueryRequest qreq = QueryRequest.retrieveQueryRequestPtr(argt, 9, 1); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt; argt = context.getArgumentsTable(); QueryRequest qreq = QueryRequest.retrieveQueryRequestPtrN(argt, "query_request", 1); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { QueryRequest qreq; string query_name = "TestQuery"; int query_ref_id; query_ref_id = QueryRequest.getSavedQidFromName(query_name); qreq = QueryRequest.loadSavedQuery(query_ref_id); query_id = qreq.executeQuery(); // Execute code that uses the query_id qreq.clearQueryId(); // perform other QREQ related functionality qreq.destroy(); } }
```

## Provenance

Embedded pages: `QueryRequest.html`, `QueryRequest_1.html`
