# StlDoc

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class StlDoc extends java.lang.Object`

This class contains methods for handling settlement documents. This includes adding, deleting and processing documents.

## Constructors

### `StlDoc`

```java
public StlDoc()
```

No description documented.

## Methods

### `updateHeaderAmounts`

```java
public static int updateHeaderAmounts(int document_num, double doc_amount_orig, double doc_amount_closed) throws com.olf.openjvs.OException
```

This function updates the doc_amount_orig and doc_amount_closed values in the stldoc_header table. It can be used by scripts to manipulate these values for a document. MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security privilege 44311 (ACCESS_STLDOC_AVS_UPDATE_PYMT_HDR_AMTS) is required.

**Parameters**
- document_num - The document number from the stldoc_header table.
- doc_amount_orig - The new value for the doc_amount_orig column in stldoc_header
- doc_amount_closed - The new value for the doc_amount_closed column in stldoc_header.

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException is thrown for all errors.

**AvsFunction:** STLDOC_UpdateHeaderAmounts

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num, retval; document_num = 20100; retval = StlDoc.updateHeaderAmounts(document_num, 100.0, 20.0); } }

### `updateDetailSettleAmount`

```java
@Deprecated public static int updateDetailSettleAmount(int document_num, int event_num, double settle_amount) throws com.olf.openjvs.OException
```

Deprecated.

**Parameters**
- document_num - The document number from the stldoc_header table.
- event_num - The specific event on the document that needs to be modified.
- settle_amount - The value to set in the table.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** STLDOC_UpdateDetailSettleAmountDeprecated

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num, event_num, retval; document_num = 20100; event_num = 21055; retval = StlDoc.updateDetailSettleAmount(document_num, event_num, 100.0); } }

### `updateDetailParaPosition`

```java
@Deprecated public static int updateDetailParaPosition(int document_num, int event_num, double para_position) throws com.olf.openjvs.OException
```

Deprecated.

**Parameters**
- document_num - The document number from the stldoc_header table.
- event_num - The specific event on the document that needs to be modified.
- para_position - The value to set in the table.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** STLDOC_UpdateDetailParaPositionDeprecated

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num, event_num, retval; document_num = 20100; event_num = 21055; retval = StlDoc.updateDetailTranPosition(document_num, event_num, 100.0); } }

### `updateDetailTranPosition`

```java
@Deprecated public static int updateDetailTranPosition(int document_num, int event_num, double tran_position) throws com.olf.openjvs.OException
```

Deprecated.

**Parameters**
- document_num - The document number from the stldoc_header table.
- event_num - The specific event on the document that needs to be modified.
- tran_position - The value to set in the table.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** STLDOC_UpdateDetailTranPositionDeprecated

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num, event_num, retval; document_num = 20100; event_num = 21055; retval = StlDoc.updateDetailTranPosition(document_num, event_num, 100.0); } }

### `updatePaymentDueDate`

```java
public static int updatePaymentDueDate(int document_num, int jd) throws com.olf.openjvs.OException
```

This function updates the pymt_due_date in the stldoc_header and stldoc_details tables. ASSOCIATED_GUI_PROCESS: Tthe payment due date can be modified on the Output tab in the Settlement Desktop. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- document_num - The document number from the stldoc_header table.
- jd - The date to set pymt_due_date to.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** STLDOC_UpdatePaymentDueDate

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num, pymt_due_date, retval; document_num = 20100; pymt_due_date = 34500; retval = StlDoc.updatePaymentDueDate(document_num, pymt_due_date); } }

### `addEventToDoc`

```java
@Deprecated public static int addEventToDoc(int document_num, int event_num) throws com.olf.openjvs.OException
```

Deprecated.

**Parameters**
- document_num - The document that the data is attached to.
- event_num - The event number to add to the document.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** STLDOC_AddEventToDocDeprecated

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { StlDoc.addEventToDoc(24660, 43555); } }

### `removeEventFromDoc`

```java
@Deprecated public static int removeEventFromDoc(int document_num, int event_num) throws com.olf.openjvs.OException
```

Deprecated.

**Parameters**
- document_num - The document that the data is attached to.
- event_num - The event number to remove from the document.

**Returns:** OLF_RETURN_SUCCEED on success, OLF_RETURN_APP_FAILURE on failure.

**Throws**
- com.olf.openjvs.OException - OException, if user doesnt have required security, or if parameters are invalid.

**AvsFunction:** STLDOC_RemoveEventFromDocDeprecated

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { StlDoc.removeEventFromDoc(24660, 43555); } }

### `removeEventFromDoc`

```java
@Deprecated public static int removeEventFromDoc(int document_num, int event_num, int canceled_status) throws com.olf.openjvs.OException
```

Deprecated.

**Parameters**
- document_num - The document that the data is attached to.
- event_num - The event number to remove from the document.
- canceled_status - An authorized Document Status that is configured with the "Cancel Document" flag set to true in the Document Status window. If the user wishes to remove the last event, this parameter must be provided. The event will not actually be removed, but the document will be processed to this status and canceled. If set to 0, the last event cannot be removed.

**Returns:** OLF_RETURN_SUCCEED on success, OLF_RETURN_APP_FAILURE on failure.

**Throws**
- com.olf.openjvs.OException - OException, if user doesnt have required security, or if parameters are invalid.

**AvsFunction:** STLDOC_RemoveEventFromDocDeprecated

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { // If we want to remove the last event from document 24660, // we must specify the Canceled Status (in this case, its internal id is 8). // If 43555 is the last event, then the document will // be processed to status 8 and canceled, which frees the event. StlDoc.removeEventFromDoc(24660, 43555, 8); } }

### `addEventsToDoc`

```java
public static int addEventsToDoc(int document_num, com.olf.openjvs.Table ptEventNums) throws com.olf.openjvs.OException
```

This function adds events to an existing document. PREREQUISITES: Events must not belong to any document with same document type as the document specified by document_num. ASSOCIATED_GUI_PROCESS: Settlement Desktop: right click on a row that has document_num = 0, and in popup menu, select "Add To Document". MINIMUM_SYSTEM_VERSION: V12 SECURITY: security privilege 44319.

**Parameters**
- document_num - document number of document to add events.
- ptEventNums - table containing 64-bit integer column "event_num" and one or more rows containing event numbers of events to add to document.

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException due to missing security privilege, database error, or invalid parameters or trying to add event to a document with same document type.

**AvsFunction:** STLDOC_AddEventsToDoc

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table ptEvents; int docnum; ptEvents = Table.tableNew("ptEvents"); ptEvents.addCol("event_num", COL_TYPE_ENUM.COL_INT64); ptEvents.addNumRows(4); ptEvents.setInt64(1, 1, 48852); ptEvents.setInt64(1, 2, 48883); ptEvents.setInt64(1, 3, 48897); ptEvents.setInt64(1, 4, 71108); docnum = 25341; StlDoc.addEventsToDoc(docnum, ptEvents); } }

### `processDocs`

```java
public static int processDocs(int stldoc_def_id) throws com.olf.openjvs.OException
```

This method processes Settlement Desktop documents for a specific settlements desktop definition. All transaction events returned by the definition's query will be processed. The behavior is equivalent to selecting the definition in the Settlement Desktop window, Create and Manage tab, running the query, selecting all the rows, and clicking the Process button. If individual documents experience errors during processing, trhe method will still return successfully. ASSOCIATED_GUI_PROCESS: This is the same as processing a document in the Settlements Desktop. MINIMUM_SYSTEM_VERSION: V12 SECURITY: Security Privilege 44308 - Settlement Desktop AVS Functions - Allow the user to process events and documents

**Parameters**
- stldoc_def_id - Settlement Desktop Definition ID.

**Returns:** This method returns OLF_RETURN_SUCCEED on success or throws an OException if any of the arguments are invalid. If individual documents experience errors during processing, this will not cause an exception to be thrown.

**Throws**
- com.olf.openjvs.OException - The method throws an OException if if any of the arguments are invalid. If individual documents experience errors during processing, this will not cause an exception to be thrown.

**AvsFunction:** SCRIPT_STLDOC_ProcessDocs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int stldocDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.STLDOC_DEFINITIONS_TABLE, "TestDefinition"); try { // Process all events/documents returned by the Definition query StlDoc.processDocs(stldocDefinitionId); } catch(OException e) { OConsole.print("SimplePlugin failed to run Settlement Desktop definition: " + e.getMessage()); } } }

### `processDocs`

```java
public static int processDocs(int stldoc_def_id, int output_all) throws com.olf.openjvs.OException
```

This method processes Settlement Desktop documents for a specific settlements desktop definition. All transaction events returned by the definition's query will be processed. The behavior is equivalent to selecting the definition in the Settlement Desktop window, Create and Manage tab, running the query, selecting all the rows, and clicking the Process button. If the output_all flag is set to 1 (true), this is equivalent to clicking the Process and Output button. If individual documents experience errors during processing, trhe method will still return successfully. ASSOCIATED_GUI_PROCESS: This is the same as processing a document in the Settlements Desktop. MINIMUM_SYSTEM_VERSION: V12 SECURITY: Security Privilege 44308 - Settlement Desktop AVS Functions - Allow the user to process events and documents

**Parameters**
- stldoc_def_id - Settlement Desktop Definition ID.
- output_all - If set to 1(true), after processing, all documents will be output.

**Returns:** This method returns OLF_RETURN_SUCCEED on success or throws an OException if any of the arguments are invalid. If individual documents experience errors during processing, this will not cause an exception to be thrown.

**Throws**
- com.olf.openjvs.OException - The method throws an OException if if any of the arguments are invalid. If individual documents experience errors during processing, this will not cause an exception to be thrown.

**AvsFunction:** SCRIPT_STLDOC_ProcessDocs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int stldocDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.STLDOC_DEFINITIONS_TABLE, "TestDefinition"); try { // Process all events/documents returned by the Definition query and produce output for all documents. StlDoc.processDocs(stldocDefinitionId, 1); } catch(OException e) { OConsole.print("SimplePlugin failed to run Settlement Desktop definition: " + e.getMessage()); } } }

### `processDocs`

```java
public static int processDocs(int stldoc_def_id, int output_all, com.olf.openjvs.Table DataTable) throws com.olf.openjvs.OException
```

This method processes Settlement Desktop documents for a specific settlements desktop definition. All transaction events returned by the definition's query will be processed. The behavior is equivalent to selecting the definition in the Settlement Desktop window, Create and Manage tab, running the query, selecting all the rows, and clicking the Process button. If the output_all flag is set to 1 (true), this is equivalent to clicking the Process and Output button. If individual documents experience errors during processing, trhe method will still return successfully. ASSOCIATED_GUI_PROCESS: This is the same as processing a document in the Settlements Desktop. MINIMUM_SYSTEM_VERSION: V12 SECURITY: Security Privilege 44308 - Settlement Desktop AVS Functions - Allow the user to process events and documents

**Parameters**
- stldoc_def_id - Settlement Desktop Definition ID.
- output_all - If set to 1(true), after processing, all documents will be output.
- DataTable - This table is used to provide a list of event numbers instead of running the query. It must have a column named "event_num". The query specified in the definition will not be run.

**Returns:** This method returns OLF_RETURN_SUCCEED on success or throws an OException if any of the arguments are invalid. If individual documents experience errors during processing, this will not cause an exception to be thrown.

**Throws**
- com.olf.openjvs.OException - The method throws an OException if if any of the arguments are invalid. If individual documents experience errors during processing, this will not cause an exception to be thrown.

**AvsFunction:** SCRIPT_STLDOC_ProcessDocs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int stldocDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.STLDOC_DEFINITIONS_TABLE, "TestDefinition"); try(Table eventTable = Table.tableNew()) { // Create a list of transaction event numbers for use in processing, in place of the db query eventTable.addCol("event_num", COL_TYPE_ENUM.COL_INT64); eventTable.addRow(); eventTable.setInt64("event_num", 1, 24567); eventTable.addRow(); eventTable.setInt64("event_num", 2, 24568); // Process the events passed in, instead of running the db query StlDoc.processDocs(stldocDefinitionId, 0, eventTable); } catch(OException e) { OConsole.print("SimplePlugin failed to run Settlement Desktop definition: " + e.getMessage()); } } }

### `processDocs`

```java
public static int processDocs(int stldoc_def_id, int output_all, com.olf.openjvs.Table DataTable, com.olf.openjvs.Table ProcessResults) throws com.olf.openjvs.OException
```

This method processes Settlement Desktop documents for a specific settlements desktop definition. All transaction events returned by the definition's query will be processed. The behavior is equivalent to selecting the definition in the Settlement Desktop window, Create and Manage tab, running the query, selecting all the rows, and clicking the Process button. If the output_all flag is set to 1 (true), this is equivalent to clicking the Process and Output button. If individual documents experience errors during processing, trhe method will still return successfully. If needed, the plugin should scan the processresults table for individual document errors (see code example) ASSOCIATED_GUI_PROCESS: This is the same as processing a document in the Settlements Desktop. MINIMUM_SYSTEM_VERSION: V12 SECURITY: Security Privilege 44308 - Settlement Desktop AVS Functions - Allow the user to process events and documents

**Parameters**
- stldoc_def_id - Settlement Desktop Definition ID.
- output_all - If set to 1(true), after processing, all documents will be output.
- DataTable - This table is used to provide a list of event numbers instead of running the query. It must have a column named "event_num". The query specified in the definition will not be run.
- ProcessResults - If provided, this table will hold the event data created during the processing. This is the data seen in the Settlement Desktop window, Create and Manage Tab.

**Returns:** This method returns OLF_RETURN_SUCCEED on success or throws an OException if any of the arguments are invalid. If individual documents experience errors during processing, this will not cause an exception to be thrown.

**Throws**
- com.olf.openjvs.OException - The method throws an OException if if any of the arguments are invalid. If individual documents experience errors during processing, this will not cause an exception to be thrown.

**AvsFunction:** SCRIPT_STLDOC_ProcessDocs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int stldocDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.STLDOC_DEFINITIONS_TABLE, "TestDefinition"); try(Table eventTable = Table.tableNew(); Table resultTable = Table.tableNew()) { // Create a list of transaction event numbers for use in processing, in place of the db query eventTable.addCol("event_num", COL_TYPE_ENUM.COL_INT64); eventTable.addRow(); eventTable.setInt64("event_num", 1, 24567); eventTable.addRow(); eventTable.setInt64("event_num", 2, 24568); // Process the events passed in, instead of running the db query // Return the event data in resultTable StlDoc.processDocs(stldocDefinitionId, 0, eventTable, resultTable); resultTable.viewTable(); // scan result table for individual errors on event rows for(int row = 1; row <= resultTable.getNumRows(); row++) { int status = resultTable.getInt("last_process_status", row); if(status < 1) { long eventNum = resultTable.getInt64("event_num", row); String msg = resultTable.getString("last_process_message", row); OConsole.print(String.format("Transaction Event [%d] failed to be processed: [%s]\n", eventNum, msg)); } } } catch(OException e) { OConsole.print("SimplePlugin failed to run Settlement Desktop definition: " + e.getMessage()); } } }

### `processDocs`

```java
public static int processDocs(int stldoc_def_id, int output_all, com.olf.openjvs.Table DataTable, com.olf.openjvs.Table ProcessResults, com.olf.openjvs.Table OutputResults) throws com.olf.openjvs.OException
```

This method processes Settlement Desktop documents for a specific settlements desktop definition. All transaction events returned by the definition's query will be processed. The behavior is equivalent to selecting the definition in the Settlement Desktop window, Create and Manage tab, running the query, selecting all the rows, and clicking the Process button. If the output_all flag is set to 1 (true), this is equivalent to clicking the Process and Output button. If individual documents experience errors during processing, trhe method will still return successfully. If needed, the plugin should scan the processresults table for individual document errors (see code example) ASSOCIATED_GUI_PROCESS: This is the same as processing a document in the Settlements Desktop. MINIMUM_SYSTEM_VERSION: V12 SECURITY: Security Privilege 44308 - Settlement Desktop AVS Functions - Allow the user to process events and documents

**Parameters**
- stldoc_def_id - Settlement Desktop Definition ID.
- output_all - If set to 1(true), after processing, all documents will be output.
- DataTable - This table is used to provide a list of event numbers instead of running the query. It must have a column named "event_num". The query specified in the definition will not be run.
- ProcessResults - If provided, this table will hold the event data created during the processing. This is the data seen in the Settlement Desktop window, Create and Manage Tab.
- OutputResults - Deprecated. Should be set to Util.NULL_TABLE.

**Returns:** This method returns OLF_RETURN_SUCCEED on success or throws an OException if any of the arguments are invalid. If individual documents experience errors during processing, this will not cause an exception to be thrown.

**Throws**
- com.olf.openjvs.OException - The method throws an OException if there are invalid inputs or a failure processing the definition.

**AvsFunction:** SCRIPT_STLDOC_ProcessDocs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int stldocDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.STLDOC_DEFINITIONS_TABLE, "TestDefinition"); try(Table eventTable = Table.tableNew(); Table resultTable = Table.tableNew()) { // Create a list of transaction event numbers for use in processing, in place of the db query eventTable.addCol("event_num", COL_TYPE_ENUM.COL_INT64); eventTable.addRow(); eventTable.setInt64("event_num", 1, 52083); eventTable.addRow(); eventTable.setInt64("event_num", 2, 52090); // Process the events passed in, instead of running the db query // Return the event data in resultTable // outputTable argument does not return anything. StlDoc.processDocs(stldocDefinitionId, 0, eventTable, resultTable, Util.NULL_TABLE); // scan result table for individual errors on event rows for(int row = 1; row <= resultTable.getNumRows(); row++) { int status = resultTable.getInt("last_process_status", row); if(status < 1) { long eventNum = resultTable.getInt64("event_num", row); String msg = resultTable.getString("last_process_message", row); OConsole.print(String.format("Transaction Event [%d] failed to be processed: [%s]\n", eventNum, msg)); } } } catch(OException e) { OConsole.print("SimplePlugin failed to run Settlement Desktop definition: " + e.getMessage()); } } }

### `processDocs`

```java
public static int processDocs(int stldoc_def_id, int output_all, com.olf.openjvs.Table DataTable, com.olf.openjvs.Table ProcessResults, com.olf.openjvs.Table OutputResults, int DataIsFilter) throws com.olf.openjvs.OException
```

This method processes Settlement Desktop documents for a specific settlements desktop definition. All transaction events returned by the definition's query will be processed. The behavior is equivalent to selecting the definition in the Settlement Desktop window, Create and Manage tab, running the query, selecting all the rows, and clicking the Process button. If the output_all flag is set to 1 (true), this is equivalent to clicking the Process and Output button. If individual documents experience errors during processing, trhe method will still return successfully. If needed, the plugin should scan the processresults table for individual document errors (see code example) ASSOCIATED_GUI_PROCESS: This is the same as processing a document in the Settlements Desktop. MINIMUM_SYSTEM_VERSION: V12 SECURITY: Security Privilege 44308 - Settlement Desktop AVS Functions - Allow the user to process events and documents

**Parameters**
- stldoc_def_id - Settlement Desktop Definition ID.
- output_all - If set to 1(true), after processing, all documents will be output.
- DataTable - if DataIsFilter is set to 0 (False), this table is used to provide a list of event numbers instead of running the query. It must have a column named "event_num". The query specified in the definition will not be run. If DataIsFilter is set to 1 (true), the query specified in the definition will be run, and this table will be used as a post-query filter. It must contain a single row. Each column must be of type COL_TABLE and it's name must match the name of a column in the results table. Each subtable must contain one column that is the list of data values. The list of values will be used like an IN clause to filter the data set. If the column name is preceded by a "!", then the list will be treated as exclusionary (NOT IN) instead.
- ProcessResults - If provided, this table will hold the event data created during the processing. This is the data seen in the Settlement Desktop window, Create and Manage Tab.
- OutputResults - Deprecated. Should be set to Util.NULL_TABLE.
- DataIsFilter - if set to 1 (true) and if DataTable was provided, the DataTable will be used as a post-query filter.

**Returns:** This method returns OLF_RETURN_SUCCEED on success or throws an OException if any of the arguments are invalid. If individual documents experience errors during processing, this will not cause an exception to be thrown.

**Throws**
- com.olf.openjvs.OException - The method throws an OException if there are invalid inputs or a failure processing the definition.

**AvsFunction:** SCRIPT_STLDOC_ProcessDocs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int stldocDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.STLDOC_DEFINITIONS_TABLE, "TestDefinition"); try(Table filterTable = Table.tableNew(); Table resultTable = Table.tableNew()) { // create the post-query data filter table filterTable.addCol("toolset", COL_TYPE_ENUM.COL_TABLE); filterTable.addCol("!external_bunit", COL_TYPE_ENUM.COL_TABLE); filterTable.addRow(); // fill in the filter values for 'toolset' Table filterValuesTable = Table.tableNew(); filterValuesTable.addCol("toolset", COL_TYPE_ENUM.COL_INT); filterValuesTable.addRow(); filterValuesTable.setInt("toolset", 1, 10); filterValuesTable.addRow(); filterValuesTable.setInt("toolset", 2, 1); filterTable.setTable("toolset", 1, filterValuesTable); // fill in the filter values for 'external_bunit' filterValuesTable = Table.tableNew(); filterValuesTable.addCol("external_bunit", COL_TYPE_ENUM.COL_INT); filterValuesTable.addRow(); filterValuesTable.setInt("external_bunit", 1, 20012); filterValuesTable.addRow(); filterValuesTable.setInt("external_bunit", 2, 20034); filterTable.setTable("!external_bunit", 1, filterValuesTable); // Process all events/documents returned by the Definition query, and filter results by toolset and ext bunit. StlDoc.processDocs(stldocDefinitionId, 0, filterTable, resultTable, Util.NULL_TABLE, 1); // scan result table for individual errors on event rows for(int row = 1; row <= resultTable.getNumRows(); row++) { int status = resultTable.getInt("last_process_status", row); if(status < 1) { long eventNum = resultTable.getInt64("event_num", row); String msg = resultTable.getString("last_process_message", row); OConsole.print(String.format("Transaction Event [%d] failed to be processed: [%s]\n", eventNum, msg)); } } } catch(OException e) { OConsole.print("SimplePlugin failed to run Settlement Desktop definition: " + e.getMessage()); } } }

### `previewDocs`

```java
public static int previewDocs(int stldoc_def_id, com.olf.openjvs.Table PreviewData) throws com.olf.openjvs.OException
```

This method previews Settlement Desktop document processing for a specific settlements desktop definition. All transaction events returned by the definition's query will be previewed. For new documents, or documents with no gen data, gen data will be created temporarily for each document. The PreviewData table will be filled with the gendata for each document on completion. No changes are made to the database. Previews of new documents are assigned virtual document numbers that are not stored in the database. The behavior is equivalent to selecting the definition in the Settlement Desktop window, Create and Manage tab, running the query, selecting all the rows, and selecting the 'Document processing ->Preview Gen Data' menu item. If the output_all flag is set to 1 (true), this is equivalent to selecting the 'Document processing ->Preview Output Data' menu item. If individual documents experience errors during previewing, the method will still return successfully. If needed, the plugin should scan the processresults table for individual document errors (see code example). ASSOCIATED_GUI_PROCESS: Settlement Desktop, 'Create and Manage Tab', menu items 'Document processing ->Preview Gen Data' and 'Document processing ->Preview Output Data'. MINIMUM_SYSTEM_VERSION: V12 SECURITY: Security Privilege 44308 is required

**Parameters**
- stldoc_def_id - Settlement Desktop Definition ID.
- PreviewData - Required. Iit will be filled with the Document number, Event Data, Gen data, and Output Data (if output_all is set to 1) for each document on return. Table will contain following columns, with one row per document: netting_refnum (COL_INT) - internal unique id for each document. document_num(COL_INT) - document number for each document. simulated_doc_id (COL_INT) - if 0, the document document_num exists in database. if 1, this is a preview of a new document, and the document_num does not reference a real document number in the database. EventData(COL_TABLE) - contains event data. GenerationData(COL_TABLE) - contains gendata. OutputData(COL_DATA) - contains output data. XmlData(COL_DATA) - contains xml gen data if any.

**Returns:** OLF_RETURN_SUCCEED upon success. OLF_RETURN_APP_FAILURE on failure

**Throws**
- com.olf.openjvs.OException - OException due to invalid parameters or database errors.

**AvsFunction:** STLDOC_PreviewDocs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int stldocDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.STLDOC_DEFINITIONS_TABLE, "TestDefinition"); try(Table PreviewResults = Table.tableNew()) { // Preview all events/documents returned by the Definition query - create gen data StlDoc.previewDocs(stldocDefinitionId, PreviewResults); // view preview results - gendata . PreviewResults.viewTable(); } catch(OException e) { OConsole.print("SimplePlugin failed to run Settlement Desktop definition: " + e.getMessage()); } } }

### `previewDocs`

```java
public static int previewDocs(int stldoc_def_id, com.olf.openjvs.Table PreviewData, int output_all) throws com.olf.openjvs.OException
```

This method previews Settlement Desktop document processing for a specific settlements desktop definition. All transaction events returned by the definition's query will be previewed. For new documents, or documents with no gen data, gen data will be created temporarily for each document. The PreviewData table will be filled with the gendata for each document on completion. No changes are made to the database. Previews of new documents are assigned virtual document numbers that are not stored in the database. The behavior is equivalent to selecting the definition in the Settlement Desktop window, Create and Manage tab, running the query, selecting all the rows, and selecting the 'Document processing ->Preview Gen Data' menu item. If the output_all flag is set to 1 (true), this is equivalent to selecting the 'Document processing ->Preview Output Data' menu item. If individual documents experience errors during previewing, the method will still return successfully. If needed, the plugin should scan the processresults table for individual document errors (see code example). ASSOCIATED_GUI_PROCESS: Settlement Desktop, 'Create and Manage Tab', menu items 'Document processing ->Preview Gen Data' and 'Document processing ->Preview Output Data'. MINIMUM_SYSTEM_VERSION: V12 SECURITY: Security Privilege 44308 is required

**Parameters**
- stldoc_def_id - Settlement Desktop Definition ID.
- PreviewData - Required. Iit will be filled with the Document number, Event Data, Gen data, and Output Data (if output_all is set to 1) for each document on return. Table will contain following columns, with one row per document: netting_refnum (COL_INT) - internal unique id for each document. document_num(COL_INT) - document number for each document. simulated_doc_id (COL_INT) - if 0, the document document_num exists in database. if 1, this is a preview of a new document, and the document_num does not reference a real document number in the database. EventData(COL_TABLE) - contains event data. GenerationData(COL_TABLE) - contains gendata. OutputData(COL_DATA) - contains output data. XmlData(COL_DATA) - contains xml gen data if any.
- output_all - If set to 1(true), after processing, all documents will be output for preview.

**Returns:** OLF_RETURN_SUCCEED upon success. OLF_RETURN_APP_FAILURE on failure

**Throws**
- com.olf.openjvs.OException - OException due to invalid parameters or database errors.

**AvsFunction:** STLDOC_PreviewDocs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int stldocDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.STLDOC_DEFINITIONS_TABLE, "TestDefinition"); try(Table PreviewResults = Table.tableNew()) { // Preview all events/documents returned by the Definition query - create gen data and output files. // This can cause documents to open up in new windows. Crystal and XML output types always open preview outputs in a viewer window. StlDoc.previewDocs(stldocDefinitionId, PreviewResults, 1); // view preview results - gendata and output data. PreviewResults.viewTable(); } catch(OException e) { OConsole.print("SimplePlugin failed to run Settlement Desktop definition: " + e.getMessage()); } } }

### `previewDocs`

```java
public static int previewDocs(int stldoc_def_id, com.olf.openjvs.Table PreviewData, int output_all, com.olf.openjvs.Table DataTable) throws com.olf.openjvs.OException
```

This method previews Settlement Desktop document processing for a specific settlements desktop definition. All transaction events returned by the definition's query will be previewed. For new documents, or documents with no gen data, gen data will be created temporarily for each document. The PreviewData table will be filled with the gendata for each document on completion. No changes are made to the database. Previews of new documents are assigned virtual document numbers that are not stored in the database. The behavior is equivalent to selecting the definition in the Settlement Desktop window, Create and Manage tab, running the query, selecting all the rows, and selecting the 'Document processing ->Preview Gen Data' menu item. If the output_all flag is set to 1 (true), this is equivalent to selecting the 'Document processing ->Preview Output Data' menu item. If individual documents experience errors during previewing, the method will still return successfully. If needed, the plugin should scan the processresults table for individual document errors (see code example). ASSOCIATED_GUI_PROCESS: Settlement Desktop, 'Create and Manage Tab', menu items 'Document processing ->Preview Gen Data' and 'Document processing ->Preview Output Data'. MINIMUM_SYSTEM_VERSION: V12 SECURITY: Security Privilege 44308 is required

**Parameters**
- stldoc_def_id - Settlement Desktop Definition ID.
- PreviewData - Required. Iit will be filled with the Document number, Event Data, Gen data, and Output Data (if output_all is set to 1) for each document on return. Table will contain following columns, with one row per document: netting_refnum (COL_INT) - internal unique id for each document. document_num(COL_INT) - document number for each document. simulated_doc_id (COL_INT) - if 0, the document document_num exists in database. if 1, this is a preview of a new document, and the document_num does not reference a real document number in the database. EventData(COL_TABLE) - contains event data. GenerationData(COL_TABLE) - contains gendata. OutputData(COL_DATA) - contains output data. XmlData(COL_DATA) - contains xml gen data if any.
- output_all - If set to 1(true), after processing, all documents will be output for preview.
- DataTable - if DataIsFilter is set to 0 (False), this table is used to provide a list of event numbers instead of running the query. It must have a column named "event_num". The query specified in the definition will not be run. If DataIsFilter is set to 1 (true), the query specified in the definition will be run, and this table will be used as a post-query filter. It must contain a single row. Each column must be of type COL_TABLE and it's name must match the name of a column in the results table. Each subtable must contain one column that is the list of data values. The list of values will be used like an IN clause to filter the data set. If the column name is preceded by a "!", then the list will be treated as exclusionary (NOT IN) instead.

**Returns:** OLF_RETURN_SUCCEED upon success. OLF_RETURN_APP_FAILURE on failure

**Throws**
- com.olf.openjvs.OException - OException due to invalid parameters or database errors.

**AvsFunction:** STLDOC_PreviewDocs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int stldocDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.STLDOC_DEFINITIONS_TABLE, "TestDefinition"); try(Table PreviewResults = Table.tableNew(); Table eventTable = Table.tableNew()) { // Create a list of transaction event numbers for use in processing, in place of the db query eventTable.addCol("event_num", COL_TYPE_ENUM.COL_INT64); eventTable.addRow(); eventTable.setInt64("event_num", 1, 52083); eventTable.addRow(); eventTable.setInt64("event_num", 2, 52090); // Preview the events passed in, instead of running the db query // Return the event data in resultTable StlDoc.previewDocs(stldocDefinitionId, PreviewResults, 0, eventTable); // scan result table for individual errors on event rows for(int row = 1; row <= resultTable.getNumRows(); row++) { int status = resultTable.getInt("last_process_status", row); if(status < 1) { long eventNum = resultTable.getInt64("event_num", row); String msg = resultTable.getString("last_process_message", row); OConsole.print(String.format("Transaction Event [%d] failed to be previewed: [%s]\n", eventNum, msg)); } } // view preview results - gendata PreviewResults.viewTable(); } catch(OException e) { OConsole.print("SimplePlugin failed to run Settlement Desktop definition: " + e.getMessage()); } } }

### `previewDocs`

```java
public static int previewDocs(int stldoc_def_id, com.olf.openjvs.Table PreviewData, int output_all, com.olf.openjvs.Table DataTable, com.olf.openjvs.Table ProcessResults) throws com.olf.openjvs.OException
```

This method previews Settlement Desktop document processing for a specific settlements desktop definition. All transaction events returned by the definition's query will be previewed. For new documents, or documents with no gen data, gen data will be created temporarily for each document. The PreviewData table will be filled with the gendata for each document on completion. No changes are made to the database. Previews of new documents are assigned virtual document numbers that are not stored in the database. The behavior is equivalent to selecting the definition in the Settlement Desktop window, Create and Manage tab, running the query, selecting all the rows, and selecting the 'Document processing ->Preview Gen Data' menu item. If the output_all flag is set to 1 (true), this is equivalent to selecting the 'Document processing ->Preview Output Data' menu item. If individual documents experience errors during previewing, the method will still return successfully. If needed, the plugin should scan the processresults table for individual document errors (see code example). ASSOCIATED_GUI_PROCESS: Settlement Desktop, 'Create and Manage Tab', menu items 'Document processing ->Preview Gen Data' and 'Document processing ->Preview Output Data'. MINIMUM_SYSTEM_VERSION: V12 SECURITY: Security Privilege 44308 is required

**Parameters**
- stldoc_def_id - Settlement Desktop Definition ID.
- PreviewData - Required. Iit will be filled with the Document number, Event Data, Gen data, and Output Data (if output_all is set to 1) for each document on return. Table will contain following columns, with one row per document: netting_refnum (COL_INT) - internal unique id for each document. document_num(COL_INT) - document number for each document. simulated_doc_id (COL_INT) - if 0, the document document_num exists in database. if 1, this is a preview of a new document, and the document_num does not reference a real document number in the database. EventData(COL_TABLE) - contains event data. GenerationData(COL_TABLE) - contains gendata. OutputData(COL_DATA) - contains output data. XmlData(COL_DATA) - contains xml gen data if any.
- output_all - If set to 1(true), after processing, all documents will be output for preview.
- DataTable - if DataIsFilter is set to 0 (False), this table is used to provide a list of event numbers instead of running the query. It must have a column named "event_num". The query specified in the definition will not be run. If DataIsFilter is set to 1 (true), the query specified in the definition will be run, and this table will be used as a post-query filter. It must contain a single row. Each column must be of type COL_TABLE and it's name must match the name of a column in the results table. Each subtable must contain one column that is the list of data values. The list of values will be used like an IN clause to filter the data set. If the column name is preceded by a "!", then the list will be treated as exclusionary (NOT IN) instead.
- ProcessResults - If provided, this table will hold the event data created during the processing. This is the data seen in the Settlement Desktop window, Create and Manage Tab.

**Returns:** OLF_RETURN_SUCCEED upon success. OLF_RETURN_APP_FAILURE on failure

**Throws**
- com.olf.openjvs.OException - OException due to invalid parameters or database errors.

**AvsFunction:** STLDOC_PreviewDocs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int stldocDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.STLDOC_DEFINITIONS_TABLE, "TestDefinition"); try(Table PreviewResults = Table.tableNew(); Table eventTable = Table.tableNew(); Table resultTable = Table.tableNew()) { // Create a list of transaction event numbers for use in processing, in place of the db query eventTable.addCol("event_num", COL_TYPE_ENUM.COL_INT64); eventTable.addRow(); eventTable.setInt64("event_num", 1, 52083); eventTable.addRow(); eventTable.setInt64("event_num", 2, 52090); // Preview the events passed in, instead of running the db query // Return the event data in resultTable StlDoc.previewDocs(stldocDefinitionId, PreviewResults, 0, eventTable, resultTable); // scan result table for individual errors on event rows for(int row = 1; row <= resultTable.getNumRows(); row++) { int status = resultTable.getInt("last_process_status", row); if(status < 1) { long eventNum = resultTable.getInt64("event_num", row); String msg = resultTable.getString("last_process_message", row); OConsole.print(String.format("Transaction Event [%d] failed to be previewed: [%s]\n", eventNum, msg)); } } // view preview results - gendata PreviewResults.viewTable(); } catch(OException e) { OConsole.print("SimplePlugin failed to run Settlement Desktop definition: " + e.getMessage()); } } }

### `previewDocs`

```java
public static int previewDocs(int stldoc_def_id, com.olf.openjvs.Table PreviewData, int output_all, com.olf.openjvs.Table DataTable, com.olf.openjvs.Table ProcessResults, com.olf.openjvs.Table OutputResults) throws com.olf.openjvs.OException
```

This method previews Settlement Desktop document processing for a specific settlements desktop definition. All transaction events returned by the definition's query will be previewed. For new documents, or documents with no gen data, gen data will be created temporarily for each document. The PreviewData table will be filled with the gendata for each document on completion. No changes are made to the database. Previews of new documents are assigned virtual document numbers that are not stored in the database. The behavior is equivalent to selecting the definition in the Settlement Desktop window, Create and Manage tab, running the query, selecting all the rows, and selecting the 'Document processing ->Preview Gen Data' menu item. If the output_all flag is set to 1 (true), this is equivalent to selecting the 'Document processing ->Preview Output Data' menu item. If individual documents experience errors during previewing, the method will still return successfully. If needed, the plugin should scan the processresults table for individual document errors (see code example). ASSOCIATED_GUI_PROCESS: Settlement Desktop, 'Create and Manage Tab', menu items 'Document processing ->Preview Gen Data' and 'Document processing ->Preview Output Data'. MINIMUM_SYSTEM_VERSION: V12 SECURITY: Security Privilege 44308 is required

**Parameters**
- stldoc_def_id - Settlement Desktop Definition ID.
- PreviewData - Required. Iit will be filled with the Document number, Event Data, Gen data, and Output Data (if output_all is set to 1) for each document on return. Table will contain following columns, with one row per document: netting_refnum (COL_INT) - internal unique id for each document. document_num(COL_INT) - document number for each document. simulated_doc_id (COL_INT) - if 0, the document document_num exists in database. if 1, this is a preview of a new document, and the document_num does not reference a real document number in the database. EventData(COL_TABLE) - contains event data. GenerationData(COL_TABLE) - contains gendata. OutputData(COL_DATA) - contains output data. XmlData(COL_DATA) - contains xml gen data if any.
- output_all - If set to 1(true), after processing, all documents will be output for preview.
- DataTable - if DataIsFilter is set to 0 (False), this table is used to provide a list of event numbers instead of running the query. It must have a column named "event_num". The query specified in the definition will not be run. If DataIsFilter is set to 1 (true), the query specified in the definition will be run, and this table will be used as a post-query filter. It must contain a single row. Each column must be of type COL_TABLE and it's name must match the name of a column in the results table. Each subtable must contain one column that is the list of data values. The list of values will be used like an IN clause to filter the data set. If the column name is preceded by a "!", then the list will be treated as exclusionary (NOT IN) instead.
- ProcessResults - If provided, this table will hold the event data created during the processing. This is the data seen in the Settlement Desktop window, Create and Manage Tab.
- OutputResults - Deprecated. Should be set to Util.NULL_TABLE.

**Returns:** OLF_RETURN_SUCCEED upon success. OLF_RETURN_APP_FAILURE on failure

**Throws**
- com.olf.openjvs.OException - OException due to invalid parameters or database errors.

**AvsFunction:** STLDOC_PreviewDocs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int stldocDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.STLDOC_DEFINITIONS_TABLE, "TestDefinition"); try(Table PreviewResults = Table.tableNew(); Table eventTable = Table.tableNew(); Table resultTable = Table.tableNew()) { // Create a list of transaction event numbers for use in processing, in place of the db query eventTable.addCol("event_num", COL_TYPE_ENUM.COL_INT64); eventTable.addRow(); eventTable.setInt64("event_num", 1, 52083); eventTable.addRow(); eventTable.setInt64("event_num", 2, 52090); // Preview the events passed in, instead of running the db query // Return the event data in resultTable // outputTable argument does not return anything. StlDoc.previewDocs(stldocDefinitionId, PreviewResults, 0, eventTable, resultTable, Util.NULL_TABLE); // scan result table for individual errors on event rows for(int row = 1; row <= resultTable.getNumRows(); row++) { int status = resultTable.getInt("last_process_status", row); if(status < 1) { long eventNum = resultTable.getInt64("event_num", row); String msg = resultTable.getString("last_process_message", row); OConsole.print(String.format("Transaction Event [%d] failed to be previewed: [%s]\n", eventNum, msg)); } } // view preview results - gendata PreviewResults.viewTable(); } catch(OException e) { OConsole.print("SimplePlugin failed to run Settlement Desktop definition: " + e.getMessage()); } } }

### `previewDocs`

```java
public static int previewDocs(int stldoc_def_id, com.olf.openjvs.Table PreviewData, int output_all, com.olf.openjvs.Table DataTable, com.olf.openjvs.Table ProcessResults, com.olf.openjvs.Table OutputResults, int DataIsFilter) throws com.olf.openjvs.OException
```

This method previews Settlement Desktop document processing for a specific settlements desktop definition. All transaction events returned by the definition's query will be previewed. For new documents, or documents with no gen data, gen data will be created temporarily for each document. The PreviewData table will be filled with the gendata for each document on completion. No changes are made to the database. Previews of new documents are assigned virtual document numbers that are not stored in the database. The behavior is equivalent to selecting the definition in the Settlement Desktop window, Create and Manage tab, running the query, selecting all the rows, and selecting the 'Document processing ->Preview Gen Data' menu item. If the output_all flag is set to 1 (true), this is equivalent to selecting the 'Document processing ->Preview Output Data' menu item. If individual documents experience errors during previewing, the method will still return successfully. If needed, the plugin should scan the processresults table for individual document errors (see code example). ASSOCIATED_GUI_PROCESS: Settlement Desktop, 'Create and Manage Tab', menu items 'Document processing ->Preview Gen Data' and 'Document processing ->Preview Output Data'. MINIMUM_SYSTEM_VERSION: V12 SECURITY: Security Privilege 44308 is required

**Parameters**
- stldoc_def_id - Settlement Desktop Definition ID.
- PreviewData - Required. Iit will be filled with the Document number, Event Data, Gen data, and Output Data (if output_all is set to 1) for each document on return. Table will contain following columns, with one row per document: netting_refnum (COL_INT) - internal unique id for each document. document_num(COL_INT) - document number for each document. simulated_doc_id (COL_INT) - if 0, the document document_num exists in database. if 1, this is a preview of a new document, and the document_num does not reference a real document number in the database. EventData(COL_TABLE) - contains event data. GenerationData(COL_TABLE) - contains gendata. OutputData(COL_DATA) - contains output data. XmlData(COL_DATA) - contains xml gen data if any.
- output_all - If set to 1(true), after processing, all documents will be output for preview.
- DataTable - if DataIsFilter is set to 0 (False), this table is used to provide a list of event numbers instead of running the query. It must have a column named "event_num". The query specified in the definition will not be run. If DataIsFilter is set to 1 (true), the query specified in the definition will be run, and this table will be used as a post-query filter. It must contain a single row. Each column must be of type COL_TABLE and it's name must match the name of a column in the results table. Each subtable must contain one column that is the list of data values. The list of values will be used like an IN clause to filter the data set. If the column name is preceded by a "!", then the list will be treated as exclusionary (NOT IN) instead.
- ProcessResults - If provided, this table will hold the event data created during the processing. This is the data seen in the Settlement Desktop window, Create and Manage Tab.
- OutputResults - Deprecated. Should be set to Util.NULL_TABLE.
- DataIsFilter - if set to 1 (true) and if DataTable was provided, the DataTable will be used as a post-query filter.

**Returns:** OLF_RETURN_SUCCEED upon success. OLF_RETURN_APP_FAILURE on failure

**Throws**
- com.olf.openjvs.OException - OException due to invalid parameters or database errors.

**AvsFunction:** STLDOC_PreviewDocs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int stldocDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.STLDOC_DEFINITIONS_TABLE, "TestDefinition"); try(Table PreviewResults = Table.tableNew(); Table filterTable = Table.tableNew(); Table resultTable = Table.tableNew()) { // create the post-query data filter table filterTable.addCol("toolset", COL_TYPE_ENUM.COL_TABLE); // only these toolsets filterTable.addCol("!external_bunit", COL_TYPE_ENUM.COL_TABLE); // exclude these bunits filterTable.addRow(); // fill in the filter values for 'toolset' Table filterValuesTable = Table.tableNew(); filterValuesTable.addCol("toolset", COL_TYPE_ENUM.COL_INT); filterValuesTable.addRow(); filterValuesTable.setInt("toolset", 1, 10); filterValuesTable.addRow(); filterValuesTable.setInt("toolset", 2, 1); filterTable.setTable("toolset", 1, filterValuesTable); // fill in the filter values for 'external_bunit' filterValuesTable = Table.tableNew(); filterValuesTable.addCol("external_bunit", COL_TYPE_ENUM.COL_INT); filterValuesTable.addRow(); filterValuesTable.setInt("external_bunit", 1, 20012); filterValuesTable.addRow(); filterValuesTable.setInt("external_bunit", 2, 20034); filterTable.setTable("!external_bunit", 1, filterValuesTable); // Preview all events/documents returned by the Definition query, and filter results by toolset and ext bunit. StlDoc.previewDocs(stldocDefinitionId, PreviewResults, 0, filterTable, resultTable, Util.NULL_TABLE, 1); // scan result table for individual errors on event rows for(int row = 1; row <= resultTable.getNumRows(); row++) { int status = resultTable.getInt("last_process_status", row); if(status < 1) { long eventNum = resultTable.getInt64("event_num", row); String msg = resultTable.getString("last_process_message", row); OConsole.print(String.format("Transaction Event [%d] failed to be previewed: [%s]\n", eventNum, msg)); } } // view preview results - gendata. PreviewResults.viewTable(); } catch(OException e) { OConsole.print("SimplePlugin failed to run Settlement Desktop definition: " + e.getMessage()); } } }

### `processDocToStatus`

```java
public static int processDocToStatus(int document_num) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `processDocToStatus`

```java
public static int processDocToStatus(int document_num, int next_doc_status) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `processDocToStatus`

```java
public static int processDocToStatus(int document_num, int next_doc_status, com.olf.openjvs.Table ProcessResults) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `processDocToStatus`

```java
public static int processDocToStatus(int document_num, int next_doc_status, com.olf.openjvs.Table ProcessResults, int override_stp_pending) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `processDocToStatus`

```java
public static int processDocToStatus(int document_num, int next_doc_status, com.olf.openjvs.Table ProcessResults, int override_stp_pending, STLDOC_OVERRIDE_TPM_CONTROL override_tpm_control) throws com.olf.openjvs.OException
```

Processes a Settlement Desktop document to a new status. An exception will be thrown if any error occurs during processing of the document. If the document's Settlement Desktop definition does not have a TPM definition configured, then the status must be configured as a valid "Next Status" for the document's current status, in the Settlement Desktop's Status Workflow window. Otherwise, the document will be set to the specified status and a new TPM workflow will be launched to control the document. If the document is already under control of a running TPM worklfow, this function will fail, unless the "override_tpm_control" parameter is specified.Then this function will set the new status. In this case, the new status must have the "Manual Override" flag configured in the Settlement Desktop Document Status window. ASSOCIATED_GUI_PROCESS: Settlement Desktop. Documents can be processed to a new status by selecting documents to process, selecting the move-to status, and clicking on the Process button. MINIMUM_SYSTEM_VERSION: V12 SECURITY: 44308 is required. 44327 is also required if function is overriding TPM control, and 54005 is required if aborting a tpm workflow.

**Parameters**
- document_num - Settlement Desktop document number.
- next_doc_status - The Settlement Desktop status to process the document to. If not provided, or set to -1, the default next status will be used.
- ProcessResults - If provided, this table will hold the event data created during the processing. This is the data seen in the Settlement Desktop window, Create and Manage Tab.
- override_stp_pending - If set to 1(TRUE), the STP Status will not be checked before processing. Only for use in the STP Generation script. This function forces the STP Status on the document from Pending to Passed.
- override_tpm_control - Used for manually overriding the status of a document under control of a running TPM workflow. Choices are: STLDOC_OVERRIDE_TPM_CONTROL_NONE - default setting. Does not override TPM control. STLDOC_OVERRIDE_TPM_CONTROL_NOABORT - override TPM control without aborting TPM workflow. STLDOC_OVERRIDE_TPM_CONTROL_ABORT - override TPM control and abort TPM workflow, if any. Will not override status if abort fails or user doesn't have permission to abort a running TPM workflow (security privilege 54005).

**Returns:** OLF_RETURN_SUCCEED on success, throws OException on failure.

**Throws**
- com.olf.openjvs.OException - OException will be thrown if any parameters are invalid, or if an error occurs during document processing.

**AvsFunction:** SCRIPT_STLDOC_ProcessDocToStatus

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num = 25999; int next_status = Ref.getValue(SHM_USR_TABLES_ENUM.STLDOC_DOCUMENT_STATUS_TABLE, "Generated"); try(Table results = Table.tableNew("")) { // Manually Override a TPM-controlled document and set doc status to "Generated". Abort the TPM workflow. StlDoc.processDocToStatus(document_num, next_status, results, 0, STLDOC_OVERRIDE_TPM_CONTROL.STLDOC_OVERRIDE_TPM_CONTROL_ABORT); results.viewTable(); } catch (OException e) { OConsole.oprint("StlDoc.processDocToStatus Failed:\n" + e.getMessage() + "\n"); } } }

### `outputDocs`

```java
public static com.olf.openjvs.Table outputDocs(com.olf.openjvs.Table DocList) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `outputDocs`

```java
public static com.olf.openjvs.Table outputDocs(com.olf.openjvs.Table DocList, int Preview) throws com.olf.openjvs.OException
```

This function will generate output for Back Office Documents specified in the table DocList. The DocList table is mandatory. This table must have a column named "document_num". It may optionally also contain a column named "template_output_seqnum". This coumn specifies exactly which output form to use for each document. This number refers to the sequence number of output forms on the document's template. For example, the 3rd output form down would be indicated by number 3. ASSOCIATED_GUI_PROCESS: Settlement Desktop, Create and Manage tab, Output button. Settlement Desktop, Output Management tab, Output button. MINIMUM_SYSTEM_VERSION: V12 SECURITY: Security Privilege 44309 is required

**Parameters**
- DocList - List of document numbers. This table must have a column named "document_num". It may optionally also contain a column named "template_output_seqnum". This coumn specifies exactly which output form to use for each document. This number refers to the sequence number of output forms on the document's template. For example, the 3rd output form down would be indicated by number 3.
- Preview - A flag to either Preview or Generate the document. If TRUE, this function generates previews of output (output is sent to windows instead of files).

**Returns:** On success the function returns a table containing the loaded output data. On Failure, the function may return NULL if user doesn?t have security, input table is missing or does not contain document_num column. Otherwise it will return a table with no rows.

**Throws**
- com.olf.openjvs.OException - Throws Oexception if any database errors occur.

**AvsFunction:** STLDOC_OutputDocs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int Preview = 0; try (Table doc_table = Table.tableNew()) { // Create a list of documents to output doc_table.addCol("document_num", COL_TYPE_ENUM.COL_INT); doc_table.addRow(); doc_table.setInt("document_num", 1, 24664); doc_table.addRow(); doc_table.setInt("document_num", 2, 24667); // Optional - Output the documents with specified outputs doc_table.addCol("template_output_seqnum", COL_TYPE_ENUM.COL_INT); doc_table.setInt("template_output_seqnum", 1, 1); // first output form on doc template doc_table.setInt("template_output_seqnum", 2, 2); // 2nd output form on doc template // Output the documents try(Table output_table = StlDoc.outputDocs(doc_table, Preview)) { output_table.viewTable(); // check if any outputs failed int row; for(row = 1; row <= output_table.getNumRows(); row++) { int send_status = output_table.getInt("send_status", row); if(send_status != 1) // not "sent" { int document_num = output_table.getInt("document_num", row); OConsole.oprint(String.format("Document [%d] failed to create output\n", document_num)); } } } } catch(Exception e) { OConsole.oprint("StlDoc.outputDocs Failed:\n" + e.getMessage() + "\n"); } } }

### `outputDocs`

```java
public static com.olf.openjvs.Table outputDocs(com.olf.openjvs.Table DocList, int Preview, int SweeperMode) throws com.olf.openjvs.OException
```

This function will generate output for Back Office Documents specified in the table DocList. The DocList table is mandatory. This table must have a column named "document_num". It may optionally also contain a column named "template_output_seqnum". This coumn specifies exactly which output form to use for each document. This number refers to the sequence number of output forms on the document's template. For example, the 3rd output form down would be indicated by number 3. ASSOCIATED_GUI_PROCESS: Settlement Desktop, Create and Manage tab, Output button. Settlement Desktop, Output Management tab, Output button. MINIMUM_SYSTEM_VERSION: V14 SECURITY: Security Privilege 44309 is required

**Parameters**
- DocList - List of document numbers. This table must have a column named "document_num". It may optionally also contain a column named "template_output_seqnum". This coumn specifies exactly which output form to use for each document. This number refers to the sequence number of output forms on the document's template. For example, the 3rd output form down would be indicated by number 3.
- Preview - A flag to either Preview or Generate the document. If TRUE, this function generates previews of output (output is sent to windows instead of files).
- SweeperMode - Set to 1 if need to re-run failed entries in the log

**Returns:** On success the function returns a table containing the loaded output data. On Failure, the function may return NULL if user doesn?t have security, input table is missing or does not contain document_num column. Otherwise it will return a table with no rows.

**Throws**
- com.olf.openjvs.OException - Throws Oexception if any database errors occur.

**AvsFunction:** STLDOC_OutputDocs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int Preview = 0; try (Table doc_table = Table.tableNew()) { // Create a list of documents to output doc_table.addCol("document_num", COL_TYPE_ENUM.COL_INT); doc_table.addRow(); doc_table.setInt("document_num", 1, 24664); doc_table.addRow(); doc_table.setInt("document_num", 2, 24667); // Optional - Output the documents with specified outputs doc_table.addCol("template_output_seqnum", COL_TYPE_ENUM.COL_INT); doc_table.setInt("template_output_seqnum", 1, 1); // first output form on doc template doc_table.setInt("template_output_seqnum", 2, 2); // 2nd output form on doc template // Output the documents try(Table output_table = StlDoc.outputDocs(doc_table, Preview)) { output_table.viewTable(); // check if any outputs failed int row; for(row = 1; row <= output_table.getNumRows(); row++) { int send_status = output_table.getInt("send_status", row); if(send_status != 1) // not "sent" { int document_num = output_table.getInt("document_num", row); OConsole.oprint(String.format("Document [%d] failed to create output\n", document_num)); } } } } catch(Exception e) { OConsole.oprint("StlDoc.outputDocs Failed:\n" + e.getMessage() + "\n"); } } }

### `saveUpdatedGenData`

```java
public static int saveUpdatedGenData(com.olf.openjvs.Table table, int document_num) throws com.olf.openjvs.OException
```

This function allows the user to save updated Generation data (produced by the Generation Script). When using this function, the existing Generation data should always be retrieved (using the getUserDataTable function) and then the data can be modified. The document will be versioned when this function is called. This function should be used with great care because valid Generation data is required to output a document. MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security privilege 44321 (ACCESS_STLDOC_AVS_SAVE_UPDATED_GEN_DATA) is required.

**Parameters**
- table - Table of generation data.
- document_num - The document that the data is attached to.

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException due to missing security privilege, database error, or invalid parameters.

**AvsFunction:** STLDOC_SaveUpdatedGenData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int row; Table table; // Get the existing generation data try (Table table = StlDoc.getUserDataTable(42943, 0, STLDOC_USERDATA_TYPE.STLDOC_USERDATA_GENDATA.toInt()) { // Modify the data as needed row = table.addRow(); table.setString("col_name", row, "New Data Row"); table.setInt("col_type", row, 1); table.setString("col_data", row, "Sample data for new data row"); // Save the updated table StlDoc.saveUpdatedGenData(table, 42943); }catch(Exception e) { OConsole.oprint("StlDoc.saveUpdatedGenData Failed:\n" + e.getMessage() + "\n"); } } }

### `saveUserDataTable`

```java
public static int saveUserDataTable(com.olf.openjvs.Table table, int document_num, int data_type) throws com.olf.openjvs.OException
```

This function saves a user data table to the stldoc_user_data table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table of data to save.
- document_num - The document number associated with the table of data.
- data_type - The type of user data to save.

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException due to missing security privilege, database error, or invalid parameters.

**AvsFunction:** STLDOC_SaveUserDataTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num, retVal; document_num = 20144; try (Table table = Table.tableNew()) { table.addCol("event_num", COL_TYPE_ENUM.COL_INT); table.addCol("chinateaprice", COL_TYPE_ENUM.COL_INT); table.addRow(); table.setInt("event_num", 1, 20003); table.setInt("chinateaprice", 1, 156); retVal = StlDoc.saveUserDataTable(table, document_num, 20001); }catch (Exception e) { OConsole.oprint("StlDoc.saveUserDataTable Failed:\n" + e.getMessage() + "\n"); } } }

### `saveUserDataTable`

```java
public static int saveUserDataTable(com.olf.openjvs.Table table, int document_num, int data_type, int doc_version) throws com.olf.openjvs.OException
```

This function saves a user data table to the stldoc_user_data table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table of data to save.
- document_num - The document number associated with the table of data.
- data_type - The type of user data to save.
- doc_version - Optional. If present, the data is attached to the specified document version. If not present, the current version is used.

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException due to missing security privilege, database error, or invalid parameters.

**AvsFunction:** STLDOC_SaveUserDataTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num, retVal; document_num = 20144; try (Table table = Table.tableNew()){ table.addCol("event_num", COL_TYPE_ENUM.COL_INT); table.addCol("chinateaprice", COL_TYPE_ENUM.COL_INT); table.addRow(); table.setInt("event_num", 1, 20003); table.setInt("chinateaprice", 1, 156); retVal = StlDoc.saveUserDataTable(table, document_num, 20001, 0); }catch (Exception e) { OConsole.oprint("StlDoc.saveUserDataTable Failed:\n" + e.getMessage() + "\n"); } } }

### `getUserDataTable`

```java
public static com.olf.openjvs.Table getUserDataTable(int document_num, int userdata_version, int data_type) throws com.olf.openjvs.OException
```

This function allows the user to retrieve a table of data that has been attached to a document. It is intended to be used by the Output Script to retrieve data saved by the Generation Script. It can also be used to retrieve data saved by the Settlement Desktop automatically. There is a list of User Data Types that is maintained in the GUI (Setup/User Data Types) and defines the various classifications of data that can be saved on a single document. MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security privilege 44306 (ACCESS_STLDOC_AVS_GET_USERDATA) is required.

**Parameters**
- document_num - The document that the data is attached to.
- userdata_version - Each time the data is saved to a document, it is given a unique sequential identifier. If this argument is set to 0, the latest data is retrieved. If not, the specified version is retrieved.
- data_type - The type from the stldoc_userdata_type table (maintained by the GUI)

**Returns:** return user data table associated with the document and version

**Throws**
- com.olf.openjvs.OException - OException on any failure

**AvsFunction:** STLDOC_GetUserDataTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int doc_num = 20055; int userdata_ver = 0; try (Table table = StlDoc.getUserDataTable(doc_num, userdata_ver, STLDOC_USERDATA_TYPE.STLDOC_USERDATA_GENDATA.toInt())) { table.viewTable(); }catch (Exception e) { OConsole.oprint("StlDoc.getUserDataTable Failed:\n" + e.getMessage() + "\n"); } } }

### `getGenDataTable`

```java
public static com.olf.openjvs.Table getGenDataTable(int document_num, int userdata_version) throws com.olf.openjvs.OException
```

This function allows the user to retrieve gen data table that has been attached to a document. It is intended to be used by the Output Script to retrieve gen data saved by the Generation Script. MINIMUM_SYSTEM_VERSION: V23 SECURITY: Security privilege 44306 (ACCESS_STLDOC_AVS_GET_USERDATA) is required.

**Parameters**
- document_num - The document that the data is attached to.
- userdata_version - Each time the data is saved to a document, it is given a unique sequential identifier ( userdata_version column in stldoc_user_data table). If this argument is set to 0, the latest data is retrieved. If its is positive, the specified version is retrieved. Data can also be retrieved by the document version. if negative, this parameter is the document version.

**Returns:** return gendata table associated with the document and version

**Throws**
- com.olf.openjvs.OException - OException on any failure

**AvsFunction:** STLDOC_GetGenDataTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int doc_num = 20055; int userdata_ver = 0; try (Table table = StlDoc.getGenDataTable(doc_num, userdata_ver)) { table.viewTable(); }catch (Exception e) { OConsole.oprint("StlDoc.getGenDataTable Failed:\n" + e.getMessage() + "\n"); } } }

### `getAnnotation`

```java
@Deprecated public static java.lang.String getAnnotation(int document_num, int event_num) throws com.olf.openjvs.OException
```

Deprecated.

**Throws**
- com.olf.openjvs.OException

### `getAnnotation`

```java
@Deprecated public static java.lang.String getAnnotation(int document_num, int event_num, int doc_version) throws com.olf.openjvs.OException
```

Deprecated.

**Throws**
- com.olf.openjvs.OException

### `saveAnnotation`

```java
@Deprecated public static int saveAnnotation(java.lang.String annotate_text, int document_num, int doc_version, int event_num) throws com.olf.openjvs.OException
```

Deprecated.

**Parameters**
- annotate_text -
- document_num -
- doc_version -
- event_num - Optional. If provided, the annotation will be attached to this specific event on the document. If not provided, it is attached to the document itself.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** STLDOC_SaveAnnotationDeprecated

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = StlDoc.saveAnnotation("Test the annotation function", 20155); } }

### `saveInfoValue`

```java
public static int saveInfoValue(int document_num, java.lang.String type_name, java.lang.String value) throws com.olf.openjvs.OException
```

Dynamic data fields called Info Fields can be created for the Settlements Desktop by the user. These fields can contain a variety of data. Normally this data is maintained by the GUI, however the individual data values can also be set using this function. To use this function, the document number and type name (from the stldoc_info_types table) must be supplied. The value supplied will be checked according to the data type of the info field. For example if the data type is Personnel List, then only valid values from that list will be accepted. If a value needs to be removed from the database, supply an empty string and any existing row will be removed from the database. Toolkit function has been added to versions 70R6+ MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security privilege 44317 (ACCESS_STLDOC_AVS_SAVE_INFO_VALUE) is required.

**Parameters**
- document_num - The document to add the data to.
- type_name - The info type (from the stldoc_info_types table). All datatypes are supported except "Files"
- value - The data value to save.

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException due to missing security privilege, database error, or invalid parameters.

**AvsFunction:** STLDOC_SaveInfoValue

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { try { // set the info field to the desired value StlDoc.saveInfoValue(43477, "Ext Doc ID 2", "Test"); // remove the info field StlDoc.saveInfoValue(43478, "Ext Doc ID 2", ""); }catch (Exception e) { OConsole.oprint("StlDoc.saveInfoValue Failed:\n" + e.getMessage() + "\n"); } } }

### `saveFileInfoValueTable`

```java
public static int saveFileInfoValueTable(int document_num, java.lang.String type_name, com.olf.openjvs.Table values) throws com.olf.openjvs.OException
```

To use this function, the document number and type name (from the stldoc_info_types table) must be supplied. The type name must have datatype "Files". The input table can be created with the method StlDoc.createFileInfoValueTable(). The user must add a row to this table for each file, and fill in the following columns: "file_object_name", COL_STRING, - File name. "file_object_link_type", COL_INT - link type: contains integer belonging to enum FILE_OBJECT_LINK_TYPE. If creating a file link, use FILE_OBJECT_LINK_TYPE_FILE. If importing file, FILE_OBJECT_LINK_TYPE_BLOB. If creating url link, use FILE_OBJECT_LINK_TYPE_URL. "file_object_reference", COL_STR - user-defined string. "file_object_type", "COL_INT - member of user defined picklist File Type. "file_object_comment", COL_CLOB, - user-defined string Upon return, the following columns will be filled in: "node_id", COL_INT, - node id of file link. ASSOCIATED_GUI_PROCESS: Info fields of type "Files" can be viewed and edited in the Settlement Desktop by clicking in the column with the Info Field Type name, on the desired row. SECURITY: Security privilege 44317 (ACCESS_STLDOC_AVS_SAVE_INFO_VALUE) is required.

**Parameters**
- document_num - The document to add the data to.
- type_name - The info type (from the stldoc_info_types table). Must be of type "Files"
- values - Table of files to save.

**Returns:** Returns OLF_RETURN_SUCCEED on success, or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException, if function returns failure.

**AvsFunction:** STLDOC_SaveFileInfoValueTable

**Example:** package com.customer.test1; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { try { // create empty table to fill with files. Table t = StlDoc.createFileInfoValueTable(); int row; // add file link row = t.addRow(); t.setString("file_object_name", row, "b:\\sqlnet.log"); t.setInt ("file_object_link_type", row, FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE.toInt()); // file link t.setString("file_object_reference", row, "Doc Reference 1"); t.setInt ("file_object_type", row, 0); // no file type - entries are defined in static table "File Type" t.setString("file_object_comment", row, "database log"); // import file row = t.addRow(); t.setString("file_object_name", row, "b:\\WORK IN PROGRESS.xlsx"); t.setInt ("file_object_link_type", row, FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_BLOB.toInt()); // import file t.setString("file_object_reference", row, "Doc Import 1"); t.setInt ("file_object_type", row, 20001); // entries are defined in static table "File Type" t.setString("file_object_comment", row, "List of projects"); // add url link row = t.addRow(); t.setString("file_object_name", row, "www.nyt.com"); t.setInt ("file_object_link_type", row, FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL.toInt()); // url link t.setString("file_object_reference", row, "Web Site 1"); t.setInt ("file_object_type", row, 20002); // entries are defined in static table "File Type" t.setString("file_object_comment", row, "News web site"); // save to info field // save to info field StlDoc.saveFileInfoValueTable(25732, "DocFileName", t); // retrieve values and confirm changes Table t3 = StlDoc.getFileInfoValueTable(25732, "DocFileName"); t3.viewTable(); } catch (OException e) { OConsole.oprint("OException; SimplePlugin Failed:\n" + e.getMessage() + "\n"); } } }

### `getFileInfoValueTable`

```java
public static com.olf.openjvs.Table getFileInfoValueTable(int document_num, java.lang.String type_name) throws com.olf.openjvs.OException
```

To use this function, the document number and type name (from the stldoc_info_types table) must be supplied. This function returns a table containing the files linked to the info field. The table contains the following columns: "file_object_name", COL_STRING, - File name. "file_object_link_type", COL_INT - link type: contains integer belonging to enum FILE_OBJECT_LINK_TYPE. If creating a file link, use FILE_OBJECT_LINK_TYPE_FILE. If importing file, FILE_OBJECT_LINK_TYPE_BLOB. If creating url link, use FILE_OBJECT_LINK_TYPE_URL. "file_object_reference", COL_STR - user-defined string. "file_object_type", "COL_INT - member of user defined picklist File Type. "file_object_comment", COL_CLOB, - user-defined string "node_name", COL_STRING- node name of file link. "dir_node_path", COL_STRING, - parent directory name of file reference. "node_id", COL_INT, - node id of file link. ASSOCIATED_GUI_PROCESS: Info fields of type "Files" can be viewed and edited in the Settlement Desktop by clicking in the column with the Info Field Type name, on the desired row. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- document_num - The document to retrieve the data from.
- type_name - The info type (from the stldoc_info_types table). Must be of type "Files"

**Returns:** Table on success. NULL on failure.

**Throws**
- com.olf.openjvs.OException - OException, if function returns failure.

**AvsFunction:** STLDOC_GetFileInfoValueTable

**Example:** package com.customer.test1; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { try { // create empty table to fill with files. Table t = StlDoc.createFileInfoValueTable(); int row; // add file link row = t.addRow(); t.setString("file_object_name", row, "b:\\sqlnet.log"); t.setInt ("file_object_link_type", row, FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE.toInt()); // file link t.setString("file_object_reference", row, "Doc Reference 1"); t.setInt ("file_object_type", row, 0); // no file type - entries are defined in static table "File Type" t.setString("file_object_comment", row, "database log"); // import file row = t.addRow(); t.setString("file_object_name", row, "b:\\WORK IN PROGRESS.xlsx"); t.setInt ("file_object_link_type", row, FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_BLOB.toInt()); // import file t.setString("file_object_reference", row, "Doc Import 1"); t.setInt ("file_object_type", row, 20001); // entries are defined in static table "File Type" t.setString("file_object_comment", row, "List of projects"); // add url link row = t.addRow(); t.setString("file_object_name", row, "www.nyt.com"); t.setInt ("file_object_link_type", row, FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL.toInt()); // url link t.setString("file_object_reference", row, "Web Site 1"); t.setInt ("file_object_type", row, 20002); // entries are defined in static table "File Type" t.setString("file_object_comment", row, "News web site"); // save to info field // save to info field StlDoc.saveFileInfoValueTable(25732, "DocFileName", t); // retrieve values and confirm changes Table t3 = StlDoc.getFileInfoValueTable(25732, "DocFileName"); t3.viewTable(); } catch (OException e) { OConsole.oprint("OException; SimplePlugin Failed:\n" + e.getMessage() + "\n"); } } }

### `reformatGenDataForXML`

```java
public static com.olf.openjvs.Table reformatGenDataForXML(com.olf.openjvs.Table GenData) throws com.olf.openjvs.OException
```

This is a Settlements Desktop support function that takes a table containing the Generation Data and restructures it into a format suitable for output to XML. It is intended to be used in an Output Script. The Generation Data is in a specific format. There is a name and either a value or table of values. The reformatted table contains a single column of type Table. There will always contains one row and possibly two. The first row will contains the Main Table, which consists of all of the non-table values from the Generation Data. This is a single row of values with multiple named columns - essentially a pivot table. The second row in the reformatted table will contain any tables from the Generation Data. This is called the Subreport Table. Designed to be run from an Output Script within the Settlements Desktop Module. Toolkit function has been added to versions 70R6+ MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security privilege 44318 (ACCESS_STLDOC_AVS_REFORMAT_GENDATA_FOR_XML) is required.

**Parameters**
- GenData - A table containing the Generation Data.

**Returns:** formatted generation data table if success, otherwise return the original generation data table

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** STLDOC_ReformatGenDataForXML

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { String xml_output_str = null; Table SourceData, GenData, FormattedData, XMLData, argt; // get the gen data argt = context.getArgumentsTable(); SourceData = argt.getTable("process_data", 1); GenData = SourceData.getTable("user_data", 1); // reformat the data FormattedData = StlDoc.reformatGenDataForXML(GenData); // put the formatted data in a new table (required to convert to XML) XMLData = Table.tableNew("XML Output"); XMLData.addCol("Data", COL_TYPE_ENUM.COL_TABLE); XMLData.addRow(); XMLData.setTable(1, 1, FormattedData); // convert it to XML xml_output_str = XMLData.tableToXMLString(); if (Str.isEmpty(xml_output_str) != 0){ OConsole.oprint("\n***OpenJvs ERROR: The XML String is empty.***"); } else if (Str.isNull(xml_output_str) != 0){ OConsole.oprint("\n***OpenJvs ERROR: The XML String is null.***"); } // output to XML file if (Str.printToFile("test.xml", xml_output_str) != 1){ OConsole.oprint("\n***OpenJvs ERROR: Unable to output to XML format.***"); } // clean up XMLData.destroy(); } }

### `deleteDocType`

```java
public static int deleteDocType(int doc_type) throws com.olf.openjvs.OException
```

This function deletes the specified Settlement Desktop document type from the database. It is intended to be used to clean up testing data. System-defined document types cannot be deleted (system_defined = 1). Also, if any documents exist (in stldoc_header) with this document type, it cannot be removed. Any definitions with this document type will be set to unauthorized, and the workflow entries for this document type will also be removed. MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security privilege 44301 (ACCESS_STLDOC_AVS_DELETE_DOCTYPE) is required.

**Parameters**
- doc_type - The ID of the document type to be deleted.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** STLDOC_DeleteDocType

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentTypeId = 20001; try { // Delete the specified document type StlDoc.deleteDocType(documentTypeId); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.deleteDocType Failed:\n" + oex.getMessage() + "\n"); } } }

### `deleteDefinition`

```java
public static int deleteDefinition(int stldoc_def_id) throws com.olf.openjvs.OException
```

This function deletes the specified Settlement Desktop Definition from the database. It is intended to be used to clean up testing data. If any documents exist (in stldoc_header) that use this Definition, it cannot be removed. MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security privilege 44302 (ACCESS_STLDOC_AVS_DELETE_DEFINITION) is required.

**Parameters**
- stldoc_def_id - The ID of the definition to be deleted

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** STLDOC_DeleteDefinition

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int definitionId = 20001; try { // Delete the specified definition StlDoc.deleteDefinition(definitionId); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.deleteDefinition Failed:\n" + oex.getMessage() + "\n"); } } }

### `deleteTemplate`

```java
public static int deleteTemplate(int stldoc_template_id) throws com.olf.openjvs.OException
```

This function deletes the specified Settlement Desktop Template from the database. It is intended to be used to clean up testing data. If any documents exist (in stldoc_header) using this Template, it cannot be removed. References to this Template are removed from all Definitions. MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security privilege 44303 (ACCESS_STLDOC_AVS_DELETE_TEMPLATE) is required to delete a template.

**Parameters**
- stldoc_template_id - The ID of the template to be deleted

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** STLDOC_DeleteTemplate

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int templateId = 20001; try { // Delete the specified template StlDoc.deleteTemplate(templateId); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.deleteTemplate Failed:\n" + oex.getMessage() + "\n"); } } }

### `deleteOutputForm`

```java
public static int deleteOutputForm(int output_form_id) throws com.olf.openjvs.OException
```

This function may be used to delete the specified Settlement Desktop Output Form from the database. It is intended to be used to clean up testing data. If any templates reference this Output Form, it cannot be removed. The Toolkit function has been added to versions 70R6+ MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Securiity privilege 44310 (ACCESS_STLDOC_AVS_DELETE_OUTFORM) is required to delete the output form.

**Parameters**
- output_form_id - The ID of the output form to be deleted.

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** STLDOC_DeleteOutputForm

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int outputFormId = 20001; try { // Delete the specified output form StlDoc.deleteOutputForm(outputFormId); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.deleteOutputForm Failed:\n" + oex.getMessage() + "\n"); } } }

### `addGenDataItem`

```java
public static int addGenDataItem(com.olf.openjvs.Table GenData, int GenRow, com.olf.openjvs.Table SrcData, java.lang.String SrcCol, int SrcRow) throws com.olf.openjvs.OException
```

When a Back Office Document Processing Template is set up, a Standard Generation Data set can be specified. If it is, then the selected standard data set is automatically created as the Generation data for the document. The Generation data from the standard set is similar to the existing Generation data format, except that it contains extended columns that hold exact column types. These extended columns allow the passing of data by its real type (double, int, date, etc.) instead of by string only. If customization is required on the standard data set, a Custom Generation Script can be used to make changes to the data. This function is used to add items to the Generation data in the extended format. It should be used in place of OutboundDoc.setField() when working with Standard Generation Data. If a COL_TYPE_ENUM.COL_TABLE column is found, it will be split into single-column lists in the Generation Data, and will be reassembled correctly at output time. If the column in the SrcData table is formatted as a reference column (SetColFormatAsRef), the data that will be stored is the corresponding string value for the reference. Please note that at the current time, Crystal Reports is the only output type that will take advantage of the extended data types. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- GenData - The table of generation data. This is the argt table in the Custom Generation Script.
- GenRow - The row in the GenData table which will contain the new data. If this is 0 a new row will be appended to the table.
- SrcData - A table that contains the data that will be added to the GenData table.
- SrcCol - The column in the SrcData that contains the data to be added.
- SrcRow - The row in SrcData that contains the data to be added.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** STLDOC_AddGenDataItem

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table table, argt; argt = context.getArgumentsTable(); // Create a table of data to be added to the Generation Data table = Table.tableNew("Supplemental Data"); table.addCol("SampleValue", COL_TYPE_ENUM.COL_DOUBLE); table.addCol("AdditionalText", COL_TYPE_ENUM.COL_STRING); table.addRow(); table.setDouble("SampleValue", 1, 3.45); table.setString("AdditionalText", 1, "Testing supplemental data"); // Add the new data to the Generation Data StlDoc.addGenDataItem(argt, 0, table, "SampleValue", 1); StlDoc.addGenDataItem(argt, 0, table, "AdditionalText", 1); // Clean up table.destroy(); } }

### `appendGenDataTable`

```java
public static int appendGenDataTable(com.olf.openjvs.Table GenData, com.olf.openjvs.Table SrcData) throws com.olf.openjvs.OException
```

When a Back Office Document Processing Template is set up, a Standard Generation Data set can be specified. If it is, then the selected standard data set is automatically created as the Generation data for the document. The Generation data from the standard set is similar to the existing Generation data format, except that it contains extended columns that hold exact column types. These extended columns allow the passing of data by its real type (double, int, date, etc.) instead of by string only. If customization is required on the standard data set, a Custom Generation Script can be used to make changes to the data. This function can be used to add a table of values to the Generation data in the extended format. It should be used in place of OutboundDoc.setField() when working with Standard Generation Data. The SrcData table can have as many columns as necessary, and of any type or format. But it should have only one row. If it has more, any data values after the first row will be ignored. If a COL_TYPE_ENUM.COL_TABLE column is found, it will be split into single-column lists in the Generation Data, and will be reassembled correctly at output time. If the column in the SrcData table is formatted as a reference column (SetColFormatAsRef), the data that will be stored is the corresponding string value for the reference. Please note that at the current time, Crystal Reports is the only output type that will take advantage of the extended data types. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- GenData - The table of generation data. This is the argt table in the Custom Generation Script.
- SrcData - A table that contains the data that will be added to the GenData table.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** STLDOC_AppendGenDataTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table table, argt; argt = context.getArgumentsTable(); // Create a table of data to be added to the Generation Data table = Table.tableNew("Supplemental Data"); table.addCol("SampleValue", COL_TYPE_ENUM.COL_DOUBLE); table.addCol("AdditionalText", COL_TYPE_ENUM.COL_STRING); table.addRow(); table.setDouble("SampleValue", 1, 3.45); table.setString("AdditionalText", 1, "Testing supplemental data"); // Add the new data to the Generation Data StlDoc.appendGenDataTable(argt, table); // Clean up table.destroy(); } }

### `createCashTransaction`

```java
public static int createCashTransaction(com.olf.openjvs.Table ptCashEvents) throws com.olf.openjvs.OException
```

Given a table with one row of deal data, this function will generate a cash transaction. Certain document processing might determine tax values and might want to record this as cash transactions. This function allows for this condition. Run as a Generation Script in the Settlement Desktop. ASSOCIATED_GUI_PROCESS: Settlement Desktop->Output MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ptCashEvents - This is a single row table containing a row of data to book the cash transaction.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** STLDOC_CreateCashTransaction

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int RowNum; Table ptEvent, ptCashEvents, argt; argt = context.getArgumentsTable(); OConsole.oprint("\n\n\nSTART Cash Transaction Generation Script ....................\n\n\n"); argt.clearGroupBy(); argt.addGroupBy("col_name"); argt.groupBy(); RowNum = argt.findString("col_name", "*SourceEventData", SEARCH_ENUM.FIRST_IN_GROUP); // Sanity check if (RowNum <= 0){ OConsole.oprint("\nERROR: Cannot Find *SourceData column in argt. #1010\n"); Util.exitFail(); } ptEvent = argt.getTable("doc_table", RowNum); ptCashEvents = GenerateCashTransaction(ptEvent); //ptEvent.select(ptCashEvents, "*", "tran_num EQ 0"); //ptEvent.setInt("deal_tracking_num", ptEvent.getNumRows(), -1); StlDoc.createCashTransaction(ptCashEvents); ptCashEvents.destroy(); OConsole.oprint("\n\n\nFINISH Cash Transaction Generation Script ....................\n\n\n"); } Table GenerateCashTransaction(Table ptEventv) throws OException{ Table table, ptEvent = Util.NULL_TABLE; int unit, ins_num, payment_type, internal_bunit, internal_lentity, portfolio_id, external_bunit, external_lentity, external_portfolio, payment_date, currency, tran_type, toolset; double amount; String reference; table = ptEventv.cloneTable(); ptEventv.copyRowAdd(1, table); unit = ptEventv.getInt("settle_unit", 1); ins_num = ptEventv.getInt("ins_num", 1); payment_type = 78; //ptEvent.getInt("cflow_type", 1); internal_bunit = ptEventv.getInt("internal_bunit", 1); internal_lentity = ptEventv.getInt("internal_lentity", 1); portfolio_id = ptEventv.getInt("portfolio_id", 1); external_bunit = ptEventv.getInt("external_bunit", 1); external_lentity = ptEventv.getInt("external_lentity", 1); //external_portfolio = ptEventv.getInt("external_portfolio", 1); payment_date = ptEventv.getDate("tran_settle_date", 1); currency = ptEventv.getInt("settle_ccy", 1); amount = ptEventv.getDouble("saved_settle_amount", 1); reference = ptEventv.getString("tran_reference", 1); tran_type = 20; //ptEvent.getInt("tran_type", 1); toolset = 10; table.setInt("settle_unit", 1, 0); table.setInt("ins_num", 1, ins_num); table.setInt("cflow_type", 1, payment_type); table.setInt("internal_bunit", 1, internal_bunit); table.setInt("internal_lentity", 1, internal_lentity); table.setInt("portfolio_id", 1,portfolio_id); table.setInt("external_bunit", 1, external_bunit); table.setInt("external_lentity", 1, external_lentity); //table.setInt("external_portfolio", 1, external_portfolio); table.setInt("tran_settle_date", 1, payment_date); // FIRST IN GROUP table.setInt("settle_ccy", 1, currency); table.addCol("curr_settle_amount", COL_TYPE_ENUM.COL_DOUBLE); table.setDouble("curr_settle_amount", 1, amount); table.setString("tran_reference", 1, reference); table.setInt("tran_type", 1, tran_type); table.setInt("toolset", 1, toolset); table.setDateTimeByParts("pymt_due_date", 1, payment_date, 0); // col "tran_num" is filled in after insertion ... return table; } }

### `createAdjustedCashTransaction`

```java
public static int createAdjustedCashTransaction(com.olf.openjvs.Table ptCashEvents) throws com.olf.openjvs.OException
```

Given a table with one row of deal data, this function will generate a cash transaction using an adjusted amount (cur_settle_amount - prev_settle_amount). Run as a Generation Script in the Settlement Desktop. Certain document processing might determine adjustment between some value and the previous value and might want to record this as cash transactions. This function allows this. ASSOCIATED_GUI_PROCESS: This is the same as doing OpsMgr->settlement Desktop->Process Document MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ptCashEvents - This is the table containing a row of data to book the cash transaction.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** STLDOC_CreateAdjustedCashTransaction

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int RowNum; Table ptEvent, ptCashEvents, argt; argt = context.getArgumentsTable(); OConsole.oprint("\n\n\nSTART Cash Transaction Generation Script ....................\n\n\n"); argt.clearGroupBy(); argt.addGroupBy("col_name"); argt.groupBy(); RowNum = argt.findString("col_name", "*SourceEventData", SEARCH_ENUM.FIRST_IN_GROUP); // Sanity check if (RowNum <= 0){ OConsole.oprint("\nERROR: Cannot Find *SourceData column in argt. #1010\n"); Util.exitFail(); } ptEvent = argt.getTable("doc_table", RowNum); ptCashEvents = GenerateAdjustedCashTransaction(ptEvent); //ptEvent.select(ptCashEvents, "*", "tran_num EQ 0"); //ptEvent.setInt("deal_tracking_num", ptEvent.getNumRows(), -1); StlDoc.createAdjustedCashTransaction(ptCashEvents); ptCashEvents.destroy(); OConsole.oprint("\n\n\nFINISH Cash Transaction Generation Script ....................\n\n\n"); } Table GenerateAdjustedCashTransaction(Table ptEventv) throws OException{ Table table, ptEvent = Util.NULL_TABLE; int unit, ins_num, payment_type, internal_bunit, internal_lentity, portfolio_id, external_bunit, external_lentity, external_portfolio, payment_date, currency, tran_type, toolset; double amount; String reference; table = ptEvent.cloneTable(); ptEvent.copyRowAdd(1, table); unit = ptEvent.getInt("settle_unit", 1); ins_num = ptEvent.getInt("ins_num", 1); payment_type = 78; //ptEvent.getInt("cflow_type", 1); internal_bunit = ptEvent.getInt("internal_bunit", 1); internal_lentity = ptEvent.getInt("internal_lentity", 1); portfolio_id = ptEvent.getInt("portfolio_id", 1); external_bunit = ptEvent.getInt("external_bunit", 1); external_lentity = ptEvent.getInt("external_lentity", 1); //external_portfolio = ptEvent.getInt("external_portfolio", 1); payment_date = ptEvent.getInt("tran_settle_date", 1); currency = ptEvent.getInt("settle_ccy", 1); amount = ptEvent.getDouble("saved_settle_amount", 1); reference = ptEvent.getString("tran_reference", 1); tran_type = 20; //ptEvent.getInt("tran_type", 1); toolset = 10; table.setInt("unit", 1, 0); table.setInt("ins_num", 1, ins_num); table.setInt("cflow_type", 1, payment_type); table.setInt("internal_bunit", 1, internal_bunit); table.setInt("internal_lentity", 1, internal_lentity); table.setInt("portfolio_id", 1,portfolio_id); table.setInt("external_bunit", 1, external_bunit); table.setInt("external_lentity", 1, external_lentity); //table.setInt("external_portfolio", 1, external_portfolio); table.setInt("tran_settle_date", 1, payment_date); // FIRST IN GROUP table.setInt("settle_ccy", 1, currency); table.setDouble("saved_settle_amount", 1, amount); table.setString("tran_reference", 1, reference); table.setInt("tran_type", 1, tran_type); table.setInt("toolset", 1, toolset); table.setDateTimeByParts("pymt_due_date", 1, payment_date, 0); // col "tran_num" is filled in after insertion ... return table; } }

### `updateAmendedDealEvents`

```java
public static int updateAmendedDealEvents(com.olf.openjvs.Table ptEvents) throws com.olf.openjvs.OException
```

The OpenJVS function updateAmendedDealEvents takes a table of old event/new event pairs and updates the Settlements Desktop tables as needed to show that the new event replaces the old event on the document. This function sorts the table argument ptEvents on the first column. It is used during amendments to "copy forward" the document information, and is handled internally for Cash Settlement events. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ptEvents - a table with two integer columns. Each row contains an old event/new event pair. Col 1 contains the old event num, and col 2 contains the new event num.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** STLDOC_UpdateAmendedDealEvents

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table oldnew_eventpair_table; int retval; oldnew_eventpair_table = Table.tableNew ("oldnew_eventpair_table"); oldnew_eventpair_table.addCol("old_event_num", COL_TYPE_ENUM.COL_INT); oldnew_eventpair_table.addCol("new_event_num", COL_TYPE_ENUM.COL_INT); // Get events from somewhere.... retval = StlDoc.updateAmendedDealEvents(oldnew_eventpair_table); Util.exitTerminate(retval); } }

### `purgeHistory`

```java
public static int purgeHistory(com.olf.openjvs.ODateTime StartDate, com.olf.openjvs.ODateTime EndDate) throws com.olf.openjvs.OException
```

This method purges the history for documents. It deletes rows in the following tables: stldoc_header_hist (only versions with no details in stldoc_details), stldoc_header (only versions with no details in stldoc_details), stldoc_details_hist (only for versions with no details in stldoc_details), stldoc_info_h (only for versions with no details in stldoc_details), stldoc_user_data, stldoc_output_log, stldoc_output_log_hist MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security privilege 44323 (ACCESS_STLDOC_AVS_PURGE_HISTORY) is required to purge document data

**Parameters**
- StartDate - The start date of the range of documents to purge.
- EndDate - The end date of the range of documents to purge.

**Returns:** This method returns OLF_RETURN_SUCCEED on success or throws an OException on failure.

**Throws**
- com.olf.openjvs.OException - An OException is thrown if there is a failure or invalid arguments.

**AvsFunction:** STLDOC_PurgeHistory

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { ODateTime StartDate, EndDate; startDate = ODateTime.dtNew(); endDate = ODateTime.dtNew(); startDate.setDate(OCalendar.convertYYYYMMDDToJd("20050101")); endDate.setDate(OCalendar.convertYYYYMMDDToJd("20050630")); try { //purge document history StlDoc.purgeHistory(StartDate, EndDate); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeHistory Failed:\n" + oex.getMessage() + "\n"); } } }

### `purgeHistory`

```java
public static int purgeHistory(com.olf.openjvs.ODateTime StartDate, com.olf.openjvs.ODateTime EndDate, com.olf.openjvs.Table ptDocStatus) throws com.olf.openjvs.OException
```

This method purges the history for documents. It deletes rows in the following tables: stldoc_header_hist (only versions with no details in stldoc_details), stldoc_header (only versions with no details in stldoc_details), stldoc_details_hist (only for versions with no details in stldoc_details), stldoc_info_h (only for versions with no details in stldoc_details), stldoc_user_data, stldoc_output_log, stldoc_output_log_hist MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security privilege 44323 (ACCESS_STLDOC_AVS_PURGE_HISTORY) is required to purge document data

**Parameters**
- StartDate - The start date of the range of documents to purge.
- EndDate - The end date of the range of documents to purge.
- ptDocStatus - A table containing a single integer column and a document status in each row. These are the statuses to be purged.

**Returns:** This method returns OLF_RETURN_SUCCEED on success or throws an OException on failure.

**Throws**
- com.olf.openjvs.OException - An OException is thrown if there is a failure or invalid arguments.

**AvsFunction:** STLDOC_PurgeHistory

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { ODateTime StartDate, EndDate; Table ptDocStatus; startDate = ODateTime.dtNew(); endDate = ODateTime.dtNew(); startDate.setDate(OCalendar.convertYYYYMMDDToJd("20050101")); endDate.setDate(OCalendar.convertYYYYMMDDToJd("20050630")); ptDocStatus = Table.tableNew(); ptDocStatus.addCol("document_status", COL_TYPE_ENUM.COL_INT); ptDocStatus.addRow(); ptDocStatus.setInt(1, 1, 3); //Generated try { //purge document history StlDoc.purgeHistory(StartDate, EndDate, ptDocStatus); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeHistory Failed:\n" + oex.getMessage() + "\n"); } } }

### `purgeHistory`

```java
public static int purgeHistory(com.olf.openjvs.ODateTime StartDate, com.olf.openjvs.ODateTime EndDate, com.olf.openjvs.Table ptDocStatus, com.olf.openjvs.Table ptDocType) throws com.olf.openjvs.OException
```

This method purges the history for documents. It deletes rows in the following tables: stldoc_header_hist (only versions with no details in stldoc_details), stldoc_header (only versions with no details in stldoc_details), stldoc_details_hist (only for versions with no details in stldoc_details), stldoc_info_h (only for versions with no details in stldoc_details), stldoc_user_data, stldoc_output_log, stldoc_output_log_hist MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security privilege 44323 (ACCESS_STLDOC_AVS_PURGE_HISTORY) is required to purge document data

**Parameters**
- StartDate - The start date of the range of documents to purge.
- EndDate - The end date of the range of documents to purge.
- ptDocStatus - A table containing a single integer column and a document status in each row. These are the statuses to be purged.
- ptDocType - A table containing a single integer column and a document types in each row. These are the document types to be purged.

**Returns:** This method returns OLF_RETURN_SUCCEED on success or throws an OException on failure.

**Throws**
- com.olf.openjvs.OException - An OException is thrown if there is a failure or invalid arguments.

**AvsFunction:** STLDOC_PurgeHistory

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { ODateTime StartDate, EndDate; Table ptDocStatus, ptDocType; startDate = ODateTime.dtNew(); endDate = ODateTime.dtNew(); startDate.setDate(OCalendar.convertYYYYMMDDToJd("20050101")); endDate.setDate(OCalendar.convertYYYYMMDDToJd("20050630")); ptDocType = Table.tableNew(); ptDocType.addCol("document_type", COL_TYPE_ENUM.COL_INT); ptDocType.addRow(); ptDocType.setInt(1, 1, 1); // invoice ptDocStatus = Table.tableNew(); ptDocStatus.addCol("document_status", COL_TYPE_ENUM.COL_INT); ptDocStatus.addRow(); ptDocStatus.setInt(1, 1, 3); //Generated try { //purge document history StlDoc.purgeHistory(StartDate, EndDate, ptDocStatus, ptDocType); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeHistory Failed:\n" + oex.getMessage() + "\n"); } } }

### `purgeHistory`

```java
public static int purgeHistory(com.olf.openjvs.ODateTime StartDate, com.olf.openjvs.ODateTime EndDate, com.olf.openjvs.Table ptDocStatus, com.olf.openjvs.Table ptDocType, int iKeepMaxVersion) throws com.olf.openjvs.OException
```

This method purges the history for documents. It deletes rows in the following tables: stldoc_header_hist (only versions with no details in stldoc_details), stldoc_header (only versions with no details in stldoc_details), stldoc_details_hist (only for versions with no details in stldoc_details), stldoc_info_h (only for versions with no details in stldoc_details), stldoc_user_data, stldoc_output_log, stldoc_output_log_hist MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security privilege 44323 (ACCESS_STLDOC_AVS_PURGE_HISTORY) is required to purge document data

**Parameters**
- StartDate - The start date of the range of documents to purge.
- EndDate - The end date of the range of documents to purge.
- ptDocStatus - A table containing a single integer column and a document status in each row. These are the statuses to be purged.
- ptDocType - A table containing a single integer column and a document types in each row. These are the document types to be purged.
- iKeepMaxVersion - If true (not zero), the document with the maximum version number is not purged.

**Returns:** This method returns OLF_RETURN_SUCCEED on success or throws an OException on failure.

**Throws**
- com.olf.openjvs.OException - An OException is thrown if there is a failure or invalid arguments.

**AvsFunction:** STLDOC_PurgeHistory

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { ODateTime StartDate, EndDate; Table ptDocStatus, ptDocType; int iKeepMaxVersion = 1; //keepp the latest version startDate = ODateTime.dtNew(); endDate = ODateTime.dtNew(); startDate.setDate(OCalendar.convertYYYYMMDDToJd("20050101")); endDate.setDate(OCalendar.convertYYYYMMDDToJd("20050630")); ptDocType = Table.tableNew(); ptDocType.addCol("document_type", COL_TYPE_ENUM.COL_INT); ptDocType.addRow(); ptDocType.setInt(1, 1, 1); // invoice ptDocStatus = Table.tableNew(); ptDocStatus.addCol("document_status", COL_TYPE_ENUM.COL_INT); ptDocStatus.addRow(); ptDocStatus.setInt(1, 1, 3); //Generated try { //purge document history StlDoc.purgeHistory(StartDate, EndDate, ptDocStatus, ptDocType, iKeepMaxVersion); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeHistory Failed:\n" + oex.getMessage() + "\n"); } } }

### `purgeHistory`

```java
public static int purgeHistory(com.olf.openjvs.ODateTime StartDate, com.olf.openjvs.ODateTime EndDate, com.olf.openjvs.Table ptDocStatus, com.olf.openjvs.Table ptDocType, int iKeepMaxVersion, int iUserDataOnly) throws com.olf.openjvs.OException
```

This method purges the history for documents. It deletes rows in the following tables: stldoc_header_hist (only versions with no details in stldoc_details), stldoc_header (only versions with no details in stldoc_details), stldoc_details_hist (only for versions with no details in stldoc_details), stldoc_info_h (only for versions with no details in stldoc_details), stldoc_user_data, stldoc_output_log, stldoc_output_log_hist MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security privilege 44323 (ACCESS_STLDOC_AVS_PURGE_HISTORY) is required to purge document data

**Parameters**
- StartDate - The start date of the range of documents to purge.
- EndDate - The end date of the range of documents to purge.
- ptDocStatus - A table containing a single integer column and a document status in each row. These are the statuses to be purged.
- ptDocType - A table containing a single integer column and a document types in each row. These are the document types to be purged.
- iKeepMaxVersion - If true (not zero), the document with the maximum version number is not purged.
- iUserDataOnly - if true (not zero), only the document's user data will be purged.

**Returns:** This method returns OLF_RETURN_SUCCEED on success or throws an OException on failure.

**Throws**
- com.olf.openjvs.OException - An OException is thrown if there is a failure or invalid arguments.

**AvsFunction:** STLDOC_PurgeHistory

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { ODateTime StartDate, EndDate; Table ptDocStatus, ptDocType; int iKeepMaxVersion = 1; //keepp the latest version int iUserDataOnly = 0; //delete all startDate = ODateTime.dtNew(); endDate = ODateTime.dtNew(); startDate.setDate(OCalendar.convertYYYYMMDDToJd("20050101")); endDate.setDate(OCalendar.convertYYYYMMDDToJd("20050630")); ptDocType = Table.tableNew(); ptDocType.addCol("document_type", COL_TYPE_ENUM.COL_INT); ptDocType.addRow(); ptDocType.setInt(1, 1, 1); // invoice ptDocStatus = Table.tableNew(); ptDocStatus.addCol("document_status", COL_TYPE_ENUM.COL_INT); ptDocStatus.addRow(); ptDocStatus.setInt(1, 1, 3); //Generated try { //purge document history StlDoc.purgeHistory(StartDate, EndDate, ptDocStatus, ptDocType, iKeepMaxVersion, iUserDataOnly); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeHistory Failed:\n" + oex.getMessage() + "\n"); } } }

### `purgeHistory`

```java
public static int purgeHistory(com.olf.openjvs.Table ptDocList) throws com.olf.openjvs.OException
```

This method purges the history for documents. It deletes rows in the following tables: stldoc_header_hist (only versions with no details in stldoc_details), stldoc_header (only versions with no details in stldoc_details), stldoc_details_hist (only for versions with no details in stldoc_details), stldoc_info_h (only for versions with no details in stldoc_details), stldoc_user_data, stldoc_output_log, stldoc_output_log_hist MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security privilege 44323 (ACCESS_STLDOC_AVS_PURGE_HISTORY) is required to purge document data

**Parameters**
- ptDocList - A table containing two integer columns one for document numbers and one for versions. Each row idendifies the document and version a for history purge

**Returns:** This method returns OLF_RETURN_SUCCEED on success or throws an OException on failure.

**Throws**
- com.olf.openjvs.OException - An OException is thrown if there is a failure or invalid arguments.

**AvsFunction:** STLDOC_PurgeHistoryByDocumentNum

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table ptDocList; ptDocs = Table.tableNew(""); ptDocs.addCol("document_num", COL_TYPE_ENUM.COL_INT); ptDocs.addCol("doc_version", COL_TYPE_ENUM.COL_INT); ptDocs.addRow(); ptDocs.setInt(1, 1, 25059); ptDocs.setInt(2, 1, 4); try { //purge document history StlDoc.purgeHistory(ptDocList); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeHistory Failed:\n" + oex.getMessage() + "\n"); } } }

### `purgeHistory`

```java
public static int purgeHistory(com.olf.openjvs.Table ptDocList, int iUserDataOnly) throws com.olf.openjvs.OException
```

This method purges the history for documents. It deletes rows in the following tables: stldoc_header_hist (only versions with no details in stldoc_details), stldoc_header (only versions with no details in stldoc_details), stldoc_details_hist (only for versions with no details in stldoc_details), stldoc_info_h (only for versions with no details in stldoc_details), stldoc_user_data, stldoc_output_log, stldoc_output_log_hist MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security privilege 44323 (ACCESS_STLDOC_AVS_PURGE_HISTORY) is required to purge document data

**Parameters**
- ptDocList - A table containing two integer columns one for document numbers and one for versions. Each row idendifies the document and version a for history purge.
- iUserDataOnly - if true (not zero), only the document's user data will be purged.

**Returns:** This method returns OLF_RETURN_SUCCEED on success or throws an OException on failure.

**Throws**
- com.olf.openjvs.OException - An OException is thrown if there is a failure or invalid arguments.

**AvsFunction:** STLDOC_PurgeHistoryByDocumentNum

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table ptDocList; int iUserDataOnly=1; ptDocs = Table.tableNew(""); ptDocs.addCol("document_num", COL_TYPE_ENUM.COL_INT); ptDocs.addCol("doc_version", COL_TYPE_ENUM.COL_INT); ptDocs.addRow(); ptDocs.setInt(1, 1, 25059); ptDocs.setInt(2, 1, 4); try { //purge document history StlDoc.purgeHistory(ptDocList, iUserDataOnly); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeHistory Failed:\n" + oex.getMessage() + "\n"); } } }

### `groupEvents`

```java
public static int groupEvents(com.olf.openjvs.Table ptEvents) throws com.olf.openjvs.OException
```

This function groups the event rows and assigns netting reference numbers to the "netting_refnum" column in the provided table of events. This function is meant to be used only from within the Settlement Desktop dataload script. The dataload script provides the event table, with no grouping information, in the argt variable. After the dataload script runs, any grouping information inserted in the table by this function will be discarded, and the event table will be grouped as usual. This function should only be used inside a Settlement Desktop dataload script. Use in any other context is not supported. After the dataload script runs, the events will be grouped as usual according to the Settlement Desktop Definition's grouping criteria. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ptEvents - Table , table of events provided in the argt global variable in the Settlement Desktop Dataload script.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** STLDOC_GroupEvents

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table argt; argt = context.getArgumentsTable(); StlDoc.groupEvents(argt); argt.viewTable(); } }

### `getDocumentsByDeal`

```java
public static int getDocumentsByDeal(com.olf.openjvs.Table ptResults, int deal_tracking_num) throws com.olf.openjvs.OException
```

Function returns a table of document detail data in ptResults that fulfills all these conditions: 1) documents containing events that belong to deal tracking number specified. The results table will contain the following columns (from stldoc_header and stldoc_details database tables): document_num, doc_version, doc_type, doc_status, stldoc_def_id, stldoc_template_id, template_output_seqnum, send_status, send_date, eturn_status, external_ref, return_date, event_num, tran_num, deal_tracking_num, event_date, internal_conf_status, internal_bunit, external_bunit, internal_lentity, external_lentity, toolset, ins_type, ins_sub_type, idx_group, idx_subgroup, buy_sell, delivery_type, delivery_ccy, delivery_unit, event_type, tran_type, ins_class, portfolio_id, ins_num, int_account_id, ext_account_id, settle_type, settle_ccy, settle_unit, saved_settle_amount, internal_contact, adjustment_type, party_agreement_id, master_netting_agreement MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ptResults - table that will be filled with details of back office documents.
- deal_tracking_num - The deal tracking number whose events will be in the returned documents

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException due to invalid paramters or database errors.

**AvsFunction:** STLDOC_GetDocumentsByDeal

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table ptResults; int deal_tracking_num; ptResults = Table.tableNew(""); deal_tracking_num = 25721; try { //get all documents with events for the specified deal- only latest version StlDoc.getDocumentsByDeal(ptResults, deal_tracking_num); } catch(OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.getDocumentsByDeal Failed:\n" + oex.getMessage() + "\n"); } ptResults.viewTable(); } }

### `getDocumentsByDeal`

```java
public static int getDocumentsByDeal(com.olf.openjvs.Table ptResults, int deal_tracking_num, int iLoadAllVersions) throws com.olf.openjvs.OException
```

Function returns a table of document detail data in ptResults that fulfills all these conditions: 1) documents containing events that belong to deal tracking number specified. 2) current version of documents if iLoadAllVersions is FALSE (zero), otherwise all versions. The results table will contain the following columns (from stldoc_header and stldoc_details database tables): document_num, doc_version, doc_type, doc_status, stldoc_def_id, stldoc_template_id, template_output_seqnum, send_status, send_date, eturn_status, external_ref, return_date, event_num, tran_num, deal_tracking_num, event_date, internal_conf_status, internal_bunit, external_bunit, internal_lentity, external_lentity, toolset, ins_type, ins_sub_type, idx_group, idx_subgroup, buy_sell, delivery_type, delivery_ccy, delivery_unit, event_type, tran_type, ins_class, portfolio_id, ins_num, int_account_id, ext_account_id, settle_type, settle_ccy, settle_unit, saved_settle_amount, internal_contact, adjustment_type, party_agreement_id, master_netting_agreement MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ptResults - table that will be filled with details of back office documents.
- deal_tracking_num - The deal tracking number whose events will be in the returned documents
- iLoadAllVersions - (optinal defaults to false) If true, load all back office document versions, otherwise just current versions

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException due to invalid paramters or database errors.

**AvsFunction:** STLDOC_GetDocumentsByDeal

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table ptResults; int deal_tracking_num, iLoadAllVerions = 1; ptResults = Table.tableNew(""); deal_tracking_num = 25721; try { //get all documents with events for the specified deal- all versions StlDoc.getDocumentsByDeal(ptResults, deal_tracking_num, iLoadAllVerions); } catch(OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.getDocumentsByDeal Failed:\n" + oex.getMessage() + "\n"); } ptResults.viewTable(); } }

### `getDocumentsByDeal`

```java
public static int getDocumentsByDeal(com.olf.openjvs.Table ptResults, int deal_tracking_num, int iLoadAllVersions, com.olf.openjvs.Table ptFilterLists) throws com.olf.openjvs.OException
```

Function returns a table of document detail data in ptResults that fulfills all these conditions: 1) documents containing events that belong to deal tracking number specified. 2) if ptFilterLists is provided, values in document fields match those in columns in ptFilterLists table. 3) current version of documents if iLoadAllVersions is FALSE (zero), otherwise all versions. ptFilterLists table is optional. It is used as a filter: It must contain a single row with multiple columns. Each column is of type TABLE. The colmun name shold match the name of a column in the results table, and the table in each cell contains one column with multiple rows, for a list of data values. For each column in the filter table, if that same column exists in the results table, then the table of values will be used like an IN clause to filter the data set. If the column name is preceded by a "!", then the list will be treated as exclusionary (NOT IN). The results table will contain the following columns (from stldoc_header and stldoc_details database tables): document_num, doc_version, doc_type, doc_status, stldoc_def_id, stldoc_template_id, template_output_seqnum, send_status, send_date, eturn_status, external_ref, return_date, event_num, tran_num, deal_tracking_num, event_date, internal_conf_status, internal_bunit, external_bunit, internal_lentity, external_lentity, toolset, ins_type, ins_sub_type, idx_group, idx_subgroup, buy_sell, delivery_type, delivery_ccy, delivery_unit, event_type, tran_type, ins_class, portfolio_id, ins_num, int_account_id, ext_account_id, settle_type, settle_ccy, settle_unit, saved_settle_amount, internal_contact, adjustment_type, party_agreement_id, master_netting_agreement MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ptResults - table that will be filled with details of back office documents.
- deal_tracking_num - The deal tracking number whose events will be in the returned documents
- iLoadAllVersions - (optinal defaults to false) If true, load all back office document versions, otherwise just current versions
- ptFilterLists - (optional defaults to null) A table that contains filtering criteria to exclude specified values from results.

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException due to invalid paramters or database errors.

**AvsFunction:** STLDOC_GetDocumentsByDeal

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table ptResults, ptDocStatus, ptDocType; Table ptFilterLists = null; int deal_tracking_num, iLoadAllVerions = 0; ptResults = Table.tableNew(""); ptFilterLists = Table.tableNew(""); ptFilterLists.addCols("A(doc_status), A(doc_type)"); //filter on document status and document type ptFilterLists.addRow(); ptDocStatus = Table.tableNew(""); ptDocStatus.addCols("i(val)"); ptDocStatus.addRow(); ptDocStatus.setInt(1, 1, 3); //only document status 3 ptDocType = Table.tableNew(""); ptDocType.addCols("i(val)"); ptDocType.addRow(); ptDocType.setInt(1, 1, 2); //only document type 2 ptFilterLists.setTable(1, 1, ptDocStatus); ptFilterLists.setTable(2, 1, ptDocType); deal_tracking_num = 25721; try { //get all documents with events for the specified deal- only latest version for //document type 2 and document status 3 StlDoc.getDocumentsByDeal(ptResults, deal_tracking_num, iLoadAllVerions, ptFilterLists); } catch(OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.getDocumentsByDeal Failed:\n" + oex.getMessage() + "\n"); } ptResults.viewTable(); } }

### `diffGenerationData`

```java
public static int diffGenerationData(com.olf.openjvs.Table MatchTable, int old_document_num, int old_doc_version, int new_document_num, int new_doc_version) throws com.olf.openjvs.OException
```

This function takes a table, two document numbers and versions as input. It retrieves the gen data from each of the two documents's versions and compares them. If doc_version is 0, it uses the most recent gen data for that document. Additionally, the table returned by the function contains a single row and three table columns, each containing a sub-table of results. One for fields with priority of none, one for minor priority, and one for major priority. Each sub-table contains a list of fields that differ between the two documents, with their old and new values. The field priority for gendata items is set in the Settlement Desktop Template window. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- MatchTable - Pointer to new table.
- old_document_num - Document number of first document.
- old_doc_version - document version of first document. If 0, most recent gen data is used.
- new_document_num - Document number of second document.
- new_doc_version - document version of second document. If 0, most recent gen data is used.

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException due to invalid paramters or database errors.

**AvsFunction:** STLDOC_DiffGenerationData

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table ptMatch; int ret; ptMatch = Table.tableNew("ptMatch"); // COMMODITY CONFIRM try{ ret = StlDoc.diffGenerationData(ptMatch, 27738, 0, 27742, 0); }catch (OException e) { // Caught Exception - output to console OConsole.oprint("StlDoc.diffGenerationData Failed:\n" + oex.getMessage() + "\n"); } ptMatch.viewTable(); } }

### `documentFieldsHaveChanged`

```java
public static int documentFieldsHaveChanged(int document_num) throws com.olf.openjvs.OException
```

This function runs the back office gen data modules and/or custom gen data plugin for the document to generate new gendata, and compares it to the saved gen data for doc_version. If doc_version == 0, it uses most recent saved gen data. It will detect if any fields with the specified field priority have changed between the two sets of gen data. If table retMatchTable is supplied, it will be filled with 3 sub-tables of detailed results, one for each priority. Each sub-table contains a list of fields that differ between the two documents, with their old and new values. field priority must be one of the following: STLDOC_GEN_FIELD_PRIORITY_ENUM.STLDOC_GEN_FIELD_PRIORITY_NONE - match fields that have a priority of none. STLDOC_GEN_FIELD_PRIORITY_ENUM.STLDOC_GEN_FIELD_PRIORITY_MINOR - match fields that have a priority of minor. STLDOC_GEN_FIELD_PRIORITY_ENUM.STLDOC_GEN_FIELD_PRIORITY_MAJOR - match fields that have a priority of major. (default) STLDOC_GEN_FIELD_PRIORITY_ENUM.STLDOC_GEN_FIELD_PRIORITY_MINORANDMAJOR - match fields that have a priority of either minor or major. STLDOC_GEN_FIELD_PRIORITY_ENUM.STLDOC_GEN_FIELD_PRIORITY_ALL - match all fields MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- document_num - document number of Back Office document

**Returns:** Returns 0 if no fields mismatched, other returns the number of fields that mismatched.

**Throws**
- com.olf.openjvs.OException - OException because of invalid parameters, or some condition exists that prevents the comparison from taking place.

**AvsFunction:** STLDOC_DocumentFieldsHaveChanged

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SamplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int ret; int document_num = 0; int doc_version = 0; int field_priority = 0; Table retMatchTable = null; Table ptEventList = null; try { ret = StlDoc.documentFieldsHaveChanged(document_num, doc_version, field_priority, retMatchTable); if (ret > 0){ OConsole.oprint ("Doc Fields (Number: " + ret + ") Changed"); } else if (ret == 0){ OConsole.oprint ("Doc Fields NOT Changed"); } OConsole.oprint("ret = " + ret + "\n"); }catch (OException e) { // Caught Exception - output to console OConsole.oprint("StlDoc.documentFieldsHaveChanged Failed:\n" + oex.getMessage() + "\n"); } } }

### `documentFieldsHaveChanged`

```java
public static int documentFieldsHaveChanged(int document_num, int doc_version) throws com.olf.openjvs.OException
```

This function runs the back office gen data modules and/or custom gen data plugin for the document to generate new gendata, and compares it to the saved gen data for doc_version. If doc_version == 0, it uses most recent saved gen data. It will detect if any fields with the specified field priority have changed between the two sets of gen data. If table retMatchTable is supplied, it will be filled with 3 sub-tables of detailed results, one for each priority. Each sub-table contains a list of fields that differ between the two documents, with their old and new values. field priority must be one of the following: STLDOC_GEN_FIELD_PRIORITY_ENUM.STLDOC_GEN_FIELD_PRIORITY_NONE - match fields that have a priority of none. STLDOC_GEN_FIELD_PRIORITY_ENUM.STLDOC_GEN_FIELD_PRIORITY_MINOR - match fields that have a priority of minor. STLDOC_GEN_FIELD_PRIORITY_ENUM.STLDOC_GEN_FIELD_PRIORITY_MAJOR - match fields that have a priority of major. (default) STLDOC_GEN_FIELD_PRIORITY_ENUM.STLDOC_GEN_FIELD_PRIORITY_MINORANDMAJOR - match fields that have a priority of either minor or major. STLDOC_GEN_FIELD_PRIORITY_ENUM.STLDOC_GEN_FIELD_PRIORITY_ALL - match all fields MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- document_num - document number of Back Office document
- doc_version - version number of document to use. If 0, current version is used

**Returns:** Returns 0 if no fields mismatched, other returns the number of fields that mismatched.

**Throws**
- com.olf.openjvs.OException - OException because of invalid parameters, or some condition exists that prevents the comparison from taking place.

**AvsFunction:** STLDOC_DocumentFieldsHaveChanged

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int ret; int document_num = 0; int doc_version = 0; int field_priority = 0; Table retMatchTable = null; Table ptEventList = null; try { ret = StlDoc.documentFieldsHaveChanged(document_num, doc_version, field_priority, retMatchTable); if (ret > 0){ OConsole.oprint ("Doc Fields (Number: " + ret + ") Changed"); } else if (ret == 0){ OConsole.oprint ("Doc Fields NOT Changed"); } OConsole.oprint("ret = " + ret + "\n"); }catch (OException e) { // Caught Exception - output to console OConsole.oprint("StlDoc.documentFieldsHaveChanged Failed:\n" + oex.getMessage() + "\n"); } } }

### `documentFieldsHaveChanged`

```java
public static int documentFieldsHaveChanged(int document_num, int doc_version, int field_priority) throws com.olf.openjvs.OException
```

This function runs the back office gen data modules and/or custom gen data plugin for the document to generate new gendata, and compares it to the saved gen data for doc_version. If doc_version == 0, it uses most recent saved gen data. It will detect if any fields with the specified field priority have changed between the two sets of gen data. If table retMatchTable is supplied, it will be filled with 3 sub-tables of detailed results, one for each priority. Each sub-table contains a list of fields that differ between the two documents, with their old and new values. field priority must be one of the following: STLDOC_GEN_FIELD_PRIORITY_ENUM.STLDOC_GEN_FIELD_PRIORITY_NONE - match fields that have a priority of none. STLDOC_GEN_FIELD_PRIORITY_ENUM.STLDOC_GEN_FIELD_PRIORITY_MINOR - match fields that have a priority of minor. STLDOC_GEN_FIELD_PRIORITY_ENUM.STLDOC_GEN_FIELD_PRIORITY_MAJOR - match fields that have a priority of major. (default) STLDOC_GEN_FIELD_PRIORITY_ENUM.STLDOC_GEN_FIELD_PRIORITY_MINORANDMAJOR - match fields that have a priority of either minor or major. STLDOC_GEN_FIELD_PRIORITY_ENUM.STLDOC_GEN_FIELD_PRIORITY_ALL - match all fields MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- document_num - document number of Back Office document
- doc_version - version number of document to use. If 0, current version is used
- field_priority - priority of gen data fields to be compared. member of STLDOC_GEN_FIELD_PRIORITY_ENUM.

**Returns:** Returns 0 if no fields mismatched, other returns the number of fields that mismatched.

**Throws**
- com.olf.openjvs.OException - OException because of invalid parameters, or some condition exists that prevents the comparison from taking place.

**AvsFunction:** STLDOC_DocumentFieldsHaveChanged

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int ret; int document_num = 0; int doc_version = 0; int field_priority = 0; Table retMatchTable = null; Table ptEventList = null; try { ret = StlDoc.documentFieldsHaveChanged(document_num, doc_version, field_priority, retMatchTable); if (ret > 0){ OConsole.oprint ("Doc Fields (Number: " + ret + ") Changed"); } else if (ret == 0){ OConsole.oprint ("Doc Fields NOT Changed"); } OConsole.oprint("ret = " + ret + "\n"); }catch (OException e) { // Caught Exception - output to console OConsole.oprint("StlDoc.documentFieldsHaveChanged Failed:\n" + oex.getMessage() + "\n"); } } }

### `documentFieldsHaveChanged`

```java
public static int documentFieldsHaveChanged(int document_num, int doc_version, int field_priority, com.olf.openjvs.Table retMatchTable) throws com.olf.openjvs.OException
```

This function runs the back office gen data modules and/or custom gen data plugin for the document to generate new gendata, and compares it to the saved gen data for doc_version. If doc_version == 0, it uses most recent saved gen data. It will detect if any fields with the specified field priority have changed between the two sets of gen data. If table retMatchTable is supplied, it will be filled with 3 sub-tables of detailed results, one for each priority. Each sub-table contains a list of fields that differ between the two documents, with their old and new values. field priority must be one of the following: STLDOC_GEN_FIELD_PRIORITY_ENUM.STLDOC_GEN_FIELD_PRIORITY_NONE - match fields that have a priority of none. STLDOC_GEN_FIELD_PRIORITY_ENUM.STLDOC_GEN_FIELD_PRIORITY_MINOR - match fields that have a priority of minor. STLDOC_GEN_FIELD_PRIORITY_ENUM.STLDOC_GEN_FIELD_PRIORITY_MAJOR - match fields that have a priority of major. (default) STLDOC_GEN_FIELD_PRIORITY_ENUM.STLDOC_GEN_FIELD_PRIORITY_MINORANDMAJOR - match fields that have a priority of either minor or major. STLDOC_GEN_FIELD_PRIORITY_ENUM.STLDOC_GEN_FIELD_PRIORITY_ALL - match all fields MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- document_num - document number of Back Office document
- doc_version - version number of document to use. If 0, current version is used
- field_priority - priority of gen data fields to be compared. member of STLDOC_GEN_FIELD_PRIORITY_ENUM.
- retMatchTable - optional table. returns all fields that did not match, and their values

**Returns:** Returns 0 if no fields mismatched, other returns the number of fields that mismatched.

**Throws**
- com.olf.openjvs.OException - OException because of invalid parameters, or some condition exists that prevents the comparison from taking place.

**AvsFunction:** STLDOC_DocumentFieldsHaveChanged

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int ret; int document_num = 0; int doc_version = 0; int field_priority = 0; Table retMatchTable = null; Table ptEventList = null; try { ret = StlDoc.documentFieldsHaveChanged(document_num, doc_version, field_priority, retMatchTable); if (ret > 0){ OConsole.oprint ("Doc Fields (Number: " + ret + ") Changed"); } else if (ret == 0){ OConsole.oprint ("Doc Fields NOT Changed"); } OConsole.oprint("ret = " + ret + "\n"); }catch (OException e) { // Caught Exception - output to console OConsole.oprint("StlDoc.documentFieldsHaveChanged Failed:\n" + oex.getMessage() + "\n"); } } }

### `documentFieldsHaveChanged`

```java
public static int documentFieldsHaveChanged(int document_num, int doc_version, int field_priority, com.olf.openjvs.Table retMatchTable, com.olf.openjvs.Table ptEventList) throws com.olf.openjvs.OException
```

This function runs the back office gen data modules and/or custom gen data plugin for the document to generate new gendata, and compares it to the saved gen data for doc_version. If doc_version == 0, it uses most recent saved gen data. It will detect if any fields with the specified field priority have changed between the two sets of gen data. If table retMatchTable is supplied, it will be filled with 3 sub-tables of detailed results, one for each priority. Each sub-table contains a list of fields that differ between the two documents, with their old and new values. field priority must be one of the following: STLDOC_GEN_FIELD_PRIORITY_ENUM.STLDOC_GEN_FIELD_PRIORITY_NONE - match fields that have a priority of none. STLDOC_GEN_FIELD_PRIORITY_ENUM.STLDOC_GEN_FIELD_PRIORITY_MINOR - match fields that have a priority of minor. STLDOC_GEN_FIELD_PRIORITY_ENUM.STLDOC_GEN_FIELD_PRIORITY_MAJOR - match fields that have a priority of major. (default) STLDOC_GEN_FIELD_PRIORITY_ENUM.STLDOC_GEN_FIELD_PRIORITY_MINORANDMAJOR - match fields that have a priority of either minor or major. STLDOC_GEN_FIELD_PRIORITY_ENUM.STLDOC_GEN_FIELD_PRIORITY_ALL - match all fields MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- document_num - document number of Back Office document
- doc_version - version number of document to use. If 0, current version is used
- field_priority - priority of gen data fields to be compared. member of STLDOC_GEN_FIELD_PRIORITY_ENUM.
- retMatchTable - optional table. returns all fields that did not match, and their values
- ptEventList - optional table of event numbers. If provided, the back office gen data modules and/or custom gen data plugin will be provided this list of event numbers instead of those on the document.

**Returns:** Returns 0 if no fields mismatched, other returns the number of fields that mismatched.

**Throws**
- com.olf.openjvs.OException - OException because of invalid parameters, or some condition exists that prevents the comparison from taking place.

**AvsFunction:** STLDOC_DocumentFieldsHaveChanged

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int ret; int document_num = 0; int doc_version = 0; int field_priority = 0; Table retMatchTable = null; Table ptEventList = null; try { ret = StlDoc.documentFieldsHaveChanged(document_num, doc_version, field_priority, retMatchTable, ptEventList); if (ret > 0){ OConsole.oprint ("Doc Fields (Number: " + ret + ") Changed"); } else if (ret == 0){ OConsole.oprint ("Doc Fields NOT Changed"); } OConsole.oprint("ret = " + ret + "\n"); }catch (OException e) { // Caught Exception - output to console OConsole.oprint("StlDoc.documentFieldsHaveChanged Failed:\n" + oex.getMessage() + "\n"); } } }

### `updateHeaderExtRef`

```java
public static int updateHeaderExtRef(int document_num, java.lang.String doc_external_ref) throws com.olf.openjvs.OException
```

This function updates the doc_external_ref column in the stldoc_header table, and versions the document. ASSOCIATED_GUI_PROCESS: This field can be edited in the Settlement Desktop, under the Create and Manage tab, in the External Reference column. This field can be viewed in the Settlement Desktop, under the Output Management tab, in the External Reference column. MINIMUM_SYSTEM_VERSION: V91R2 SECURITY: Security privilege 44324 (ACCESS_STLDOC_AVS_UPDATE_DOCEXTERNALREF) is required.

**Parameters**
- document_num - Document number
- doc_external_ref - The new value for the doc_external_ref field in stldoc_header

**Throws**
- com.olf.openjvs.OException - Types of exceptions: OException Conditions that cause exception: 1) document number does not exist in stldoc_header table. 2) Input string doc_external_ref is longer than 255 characters.

**AvsFunction:** STLDOC_UpdateHeaderExtRef

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int ret; try { ret = StlDoc.updateHeaderExtRef(255070, "New external reference string"); } catch (OException e) { OConsole.oprint("StlDoc.updateExternalRef Failed:\n" + e.getMessage() + "\n"); } } }

### `LockDocument`

```java
@Deprecated public static int LockDocument(int document_num) throws com.olf.openjvs.OException
```

Deprecated.

**Parameters**
- document_num - Document number

**Throws**
- com.olf.openjvs.OException - Types of exceptions: OException Conditions that cause exception: document number does not exist in stldoc_header table.

**AvsFunction:** STLDOC_LockDocument

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int ret; int document_num = 255070; try { ret = StlDoc.LockDocument(document_num); } catch (OException e){ OConsole.oprint("StlDoc.LockDocument Failed:\n" + e.getMessage() + "\n"); } } }

### `getGenDataType`

```java
public static STLDOC_GEN_DATA_TYPE getGenDataType() throws com.olf.openjvs.OException
```

Used by Back Office module scripts and custom gen scripts. This tells the script which kind of gen data to produce. ASSOCIATED_GUI_PROCESS: Method returns the Settlement Desktop Template data type, whcih is configured in the Settlement Desktop Template window. , From the Settlement Desktop, click menu itme Setup->Templates. MINIMUM_SYSTEM_VERSION: V12 SPECIFIC_CONTEXT: Method should only be used in a Back office module script or custom gen script.

**Returns:** STLDOC_GEN_DATA_TYPE_ALL = 0, - script should create both gen data and XML. STLDOC_GEN_DATA_TYPE_GENDATA = 1, - script should create only gen data. STLDOC_GEN_DATA_TYPE_XML = 2 - script should create only XML.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** STLDOC_GetGenDataType

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { // Sample gen data script //determine what kind of gen data to create STLDOC_GEN_DATA_TYPE dataType = StlDoc.getGenDataType(); if(dataType == STLDOC_GEN_DATA_TYPE.STLDOC_GEN_DATA_TYPE_GENDATA || dataType == STLDOC_GEN_DATA_TYPE.STLDOC_GEN_DATA_TYPE_ALL) { ;// create traditional gen data here } if(dataType == STLDOC_GEN_DATA_TYPE.STLDOC_GEN_DATA_TYPE_XML || dataType == STLDOC_GEN_DATA_TYPE.STLDOC_GEN_DATA_TYPE_ALL) { // Create XML Data // see what XMl has been generated so far String currentXmlData = StlDoc.getXmlData(); // create XMl gen data here String xmlData = "<xmlData>Sample</xmlData>"; StlDoc.setReturnXmlData(xmlData); // create XMl map data here String xmlMapData = "<xmlData>SampleMapData</xmlData>"; StlDoc.setReturnXmlMapData(xmlMapData); } } }

### `getXmlData`

```java
public static java.lang.String getXmlData() throws com.olf.openjvs.OException
```

Used by Back Office module scripts and custom gen scripts to see the XML that has been produced by previously-run scripts. When creating XML gen data in the Settlement Desktop, XML will be created incrementally by one or more module scripts running in sequence, followed by an optional custom gen script. MINIMUM_SYSTEM_VERSION: V12 SPECIFIC_CONTEXT: This method will work only in a Back office module script or custom gen script.

**Returns:** Method returns a string or a null.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** STLDOC_GetXmlData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { // Sample gen data script //determine what kind of gen data to create STLDOC_GEN_DATA_TYPE dataType = StlDoc.getGenDataType(); if(dataType == STLDOC_GEN_DATA_TYPE.STLDOC_GEN_DATA_TYPE_GENDATA || dataType == STLDOC_GEN_DATA_TYPE.STLDOC_GEN_DATA_TYPE_ALL) { ;// create traditional gen data here } if(dataType == STLDOC_GEN_DATA_TYPE.STLDOC_GEN_DATA_TYPE_XML || dataType == STLDOC_GEN_DATA_TYPE.STLDOC_GEN_DATA_TYPE_ALL) { // Create XML Data // see what XMl has been generated so far String currentXmlData = StlDoc.getXmlData(); // create XMl gen data here String xmlData = "<xmlData>Sample</xmlData>"; StlDoc.setReturnXmlData(xmlData); // create XMl map data here String xmlMapData = "<xmlData>SampleMapData</xmlData>"; StlDoc.setReturnXmlMapData(xmlMapData); } } }

### `setReturnXmlData`

```java
public static int setReturnXmlData(java.lang.String xmlData) throws com.olf.openjvs.OException
```

Used by Back office module scripts and custom gen scripts to return the XML data they have created. When producing XML gen data in the Settlement Desktop, XMl will be created incrementally by one or more module scripts running in sequence, followed by an optional custom gen script. This XML data is evntually used by the Back Office Output Form Type "openlink Doc" to create documents. MINIMUM_SYSTEM_VERSION: V12 SPECIFIC_CONTEXT: Method will work only in a Back office module script or custom gen script.

**Parameters**
- xmlData - Xml Data string.

**Returns:** 1 if string set, 0 if failed.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** STLDOC_SetReturnXmlData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { // Sample gen data script //determine what kind of gen data to create STLDOC_GEN_DATA_TYPE dataType = StlDoc.getGenDataType(); if(dataType == STLDOC_GEN_DATA_TYPE.STLDOC_GEN_DATA_TYPE_GENDATA || dataType == STLDOC_GEN_DATA_TYPE.STLDOC_GEN_DATA_TYPE_ALL) { ;// create traditional gen data here } if(dataType == STLDOC_GEN_DATA_TYPE.STLDOC_GEN_DATA_TYPE_XML || dataType == STLDOC_GEN_DATA_TYPE.STLDOC_GEN_DATA_TYPE_ALL) { // Create XML Data // see what XMl has been generated so far String currentXmlData = StlDoc.getXmlData(); // create XMl gen data here String xmlData = "<xmlData>Sample</xmlData>"; StlDoc.setReturnXmlData(xmlData); // create XMl map data here String xmlMapData = "<xmlData>SampleMapData</xmlData>"; StlDoc.setReturnXmlMapData(xmlMapData); } } }

### `setReturnXmlMapData`

```java
public static int setReturnXmlMapData(java.lang.String xmlMapData) throws com.olf.openjvs.OException
```

Used by Back office custom gen scripts to return the XML Map data they have created. This XML Map Data is eventually used by the Back Office Output Form Type "Openlink Doc" to create documents. MINIMUM_SYSTEM_VERSION: V12 SPECIFIC_CONTEXT: Method will work only in a Back office custom gen script.

**Parameters**
- xmlMapData - Xml Map Data string

**Returns:** 1 if string was successfully set, 0 if failed

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** STLDOC_SetReturnXmlMapData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { // Sample gen data script //determine what kind of gen data to create STLDOC_GEN_DATA_TYPE dataType = StlDoc.getGenDataType(); if(dataType == STLDOC_GEN_DATA_TYPE.STLDOC_GEN_DATA_TYPE_GENDATA || dataType == STLDOC_GEN_DATA_TYPE.STLDOC_GEN_DATA_TYPE_ALL) { ;// create traditional gen data here } if(dataType == STLDOC_GEN_DATA_TYPE.STLDOC_GEN_DATA_TYPE_XML || dataType == STLDOC_GEN_DATA_TYPE.STLDOC_GEN_DATA_TYPE_ALL) { // Create XML Data // see what XMl has been generated so far String currentXmlData = StlDoc.getXmlData(); // create XMl gen data here String xmlData = "<xmlData>Sample</xmlData>"; StlDoc.setReturnXmlData(xmlData); // create XMl map data here String xmlMapData = "<xmlData>SampleMapData</xmlData>"; StlDoc.setReturnXmlMapData(xmlMapData); } } }

### `setOutputFilename`

```java
public static int setOutputFilename(java.lang.String filename) throws com.olf.openjvs.OException
```

This script function is used in stldoc output scripts to return the filename of the newly created output. Optionally a dir node id can also be returned if the script imported the file into the database. After the output script completes execution, the parameters are saved into the stldoc_output_log table. If node_id = 0 and the output form's "Save To DB" parameter is set to YES, then the file will be imported into the DB after the output script completes. MINIMUM_SYSTEM_VERSION: V12 SPECIFIC_CONTEXT: Function only works when run in Settlement Desktop output script.

**Parameters**
- filename - complete path name of newly created output file.

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException thrown if function is run in a script that is not functioning as a Settlment Desktop output script.

**AvsFunction:** STLDOC_SetOutputFilename

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { String filename = "C:\\testOutput.txt"; int dir_node_id = 0; // create document output. // if we also import the doc into the db, we can provide the dir_node_id also. try { StlDoc.setOutputFilename(filename); } catch (OException e) { OConsole.oprint("StlDoc.setOutputFilename Failed:\n" + e.getMessage() + "\n"); } } }

### `setOutputFilename`

```java
public static int setOutputFilename(java.lang.String filename, int node_id) throws com.olf.openjvs.OException
```

This script function is used in stldoc output scripts to return the filename of the newly created output. Optionally a dir node id can also be returned if the script imported the file into the database. After the output script completes execution, the parameters are saved into the stldoc_output_log table. If node_id = 0 and the output form's "Save To DB" parameter is set to YES, then the file will be imported into the DB after the output script completes. MINIMUM_SYSTEM_VERSION: V12 SPECIFIC_CONTEXT: Function only works when run in Settlement Desktop output script.

**Parameters**
- filename - complete path name of newly created output file.
- node_id - Node id of output created by output script.

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure.

**Throws**
- com.olf.openjvs.OException - OException thrown if function is run in a script that is not functioning as a Settlment Desktop output script.

**AvsFunction:** STLDOC_SetOutputFilename

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { String filename = "C:\\testOutput.txt"; int dir_node_id = 0; // create document output. // if we also import the doc into the db, we can provide the dir_node_id also. try { StlDoc.setOutputFilename(filename, dir_node_id); } catch (OException e) { OConsole.oprint("StlDoc.setOutputFilename Failed:\n" + e.getMessage() + "\n"); } } }

### `createFileInfoValueTable`

```java
public static com.olf.openjvs.Table createFileInfoValueTable() throws com.olf.openjvs.OException
```

This function creates a table that is used to contain information about files for saving to an Info Field of datayype 'Files'. This function returns a table with no rows and the following columns: "file_object_name", COL_STRING, - File name. "file_object_link_type", COL_INT - link type: contains integer belonging to enum FILE_OBJECT_LINK_TYPE. If creating a file link, use FILE_OBJECT_LINK_TYPE_FILE. If importing file, FILE_OBJECT_LINK_TYPE_BLOB. If creating url link, use FILE_OBJECT_LINK_TYPE_URL. "file_object_reference", COL_STR - user-defined string. "file_object_type", "COL_INT - member of user defined picklist File Type. "file_object_comment", COL_CLOB, - user-defined string "node_name", COL_STRING- node name of file link. "dir_node_path", COL_STRING, - parent directory name of file reference. "node_id", COL_INT, - node id of file link. MINIMUM_SYSTEM_VERSION: V12

**Returns:** TABLE on success. NULL if failure

**Throws**
- com.olf.openjvs.OException - OException if unable to allocate memory.

**AvsFunction:** STLDOC_CreateFileInfoValueTable

**Example:** package com.customer.test1; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { try { // create empty table to fill with files. Table t = StlDoc.createFileInfoValueTable(); int row; // add file link row = t.addRow(); t.setString("file_object_name", row, "b:\\sqlnet.log"); t.setInt ("file_object_link_type", row, FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE.toInt()); // file link t.setString("file_object_reference", row, "Doc Reference 1"); t.setInt ("file_object_type", row, 0); // no file type - entries are defined in static table "File Type" t.setString("file_object_comment", row, "database log"); // import file row = t.addRow(); t.setString("file_object_name", row, "b:\\WORK IN PROGRESS.xlsx"); t.setInt ("file_object_link_type", row, FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_BLOB.toInt()); // import file t.setString("file_object_reference", row, "Doc Import 1"); t.setInt ("file_object_type", row, 20001); // entries are defined in static table "File Type" t.setString("file_object_comment", row, "List of projects"); // add url link row = t.addRow(); t.setString("file_object_name", row, "www.nyt.com"); t.setInt ("file_object_link_type", row, FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL.toInt()); // url link t.setString("file_object_reference", row, "Web Site 1"); t.setInt ("file_object_type", row, 20002); // entries are defined in static table "File Type" t.setString("file_object_comment", row, "News web site"); // save to info field StlDoc.saveFileInfoValueTable(25732, "DocFileName", t); // retrieve values and confirm changes Table t3 = StlDoc.getFileInfoValueTable(25732, "DocFileName"); t3.viewTable(); } catch (OException e) { OConsole.oprint("OException; SimplePlugin Failed:\n" + e.getMessage() + "\n"); } } }

### `getBatchTradeAmendmentLock`

```java
public static int getBatchTradeAmendmentLock() throws com.olf.openjvs.OException
```

This function retrieves the current setting of the Batch Trade Amendment Lock. The system wide config variable AB_STLDOC_BATCH_TRADE_AMENDMENT_LOCK must be set to TRUE to enable locking. If locking is not enabled the function will always return 0. PREREQUISITES: The system wide config variable AB_STLDOC_BATCH_TRADE_AMENDMENT_LOCK must be set to TRUE to enable locking. MINIMUM_SYSTEM_VERSION: V91R2

**Returns:** 0 if there is no lock, or 1 if there is a lock

**Throws**
- com.olf.openjvs.OException - OException will be thrown if functon fails for any reason. This can be due to a database error.

**AvsFunction:** STLDOC_GetBatchTradeAmendmentLock

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { try { int rc = StlDoc.getBatchTradeAmendmentLock(); OConsole.oprint(String.format("Batch Trade Amendment lock is %s on.", rc == 0 ? "not" : "")); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.getBatchTradeAmendmentLock Failed:\n" + oex.getMessage() + "\n"); } } }

### `setBatchTradeAmendmentLock`

```java
public static int setBatchTradeAmendmentLock(int flag) throws com.olf.openjvs.OException
```

This function is used to lock out Settlement Desktop document processing while processing a batch of trade amendments. A client can call this function with the the flag set to 1 (true) prior to batching trade amendments, and call it again with flag set to 0 (false) when batch processing of amendments is completed. When the flag is set to one, the trade amendment process will not lock the documents affected by the trade amendment. Also, all settlement desktop functions that version documents will fail. This includes processing documents from the Settlements Desktop or programmatically. The API functions that fail due to the lock will return a retryable error code. The system wide config variable AB_STLDOC_BATCH_TRADE_AMENDMENT_LOCK must be set to TRUE. Otherwise the function will fail. PREREQUISITES: System wide config variable AB_STLDOC_BATCH_TRADE_AMENDMENT_LOCK must be set to TRUE to enable locking, otherwise the function will fail. MINIMUM_SYSTEM_VERSION: V91R2 SECURITY: Security privilege 44328 (ACCESS_STLDOC_AVS_SET_BATCH_TRADE_AMENDMENT_LOCK) is required to turn locking on or off.

**Parameters**
- flag - 0 (false- turn lockin off) or 1 (true- turn locking on)

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException will be thrown if functon fails for any reason. This can be due to an invalid parameter or a database error.

**AvsFunction:** STLDOC_SetBatchTradeAmendmentLock

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int lockingState = 1; try { //turn locking on StlDoc.setBatchTradeAmendmentLock(lockingState); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.setBatchTradeAmendmentLock Failed:\n" + oex.getMessage() + "\n"); } } }

### `updateDetailActualAmount`

```java
@Deprecated public static int updateDetailActualAmount(int document_num, int event_num, double actual_amount) throws com.olf.openjvs.OException
```

Deprecated.

**Parameters**
- document_num - The document number from the stldoc_header table.
- event_num - The specific event on the document that needs to be modified.
- actual_amount - The value to set in the table.

**Returns:** OLF_RETURN_SUCCEED for success. OLF_RETURN_APP_FAILURE for success.

**Throws**
- com.olf.openjvs.OException - OExecption if function fails for any reason.

**AvsFunction:** SCRIPT_STLDOC_UpdateDetailActualAmountDeprecated

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num, event_num, retval; document_num = 20100; event_num = 21055; try { retval = StlDoc.updateDetailActualAmount(document_num, event_num, 100.0); } catch (OException e) { OConsole.oprint("StlDoc.updateDetailActualAmount Failed:\n" + e.getMessage() + "\n"); } } }

### `updateHeaderExtNum`

```java
public static int updateHeaderExtNum(int document_num, long doc_external_num) throws com.olf.openjvs.OException
```

This function updates the doc_external_num value in the stldoc_header table for a particular document. MINIMUM_SYSTEM_VERSION: V12 SECURITY: 44331 is required to run function.

**Parameters**
- document_num - The document number from the stldoc_header table.
- doc_external_num - The external number to set on the document.

**Returns:** OLF_RETURN_SUCCEED for success. OLF_RETURN_APP_FAILURE for success.

**Throws**
- com.olf.openjvs.OException - OExecption if function fails for any reason.

**AvsFunction:** SCRIPT_STLDOC_UpdateHeaderExtNum

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num, retval; document_num = 20100; try { retval = StlDoc.updateHeaderExtNum(document_num, 64555624358997); } catch (OException e) { OConsole.oprint("StlDoc.updateHeaderExtNum Failed:\n" + e.getMessage() + "\n"); } } }

### `updateHeaderExtDate`

```java
public static int updateHeaderExtDate(int document_num, int doc_external_date) throws com.olf.openjvs.OException
```

This function updates the doc_external_date value in the stldoc_header table for a particular document. MINIMUM_SYSTEM_VERSION: V12 SECURITY: 44332 is required to run function.

**Parameters**
- document_num - The document number from the stldoc_header table.
- doc_external_date - The external date to set on the document.

**Returns:** OLF_RETURN_SUCCEED for success. OLF_RETURN_APP_FAILURE for success.

**Throws**
- com.olf.openjvs.OException - OExecption if function fails for any reason.

**AvsFunction:** SCRIPT_STLDOC_UpdateHeaderExtDate

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num, retval; document_num = 20100; try { retval = StlDoc.updateHeaderExtDate(document_num, ); } catch (OException e) { OConsole.oprint("StlDoc.updateHeaderExtDate Failed:\n" + e.getMessage() + "\n"); } } }

### `updateHeaderRefDate`

```java
public static int updateHeaderRefDate(int document_num, int doc_reference_date) throws com.olf.openjvs.OException
```

This function updates the doc_reference_date value in the stldoc_header table for a particular document. MINIMUM_SYSTEM_VERSION: V12 SECURITY: 44333 is required to run function.

**Parameters**
- document_num - The document number from the stldoc_header table.
- doc_reference_date - The reference date to set on the document.

**Returns:** OLF_RETURN_SUCCEED for success. OLF_RETURN_APP_FAILURE for success.

**Throws**
- com.olf.openjvs.OException - OExecption if function fails for any reason.

**AvsFunction:** SCRIPT_STLDOC_UpdateHeaderRefDate

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num, retval; document_num = 20100; try { retval = StlDoc.updateHeaderRefDate(document_num, ); } catch (OException e) { OConsole.oprint("StlDoc.updateHeaderRefDate Failed:\n" + e.getMessage() + "\n"); } } }

### `updateHeaderTotalAmount`

```java
public static int updateHeaderTotalAmount(int document_num, double doc_total_amount, int doc_total_unit, int doc_total_currency) throws com.olf.openjvs.OException
```

This function updates the doc_total_amount value in the stldoc_header table for a particular document. MINIMUM_SYSTEM_VERSION: V12 SECURITY: 44334 is required to run function.

**Parameters**
- document_num - The document number from the stldoc_header table.
- doc_total_amount - The total amount to set on the document.
- doc_total_unit - The total amount's unit.
- doc_total_currency - The total amount's unit currency.

**Returns:** OLF_RETURN_SUCCEED for success. OLF_RETURN_APP_FAILURE for success.

**Throws**
- com.olf.openjvs.OException - OExecption if function fails for any reason.

**AvsFunction:** SCRIPT_STLDOC_UpdateHeaderTotalAmount

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num, retval; document_num = 20100; try { retval = StlDoc.updateHeaderTotalAmount(document_num, 300.00, 0, 0); } catch (OException e) { OConsole.oprint("StlDoc.updateHeaderTotalAmount Failed:\n" + e.getMessage() + "\n"); } } }

### `updateDetailSettleAmount`

```java
public static int updateDetailSettleAmount(int document_num, long event_num, double settle_amount) throws com.olf.openjvs.OException
```

This function updates the settle_amount value in the stldoc_details table for the specified event on a document. It would normally be used in a Generation Script to update the event value saved with the document. The Toolkit function has been added to versions 70R6+ MINIMUM_SYSTEM_VERSION: V14 SECURITY: 44312 (ACCESS_STLDOC_AVS_UPDATE_DTL_STLAMT) is needed to update the settle amount.

**Parameters**
- document_num - The document number for the document that will be updated.
- event_num - The event on the document that specifies which settle amount will be updated.
- settle_amount - The new value for the settle amount.

**Returns:** OLF_RETURN_SUCCEED for success.

**Throws**
- com.olf.openjvs.OException - OExecption if function fails for any reason.

**AvsFunction:** STLDOC_UpdateDetailSettleAmount

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 20100; long eventNumber = 21055; double settleAmount = 100.00; try { // Update specified document event details settle amount StlDoc.updateDetailSettleAmount(documentNumber, eventNumber, settleAmount); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.updateDetailSettleAmount Failed:\n" + oex.getMessage() + "\n"); } } }

### `updateDetailParaPosition`

```java
public static int updateDetailParaPosition(int document_num, long event_num, double para_position) throws com.olf.openjvs.OException
```

This function updates the para_position value in the stldoc_details table for a specified event on a document. It would normally be used in a Generation Script to update the value saved with the document. The Toolkit function has been added to versions 70R6+ MINIMUM_SYSTEM_VERSION: V14 SECURITY: 44313 (ACCESS_STLDOC_AVS_UPDATE_DTL_PARAPOS) is need to update the para position.

**Parameters**
- document_num - The document number for the document that will be updated.
- event_num - The event on the document that specifies which para position will be modified.
- para_position - The new value of the para position.

**Returns:** OLF_RETURN_SUCCEED for success.

**Throws**
- com.olf.openjvs.OException - OExecption if function fails for any reason.

**AvsFunction:** STLDOC_UpdateDetailParaPosition

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 20100; long eventNumber = 21055; double paraPosition = 100.00; try { // Update specified document event details para position StlDoc.updateDetailParaPosition(documentNumber, eventNumber, paraPosition); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.updateDetailParaPosition Failed:\n" + oex.getMessage() + "\n"); } } }

### `updateDetailTranPosition`

```java
public static int updateDetailTranPosition(int document_num, long event_num, double tran_position) throws com.olf.openjvs.OException
```

This function updates the tran_position value in the stldoc_details table for a specified event on a document. It would normally be used in a Generation Script to update the value saved with the document. The Toolkit function has been added to versions 70R6+ MINIMUM_SYSTEM_VERSION: V14 SECURITY: 44314 (ACCESS_STLDOC_AVS_UPDATE_STL_TRANPOS) is required to update the tran position.

**Parameters**
- document_num - The document number for the document that will be updated.
- event_num - The event on the document that specifies which tran position will be modified.
- tran_position - The new value of the tran position.

**Returns:** OLF_RETURN_SUCCEED for success.

**Throws**
- com.olf.openjvs.OException - OExecption if function fails for any reason.

**AvsFunction:** STLDOC_UpdateDetailTranPosition

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 20100; long eventNumber = 21055; double tranPosition = 100.00; try { // Update specified document event details para position StlDoc.updateDetailTranPosition(documentNumber, eventNumber, tranPosition); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.updateDetailParaPosition Failed:\n" + oex.getMessage() + "\n"); } } }

### `addEventToDoc`

```java
public static int addEventToDoc(int document_num, long event_num) throws com.olf.openjvs.OException
```

This function allows the user to add an existing event to an existing Settlement Desktop document. The event cannot already be on a document of the same Document Type. Note that the grouping criteria specified in the Settlement Desktop Definition that the document was created under is not checked to see if it would allow this event. ASSOCIATED_GUI_PROCESS: Settlement Desktop. Right click on an event with document_num = 0, and select "Add To Document". MINIMUM_SYSTEM_VERSION: V14 SECURITY: Security privilege 44319 (ACCESS_STLDOC_AVS_ADD_EVENT_TO_DOC) is required.

**Parameters**
- document_num - The document that the data is attached to.
- event_num - The event number to add to the document.

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException due to missing security privilege, database error, or invalid parameters.

**AvsFunction:** STLDOC_AddEventToDoc

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num = 24660; long event_num = 43555; StlDoc.addEventToDoc(document_num, event_num); } }

### `removeEventFromDoc`

```java
public static int removeEventFromDoc(int document_num, long event_num) throws com.olf.openjvs.OException
```

This function allows the user to remove an event from an existing Settlement Desktop document. The event specified cannot be the last event on the document. ASSOCIATED_GUI_PROCESS: Settlement Desktop window. Right click on an event to open the Context Menu, and select "Remove from Document". MINIMUM_SYSTEM_VERSION: V14 SECURITY: Security privilege 44320 is required.

**Parameters**
- document_num - The document that the data is attached to.
- event_num - The event number to remove from the document.

**Returns:** OLF_RETURN_SUCCEED on success, OLF_RETURN_APP_FAILURE on failure.

**Throws**
- com.olf.openjvs.OException - OException, if user doesnt have required security, or if parameters are invalid.

**AvsFunction:** STLDOC_RemoveEventFromDoc

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num = 24660; long event_num = 43555; StlDoc.removeEventFromDoc(document_num, event_num); } }

### `removeEventFromDoc`

```java
public static int removeEventFromDoc(int document_num, long event_num, int canceled_status) throws com.olf.openjvs.OException
```

This function allows the user to remove an event from an existing Settlement Desktop document. The event specified cannot be the last event on the document, unless the user provides a valid value for the canceled_status parameter, and has permission to remove the last event. In this case, the event will not actually be removed, but instead the document will be canceled by processing it to the specified status. If the document is controlled by a TPM workflow, the workflow will be aborted if possible. ASSOCIATED_GUI_PROCESS: Settlement Desktop window. Right click on an event to open the Context Menu, and select "Remove from Document". The last event cannot be removed this way. The document must instead be processed to a cancelled status. MINIMUM_SYSTEM_VERSION: V14 SECURITY: Security privilege 44320 is required. If user is attempting to remove the last event from a document then security privilege 44326 is also required.

**Parameters**
- document_num - The document that the data is attached to.
- event_num - The event number to remove from the document.
- canceled_status - An authorized Document Status that is configured with the "Cancel Document" flag set to true in the Document Status window. If the user wishes to remove the last event, this parameter must be provided. The event will not actually be removed, but the document will be processed to this status and canceled. If set to 0, the last event cannot be removed.

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException due to missing security privilege, database error, or invalid parameters.

**AvsFunction:** STLDOC_RemoveEventFromDoc

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num = 24660; long event_num = 43555; int next_status = 8; // If we want to remove the last event from document 24660, // we must specify the Canceled Status (in this case, its internal id is 8). // If 43555 is the last event, then the document will // be processed to status 8 and canceled, which frees the event. StlDoc.removeEventFromDoc(document_num, event_num, next_status); } }

### `getAnnotation`

```java
public static java.lang.String getAnnotation(int document_num) throws com.olf.openjvs.OException
```

Retrieve annotation of document if document_num provided. ASSOCIATED_GUI_PROCESS: Settlement Desktop. Right click on a row and select "Annotate Document" or "Annotate Event". MINIMUM_SYSTEM_VERSION: V14 SECURITY: 44304

**Parameters**
- document_num - document number

**Returns:** String on success, null on failure.

**Throws**
- com.olf.openjvs.OException - OException due to security failure or database error.

**AvsFunction:** STLDOC_GetAnnotation

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num = 0; String text; text = StlDoc.getAnnotation(document_num); if (text.isEmpty() == false){ OConsole.oprint(text); } } }

### `getAnnotation`

```java
public static java.lang.String getAnnotation(int document_num, long event_num) throws com.olf.openjvs.OException
```

Retrieve annotation of document if document_num provided and event_num is 0. Retrieve annotation of event if both document_num provided and event_num are provided. ASSOCIATED_GUI_PROCESS: Settlement Desktop. Right click on a row and select "Annotate Document" or "Annotate Event". MINIMUM_SYSTEM_VERSION: V14 SECURITY: 44304

**Parameters**
- document_num - document number
- event_num - event number

**Returns:** String on success, null on failure.

**Throws**
- com.olf.openjvs.OException - OException due to security failure or database error.

**AvsFunction:** STLDOC_GetAnnotation

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num = 0; long event_num = 0; int doc_version = 0; String text; text = StlDoc.getAnnotation(document_num, event_num); if (text.isEmpty() == false){ OConsole.oprint(text); } } }

### `getAnnotation`

```java
public static java.lang.String getAnnotation(int document_num, long event_num, int doc_version) throws com.olf.openjvs.OException
```

Retrieve annotation of document if document_num provided and event_num is 0. Retrieve annotation of event if both document_num provided and event_num are provided. ASSOCIATED_GUI_PROCESS: Settlement Desktop. Right click on a row and select "Annotate Document" or "Annotate Event". MINIMUM_SYSTEM_VERSION: V14 SECURITY: 44304

**Parameters**
- document_num - document number
- event_num - event number
- doc_version - Optional. If present, this version of the document is used. If not present, the latest version is retrieved.

**Returns:** String on success, null on failure.

**Throws**
- com.olf.openjvs.OException - OException due to security failure or database error.

**AvsFunction:** STLDOC_GetAnnotation

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num = 0; long event_num = 0; int doc_version = 0; String text; text = StlDoc.getAnnotation(document_num, event_num, doc_version); if (text.isEmpty() == false){ OConsole.oprint(text); } } }

### `saveAnnotation`

```java
public static int saveAnnotation(java.lang.String annotate_text, int document_num) throws com.olf.openjvs.OException
```

Save new annotation of document if document_num provided and event_num is 0. Save new annotation of event if both document_num provided and event_num are provided. Provided annotate_text as empty string, the existing annotation will be removed. ASSOCIATED_GUI_PROCESS: Settlement Desktop. Right click on a row and select "Annotate Document" or "Annotate Event". MINIMUM_SYSTEM_VERSION: V14 SECURITY: 44305

**Parameters**
- annotate_text - Annotation text
- document_num - document number

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException due to secuirty failure or database error

**AvsFunction:** STLDOC_SaveAnnotation

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = StlDoc.saveAnnotation("Test the annotation function", 20155); } }

### `saveAnnotation`

```java
public static int saveAnnotation(java.lang.String annotate_text, int document_num, int doc_version) throws com.olf.openjvs.OException
```

Save new annotation of document if document_num provided and event_num is 0. Save new annotation of event if both document_num provided and event_num are provided. Provided annotate_text as empty string, the existing annotation will be removed. ASSOCIATED_GUI_PROCESS: Settlement Desktop. Right click on a row and select "Annotate Document" or "Annotate Event". MINIMUM_SYSTEM_VERSION: V14 SECURITY: 44305

**Parameters**
- annotate_text - Annotation text
- document_num - document number
- doc_version - Optional. If provided, the annotation will be attached to this specific event on the document. If not provided, it is attached to the document itself.

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException due to secuirty failure, database error or invalid parameters

**AvsFunction:** STLDOC_SaveAnnotation

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int retval; int document_num = 24660; retval = StlDoc.saveAnnotation("Test the annotation function", document_num, 1); } }

### `saveAnnotation`

```java
public static int saveAnnotation(java.lang.String annotate_text, int document_num, int doc_version, long event_num) throws com.olf.openjvs.OException
```

Save new annotation of document if document_num provided and event_num is 0. Save new annotation of event if both document_num provided and event_num are provided. Provided annotate_text as empty string, the existing annotation will be removed. ASSOCIATED_GUI_PROCESS: Settlement Desktop. Right click on a row and select "Annotate Document" or "Annotate Event". MINIMUM_SYSTEM_VERSION: V14 SECURITY: 44305

**Parameters**
- annotate_text - Annotation text
- document_num - document number
- doc_version - Optional. If provided, the annotation will be attached to this specific event on the document. If not provided, it is attached to the document itself.
- event_num - event_number

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException due to secuirty failure, database error, or invalid parameters

**AvsFunction:** STLDOC_SaveAnnotation

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int retval; int document_num = 24660; long event_num = 43555; retval = StlDoc.saveAnnotation("Test the annotation function", document_num, 1, event_num); } }

### `updateDetailActualAmount`

```java
public static int updateDetailActualAmount(int document_num, long event_num, double actual_amount) throws com.olf.openjvs.OException
```

This function updates the actual_amount value in the stldoc_details table for a specified event on a document. MINIMUM_SYSTEM_VERSION: V14 SECURITY: 44330 (ACCESS_STLDOC_AVS_UPDATE_DTL_ACTUALAMT) is required to update the actual amount.

**Parameters**
- document_num - The document number for the document that will be updated.
- event_num - The event on the document that specifies which actual amount will be modified.
- actual_amount - The new value of the actual amount.

**Returns:** OLF_RETURN_SUCCEED for success.

**Throws**
- com.olf.openjvs.OException - OExecption if function fails for any reason.

**AvsFunction:** SCRIPT_STLDOC_UpdateDetailActualAmount

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 20100; long eventNumber = 21055; double actualAmount = 100.00; try { // Update specified document event details actual amount StlDoc.updateDetailActualAmount(documentNumber, eventNumber, actualAmount); } catch (OException e) { // Caught Exception - output to console OConsole.oprint("StlDoc.updateDetailActualAmount Failed:\n" + e.getMessage() + "\n"); } } }

### `updateHeaderDocIssueDate`

```java
public static int updateHeaderDocIssueDate(int document_num, int jd) throws com.olf.openjvs.OException
```

Update the document issue date on the settlement desktop document. ASSOCIATED_GUI_PROCESS: Setllement Desktop window. Column "Document Issue Date" is editable. MINIMUM_SYSTEM_VERSION: V14 SECURITY: 44335

**Parameters**
- document_num - The document number from the stldoc_header table.
- jd - The issue date to set on the document.

**Returns:** OLF_RETURN_SUCCEED OLF_RETURN_APP_FAILURE

**Throws**
- com.olf.openjvs.OException - OException if security failure or database error

**AvsFunction:** SCRIPT_STLDOC_UpdateHeaderDocIssueDate

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class updateDocIssueDate implements IScript { public void execute(IContainerContext context) throws OException { int document_num = 48858; int doc_issue_date = ODateTime.strDateTimeToDate("31-Jan-2009"); try { StlDoc.updateHeaderDocIssueDate(document_num, doc_issue_date); } catch (OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `updateHeaderBusinessDate`

```java
public static int updateHeaderBusinessDate(int document_num, int business_date) throws com.olf.openjvs.OException
```

Update the business date on a settlement desktop document. MINIMUM_SYSTEM_VERSION: V14 SECURITY: 44336

**Parameters**
- document_num - The document number from the stldoc_header table.
- business_date - The business date to set on the document.

**Returns:** OLF_RETURN_SUCCEED OLF_RETURN_APP_FAILURE

**Throws**
- com.olf.openjvs.OException - OException due to security failure or database error

**AvsFunction:** SCRIPT_STLDOC_UpdateHeaderBusinessDate

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class updateBusinessDate implements IScript { public void execute(IContainerContext context) throws OException { int document_num = 48858; int business_date = ODateTime.strDateTimeToDate("31-Jan-2009"); try { StlDoc.updateHeaderBusinessDate(document_num, business_date); } catch (OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `retrieveAuthorizedDefinitions`

```java
public static int retrieveAuthorizedDefinitions(com.olf.openjvs.Table DefinitionTable) throws com.olf.openjvs.OException
```

Retrieve table of Settlement Desktop definitions that are authorized for the user. On successful completion, table will contain two columns: "stldoc_def_id" - COL_INT "stldoc_def_name" - COL_STRING MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- DefinitionTable - Table pointer that will be emptied and contain the authorized definitions returned by the function.

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException due to invalid parameter or database error.

**AvsFunction:** SCRIPT_STLDOC_RetrieveAuthorizedDefinitions

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table defs = Table.tableNew(); try { // Retrieve a list of authorized Settlement Desktop definitions StlDoc.retrieveAuthorizedDefinitions(defs); defs.viewTable(); } catch(OException e) { // Caught Exception - output to console OConsole.oprint("StlDoc.retrieveAuthorizedDefinitions Failed:\n" + oex.getMessage() + "\n"); } defs.destroy(); } }

### `retrieveUndesignatedEvents`

```java
public static int retrieveUndesignatedEvents(java.lang.String DefinitionName, com.olf.openjvs.Table EventData) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `retrieveUndesignatedEvents`

```java
public static int retrieveUndesignatedEvents(java.lang.String DefinitionName, com.olf.openjvs.Table EventData, boolean StandardDataFlag) throws com.olf.openjvs.OException
```

This function runs a Settlement Desktop definition and returns the event data in table EventData. Only events that do not belong to a document are returned. If DefinitionName is null or blank, all Definitions authorized for the user will be run sequentially and the results from each will be appended to EventData. If StandardDataFlag is set to true, EventData will contain only the following columns. If set to false, EventData will also contain all columns that are normally returned when the query is run in the Settlement Desktop window. Opon completion, EventData will contain the following columns: "stldoc_def_id", "query_name", "stldoc_template_id", "detail_row", "sequence_num", "deal_tracking_num", "tran_num", "tran_reference", "tran_currency", "tran_unit", "tran_position", "trade_date", "event_num", "event_source", "portfolio_id", "internal_lentity", "internal_bunit", "external_lentity", ?external_bunit", "toolset", "ins_num", "ins_type", "ins_sub_type", "ticker", "idx_group", "idx_subgroup", "buy_sell", "event_type", "cflow_type", "delivery_type", "delivery_ccy", "delivery_unit", "int_settle_id", "int_account_id", "ext_settle_id", "ext_account_id", "internal_conf_status", "tran_settle_date", "settle_type", "settle_ccy", "settle_unit", "curr_settle_amount", "ext_bunit_id", "ext_lentity_id", "event_party_agreement_id" "master_netting_agreement" MINIMUM_SYSTEM_VERSION: V12 SECURITY: Security privilege 44337 (ACCESS_STLDOC_AVS_RETRIEVE_UNDESIGNATED_EVENTS) is required.

**Parameters**
- DefinitionName - Settlement Desktop Definiton name
- EventData - Table pointer of table that contains EventData
- StandardDataFlag - if TRUE, only return standard columns. If FALSE, return all columns.

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException due to invalid parameter, security failure or database error.

**AvsFunction:** SCRIPT_STLDOC_RetrieveUndesignatedEvents

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table EventData = Table.tableNew(); try { // Retrieve Formatted Data into an Allocated Table StlDoc.retrieveUndesignatedEvents("Commodity Confirm", EventData, true); EventData.viewTable(); } catch(OException e) { OConsole.oprint("Error - " + e.getMessage()); } EventData.destroy(); } }

### `setDocumentSendStatusByVersion`

```java
public static int setDocumentSendStatusByVersion(int document_num, int doc_version, STLDOC_SEND_STATUS send_status) throws com.olf.openjvs.OException
```

This function updates the "send_status" column in the stldoc_output_log table. It updates the most recent entry for the specified document_num and doc_version. If doc_verson is set to -1, then it updates the most recent entry regardless of version. The "send_date" column will be updated to the current date. ASSOCIATED_GUI_PROCESS: Settlement Desktop, Output Management Tab. Right-click on a row with send_status = Pending. You can select either "Reset Send Status - Passed" or "Reset Send Status - Failed" MINIMUM_SYSTEM_VERSION: V15 SECURITY: Security Privilege 44343 (ACCESS_STLDOC_AVS_UPDATE_OUTSENDSTATUS) is required to update the send status

**Parameters**
- document_num - number of the Settlement Desktop Document to be updated.
- doc_version - version number of document to be updated. If set to -1, then the most recent output row for document number will be updated, regardless of version.
- send_status - The new value of the send status (member of STLDOC_SEND_STATUS enumeration).

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException due to missing security, invalid parameters, or no entry to update in stldoc_output_log table.

**AvsFunction:** SCRIPT_STLDOC_SetSendStatusByVersion

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 20277; int documentVersion = -1; //update most recent version STLDOC_SEND_STATUS newSendStatus = STLDOC_SEND_STATUS.STLDOC_SEND_STATUS_PENDING; try { //Set the send status for the specified document and version StlDoc.setDocumentSendStatusByVersion(documentNumber, documentVersion, newSendStatus); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.setDocumentSendStatusByVersion Failed:\n" + oex.getMessage() + "\n"); } } }

### `setDocumentSendStatusBySeqNum`

```java
public static int setDocumentSendStatusBySeqNum(int document_num, int doc_output_seqnum, STLDOC_SEND_STATUS send_status) throws com.olf.openjvs.OException
```

This function updates the "send_status" column in the stldoc_output_log table. It updates the single entry specified by document_num and doc_output_seqnum. Only the entry with doc_output_subseqnum = 1 will be updated. The "send_date" column will be updated to the current date. ASSOCIATED_GUI_PROCESS: Settlement Desktop, Output Management Tab. Right-click on a row with send_status = Pending. Can select either "Reset Send Status - Passed" or "Reset Send Status - Failed" MINIMUM_SYSTEM_VERSION: V15 SECURITY: Securiity Privilege 44343 (ACCESS_STLDOC_AVS_UPDATE_OUTSENDSTATUS) is required to update the send status)

**Parameters**
- document_num - Document number of Settlement Desktop document to be updated.
- doc_output_seqnum - sequence number of output in stldoc_output_log table.
- send_status - new value of the send status (member of STLDOC_SEND_STATUS enumeration).

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException due to missing security, invalid parameters, or no entry to update in stldoc_output_log table.

**AvsFunction:** SCRIPT_STLDOC_SetSendStatusBySeqNum

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 20277; int documentSequenceNumber = 1; STLDOC_SEND_STATUS newSendStatus = STLDOC_SEND_STATUS.STLDOC_SEND_STATUS_PENDING; try { //Set the send status for the specified document with the specified sequence number StlDoc.setDocumentSendStatusBySeqNum(documentNumber, documentSequenceNumber, newSendStatus); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.setDocumentSendStatusBySeqNum Failed:\n" + oex.getMessage() + "\n"); } } }

### `purgeStoredOutputByDocNum`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE purgeStoredOutputByDocNum(int document_num) throws com.olf.openjvs.OException
```

This function will delete back office document output that is stored in the database, by document number. ASSOCIATED_GUI_PROCESS: Settlement Desktop window, menu items 'Purge All Stored Output Except Most Recent' and 'Purge All Stored Output'. MINIMUM_SYSTEM_VERSION: V12 SECURITY: Security privilege 44339 (ACCESS_STLDOC_PURGESTOREDOUTPUTBYDOC) is required.

**Parameters**
- document_num - Back Office Document Number

**Returns:** This method returns OLF_RETURN_SUCCEED on success or throws an OException on failure.

**Throws**
- com.olf.openjvs.OException - OException due to database or security failure

**AvsFunction:** SCRIPT_STLDOC_PurgeStoredOutputByDocNum

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 49093; try { //purge output of document 49093; StlDoc.purgeStoredOutputByDocNum(documentNumber); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeStoredOutputByDocNum Failed:\n" + oex.getMessage() + "\n"); } } }

### `purgeStoredOutputByDocNum`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE purgeStoredOutputByDocNum(int document_num, boolean keep_most_recent) throws com.olf.openjvs.OException
```

This function will delete back office document output that is stored in the database, by document number. ASSOCIATED_GUI_PROCESS: Settlement Desktop window, menu items 'Purge All Stored Output Except Most Recent' and 'Purge All Stored Output. MINIMUM_SYSTEM_VERSION: V12 SECURITY: Security privilege 44340 (ACCESS_STLDOC_PURGESTOREDOUTPUTALLBYDOC) is required if keep_most_recent flag is set to false. If keep_most_recent flag is set to true, either 44339 (ACCESS_STLDOC_PURGESTOREDOUTPUTBYDOC) or 44340 (ACCESS_STLDOC_PURGESTOREDOUTPUTALLBYDOC) is required.

**Parameters**
- document_num - Back Office Document Number
- keep_most_recent - Keep most recent output for document

**Returns:** This method returns OLF_RETURN_SUCCEED on success or throws an OException on failure.

**Throws**
- com.olf.openjvs.OException - OException due to database or security failure

**AvsFunction:** SCRIPT_STLDOC_PurgeStoredOutputByDocNum

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class purgedocoutput1 implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 49093; boolean keepMostRecent = true; try { //purge output of document 49093; StlDoc.purgeStoredOutputByDocNum(documentNumber, keepMostRecent); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeStoredOutputByDocNum Failed:\n" + oex.getMessage() + "\n"); } } }

### `purgeStoredOutputByDocNum`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE purgeStoredOutputByDocNum(int document_num, boolean keep_most_recent, boolean purge_history) throws com.olf.openjvs.OException
```

This function will delete back office document output that is stored in the database, by document number. ASSOCIATED_GUI_PROCESS: Settlement Desktop window, menu items 'Purge All Stored Output Except Most Recent' and 'Purge All Stored Output'. MINIMUM_SYSTEM_VERSION: V14 SECURITY: Security privilege 44340 (ACCESS_STLDOC_PURGESTOREDOUTPUTALLBYDOC) is required if keep_most_recent flag is set to false. If keep_most_recent flag is set to true, either 44339 (ACCESS_STLDOC_PURGESTOREDOUTPUTBYDOC) or 44340 (ACCESS_STLDOC_PURGESTOREDOUTPUTALLBYDOC) is required. If purge_history is set to true, 44341 (ACCESS_STLDOC_PURGESTOREDOUTPUTHIST) is required.

**Parameters**
- document_num - Back Office Document Number
- keep_most_recent - Keep Most Recent Output For Document
- purge_history - Purge history tables also (dir_node_history and file_object_h)

**Returns:** This method returns OLF_RETURN_SUCCEED on success or throws an OException on failure.

**Throws**
- com.olf.openjvs.OException - OException due to database or security failure

**AvsFunction:** SCRIPT_STLDOC_PurgeStoredOutputByDocNum

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 49093; boolean keepMostRecent = true; boolean purgeHistory = false; try { //purge output of document 49093; StlDoc.purgeStoredOutputByDocNum(documentNumber, keepMostRecent, purgeHistory); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeStoredOutputByDocNum Failed:\n" + oex.getMessage() + "\n"); } } }

### `purgeStoredOutputByDocNumQryID`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE purgeStoredOutputByDocNumQryID(int unique_id) throws com.olf.openjvs.OException
```

This function will delete back office document output that is stored in the database, by document number. ASSOCIATED_GUI_PROCESS: Settlement Desktop window, menu items 'Purge All Stored Output Except Most Recent' and 'Purge All Stored Output'. MINIMUM_SYSTEM_VERSION: V12 SECURITY: Security privilege 44339 (ACCESS_STLDOC_PURGESTOREDOUTPUTBYDOC) is require.

**Parameters**
- unique_id - Query result unique id in the query_result table (results must contain Back Office Document numbers)

**Returns:** This method returns OLF_RETURN_SUCCEED on success or throws an OException on failure.

**Throws**
- com.olf.openjvs.OException - OException due to database or security failure

**AvsFunction:** SCRIPT_STLDOC_PurgeStoredOutputByDocNumQryID

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class purgedocoutput2 implements IScript { public void execute(IContainerContext context) throws OException { Table data = Table.tableNew(""); data.addCol("document_num", COL_TYPE_ENUM.COL_INT); data.addRow(); data.setInt(1, 1, 49093); int query_id = 0; try { query_id = Query.tableQueryInsert(data, "document_num"); //insert into query_result table //purge document output StlDoc.purgeStoredOutputByDocNumQryID(query_id); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeStoredOutputByDocNumQryID Failed:\n" + oex.getMessage() + "\n"); } finally { data.dispose(); if(query_id > 0) Query.clear(query_id); } } }

### `purgeStoredOutputByDocNumQryID`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE purgeStoredOutputByDocNumQryID(int unique_id, boolean keep_most_recent) throws com.olf.openjvs.OException
```

This function will delete back office document output that is stored in the database, by document number. ASSOCIATED_GUI_PROCESS: Settlement Desktop window, menu items 'Purge All Stored Output Except Most Recent' and 'Purge All Stored Output'. MINIMUM_SYSTEM_VERSION: V12 SECURITY: Security privilege 44340 (ACCESS_STLDOC_PURGESTOREDOUTPUTALLBYDOC) is required if keep_most_recent flag is set to false. If keep_most_recent flag is set to true, either 44339 (ACCESS_STLDOC_PURGESTOREDOUTPUTBYDOC) or 44340 (ACCESS_STLDOC_PURGESTOREDOUTPUTALLBYDOC) is required.

**Parameters**
- unique_id - Query result unique id in the query_result table (results must contain Back Office Document numbers)
- keep_most_recent - Keep most recent output for document

**Returns:** This method returns OLF_RETURN_SUCCEED on success or throws an OException on failure.

**Throws**
- com.olf.openjvs.OException - OException due to database or security failure

**AvsFunction:** SCRIPT_STLDOC_PurgeStoredOutputByDocNumQryID

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class purgedocoutput2 implements IScript { public void execute(IContainerContext context) throws OException { Table data = Table.tableNew(""); data.addCol("document_num", COL_TYPE_ENUM.COL_INT); data.addRow(); data.setInt(1, 1, 49093); boolean keepMostRecent = true; int query_id = 0; try { query_id = Query.tableQueryInsert(data, "document_num"); //insert into query_result table //purge document output StlDoc.purgeStoredOutputByDocNumQryID(query_id, keepMostRecent); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeStoredOutputByDocNumQryID Failed:\n" + oex.getMessage() + "\n"); } finally { data.dispose(); if(query_id > 0) Query.clear(query_id); } } }

### `purgeStoredOutputByDocNumQryID`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE purgeStoredOutputByDocNumQryID(int unique_id, boolean keep_most_recent, boolean purge_history) throws com.olf.openjvs.OException
```

This function will delete back office document output that is stored in the database, by document number. ASSOCIATED_GUI_PROCESS: Settlement Desktop window, menu items 'Purge All Stored Output Except Most Recent' and 'Purge All Stored Output'. MINIMUM_SYSTEM_VERSION: V14 SECURITY: Security privilege 44340 (ACCESS_STLDOC_PURGESTOREDOUTPUTALLBYDOC) is required if keep_most_recent flag is set to false. If keep_most_recent flag is set to true, either 44339 (ACCESS_STLDOC_PURGESTOREDOUTPUTBYDOC) or 44340 (ACCESS_STLDOC_PURGESTOREDOUTPUTALLBYDOC) is required. If purge_history is set to true, 44341 (ACCESS_STLDOC_PURGESTOREDOUTPUTHIST) is required.

**Parameters**
- unique_id - Query result unique id in the query_result table (results must contain Back Office Document numbers)
- keep_most_recent - Keep most recent output for document
- purge_history - Purge history tables also (dir_node_history and file_object_h)

**Returns:** This method returns OLF_RETURN_SUCCEED on success or throws an OException on failure.

**Throws**
- com.olf.openjvs.OException - OException due to database or security failure

**AvsFunction:** SCRIPT_STLDOC_PurgeStoredOutputByDocNumQryID

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table data = Table.tableNew(""); data.addCol("document_num", COL_TYPE_ENUM.COL_INT); data.addRow(); data.setInt(1, 1, 49093); boolean keepMostRecent = true; boolean purgeHistory = false; int query_id = 0; try { query_id = Query.tableQueryInsert(data, "document_num"); //insert into query_result table //purge document output StlDoc.purgeStoredOutputByDocNumQryID(query_id, keepMostRecent, purgeHistory); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeStoredOutputByDocNumQryID Failed:\n" + oex.getMessage() + "\n"); } finally { data.dispose(); if(query_id > 0) Query.clear(query_id); } } }

### `purgeStoredOutput`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE purgeStoredOutput(java.lang.String dir_node_path) throws com.olf.openjvs.OException
```

This function will delete back office document output that is stored in the database, by dir node path name. ASSOCIATED_GUI_PROCESS: Settlement Desktop window, under create and manage tab. Click on 'Saved Documents' to open table of stored output. User can purge individual entries. MINIMUM_SYSTEM_VERSION: V12 SECURITY: Security privilege 44338 (ACCESS_STLDOC_PURGESTOREDOUTPUT) is required to purge outputs.

**Parameters**
- dir_node_path - Directory Node Pathname of output file

**Returns:** This method returns OLF_RETURN_SUCCEED on success or throws an OException on failure.

**Throws**
- com.olf.openjvs.OException - OException due to database or security failure

**AvsFunction:** SCRIPT_STLDOC_PurgeStoredOutput

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { String nodename = "/Documents/Settlements Desktop/XML_49093_42.xml"; try { //purge document output StlDoc.purgeStoredOutput(nodename); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeStoredOutput Failed:\n" + oex.getMessage() + "\n"); } } }

### `purgeStoredOutput`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE purgeStoredOutput(java.lang.String dir_node_path, boolean purge_history) throws com.olf.openjvs.OException
```

This function will delete back office document output that is stored in the database, by dir node path name. ASSOCIATED_GUI_PROCESS: Settlement Desktop window, under create and manage tab. Click on 'Saved Documents' to open table of stored output. The user can purge individual entries. MINIMUM_SYSTEM_VERSION: V14 SECURITY: Security privilege 44338 (ACCESS_STLDOC_PURGESTOREDOUTPUT) is required to purge outputs. If purge_history is set to true, 44341 (ACCESS_STLDOC_PURGESTOREDOUTPUTHIST) is also required.

**Parameters**
- dir_node_path - Directory Node Pathname of output file
- purge_history - Purge history tables also (dir_node_history and file_object_h)

**Returns:** This method returns OLF_RETURN_SUCCEED on success or throws an OException on failure.

**Throws**
- com.olf.openjvs.OException - OException due to database or security failure

**AvsFunction:** SCRIPT_STLDOC_PurgeStoredOutput

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { String nodename = "/Documents/Settlements Desktop/XML_49093_42.xml"; try { //purge document output StlDoc.purgeStoredOutput(nodename, false); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeStoredOutput Failed:\n" + oex.getMessage() + "\n"); } } }

### `purgeStoredOutputByNodeIDQry`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE purgeStoredOutputByNodeIDQry(int unique_id) throws com.olf.openjvs.OException
```

This function will delete back office document output that is stored in the database, by dir node id. ASSOCIATED_GUI_PROCESS: Settlement Desktop window, under create and manage tab. Click on 'Saved Documents' to open table of stored output. User can purge individual entries. MINIMUM_SYSTEM_VERSION: V12 SECURITY: Security privilege 44338 (ACCESS_STLDOC_PURGESTOREDOUTPUT) is required to purge outputs.

**Parameters**
- unique_id - Query Result unique id (the unique id must be for the query_result table). Result must contain dir node id's.

**Returns:** This method returns OLF_RETURN_SUCCEED on success or throws an OException on failure.

**Throws**
- com.olf.openjvs.OException - OException due to database or security failure

**AvsFunction:** SCRIPT_STLDOC_PurgeStoredOutputByNodeIDQryID

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table data = Table.tableNew(""); data.addCol("dir_node_id", COL_TYPE_ENUM.COL_INT); data.addRow(); data.setInt(1, 1, 29582); //add dir node ID for first output data.addRow(); data.setInt(1, 2, 29581); //add dir node ID for second output int query_id2 = 0; try { query_id2 = Query.tableQueryInsert(data, "dir_node_id"); //insert into query_result table //purge document output StlDoc.purgeStoredOutputByNodeIDQry(query_id2); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeStoredOutputByNodeIDQry Failed:\n" + oex.getMessage() + "\n"); } finally { data.dispose(); if(query_id2 > 0) Query.clear(query_id2); } } }

### `purgeStoredOutputByNodeIDQry`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE purgeStoredOutputByNodeIDQry(int unique_id, boolean purge_history) throws com.olf.openjvs.OException
```

This function will delete back office document output that is stored in the database, by dir node id. ASSOCIATED_GUI_PROCESS: Settlement Desktop window, under create and manage tab. Click on 'Saved Documents' to open table of stored output. User can purge individual entries. MINIMUM_SYSTEM_VERSION: V14 SECURITY: Security privilege 44338 (ACCESS_STLDOC_PURGESTOREDOUTPUT) is required to purge outputs. If purge_history is set to true, 44341 (ACCESS_STLDOC_PURGESTOREDOUTPUTHIST) is also required.

**Parameters**
- unique_id - Query Result unique id (the unique id must be for the query_result table). Result must contain dir node id's.
- purge_history - Purge history tables also (dir_node_history and file_object_h)

**Returns:** This method returns OLF_RETURN_SUCCEED on success or throws an OException on failure.

**Throws**
- com.olf.openjvs.OException - OException due to database or security failure

**AvsFunction:** SCRIPT_STLDOC_PurgeStoredOutputByNodeIDQryID

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table data = Table.tableNew(""); data.addCol("dir_node_id", COL_TYPE_ENUM.COL_INT); data.addRow(); data.setInt(1, 1, 29582); //add dir node ID for first output data.addRow(); data.setInt(1, 2, 29581); //add dir node ID for second output int query_id2 = 0; try { query_id2 = Query.tableQueryInsert(data, "dir_node_id"); //insert into query_result table //purge document output StlDoc.purgeStoredOutputByNodeIDQry(query_id2, false); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeStoredOutputByNodeIDQry Failed:\n" + oex.getMessage() + "\n"); } finally { data.dispose(); if(query_id2 > 0) Query.clear(query_id2); } } }

### `retrieveSwiftOutputLog`

```java
public static int retrieveSwiftOutputLog(com.olf.openjvs.Table log_table, com.olf.openjvs.Table param_table) throws com.olf.openjvs.OException
```

This method will retrieve entries from stldoc_output_log table for processing by processDocuments() method. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- log_table - Empty table. Will be populated by this method.
- param_table - Parameter table with the following columns: stale_event_time - int min_process_time - int chunk_size - int definition_list - table send_status_list - table

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException is thrown for all errors.

**AvsFunction:** STLDOC_RetrieveOutputLogEntries

**Example:** package com.customer.mytestplugins; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.StlDoc; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.Util; public class SimplePlugin implements IScript { @Override public void execute(IContainerContext context) throws OException { // TODO Auto-generated method stub final String DEFN_COL = "DefinitionList"; final String SEND_STATUS_COL = "SendStatusList"; Table argt; Table outputResults = null; Table stldocParams; Table logTbl; Table defnList; Table sendStatusList = null; // if null passed in then default status list (Pending, In-Process will be used String gatewayName; int iColNum = 0; int staleEventTime = 0; int minProcessTime = 0; int chunkSize = 3; int propRow; int numRows; int retVal; String sweeperEnabled = ""; OConsole.oprint("SwiftOutboundSweeper script started.\n"); argt = context.getArgumentsTable(); if ( (iColNum = argt.getColNum(DEFN_COL)) > 0) { defnList = argt.getTable("DefinitionList", 1); } else { defnList = null; } if ( (iColNum = argt.getColNum(SEND_STATUS_COL)) > 0) { sendStatusList = argt.getTable("SendStatusList", 1); } else { sendStatusList = null; } stldocParams = StlDoc.createSwiftOutputLogParamsTable(); stldocParams.addRow(); stldocParams.setInt("stale_event_time", 1, staleEventTime); stldocParams.setInt("min_process_time", 1, minProcessTime); stldocParams.setInt("chunk_size", 1, chunkSize); stldocParams.setTable("definition_list", 1, defnList.copyTable()); stldocParams.setTable("send_status_list", 1, sendStatusList.copyTable()); logTbl = Table.tableNew(); try{ retVal = StlDoc.retrieveSwiftOutputLog(logTbl, stldocParams); } catch(OException e){ OConsole.oprint("retrieveSwiftOutputLog() failed." + e.getMessage() + "\n"); } //logTbl.viewTable(); numRows = logTbl.getNumRows(); if(numRows > 0) { OConsole.oprint("Found " + numRows +" records to process.\n"); try{ outputResults = StlDoc.outputDocs(logTbl, 0, 1); } catch(OException e){ OConsole.oprint("outputDocs() failed." + e.getMessage() + "\n"); } //outputResults.viewTable(); } stldocParams.destroy(); logTbl.destroy(); OConsole.oprint("SwiftOutboundSweeper script finished.\n"); Util.exitSucceed(); } }

### `createSwiftOutputLogParamsTable`

```java
public static com.olf.openjvs.Table createSwiftOutputLogParamsTable() throws com.olf.openjvs.OException
```

Creates parameter table used to load processing entries from stldoc_output_log table MINIMUM_SYSTEM_VERSION: V14

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** STLDOC_CreateOutputLogParamTable

**Example:** package com.customer.mytestplugins; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.StlDoc; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.Util; public class SimplePlugin implements IScript { @Override public void execute(IContainerContext context) throws OException { // TODO Auto-generated method stub final String DEFN_COL = "DefinitionList"; final String SEND_STATUS_COL = "SendStatusList"; Table argt; Table outputResults = null; Table stldocParams; Table logTbl; Table defnList; Table sendStatusList = null; // if null passed in then default status list (Pending, In-Process will be used String gatewayName; int iColNum = 0; int staleEventTime = 0; int minProcessTime = 0; int chunkSize = 3; int propRow; int numRows; int retVal; String sweeperEnabled = ""; OConsole.oprint("SwiftOutboundSweeper script started.\n"); argt = context.getArgumentsTable(); if ( (iColNum = argt.getColNum(DEFN_COL)) > 0) { defnList = argt.getTable("DefinitionList", 1); } else { defnList = null; } if ( (iColNum = argt.getColNum(SEND_STATUS_COL)) > 0) { sendStatusList = argt.getTable("SendStatusList", 1); } else { sendStatusList = null; } stldocParams = StlDoc.createSwiftOutputLogParamsTable(); stldocParams.addRow(); stldocParams.setInt("stale_event_time", 1, staleEventTime); stldocParams.setInt("min_process_time", 1, minProcessTime); stldocParams.setInt("chunk_size", 1, chunkSize); stldocParams.setTable("definition_list", 1, defnList.copyTable()); stldocParams.setTable("send_status_list", 1, sendStatusList.copyTable()); logTbl = Table.tableNew(); try{ retVal = StlDoc.retrieveSwiftOutputLog(logTbl, stldocParams); } catch(OException e){ OConsole.oprint("retrieveSwiftOutputLog() failed." + e.getMessage() + "\n"); } //logTbl.viewTable(); numRows = logTbl.getNumRows(); if(numRows > 0) { OConsole.oprint("Found " + numRows +" records to process.\n"); try{ outputResults = StlDoc.outputDocs(logTbl, 0, 1); } catch(OException e){ OConsole.oprint("outputDocs() failed." + e.getMessage() + "\n"); } //outputResults.viewTable(); } stldocParams.destroy(); logTbl.destroy(); OConsole.oprint("SwiftOutboundSweeper script finished.\n"); Util.exitSucceed(); } }

### `updateOutputReturnStatus`

```java
public static int updateOutputReturnStatus(int document_num, int doc_output_seqnum, int return_status) throws com.olf.openjvs.OException
```

This method sets the return status, external reference text and external system id in the stldoc_output_log table for the specified Settlement Desktop document and output_sequence number. The entry with doc_output_subseqnum = 1 is updated. The external system ID is set to 0. The external reference text is set to "". The return statuses are defined in the Setup->Output Return Status screen. If this document number/sequence number is waiting in a TPM Output Document step, and the outbound document status for this document is one that is allowed to advance the TPM workflow, the workflow will advance to the next step. MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security Privilege 44315 (ACCESS_STLDOC_AVS_UPDATE_OUTRTNSTATUS) is required to set the return status, external reference text and external system id.

**Parameters**
- document_num - The document number of the record to update.
- doc_output_seqnum - The doc_output_seqnum of the record to update.
- return_status - The new return status for the record.

**Returns:** OLF_RETURN_SUCCEED on success, throws OException on error.

**Throws**
- com.olf.openjvs.OException - OException due to missing security privilege, or invalid parameters.

**AvsFunction:** STLDOC_UpdateOutputReturnStatus

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 20001; int documentOutputSequenceNumber = 1; int returnStatus = 5; //Approved try { //Set the return status, external reference and external system ID for the specified document and sequence number StlDoc.updateOutputReturnStatus(documentNumber, documentOutputSequenceNumber, returnStatus); } catch (OException e) { // Caught Exception - output to console OConsole.oprint("StlDoc.updateOutputReturnStatus Failed:\n" + oex.getMessage() + "\n"); } } }

### `updateOutputReturnStatus`

```java
public static int updateOutputReturnStatus(int document_num, int doc_output_seqnum, int return_status, java.lang.String external_ref) throws com.olf.openjvs.OException
```

This method sets the return status, external reference text and external system id in the stldoc_output_log table for the specified Settlement Desktop document and output_sequence number. The entry with doc_output_subseqnum = 1 is updated. The external system ID is set to 0. The return statuses are defined in the Setup->Output Return Status screen. If this document number/sequence number is waiting in a TPM Output Document step, and the outbound document status for this document is one that is allowed to advance the TPM workflow, the workflow will advance to the next step. MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security Privilege 44315 (ACCESS_STLDOC_AVS_UPDATE_OUTRTNSTATUS) is required to set the return status, external reference text and external system id.

**Parameters**
- document_num - The document number of the record to update.
- doc_output_seqnum - The doc_output_seqnum of the record to update.
- return_status - The new return status for the record.
- external_ref - The external reference text to set in the table. If omitted an empty string will be used.

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException due to missing security privilege, or invalid parameters.

**AvsFunction:** STLDOC_UpdateOutputReturnStatus

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 20001; int documentOutputSequenceNumber = 1; int returnStatus = 5; //Approved String externalReference = "ABCDEFG"; //some reference string try { //Set the return status, external reference and external system ID for the specified document and sequence number StlDoc.updateOutputReturnStatus(documentNumber, documentOutputSequenceNumber, returnStatus, externalReference); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.updateOutputReturnStatus Failed:\n" + oex.getMessage() + "\n"); } } }

### `updateOutputReturnStatus`

```java
public static int updateOutputReturnStatus(int document_num, int doc_output_seqnum, int return_status, java.lang.String external_ref, int external_system_id) throws com.olf.openjvs.OException
```

This method sets the return status, external reference text and external system id in the stldoc_output_log table for the specified Settlement Desktop document and output_sequence number. The entry with doc_output_subseqnum = 1 is updated. The return statuses are defined in the Setup->Output Return Status screen. If this document number/sequence number is waiting in a TPM Output Document step, and the outbound document status for this document is one that is allowed to advance the TPM workflow, the workflow will advance to the next step. MINIMUM_SYSTEM_VERSION: V15 SECURITY: Security Privilege 44315 (ACCESS_STLDOC_AVS_UPDATE_OUTRTNSTATUS) is required to set the return status, external reference text and external system id.

**Parameters**
- document_num - The document number of the record to update
- doc_output_seqnum - The doc_output_seqnum of the record to update.
- return_status - The new return status for the record.
- external_ref - The external reference text to set in the table.
- external_system_id - The external system id tto set in the table.

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException due to missing security privilege, or invalid parameters.

**AvsFunction:** STLDOC_UpdateOutputReturnStatus2

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 20001; int documentOutputSequenceNumber = 1; int returnStatus = 5; //Approved int externalSystemId = 3; //some system ID String externalReference = "ABCDEFG"; //some reference string try { //Set the return status, external reference and external system ID for the specified document and sequence number StlDoc.updateOutputReturnStatus(documentNumber, documentOutputSequenceNumber, returnStatus, externalReference, externalSystemId); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.updateOutputReturnStatus Failed:\n" + oex.getMessage() + "\n"); } } }

### `updateOutputReturnStatus`

```java
public static int updateOutputReturnStatus(int document_num, int doc_output_seqnum, int doc_output_subseqnum, int return_status) throws com.olf.openjvs.OException
```

This method sets the return status, external reference text and external system id in the stldoc_output_log table for the specified Settlement Desktop document and output_sequence number. The entry with doc_output_subseqnum = 1 is updated. The return statuses are defined in the Setup->Output Return Status screen. If this document number/sequence number is waiting in a TPM Output Document step, and the outbound document status for this document is one that is allowed to advance the TPM workflow, the workflow will advance to the next step. MINIMUM_SYSTEM_VERSION: V12 SECURITY: Security Privilege 44315 (ACCESS_STLDOC_AVS_UPDATE_OUTRTNSTATUS) is required to set the return status, external reference text and external system id.

**Parameters**
- document_num - The document number of the record to update.
- doc_output_seqnum - The doc_output_seqnum of the record to update.
- doc_output_subseqnum - The doc_output_subseqnum of the record to update.
- return_status - The new return status for the record.

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException due to missing security privilege, or invalid parameters.

**AvsFunction:** STLDOC_UpdateOutputReturnStatus3

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 20001; int documentOutputSequenceNumber = 1; int documentOutputSubSequenceNumber = 1; int returnStatus = 5; //Approved try { //Set the return status, external reference and external system ID for the specified document and sequence number StlDoc.updateOutputReturnStatus(documentNumber, documentOutputSequenceNumber, documentOutputSubSequenceNumber, returnStatus); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.updateOutputReturnStatus Failed:\n" + oex.getMessage() + "\n"); } } }

### `updateOutputReturnStatus`

```java
public static int updateOutputReturnStatus(int document_num, int doc_output_seqnum, int doc_output_subseqnum, int return_status, java.lang.String external_ref) throws com.olf.openjvs.OException
```

This method sets the return status, external reference text and external system id in the stldoc_output_log table for the specified Settlement Desktop document and output_sequence number. The entry with doc_output_subseqnum = 1 is updated. The return statuses are defined in the Setup->Output Return Status screen. If this document number/sequence number is waiting in a TPM Output Document step, and the outbound document status for this document is one that is allowed to advance the TPM workflow, the workflow will advance to the next step. MINIMUM_SYSTEM_VERSION: V12 SECURITY: Security Privilege 44315 (ACCESS_STLDOC_AVS_UPDATE_OUTRTNSTATUS) is required to set the return status, external reference text and external system id.

**Parameters**
- document_num - The document number of the record to update
- doc_output_seqnum - The doc_output_seqnum of the record to update.
- doc_output_subseqnum - The doc_output_subseqnum of the record to update in stldoc_output_log.
- return_status - The new return status for the record.
- external_ref - The external reference text to set in the table.

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException due to missing security privilege, or invalid parameters.

**AvsFunction:** STLDOC_UpdateOutputReturnStatus3

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 20001; int documentOutputSequenceNumber = 1; int documentOutputSubSequenceNumber = 1; int returnStatus = 5; //Approved String externalReference = "ABCDEFG"; //some reference string try { //Set the return status, external reference and external system ID for the specified document, sequence number and sub-sequence number StlDoc.updateOutputReturnStatus(documentNumber, documentOutputSequenceNumber, documentOutputSubSequenceNumber, returnStatus, externalReference); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.updateOutputReturnStatus Failed:\n" + oex.getMessage() + "\n"); } } }

### `updateOutputReturnStatus`

```java
public static int updateOutputReturnStatus(int document_num, int doc_output_seqnum, int doc_output_subseqnum, int return_status, java.lang.String external_ref, int external_system_id) throws com.olf.openjvs.OException
```

This method sets the return status, external reference text and external system id in the stldoc_output_log table for the specified Settlement Desktop document and output_sequence number. The return statuses are defined in the Setup->Output Return Status screen. If this document number/sequence number is waiting in a TPM Output Document step, and the outbound document status for this document is one that is allowed to advance the TPM workflow, the workflow will advance to the next step. MINIMUM_SYSTEM_VERSION: V17 SECURITY: Security Privilege 44315 (ACCESS_STLDOC_AVS_UPDATE_OUTRTNSTATUS) is required to set the return status, external reference text and external system id.

**Parameters**
- document_num - The document number of the record to update.
- doc_output_seqnum - The doc_output_seqnum of the record to update.
- doc_output_subseqnum - The doc_output_subseqnum of the record to update.
- return_status - The new return status for the record.
- external_ref - The new external reference text.
- external_system_id - The new external system id.

**Returns:** OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- com.olf.openjvs.OException - OException due to missing security privilege, or invalid parameters.

**AvsFunction:** STLDOC_UpdateOutputReturnStatus3

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 20001; int documentOutputSequenceNumber = 1; int documentOutputSubSequenceNumber = 1; int returnStatus = 5; //Approved int externalSystemId = 3; //some system ID String externalReference = "ABCDEFG"; //some reference string try { //Set the return status, external reference and external system ID for the specified document, sequence number and sub-sequence number StlDoc.updateOutputReturnStatus(documentNumber, documentOutputSequenceNumber, documentOutputSubSequenceNumber, returnStatus, externalReference, externalSystemId); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.updateOutputReturnStatus Failed:\n" + oex.getMessage() + "\n"); } } }

### `setDocumentSendStatusBySeqNum`

```java
public static int setDocumentSendStatusBySeqNum(int document_num, int doc_output_seqnum, int doc_output_subseqnum, STLDOC_SEND_STATUS send_status) throws com.olf.openjvs.OException
```

This function updates the "Send_status" column in the stldoc_output_log table. It updates the single entry specified by document_num, doc_output_seqnum, and doc_output_subseqnum. The "send_date" column will be updated to the current date. MINIMUM_SYSTEM_VERSION: V17 SECURITY: 44343

**Parameters**
- document_num - number of Settlement Desktop Document.
- doc_output_seqnum - sequence number of output in stldoc_output_log table.
- doc_output_subseqnum - sub-sequence number of output in stldoc_output_log table.
- send_status - member of STLDOC_SEND_STATUS enum.

**Returns:** OLF_RETURN_SUCCEED and OLF_RETURN_APP_FAILURE

**Throws**
- com.olf.openjvs.OException - OException due to invalid security, invalid parameters, or no entry to update in stldoc_output_log table.

**AvsFunction:** SCRIPT_STLDOC_SetSendStatusBySeqNum2

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class StlDocSetDocumentSendStatus implements IScript { public void execute(IContainerContext context) throws OException { int document_num, doc_output_seqnum, doc_output_subseqnum, retval; int send_status_int; STLDOC_SEND_STATUS send_status; Table argt = context.getArgumentsTable(); document_num = argt.getInt("document_num", 1); doc_output_seqnum = argt.getInt("doc_output_seqnum", 1); doc_output_subseqnum = argt.getInt("doc_output_subseqnum", 1); send_status_int = argt.getInt("send_status", 1); try { send_status = STLDOC_SEND_STATUS.values()[send_status_int]; retval = StlDoc.setDocumentSendStatusBySeqNum(document_num, doc_output_seqnum, doc_output_subseqnum, send_status); } catch (OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `setReconDispatch`

```java
public static int setReconDispatch(int document_num, int doc_output_seqnum, int doc_output_subseqnum, STLDOC_SWIFT_RECON_TYPES recon_dispatch_type) throws com.olf.openjvs.OException
```

This function sets the "recon_dispatch_flag" column to the value of recon_dispatch_type and the "recon_dispatch_date" column to current system date, of the stldoc_output_messages table. MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- document_num - number of Settlement Desktop Document.
- doc_output_seqnum - sequence number of output in stldoc_output_log table.
- doc_output_subseqnum - sub-sequence number of output in stldoc_output_log table.
- recon_dispatch_type - choices are: STLDOC_RECON_PENDING - these are messages which are pending being dispatched to MTS. STLDOC_RECON_DISPATCHED - these are messages which are dispatched to MTS. STLDOC_RECON_DISPATCHED_FAILURE - these are messages dispatched to MTS, which returned failure.

**Returns:** OLF_RETURN_SUCCEED and OLF_RETURN_APP_FAILURE

**Throws**
- com.olf.openjvs.OException - OException due to invalid parameters, or error returned in store proc.

**AvsFunction:** SCRIPT_STLDOC_SetReconDispatch

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num, doc_output_seqnum, doc_output_subseqnum, retval; int send_status_int; Table argt = context.getArgumentsTable(); document_num = argt.getInt("document_num", 1); doc_output_seqnum = argt.getInt("doc_output_seqnum", 1); doc_output_subseqnum = argt.getInt("doc_output_subseqnum", 1); try { retval = StlDoc.setReconDispatch(document_num, doc_output_seqnum, doc_output_subseqnum, STLDOC_SWIFT_RECON_TYPES.STLDOC_RECON_DISPATCHED); } catch (OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `resetReconDispatch`

```java
public static int resetReconDispatch(int document_num, int doc_output_seqnum, int doc_output_subseqnum) throws com.olf.openjvs.OException
```

This function resets the "recon_dispatch_flag" column to zero and the "recon_dispatch_date" column to (01Jan1900), of the stldoc_output_messages table. MINIMUM_SYSTEM_VERSION: V17 SECURITY: Security Privilege 44344 (ACCESS_STLDOC_OUTPUT_RESET_DISPATCH_STATUS) is required.

**Parameters**
- document_num - number of Settlement Desktop Document.
- doc_output_seqnum - sequence number of output in stldoc_output_log table.
- doc_output_subseqnum - sub-sequence number of output in stldoc_output_log table.

**Returns:** OLF_RETURN_SUCCEED and OLF_RETURN_APP_FAILURE

**Throws**
- com.olf.openjvs.OException - OException due to invalid security, invalid parameters, or error returned in store proc.

**AvsFunction:** SCRIPT_STLDOC_ResetReconDispatch

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num, doc_output_seqnum, doc_output_subseqnum, retval; int send_status_int; Table argt = context.getArgumentsTable(); document_num = argt.getInt("document_num", 1); doc_output_seqnum = argt.getInt("doc_output_seqnum", 1); doc_output_subseqnum = argt.getInt("doc_output_subseqnum", 1); try { retval = StlDoc.resetReconDispatch(document_num, doc_output_seqnum, doc_output_subseqnum); } catch (OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `lockDocumentEvents`

```java
public static int lockDocumentEvents(int document_num) throws com.olf.openjvs.OException
```

This locks all the events in a Settlement Desktop document. ASSOCIATED_GUI_PROCESS: Settlement Desktop window. A document can be locked by processing a document to a status that has the "Lock Documen Eventst" flag set.The flag is set in the Document Status window. MINIMUM_SYSTEM_VERSION: V22 SECURITY: Security privilege 44325 is required.

**Parameters**
- document_num - Document number

**Returns:** OLF_RETURN_SUCCED on success. Throws exception on failure.

**Throws**
- com.olf.openjvs.OException - Types of exceptions: OException Conditions that cause exception: document number does not exist in stldoc_header table.

**AvsFunction:** SCRIPT_STLDOC_LockDocumentEvents

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int ret; int document_num = 255070; try { ret = StlDoc.lockDocumentEvents(document_num); } catch (OException e){ OConsole.oprint("StlDoc.lockDocumentEvents Failed:\n" + e.getMessage() + "\n"); } } }

### `setDocumentLock`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE setDocumentLock(int document_num, boolean lockFlag) throws com.olf.openjvs.OException
```

This method locks/unlocks a document. A locked document cannot be altered any further by any user. This includes processing to a new status, creating new gen data, adding/removing tran events, or updating doc info fields. Output is still enabled. ASSOCIATED_GUI_PROCESS: Settlement Destop: Right-click on document row to open context menu. Choose Lock Document or Unlock Document. MINIMUM_SYSTEM_VERSION: V22 SECURITY: LOCK DOCUMENT (44346,) UNLOCK DOCUMENT ( 44347)

**Parameters**
- document_num - Document Number
- lockFlag - True or False

**Returns:** OLF_RETURNS_SUCCED on success.Exception on failure

**Throws**
- com.olf.openjvs.OException - OException if document is invalid or security is missing.

**AvsFunction:** SCRIPT_STLDOC_SetDocumentLockFlag

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int ret; int document_num = 255070; try { ret = StlDoc.setDocumentLock(document_num, true); } catch (OException e){ OConsole.oprint("StlDoc.setDocumentLock Failed:\n" + e.getMessage() + "\n"); } } }

### `unlockEvent`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE unlockEvent(long event_num) throws com.olf.openjvs.OException
```

Unlocks a locked Transaction Event. Releasing events that are locked on a document is not recommended. This is meant for unlocking events that have been recently locked by mistake, before any further deal amendments have occurred. Restrictions: Locked events that have spawned PPA events cannot be unlocked. Locked PPA events whose parent event have spawned multiple PPA events cannot be unlocked. MINIMUM_SYSTEM_VERSION: V22 SECURITY: 44348

**Parameters**
- event_num - Transaction Event number

**Returns:** OLF_RETURN_SUCCEED on success.

**Throws**
- com.olf.openjvs.OException - OException due to following conditions: Lack of security. Locked events that have spawned PPA events cannot be unlocked. Locked PPA events whose parent event have spawned multiple PPA events cannot be unlocked.

**AvsFunction:** SCRIPT_STLDOC_UnlockEvent

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int ret; int event_num = 255070; try { ret = StlDoc.unlockEvent(event_num); } catch (OException e){ OConsole.oprint("StlDoc.unlockEvent Failed:\n" + e.getMessage() + "\n"); } } }

### `unlockAllEventsOnDocument`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE unlockAllEventsOnDocument(int document_num) throws com.olf.openjvs.OException
```

Unlocks all locked Transaction Events on a document. Releasing events that are locked on a document is not recommended. This is meant for unlocking events that have been recently locked by mistake, before any further deal amendments have occurred. Restrictions: Locked events that have spawned PPA events cannot be unlocked. Locked PPA events whose parent event have spawned multiple PPA events cannot be unlocked. MINIMUM_SYSTEM_VERSION: V22 SECURITY: 44348

**Parameters**
- document_num - Document number

**Returns:** OLF_RETURN_SUCCEED on success.

**Throws**
- com.olf.openjvs.OException - OException due to following conditions: Lack of security. Locked events that have spawned PPA events cannot be unlocked. Locked PPA events whose parent event have spawned multiple PPA events cannot be unlocked.

**AvsFunction:** SCRIPT_STLDOC_UnlockAllEventsOnDocument

**Example:** import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int ret; int document_num = 255070; try { ret = StlDoc.unlockAllEventsOnDocument(document_num); } catch (OException e){ OConsole.oprint("StlDoc.unlockAllEventsOnDocument Failed:\n" + e.getMessage() + "\n"); } } }

## Source examples

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num, retval; document_num = 20100; retval = StlDoc.updateHeaderAmounts(document_num, 100.0, 20.0); } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num, event_num, retval; document_num = 20100; event_num = 21055; retval = StlDoc.updateDetailSettleAmount(document_num, event_num, 100.0); } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num, event_num, retval; document_num = 20100; event_num = 21055; retval = StlDoc.updateDetailTranPosition(document_num, event_num, 100.0); } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num, pymt_due_date, retval; document_num = 20100; pymt_due_date = 34500; retval = StlDoc.updatePaymentDueDate(document_num, pymt_due_date); } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { StlDoc.addEventToDoc(24660, 43555); } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { StlDoc.removeEventFromDoc(24660, 43555); } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { // If we want to remove the last event from document 24660, // we must specify the Canceled Status (in this case, its internal id is 8). // If 43555 is the last event, then the document will // be processed to status 8 and canceled, which frees the event. StlDoc.removeEventFromDoc(24660, 43555, 8); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table ptEvents; int docnum; ptEvents = Table.tableNew("ptEvents"); ptEvents.addCol("event_num", COL_TYPE_ENUM.COL_INT64); ptEvents.addNumRows(4); ptEvents.setInt64(1, 1, 48852); ptEvents.setInt64(1, 2, 48883); ptEvents.setInt64(1, 3, 48897); ptEvents.setInt64(1, 4, 71108); docnum = 25341; StlDoc.addEventsToDoc(docnum, ptEvents); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int stldocDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.STLDOC_DEFINITIONS_TABLE, "TestDefinition"); try { // Process all events/documents returned by the Definition query StlDoc.processDocs(stldocDefinitionId); } catch(OException e) { OConsole.print("SimplePlugin failed to run Settlement Desktop definition: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int stldocDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.STLDOC_DEFINITIONS_TABLE, "TestDefinition"); try { // Process all events/documents returned by the Definition query and produce output for all documents. StlDoc.processDocs(stldocDefinitionId, 1); } catch(OException e) { OConsole.print("SimplePlugin failed to run Settlement Desktop definition: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int stldocDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.STLDOC_DEFINITIONS_TABLE, "TestDefinition"); try(Table eventTable = Table.tableNew()) { // Create a list of transaction event numbers for use in processing, in place of the db query eventTable.addCol("event_num", COL_TYPE_ENUM.COL_INT64); eventTable.addRow(); eventTable.setInt64("event_num", 1, 24567); eventTable.addRow(); eventTable.setInt64("event_num", 2, 24568); // Process the events passed in, instead of running the db query StlDoc.processDocs(stldocDefinitionId, 0, eventTable); } catch(OException e) { OConsole.print("SimplePlugin failed to run Settlement Desktop definition: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int stldocDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.STLDOC_DEFINITIONS_TABLE, "TestDefinition"); try(Table eventTable = Table.tableNew(); Table resultTable = Table.tableNew()) { // Create a list of transaction event numbers for use in processing, in place of the db query eventTable.addCol("event_num", COL_TYPE_ENUM.COL_INT64); eventTable.addRow(); eventTable.setInt64("event_num", 1, 24567); eventTable.addRow(); eventTable.setInt64("event_num", 2, 24568); // Process the events passed in, instead of running the db query // Return the event data in resultTable StlDoc.processDocs(stldocDefinitionId, 0, eventTable, resultTable); resultTable.viewTable(); // scan result table for individual errors on event rows for(int row = 1; row <= resultTable.getNumRows(); row++) { int status = resultTable.getInt("last_process_status", row); if(status < 1) { long eventNum = resultTable.getInt64("event_num", row); String msg = resultTable.getString("last_process_message", row); OConsole.print(String.format("Transaction Event [%d] failed to be processed: [%s]\n", eventNum, msg)); } } } catch(OException e) { OConsole.print("SimplePlugin failed to run Settlement Desktop definition: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int stldocDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.STLDOC_DEFINITIONS_TABLE, "TestDefinition"); try(Table eventTable = Table.tableNew(); Table resultTable = Table.tableNew()) { // Create a list of transaction event numbers for use in processing, in place of the db query eventTable.addCol("event_num", COL_TYPE_ENUM.COL_INT64); eventTable.addRow(); eventTable.setInt64("event_num", 1, 52083); eventTable.addRow(); eventTable.setInt64("event_num", 2, 52090); // Process the events passed in, instead of running the db query // Return the event data in resultTable // outputTable argument does not return anything. StlDoc.processDocs(stldocDefinitionId, 0, eventTable, resultTable, Util.NULL_TABLE); // scan result table for individual errors on event rows for(int row = 1; row <= resultTable.getNumRows(); row++) { int status = resultTable.getInt("last_process_status", row); if(status < 1) { long eventNum = resultTable.getInt64("event_num", row); String msg = resultTable.getString("last_process_message", row); OConsole.print(String.format("Transaction Event [%d] failed to be processed: [%s]\n", eventNum, msg)); } } } catch(OException e) { OConsole.print("SimplePlugin failed to run Settlement Desktop definition: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int stldocDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.STLDOC_DEFINITIONS_TABLE, "TestDefinition"); try(Table filterTable = Table.tableNew(); Table resultTable = Table.tableNew()) { // create the post-query data filter table filterTable.addCol("toolset", COL_TYPE_ENUM.COL_TABLE); filterTable.addCol("!external_bunit", COL_TYPE_ENUM.COL_TABLE); filterTable.addRow(); // fill in the filter values for 'toolset' Table filterValuesTable = Table.tableNew(); filterValuesTable.addCol("toolset", COL_TYPE_ENUM.COL_INT); filterValuesTable.addRow(); filterValuesTable.setInt("toolset", 1, 10); filterValuesTable.addRow(); filterValuesTable.setInt("toolset", 2, 1); filterTable.setTable("toolset", 1, filterValuesTable); // fill in the filter values for 'external_bunit' filterValuesTable = Table.tableNew(); filterValuesTable.addCol("external_bunit", COL_TYPE_ENUM.COL_INT); filterValuesTable.addRow(); filterValuesTable.setInt("external_bunit", 1, 20012); filterValuesTable.addRow(); filterValuesTable.setInt("external_bunit", 2, 20034); filterTable.setTable("!external_bunit", 1, filterValuesTable); // Process all events/documents returned by the Definition query, and filter results by toolset and ext bunit. StlDoc.processDocs(stldocDefinitionId, 0, filterTable, resultTable, Util.NULL_TABLE, 1); // scan result table for individual errors on event rows for(int row = 1; row <= resultTable.getNumRows(); row++) { int status = resultTable.getInt("last_process_status", row); if(status < 1) { long eventNum = resultTable.getInt64("event_num", row); String msg = resultTable.getString("last_process_message", row); OConsole.print(String.format("Transaction Event [%d] failed to be processed: [%s]\n", eventNum, msg)); } } } catch(OException e) { OConsole.print("SimplePlugin failed to run Settlement Desktop definition: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int stldocDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.STLDOC_DEFINITIONS_TABLE, "TestDefinition"); try(Table PreviewResults = Table.tableNew()) { // Preview all events/documents returned by the Definition query - create gen data StlDoc.previewDocs(stldocDefinitionId, PreviewResults); // view preview results - gendata . PreviewResults.viewTable(); } catch(OException e) { OConsole.print("SimplePlugin failed to run Settlement Desktop definition: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int stldocDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.STLDOC_DEFINITIONS_TABLE, "TestDefinition"); try(Table PreviewResults = Table.tableNew()) { // Preview all events/documents returned by the Definition query - create gen data and output files. // This can cause documents to open up in new windows. Crystal and XML output types always open preview outputs in a viewer window. StlDoc.previewDocs(stldocDefinitionId, PreviewResults, 1); // view preview results - gendata and output data. PreviewResults.viewTable(); } catch(OException e) { OConsole.print("SimplePlugin failed to run Settlement Desktop definition: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int stldocDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.STLDOC_DEFINITIONS_TABLE, "TestDefinition"); try(Table PreviewResults = Table.tableNew(); Table eventTable = Table.tableNew()) { // Create a list of transaction event numbers for use in processing, in place of the db query eventTable.addCol("event_num", COL_TYPE_ENUM.COL_INT64); eventTable.addRow(); eventTable.setInt64("event_num", 1, 52083); eventTable.addRow(); eventTable.setInt64("event_num", 2, 52090); // Preview the events passed in, instead of running the db query // Return the event data in resultTable StlDoc.previewDocs(stldocDefinitionId, PreviewResults, 0, eventTable); // scan result table for individual errors on event rows for(int row = 1; row <= resultTable.getNumRows(); row++) { int status = resultTable.getInt("last_process_status", row); if(status < 1) { long eventNum = resultTable.getInt64("event_num", row); String msg = resultTable.getString("last_process_message", row); OConsole.print(String.format("Transaction Event [%d] failed to be previewed: [%s]\n", eventNum, msg)); } } // view preview results - gendata PreviewResults.viewTable(); } catch(OException e) { OConsole.print("SimplePlugin failed to run Settlement Desktop definition: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int stldocDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.STLDOC_DEFINITIONS_TABLE, "TestDefinition"); try(Table PreviewResults = Table.tableNew(); Table eventTable = Table.tableNew(); Table resultTable = Table.tableNew()) { // Create a list of transaction event numbers for use in processing, in place of the db query eventTable.addCol("event_num", COL_TYPE_ENUM.COL_INT64); eventTable.addRow(); eventTable.setInt64("event_num", 1, 52083); eventTable.addRow(); eventTable.setInt64("event_num", 2, 52090); // Preview the events passed in, instead of running the db query // Return the event data in resultTable StlDoc.previewDocs(stldocDefinitionId, PreviewResults, 0, eventTable, resultTable); // scan result table for individual errors on event rows for(int row = 1; row <= resultTable.getNumRows(); row++) { int status = resultTable.getInt("last_process_status", row); if(status < 1) { long eventNum = resultTable.getInt64("event_num", row); String msg = resultTable.getString("last_process_message", row); OConsole.print(String.format("Transaction Event [%d] failed to be previewed: [%s]\n", eventNum, msg)); } } // view preview results - gendata PreviewResults.viewTable(); } catch(OException e) { OConsole.print("SimplePlugin failed to run Settlement Desktop definition: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int stldocDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.STLDOC_DEFINITIONS_TABLE, "TestDefinition"); try(Table PreviewResults = Table.tableNew(); Table eventTable = Table.tableNew(); Table resultTable = Table.tableNew()) { // Create a list of transaction event numbers for use in processing, in place of the db query eventTable.addCol("event_num", COL_TYPE_ENUM.COL_INT64); eventTable.addRow(); eventTable.setInt64("event_num", 1, 52083); eventTable.addRow(); eventTable.setInt64("event_num", 2, 52090); // Preview the events passed in, instead of running the db query // Return the event data in resultTable // outputTable argument does not return anything. StlDoc.previewDocs(stldocDefinitionId, PreviewResults, 0, eventTable, resultTable, Util.NULL_TABLE); // scan result table for individual errors on event rows for(int row = 1; row <= resultTable.getNumRows(); row++) { int status = resultTable.getInt("last_process_status", row); if(status < 1) { long eventNum = resultTable.getInt64("event_num", row); String msg = resultTable.getString("last_process_message", row); OConsole.print(String.format("Transaction Event [%d] failed to be previewed: [%s]\n", eventNum, msg)); } } // view preview results - gendata PreviewResults.viewTable(); } catch(OException e) { OConsole.print("SimplePlugin failed to run Settlement Desktop definition: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int stldocDefinitionId = Ref.getValue(SHM_USR_TABLES_ENUM.STLDOC_DEFINITIONS_TABLE, "TestDefinition"); try(Table PreviewResults = Table.tableNew(); Table filterTable = Table.tableNew(); Table resultTable = Table.tableNew()) { // create the post-query data filter table filterTable.addCol("toolset", COL_TYPE_ENUM.COL_TABLE); // only these toolsets filterTable.addCol("!external_bunit", COL_TYPE_ENUM.COL_TABLE); // exclude these bunits filterTable.addRow(); // fill in the filter values for 'toolset' Table filterValuesTable = Table.tableNew(); filterValuesTable.addCol("toolset", COL_TYPE_ENUM.COL_INT); filterValuesTable.addRow(); filterValuesTable.setInt("toolset", 1, 10); filterValuesTable.addRow(); filterValuesTable.setInt("toolset", 2, 1); filterTable.setTable("toolset", 1, filterValuesTable); // fill in the filter values for 'external_bunit' filterValuesTable = Table.tableNew(); filterValuesTable.addCol("external_bunit", COL_TYPE_ENUM.COL_INT); filterValuesTable.addRow(); filterValuesTable.setInt("external_bunit", 1, 20012); filterValuesTable.addRow(); filterValuesTable.setInt("external_bunit", 2, 20034); filterTable.setTable("!external_bunit", 1, filterValuesTable); // Preview all events/documents returned by the Definition query, and filter results by toolset and ext bunit. StlDoc.previewDocs(stldocDefinitionId, PreviewResults, 0, filterTable, resultTable, Util.NULL_TABLE, 1); // scan result table for individual errors on event rows for(int row = 1; row <= resultTable.getNumRows(); row++) { int status = resultTable.getInt("last_process_status", row); if(status < 1) { long eventNum = resultTable.getInt64("event_num", row); String msg = resultTable.getString("last_process_message", row); OConsole.print(String.format("Transaction Event [%d] failed to be previewed: [%s]\n", eventNum, msg)); } } // view preview results - gendata. PreviewResults.viewTable(); } catch(OException e) { OConsole.print("SimplePlugin failed to run Settlement Desktop definition: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num = 25999; int next_status = Ref.getValue(SHM_USR_TABLES_ENUM.STLDOC_DOCUMENT_STATUS_TABLE, "Generated"); try(Table results = Table.tableNew("")) { // Manually Override a TPM-controlled document and set doc status to "Generated". Abort the TPM workflow. StlDoc.processDocToStatus(document_num, next_status, results, 0, STLDOC_OVERRIDE_TPM_CONTROL.STLDOC_OVERRIDE_TPM_CONTROL_ABORT); results.viewTable(); } catch (OException e) { OConsole.oprint("StlDoc.processDocToStatus Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int Preview = 0; try (Table doc_table = Table.tableNew()) { // Create a list of documents to output doc_table.addCol("document_num", COL_TYPE_ENUM.COL_INT); doc_table.addRow(); doc_table.setInt("document_num", 1, 24664); doc_table.addRow(); doc_table.setInt("document_num", 2, 24667); // Optional - Output the documents with specified outputs doc_table.addCol("template_output_seqnum", COL_TYPE_ENUM.COL_INT); doc_table.setInt("template_output_seqnum", 1, 1); // first output form on doc template doc_table.setInt("template_output_seqnum", 2, 2); // 2nd output form on doc template // Output the documents try(Table output_table = StlDoc.outputDocs(doc_table, Preview)) { output_table.viewTable(); // check if any outputs failed int row; for(row = 1; row <= output_table.getNumRows(); row++) { int send_status = output_table.getInt("send_status", row); if(send_status != 1) // not "sent" { int document_num = output_table.getInt("document_num", row); OConsole.oprint(String.format("Document [%d] failed to create output\n", document_num)); } } } } catch(Exception e) { OConsole.oprint("StlDoc.outputDocs Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int row; Table table; // Get the existing generation data try (Table table = StlDoc.getUserDataTable(42943, 0, STLDOC_USERDATA_TYPE.STLDOC_USERDATA_GENDATA.toInt()) { // Modify the data as needed row = table.addRow(); table.setString("col_name", row, "New Data Row"); table.setInt("col_type", row, 1); table.setString("col_data", row, "Sample data for new data row"); // Save the updated table StlDoc.saveUpdatedGenData(table, 42943); }catch(Exception e) { OConsole.oprint("StlDoc.saveUpdatedGenData Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num, retVal; document_num = 20144; try (Table table = Table.tableNew()) { table.addCol("event_num", COL_TYPE_ENUM.COL_INT); table.addCol("chinateaprice", COL_TYPE_ENUM.COL_INT); table.addRow(); table.setInt("event_num", 1, 20003); table.setInt("chinateaprice", 1, 156); retVal = StlDoc.saveUserDataTable(table, document_num, 20001); }catch (Exception e) { OConsole.oprint("StlDoc.saveUserDataTable Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num, retVal; document_num = 20144; try (Table table = Table.tableNew()){ table.addCol("event_num", COL_TYPE_ENUM.COL_INT); table.addCol("chinateaprice", COL_TYPE_ENUM.COL_INT); table.addRow(); table.setInt("event_num", 1, 20003); table.setInt("chinateaprice", 1, 156); retVal = StlDoc.saveUserDataTable(table, document_num, 20001, 0); }catch (Exception e) { OConsole.oprint("StlDoc.saveUserDataTable Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int doc_num = 20055; int userdata_ver = 0; try (Table table = StlDoc.getUserDataTable(doc_num, userdata_ver, STLDOC_USERDATA_TYPE.STLDOC_USERDATA_GENDATA.toInt())) { table.viewTable(); }catch (Exception e) { OConsole.oprint("StlDoc.getUserDataTable Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int doc_num = 20055; int userdata_ver = 0; try (Table table = StlDoc.getGenDataTable(doc_num, userdata_ver)) { table.viewTable(); }catch (Exception e) { OConsole.oprint("StlDoc.getGenDataTable Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = StlDoc.saveAnnotation("Test the annotation function", 20155); } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { try { // set the info field to the desired value StlDoc.saveInfoValue(43477, "Ext Doc ID 2", "Test"); // remove the info field StlDoc.saveInfoValue(43478, "Ext Doc ID 2", ""); }catch (Exception e) { OConsole.oprint("StlDoc.saveInfoValue Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
package com.customer.test1; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { try { // create empty table to fill with files. Table t = StlDoc.createFileInfoValueTable(); int row; // add file link row = t.addRow(); t.setString("file_object_name", row, "b:\\sqlnet.log"); t.setInt ("file_object_link_type", row, FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE.toInt()); // file link t.setString("file_object_reference", row, "Doc Reference 1"); t.setInt ("file_object_type", row, 0); // no file type - entries are defined in static table "File Type" t.setString("file_object_comment", row, "database log"); // import file row = t.addRow(); t.setString("file_object_name", row, "b:\\WORK IN PROGRESS.xlsx"); t.setInt ("file_object_link_type", row, FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_BLOB.toInt()); // import file t.setString("file_object_reference", row, "Doc Import 1"); t.setInt ("file_object_type", row, 20001); // entries are defined in static table "File Type" t.setString("file_object_comment", row, "List of projects"); // add url link row = t.addRow(); t.setString("file_object_name", row, "www.nyt.com"); t.setInt ("file_object_link_type", row, FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL.toInt()); // url link t.setString("file_object_reference", row, "Web Site 1"); t.setInt ("file_object_type", row, 20002); // entries are defined in static table "File Type" t.setString("file_object_comment", row, "News web site"); // save to info field // save to info field StlDoc.saveFileInfoValueTable(25732, "DocFileName", t); // retrieve values and confirm changes Table t3 = StlDoc.getFileInfoValueTable(25732, "DocFileName"); t3.viewTable(); } catch (OException e) { OConsole.oprint("OException; SimplePlugin Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { String xml_output_str = null; Table SourceData, GenData, FormattedData, XMLData, argt; // get the gen data argt = context.getArgumentsTable(); SourceData = argt.getTable("process_data", 1); GenData = SourceData.getTable("user_data", 1); // reformat the data FormattedData = StlDoc.reformatGenDataForXML(GenData); // put the formatted data in a new table (required to convert to XML) XMLData = Table.tableNew("XML Output"); XMLData.addCol("Data", COL_TYPE_ENUM.COL_TABLE); XMLData.addRow(); XMLData.setTable(1, 1, FormattedData); // convert it to XML xml_output_str = XMLData.tableToXMLString(); if (Str.isEmpty(xml_output_str) != 0){ OConsole.oprint("\n***OpenJvs ERROR: The XML String is empty.***"); } else if (Str.isNull(xml_output_str) != 0){ OConsole.oprint("\n***OpenJvs ERROR: The XML String is null.***"); } // output to XML file if (Str.printToFile("test.xml", xml_output_str) != 1){ OConsole.oprint("\n***OpenJvs ERROR: Unable to output to XML format.***"); } // clean up XMLData.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentTypeId = 20001; try { // Delete the specified document type StlDoc.deleteDocType(documentTypeId); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.deleteDocType Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int definitionId = 20001; try { // Delete the specified definition StlDoc.deleteDefinition(definitionId); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.deleteDefinition Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int templateId = 20001; try { // Delete the specified template StlDoc.deleteTemplate(templateId); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.deleteTemplate Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int outputFormId = 20001; try { // Delete the specified output form StlDoc.deleteOutputForm(outputFormId); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.deleteOutputForm Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table table, argt; argt = context.getArgumentsTable(); // Create a table of data to be added to the Generation Data table = Table.tableNew("Supplemental Data"); table.addCol("SampleValue", COL_TYPE_ENUM.COL_DOUBLE); table.addCol("AdditionalText", COL_TYPE_ENUM.COL_STRING); table.addRow(); table.setDouble("SampleValue", 1, 3.45); table.setString("AdditionalText", 1, "Testing supplemental data"); // Add the new data to the Generation Data StlDoc.addGenDataItem(argt, 0, table, "SampleValue", 1); StlDoc.addGenDataItem(argt, 0, table, "AdditionalText", 1); // Clean up table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table table, argt; argt = context.getArgumentsTable(); // Create a table of data to be added to the Generation Data table = Table.tableNew("Supplemental Data"); table.addCol("SampleValue", COL_TYPE_ENUM.COL_DOUBLE); table.addCol("AdditionalText", COL_TYPE_ENUM.COL_STRING); table.addRow(); table.setDouble("SampleValue", 1, 3.45); table.setString("AdditionalText", 1, "Testing supplemental data"); // Add the new data to the Generation Data StlDoc.appendGenDataTable(argt, table); // Clean up table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int RowNum; Table ptEvent, ptCashEvents, argt; argt = context.getArgumentsTable(); OConsole.oprint("\n\n\nSTART Cash Transaction Generation Script ....................\n\n\n"); argt.clearGroupBy(); argt.addGroupBy("col_name"); argt.groupBy(); RowNum = argt.findString("col_name", "*SourceEventData", SEARCH_ENUM.FIRST_IN_GROUP); // Sanity check if (RowNum <= 0){ OConsole.oprint("\nERROR: Cannot Find *SourceData column in argt. #1010\n"); Util.exitFail(); } ptEvent = argt.getTable("doc_table", RowNum); ptCashEvents = GenerateCashTransaction(ptEvent); //ptEvent.select(ptCashEvents, "*", "tran_num EQ 0"); //ptEvent.setInt("deal_tracking_num", ptEvent.getNumRows(), -1); StlDoc.createCashTransaction(ptCashEvents); ptCashEvents.destroy(); OConsole.oprint("\n\n\nFINISH Cash Transaction Generation Script ....................\n\n\n"); } Table GenerateCashTransaction(Table ptEventv) throws OException{ Table table, ptEvent = Util.NULL_TABLE; int unit, ins_num, payment_type, internal_bunit, internal_lentity, portfolio_id, external_bunit, external_lentity, external_portfolio, payment_date, currency, tran_type, toolset; double amount; String reference; table = ptEventv.cloneTable(); ptEventv.copyRowAdd(1, table); unit = ptEventv.getInt("settle_unit", 1); ins_num = ptEventv.getInt("ins_num", 1); payment_type = 78; //ptEvent.getInt("cflow_type", 1); internal_bunit = ptEventv.getInt("internal_bunit", 1); internal_lentity = ptEventv.getInt("internal_lentity", 1); portfolio_id = ptEventv.getInt("portfolio_id", 1); external_bunit = ptEventv.getInt("external_bunit", 1); external_lentity = ptEventv.getInt("external_lentity", 1); //external_portfolio = ptEventv.getInt("external_portfolio", 1); payment_date = ptEventv.getDate("tran_settle_date", 1); currency = ptEventv.getInt("settle_ccy", 1); amount = ptEventv.getDouble("saved_settle_amount", 1); reference = ptEventv.getString("tran_reference", 1); tran_type = 20; //ptEvent.getInt("tran_type", 1); toolset = 10; table.setInt("settle_unit", 1, 0); table.setInt("ins_num", 1, ins_num); table.setInt("cflow_type", 1, payment_type); table.setInt("internal_bunit", 1, internal_bunit); table.setInt("internal_lentity", 1, internal_lentity); table.setInt("portfolio_id", 1,portfolio_id); table.setInt("external_bunit", 1, external_bunit); table.setInt("external_lentity", 1, external_lentity); //table.setInt("external_portfolio", 1, external_portfolio); table.setInt("tran_settle_date", 1, payment_date); // FIRST IN GROUP table.setInt("settle_ccy", 1, currency); table.addCol("curr_settle_amount", COL_TYPE_ENUM.COL_DOUBLE); table.setDouble("curr_settle_amount", 1, amount); table.setString("tran_reference", 1, reference); table.setInt("tran_type", 1, tran_type); table.setInt("toolset", 1, toolset); table.setDateTimeByParts("pymt_due_date", 1, payment_date, 0); // col "tran_num" is filled in after insertion ... return table; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int RowNum; Table ptEvent, ptCashEvents, argt; argt = context.getArgumentsTable(); OConsole.oprint("\n\n\nSTART Cash Transaction Generation Script ....................\n\n\n"); argt.clearGroupBy(); argt.addGroupBy("col_name"); argt.groupBy(); RowNum = argt.findString("col_name", "*SourceEventData", SEARCH_ENUM.FIRST_IN_GROUP); // Sanity check if (RowNum <= 0){ OConsole.oprint("\nERROR: Cannot Find *SourceData column in argt. #1010\n"); Util.exitFail(); } ptEvent = argt.getTable("doc_table", RowNum); ptCashEvents = GenerateAdjustedCashTransaction(ptEvent); //ptEvent.select(ptCashEvents, "*", "tran_num EQ 0"); //ptEvent.setInt("deal_tracking_num", ptEvent.getNumRows(), -1); StlDoc.createAdjustedCashTransaction(ptCashEvents); ptCashEvents.destroy(); OConsole.oprint("\n\n\nFINISH Cash Transaction Generation Script ....................\n\n\n"); } Table GenerateAdjustedCashTransaction(Table ptEventv) throws OException{ Table table, ptEvent = Util.NULL_TABLE; int unit, ins_num, payment_type, internal_bunit, internal_lentity, portfolio_id, external_bunit, external_lentity, external_portfolio, payment_date, currency, tran_type, toolset; double amount; String reference; table = ptEvent.cloneTable(); ptEvent.copyRowAdd(1, table); unit = ptEvent.getInt("settle_unit", 1); ins_num = ptEvent.getInt("ins_num", 1); payment_type = 78; //ptEvent.getInt("cflow_type", 1); internal_bunit = ptEvent.getInt("internal_bunit", 1); internal_lentity = ptEvent.getInt("internal_lentity", 1); portfolio_id = ptEvent.getInt("portfolio_id", 1); external_bunit = ptEvent.getInt("external_bunit", 1); external_lentity = ptEvent.getInt("external_lentity", 1); //external_portfolio = ptEvent.getInt("external_portfolio", 1); payment_date = ptEvent.getInt("tran_settle_date", 1); currency = ptEvent.getInt("settle_ccy", 1); amount = ptEvent.getDouble("saved_settle_amount", 1); reference = ptEvent.getString("tran_reference", 1); tran_type = 20; //ptEvent.getInt("tran_type", 1); toolset = 10; table.setInt("unit", 1, 0); table.setInt("ins_num", 1, ins_num); table.setInt("cflow_type", 1, payment_type); table.setInt("internal_bunit", 1, internal_bunit); table.setInt("internal_lentity", 1, internal_lentity); table.setInt("portfolio_id", 1,portfolio_id); table.setInt("external_bunit", 1, external_bunit); table.setInt("external_lentity", 1, external_lentity); //table.setInt("external_portfolio", 1, external_portfolio); table.setInt("tran_settle_date", 1, payment_date); // FIRST IN GROUP table.setInt("settle_ccy", 1, currency); table.setDouble("saved_settle_amount", 1, amount); table.setString("tran_reference", 1, reference); table.setInt("tran_type", 1, tran_type); table.setInt("toolset", 1, toolset); table.setDateTimeByParts("pymt_due_date", 1, payment_date, 0); // col "tran_num" is filled in after insertion ... return table; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table oldnew_eventpair_table; int retval; oldnew_eventpair_table = Table.tableNew ("oldnew_eventpair_table"); oldnew_eventpair_table.addCol("old_event_num", COL_TYPE_ENUM.COL_INT); oldnew_eventpair_table.addCol("new_event_num", COL_TYPE_ENUM.COL_INT); // Get events from somewhere.... retval = StlDoc.updateAmendedDealEvents(oldnew_eventpair_table); Util.exitTerminate(retval); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { ODateTime StartDate, EndDate; startDate = ODateTime.dtNew(); endDate = ODateTime.dtNew(); startDate.setDate(OCalendar.convertYYYYMMDDToJd("20050101")); endDate.setDate(OCalendar.convertYYYYMMDDToJd("20050630")); try { //purge document history StlDoc.purgeHistory(StartDate, EndDate); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeHistory Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { ODateTime StartDate, EndDate; Table ptDocStatus; startDate = ODateTime.dtNew(); endDate = ODateTime.dtNew(); startDate.setDate(OCalendar.convertYYYYMMDDToJd("20050101")); endDate.setDate(OCalendar.convertYYYYMMDDToJd("20050630")); ptDocStatus = Table.tableNew(); ptDocStatus.addCol("document_status", COL_TYPE_ENUM.COL_INT); ptDocStatus.addRow(); ptDocStatus.setInt(1, 1, 3); //Generated try { //purge document history StlDoc.purgeHistory(StartDate, EndDate, ptDocStatus); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeHistory Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { ODateTime StartDate, EndDate; Table ptDocStatus, ptDocType; startDate = ODateTime.dtNew(); endDate = ODateTime.dtNew(); startDate.setDate(OCalendar.convertYYYYMMDDToJd("20050101")); endDate.setDate(OCalendar.convertYYYYMMDDToJd("20050630")); ptDocType = Table.tableNew(); ptDocType.addCol("document_type", COL_TYPE_ENUM.COL_INT); ptDocType.addRow(); ptDocType.setInt(1, 1, 1); // invoice ptDocStatus = Table.tableNew(); ptDocStatus.addCol("document_status", COL_TYPE_ENUM.COL_INT); ptDocStatus.addRow(); ptDocStatus.setInt(1, 1, 3); //Generated try { //purge document history StlDoc.purgeHistory(StartDate, EndDate, ptDocStatus, ptDocType); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeHistory Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { ODateTime StartDate, EndDate; Table ptDocStatus, ptDocType; int iKeepMaxVersion = 1; //keepp the latest version startDate = ODateTime.dtNew(); endDate = ODateTime.dtNew(); startDate.setDate(OCalendar.convertYYYYMMDDToJd("20050101")); endDate.setDate(OCalendar.convertYYYYMMDDToJd("20050630")); ptDocType = Table.tableNew(); ptDocType.addCol("document_type", COL_TYPE_ENUM.COL_INT); ptDocType.addRow(); ptDocType.setInt(1, 1, 1); // invoice ptDocStatus = Table.tableNew(); ptDocStatus.addCol("document_status", COL_TYPE_ENUM.COL_INT); ptDocStatus.addRow(); ptDocStatus.setInt(1, 1, 3); //Generated try { //purge document history StlDoc.purgeHistory(StartDate, EndDate, ptDocStatus, ptDocType, iKeepMaxVersion); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeHistory Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { ODateTime StartDate, EndDate; Table ptDocStatus, ptDocType; int iKeepMaxVersion = 1; //keepp the latest version int iUserDataOnly = 0; //delete all startDate = ODateTime.dtNew(); endDate = ODateTime.dtNew(); startDate.setDate(OCalendar.convertYYYYMMDDToJd("20050101")); endDate.setDate(OCalendar.convertYYYYMMDDToJd("20050630")); ptDocType = Table.tableNew(); ptDocType.addCol("document_type", COL_TYPE_ENUM.COL_INT); ptDocType.addRow(); ptDocType.setInt(1, 1, 1); // invoice ptDocStatus = Table.tableNew(); ptDocStatus.addCol("document_status", COL_TYPE_ENUM.COL_INT); ptDocStatus.addRow(); ptDocStatus.setInt(1, 1, 3); //Generated try { //purge document history StlDoc.purgeHistory(StartDate, EndDate, ptDocStatus, ptDocType, iKeepMaxVersion, iUserDataOnly); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeHistory Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table ptDocList; ptDocs = Table.tableNew(""); ptDocs.addCol("document_num", COL_TYPE_ENUM.COL_INT); ptDocs.addCol("doc_version", COL_TYPE_ENUM.COL_INT); ptDocs.addRow(); ptDocs.setInt(1, 1, 25059); ptDocs.setInt(2, 1, 4); try { //purge document history StlDoc.purgeHistory(ptDocList); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeHistory Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table ptDocList; int iUserDataOnly=1; ptDocs = Table.tableNew(""); ptDocs.addCol("document_num", COL_TYPE_ENUM.COL_INT); ptDocs.addCol("doc_version", COL_TYPE_ENUM.COL_INT); ptDocs.addRow(); ptDocs.setInt(1, 1, 25059); ptDocs.setInt(2, 1, 4); try { //purge document history StlDoc.purgeHistory(ptDocList, iUserDataOnly); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeHistory Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table argt; argt = context.getArgumentsTable(); StlDoc.groupEvents(argt); argt.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table ptResults; int deal_tracking_num; ptResults = Table.tableNew(""); deal_tracking_num = 25721; try { //get all documents with events for the specified deal- only latest version StlDoc.getDocumentsByDeal(ptResults, deal_tracking_num); } catch(OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.getDocumentsByDeal Failed:\n" + oex.getMessage() + "\n"); } ptResults.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table ptResults; int deal_tracking_num, iLoadAllVerions = 1; ptResults = Table.tableNew(""); deal_tracking_num = 25721; try { //get all documents with events for the specified deal- all versions StlDoc.getDocumentsByDeal(ptResults, deal_tracking_num, iLoadAllVerions); } catch(OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.getDocumentsByDeal Failed:\n" + oex.getMessage() + "\n"); } ptResults.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table ptResults, ptDocStatus, ptDocType; Table ptFilterLists = null; int deal_tracking_num, iLoadAllVerions = 0; ptResults = Table.tableNew(""); ptFilterLists = Table.tableNew(""); ptFilterLists.addCols("A(doc_status), A(doc_type)"); //filter on document status and document type ptFilterLists.addRow(); ptDocStatus = Table.tableNew(""); ptDocStatus.addCols("i(val)"); ptDocStatus.addRow(); ptDocStatus.setInt(1, 1, 3); //only document status 3 ptDocType = Table.tableNew(""); ptDocType.addCols("i(val)"); ptDocType.addRow(); ptDocType.setInt(1, 1, 2); //only document type 2 ptFilterLists.setTable(1, 1, ptDocStatus); ptFilterLists.setTable(2, 1, ptDocType); deal_tracking_num = 25721; try { //get all documents with events for the specified deal- only latest version for //document type 2 and document status 3 StlDoc.getDocumentsByDeal(ptResults, deal_tracking_num, iLoadAllVerions, ptFilterLists); } catch(OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.getDocumentsByDeal Failed:\n" + oex.getMessage() + "\n"); } ptResults.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table ptMatch; int ret; ptMatch = Table.tableNew("ptMatch"); // COMMODITY CONFIRM try{ ret = StlDoc.diffGenerationData(ptMatch, 27738, 0, 27742, 0); }catch (OException e) { // Caught Exception - output to console OConsole.oprint("StlDoc.diffGenerationData Failed:\n" + oex.getMessage() + "\n"); } ptMatch.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SamplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int ret; int document_num = 0; int doc_version = 0; int field_priority = 0; Table retMatchTable = null; Table ptEventList = null; try { ret = StlDoc.documentFieldsHaveChanged(document_num, doc_version, field_priority, retMatchTable); if (ret > 0){ OConsole.oprint ("Doc Fields (Number: " + ret + ") Changed"); } else if (ret == 0){ OConsole.oprint ("Doc Fields NOT Changed"); } OConsole.oprint("ret = " + ret + "\n"); }catch (OException e) { // Caught Exception - output to console OConsole.oprint("StlDoc.documentFieldsHaveChanged Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int ret; int document_num = 0; int doc_version = 0; int field_priority = 0; Table retMatchTable = null; Table ptEventList = null; try { ret = StlDoc.documentFieldsHaveChanged(document_num, doc_version, field_priority, retMatchTable); if (ret > 0){ OConsole.oprint ("Doc Fields (Number: " + ret + ") Changed"); } else if (ret == 0){ OConsole.oprint ("Doc Fields NOT Changed"); } OConsole.oprint("ret = " + ret + "\n"); }catch (OException e) { // Caught Exception - output to console OConsole.oprint("StlDoc.documentFieldsHaveChanged Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int ret; int document_num = 0; int doc_version = 0; int field_priority = 0; Table retMatchTable = null; Table ptEventList = null; try { ret = StlDoc.documentFieldsHaveChanged(document_num, doc_version, field_priority, retMatchTable, ptEventList); if (ret > 0){ OConsole.oprint ("Doc Fields (Number: " + ret + ") Changed"); } else if (ret == 0){ OConsole.oprint ("Doc Fields NOT Changed"); } OConsole.oprint("ret = " + ret + "\n"); }catch (OException e) { // Caught Exception - output to console OConsole.oprint("StlDoc.documentFieldsHaveChanged Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int ret; try { ret = StlDoc.updateHeaderExtRef(255070, "New external reference string"); } catch (OException e) { OConsole.oprint("StlDoc.updateExternalRef Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int ret; int document_num = 255070; try { ret = StlDoc.LockDocument(document_num); } catch (OException e){ OConsole.oprint("StlDoc.LockDocument Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { // Sample gen data script //determine what kind of gen data to create STLDOC_GEN_DATA_TYPE dataType = StlDoc.getGenDataType(); if(dataType == STLDOC_GEN_DATA_TYPE.STLDOC_GEN_DATA_TYPE_GENDATA || dataType == STLDOC_GEN_DATA_TYPE.STLDOC_GEN_DATA_TYPE_ALL) { ;// create traditional gen data here } if(dataType == STLDOC_GEN_DATA_TYPE.STLDOC_GEN_DATA_TYPE_XML || dataType == STLDOC_GEN_DATA_TYPE.STLDOC_GEN_DATA_TYPE_ALL) { // Create XML Data // see what XMl has been generated so far String currentXmlData = StlDoc.getXmlData(); // create XMl gen data here String xmlData = "<xmlData>Sample</xmlData>"; StlDoc.setReturnXmlData(xmlData); // create XMl map data here String xmlMapData = "<xmlData>SampleMapData</xmlData>"; StlDoc.setReturnXmlMapData(xmlMapData); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { String filename = "C:\\testOutput.txt"; int dir_node_id = 0; // create document output. // if we also import the doc into the db, we can provide the dir_node_id also. try { StlDoc.setOutputFilename(filename); } catch (OException e) { OConsole.oprint("StlDoc.setOutputFilename Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { String filename = "C:\\testOutput.txt"; int dir_node_id = 0; // create document output. // if we also import the doc into the db, we can provide the dir_node_id also. try { StlDoc.setOutputFilename(filename, dir_node_id); } catch (OException e) { OConsole.oprint("StlDoc.setOutputFilename Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
package com.customer.test1; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { try { // create empty table to fill with files. Table t = StlDoc.createFileInfoValueTable(); int row; // add file link row = t.addRow(); t.setString("file_object_name", row, "b:\\sqlnet.log"); t.setInt ("file_object_link_type", row, FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE.toInt()); // file link t.setString("file_object_reference", row, "Doc Reference 1"); t.setInt ("file_object_type", row, 0); // no file type - entries are defined in static table "File Type" t.setString("file_object_comment", row, "database log"); // import file row = t.addRow(); t.setString("file_object_name", row, "b:\\WORK IN PROGRESS.xlsx"); t.setInt ("file_object_link_type", row, FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_BLOB.toInt()); // import file t.setString("file_object_reference", row, "Doc Import 1"); t.setInt ("file_object_type", row, 20001); // entries are defined in static table "File Type" t.setString("file_object_comment", row, "List of projects"); // add url link row = t.addRow(); t.setString("file_object_name", row, "www.nyt.com"); t.setInt ("file_object_link_type", row, FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL.toInt()); // url link t.setString("file_object_reference", row, "Web Site 1"); t.setInt ("file_object_type", row, 20002); // entries are defined in static table "File Type" t.setString("file_object_comment", row, "News web site"); // save to info field StlDoc.saveFileInfoValueTable(25732, "DocFileName", t); // retrieve values and confirm changes Table t3 = StlDoc.getFileInfoValueTable(25732, "DocFileName"); t3.viewTable(); } catch (OException e) { OConsole.oprint("OException; SimplePlugin Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { try { int rc = StlDoc.getBatchTradeAmendmentLock(); OConsole.oprint(String.format("Batch Trade Amendment lock is %s on.", rc == 0 ? "not" : "")); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.getBatchTradeAmendmentLock Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int lockingState = 1; try { //turn locking on StlDoc.setBatchTradeAmendmentLock(lockingState); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.setBatchTradeAmendmentLock Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num, event_num, retval; document_num = 20100; event_num = 21055; try { retval = StlDoc.updateDetailActualAmount(document_num, event_num, 100.0); } catch (OException e) { OConsole.oprint("StlDoc.updateDetailActualAmount Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num, retval; document_num = 20100; try { retval = StlDoc.updateHeaderExtNum(document_num, 64555624358997); } catch (OException e) { OConsole.oprint("StlDoc.updateHeaderExtNum Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num, retval; document_num = 20100; try { retval = StlDoc.updateHeaderExtDate(document_num, ); } catch (OException e) { OConsole.oprint("StlDoc.updateHeaderExtDate Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num, retval; document_num = 20100; try { retval = StlDoc.updateHeaderRefDate(document_num, ); } catch (OException e) { OConsole.oprint("StlDoc.updateHeaderRefDate Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num, retval; document_num = 20100; try { retval = StlDoc.updateHeaderTotalAmount(document_num, 300.00, 0, 0); } catch (OException e) { OConsole.oprint("StlDoc.updateHeaderTotalAmount Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 20100; long eventNumber = 21055; double settleAmount = 100.00; try { // Update specified document event details settle amount StlDoc.updateDetailSettleAmount(documentNumber, eventNumber, settleAmount); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.updateDetailSettleAmount Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 20100; long eventNumber = 21055; double paraPosition = 100.00; try { // Update specified document event details para position StlDoc.updateDetailParaPosition(documentNumber, eventNumber, paraPosition); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.updateDetailParaPosition Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 20100; long eventNumber = 21055; double tranPosition = 100.00; try { // Update specified document event details para position StlDoc.updateDetailTranPosition(documentNumber, eventNumber, tranPosition); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.updateDetailParaPosition Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num = 24660; long event_num = 43555; StlDoc.addEventToDoc(document_num, event_num); } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num = 24660; long event_num = 43555; StlDoc.removeEventFromDoc(document_num, event_num); } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num = 24660; long event_num = 43555; int next_status = 8; // If we want to remove the last event from document 24660, // we must specify the Canceled Status (in this case, its internal id is 8). // If 43555 is the last event, then the document will // be processed to status 8 and canceled, which frees the event. StlDoc.removeEventFromDoc(document_num, event_num, next_status); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num = 0; String text; text = StlDoc.getAnnotation(document_num); if (text.isEmpty() == false){ OConsole.oprint(text); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num = 0; long event_num = 0; int doc_version = 0; String text; text = StlDoc.getAnnotation(document_num, event_num); if (text.isEmpty() == false){ OConsole.oprint(text); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num = 0; long event_num = 0; int doc_version = 0; String text; text = StlDoc.getAnnotation(document_num, event_num, doc_version); if (text.isEmpty() == false){ OConsole.oprint(text); } } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int retval; int document_num = 24660; retval = StlDoc.saveAnnotation("Test the annotation function", document_num, 1); } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int retval; int document_num = 24660; long event_num = 43555; retval = StlDoc.saveAnnotation("Test the annotation function", document_num, 1, event_num); } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 20100; long eventNumber = 21055; double actualAmount = 100.00; try { // Update specified document event details actual amount StlDoc.updateDetailActualAmount(documentNumber, eventNumber, actualAmount); } catch (OException e) { // Caught Exception - output to console OConsole.oprint("StlDoc.updateDetailActualAmount Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class updateDocIssueDate implements IScript { public void execute(IContainerContext context) throws OException { int document_num = 48858; int doc_issue_date = ODateTime.strDateTimeToDate("31-Jan-2009"); try { StlDoc.updateHeaderDocIssueDate(document_num, doc_issue_date); } catch (OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class updateBusinessDate implements IScript { public void execute(IContainerContext context) throws OException { int document_num = 48858; int business_date = ODateTime.strDateTimeToDate("31-Jan-2009"); try { StlDoc.updateHeaderBusinessDate(document_num, business_date); } catch (OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table defs = Table.tableNew(); try { // Retrieve a list of authorized Settlement Desktop definitions StlDoc.retrieveAuthorizedDefinitions(defs); defs.viewTable(); } catch(OException e) { // Caught Exception - output to console OConsole.oprint("StlDoc.retrieveAuthorizedDefinitions Failed:\n" + oex.getMessage() + "\n"); } defs.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table EventData = Table.tableNew(); try { // Retrieve Formatted Data into an Allocated Table StlDoc.retrieveUndesignatedEvents("Commodity Confirm", EventData, true); EventData.viewTable(); } catch(OException e) { OConsole.oprint("Error - " + e.getMessage()); } EventData.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 20277; int documentVersion = -1; //update most recent version STLDOC_SEND_STATUS newSendStatus = STLDOC_SEND_STATUS.STLDOC_SEND_STATUS_PENDING; try { //Set the send status for the specified document and version StlDoc.setDocumentSendStatusByVersion(documentNumber, documentVersion, newSendStatus); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.setDocumentSendStatusByVersion Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 20277; int documentSequenceNumber = 1; STLDOC_SEND_STATUS newSendStatus = STLDOC_SEND_STATUS.STLDOC_SEND_STATUS_PENDING; try { //Set the send status for the specified document with the specified sequence number StlDoc.setDocumentSendStatusBySeqNum(documentNumber, documentSequenceNumber, newSendStatus); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.setDocumentSendStatusBySeqNum Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 49093; try { //purge output of document 49093; StlDoc.purgeStoredOutputByDocNum(documentNumber); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeStoredOutputByDocNum Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class purgedocoutput1 implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 49093; boolean keepMostRecent = true; try { //purge output of document 49093; StlDoc.purgeStoredOutputByDocNum(documentNumber, keepMostRecent); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeStoredOutputByDocNum Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 49093; boolean keepMostRecent = true; boolean purgeHistory = false; try { //purge output of document 49093; StlDoc.purgeStoredOutputByDocNum(documentNumber, keepMostRecent, purgeHistory); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeStoredOutputByDocNum Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class purgedocoutput2 implements IScript { public void execute(IContainerContext context) throws OException { Table data = Table.tableNew(""); data.addCol("document_num", COL_TYPE_ENUM.COL_INT); data.addRow(); data.setInt(1, 1, 49093); int query_id = 0; try { query_id = Query.tableQueryInsert(data, "document_num"); //insert into query_result table //purge document output StlDoc.purgeStoredOutputByDocNumQryID(query_id); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeStoredOutputByDocNumQryID Failed:\n" + oex.getMessage() + "\n"); } finally { data.dispose(); if(query_id > 0) Query.clear(query_id); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class purgedocoutput2 implements IScript { public void execute(IContainerContext context) throws OException { Table data = Table.tableNew(""); data.addCol("document_num", COL_TYPE_ENUM.COL_INT); data.addRow(); data.setInt(1, 1, 49093); boolean keepMostRecent = true; int query_id = 0; try { query_id = Query.tableQueryInsert(data, "document_num"); //insert into query_result table //purge document output StlDoc.purgeStoredOutputByDocNumQryID(query_id, keepMostRecent); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeStoredOutputByDocNumQryID Failed:\n" + oex.getMessage() + "\n"); } finally { data.dispose(); if(query_id > 0) Query.clear(query_id); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table data = Table.tableNew(""); data.addCol("document_num", COL_TYPE_ENUM.COL_INT); data.addRow(); data.setInt(1, 1, 49093); boolean keepMostRecent = true; boolean purgeHistory = false; int query_id = 0; try { query_id = Query.tableQueryInsert(data, "document_num"); //insert into query_result table //purge document output StlDoc.purgeStoredOutputByDocNumQryID(query_id, keepMostRecent, purgeHistory); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeStoredOutputByDocNumQryID Failed:\n" + oex.getMessage() + "\n"); } finally { data.dispose(); if(query_id > 0) Query.clear(query_id); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { String nodename = "/Documents/Settlements Desktop/XML_49093_42.xml"; try { //purge document output StlDoc.purgeStoredOutput(nodename); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeStoredOutput Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { String nodename = "/Documents/Settlements Desktop/XML_49093_42.xml"; try { //purge document output StlDoc.purgeStoredOutput(nodename, false); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeStoredOutput Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table data = Table.tableNew(""); data.addCol("dir_node_id", COL_TYPE_ENUM.COL_INT); data.addRow(); data.setInt(1, 1, 29582); //add dir node ID for first output data.addRow(); data.setInt(1, 2, 29581); //add dir node ID for second output int query_id2 = 0; try { query_id2 = Query.tableQueryInsert(data, "dir_node_id"); //insert into query_result table //purge document output StlDoc.purgeStoredOutputByNodeIDQry(query_id2); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeStoredOutputByNodeIDQry Failed:\n" + oex.getMessage() + "\n"); } finally { data.dispose(); if(query_id2 > 0) Query.clear(query_id2); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { Table data = Table.tableNew(""); data.addCol("dir_node_id", COL_TYPE_ENUM.COL_INT); data.addRow(); data.setInt(1, 1, 29582); //add dir node ID for first output data.addRow(); data.setInt(1, 2, 29581); //add dir node ID for second output int query_id2 = 0; try { query_id2 = Query.tableQueryInsert(data, "dir_node_id"); //insert into query_result table //purge document output StlDoc.purgeStoredOutputByNodeIDQry(query_id2, false); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.purgeStoredOutputByNodeIDQry Failed:\n" + oex.getMessage() + "\n"); } finally { data.dispose(); if(query_id2 > 0) Query.clear(query_id2); } } }
```

```java
package com.customer.mytestplugins; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.StlDoc; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.Util; public class SimplePlugin implements IScript { @Override public void execute(IContainerContext context) throws OException { // TODO Auto-generated method stub final String DEFN_COL = "DefinitionList"; final String SEND_STATUS_COL = "SendStatusList"; Table argt; Table outputResults = null; Table stldocParams; Table logTbl; Table defnList; Table sendStatusList = null; // if null passed in then default status list (Pending, In-Process will be used String gatewayName; int iColNum = 0; int staleEventTime = 0; int minProcessTime = 0; int chunkSize = 3; int propRow; int numRows; int retVal; String sweeperEnabled = ""; OConsole.oprint("SwiftOutboundSweeper script started.\n"); argt = context.getArgumentsTable(); if ( (iColNum = argt.getColNum(DEFN_COL)) > 0) { defnList = argt.getTable("DefinitionList", 1); } else { defnList = null; } if ( (iColNum = argt.getColNum(SEND_STATUS_COL)) > 0) { sendStatusList = argt.getTable("SendStatusList", 1); } else { sendStatusList = null; } stldocParams = StlDoc.createSwiftOutputLogParamsTable(); stldocParams.addRow(); stldocParams.setInt("stale_event_time", 1, staleEventTime); stldocParams.setInt("min_process_time", 1, minProcessTime); stldocParams.setInt("chunk_size", 1, chunkSize); stldocParams.setTable("definition_list", 1, defnList.copyTable()); stldocParams.setTable("send_status_list", 1, sendStatusList.copyTable()); logTbl = Table.tableNew(); try{ retVal = StlDoc.retrieveSwiftOutputLog(logTbl, stldocParams); } catch(OException e){ OConsole.oprint("retrieveSwiftOutputLog() failed." + e.getMessage() + "\n"); } //logTbl.viewTable(); numRows = logTbl.getNumRows(); if(numRows > 0) { OConsole.oprint("Found " + numRows +" records to process.\n"); try{ outputResults = StlDoc.outputDocs(logTbl, 0, 1); } catch(OException e){ OConsole.oprint("outputDocs() failed." + e.getMessage() + "\n"); } //outputResults.viewTable(); } stldocParams.destroy(); logTbl.destroy(); OConsole.oprint("SwiftOutboundSweeper script finished.\n"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 20001; int documentOutputSequenceNumber = 1; int returnStatus = 5; //Approved try { //Set the return status, external reference and external system ID for the specified document and sequence number StlDoc.updateOutputReturnStatus(documentNumber, documentOutputSequenceNumber, returnStatus); } catch (OException e) { // Caught Exception - output to console OConsole.oprint("StlDoc.updateOutputReturnStatus Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 20001; int documentOutputSequenceNumber = 1; int returnStatus = 5; //Approved String externalReference = "ABCDEFG"; //some reference string try { //Set the return status, external reference and external system ID for the specified document and sequence number StlDoc.updateOutputReturnStatus(documentNumber, documentOutputSequenceNumber, returnStatus, externalReference); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.updateOutputReturnStatus Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 20001; int documentOutputSequenceNumber = 1; int returnStatus = 5; //Approved int externalSystemId = 3; //some system ID String externalReference = "ABCDEFG"; //some reference string try { //Set the return status, external reference and external system ID for the specified document and sequence number StlDoc.updateOutputReturnStatus(documentNumber, documentOutputSequenceNumber, returnStatus, externalReference, externalSystemId); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.updateOutputReturnStatus Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 20001; int documentOutputSequenceNumber = 1; int documentOutputSubSequenceNumber = 1; int returnStatus = 5; //Approved try { //Set the return status, external reference and external system ID for the specified document and sequence number StlDoc.updateOutputReturnStatus(documentNumber, documentOutputSequenceNumber, documentOutputSubSequenceNumber, returnStatus); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.updateOutputReturnStatus Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 20001; int documentOutputSequenceNumber = 1; int documentOutputSubSequenceNumber = 1; int returnStatus = 5; //Approved String externalReference = "ABCDEFG"; //some reference string try { //Set the return status, external reference and external system ID for the specified document, sequence number and sub-sequence number StlDoc.updateOutputReturnStatus(documentNumber, documentOutputSequenceNumber, documentOutputSubSequenceNumber, returnStatus, externalReference); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.updateOutputReturnStatus Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int documentNumber = 20001; int documentOutputSequenceNumber = 1; int documentOutputSubSequenceNumber = 1; int returnStatus = 5; //Approved int externalSystemId = 3; //some system ID String externalReference = "ABCDEFG"; //some reference string try { //Set the return status, external reference and external system ID for the specified document, sequence number and sub-sequence number StlDoc.updateOutputReturnStatus(documentNumber, documentOutputSequenceNumber, documentOutputSubSequenceNumber, returnStatus, externalReference, externalSystemId); } catch (OException oex) { // Caught Exception - output to console OConsole.oprint("StlDoc.updateOutputReturnStatus Failed:\n" + oex.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class StlDocSetDocumentSendStatus implements IScript { public void execute(IContainerContext context) throws OException { int document_num, doc_output_seqnum, doc_output_subseqnum, retval; int send_status_int; STLDOC_SEND_STATUS send_status; Table argt = context.getArgumentsTable(); document_num = argt.getInt("document_num", 1); doc_output_seqnum = argt.getInt("doc_output_seqnum", 1); doc_output_subseqnum = argt.getInt("doc_output_subseqnum", 1); send_status_int = argt.getInt("send_status", 1); try { send_status = STLDOC_SEND_STATUS.values()[send_status_int]; retval = StlDoc.setDocumentSendStatusBySeqNum(document_num, doc_output_seqnum, doc_output_subseqnum, send_status); } catch (OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num, doc_output_seqnum, doc_output_subseqnum, retval; int send_status_int; Table argt = context.getArgumentsTable(); document_num = argt.getInt("document_num", 1); doc_output_seqnum = argt.getInt("doc_output_seqnum", 1); doc_output_subseqnum = argt.getInt("doc_output_subseqnum", 1); try { retval = StlDoc.setReconDispatch(document_num, doc_output_seqnum, doc_output_subseqnum, STLDOC_SWIFT_RECON_TYPES.STLDOC_RECON_DISPATCHED); } catch (OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int document_num, doc_output_seqnum, doc_output_subseqnum, retval; int send_status_int; Table argt = context.getArgumentsTable(); document_num = argt.getInt("document_num", 1); doc_output_seqnum = argt.getInt("doc_output_seqnum", 1); doc_output_subseqnum = argt.getInt("doc_output_subseqnum", 1); try { retval = StlDoc.resetReconDispatch(document_num, doc_output_seqnum, doc_output_subseqnum); } catch (OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int ret; int document_num = 255070; try { ret = StlDoc.lockDocumentEvents(document_num); } catch (OException e){ OConsole.oprint("StlDoc.lockDocumentEvents Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int ret; int document_num = 255070; try { ret = StlDoc.setDocumentLock(document_num, true); } catch (OException e){ OConsole.oprint("StlDoc.setDocumentLock Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int ret; int event_num = 255070; try { ret = StlDoc.unlockEvent(event_num); } catch (OException e){ OConsole.oprint("StlDoc.unlockEvent Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SimplePlugin implements IScript { public void execute(IContainerContext context) throws OException { int ret; int document_num = 255070; try { ret = StlDoc.unlockAllEventsOnDocument(document_num); } catch (OException e){ OConsole.oprint("StlDoc.unlockAllEventsOnDocument Failed:\n" + e.getMessage() + "\n"); } } }
```

## Provenance

Embedded pages: `StlDoc.html`, `StlDoc_1.html`
