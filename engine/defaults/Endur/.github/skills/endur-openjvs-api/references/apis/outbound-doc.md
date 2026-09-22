# OutboundDoc

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class OutboundDoc extends java.lang.Object`

This class contains methods related to docuiment processing, including status updates and setting fields.

## Constructors

### `OutboundDoc`

```java
public OutboundDoc()
```

No description documented.

## Methods

### `send`

```java
public static int send( Table data_table, OUTBOUND_SYSTEMS system) throws OException
```

Transmits a table of data to an external system. The external system is specified by the system argument. This function is designed to be used in Settlement Desktop Output plugins. When the system argument is set to OUTBOUND_SYSTEMS.OUTBOUND_MQ, the external system is an IBM MQ Series Queue. The table of data will be converted to a text string and placed on an MQ Series queue. The text string will be formatted properly to interface to the NEON Swift messaging solution. Feld1 is optional and specifies the Message Type. Field2 is optional and specifies the Application group. Field3 is optional and specifies the MQ Connex Bridge that will send the message to MQ. If not provided, then it will utilize the bridge specified in the environment variable AB_OUTBOUND_MQ_CONNEX_BRIDGE. MINIMUM_SYSTEM_VERSION: V12 SPECIFIC_CONTEXT: This function is designed to be used in Settlement Desktop Output plugins.

**Parameters**
- data_table - the table that contains the data to send.
- system - the outbound system which is OUTBOUND_SYSTEMS.OUTBOUND_NOTES, OUTBOUND_SYSTEMS.OUTBOUND_MQ, or OUTBOUND_SYSTEMS.OUTBOUND_EXT_SYS.

**Returns:** TRUE (1) on success, FALSE (0) on error.

**Throws**
- OException - OException if any error occurs.

**AvsFunction:** OUTBOUND_Send

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class testOutboundSendJVS implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table process_data = argt.getTable("process_data", 1); Table gen_data = process_data.getTable("user_data", 1); // MQ connex bridge specified in environment variable AB_OUTBOUND_MQ_CONNEX_BRIDGE. OutboundDoc.send(gen_data, OUTBOUND_SYSTEMS.OUTBOUND_MQ); } }

### `send`

```java
public static int send( Table data_table, OUTBOUND_SYSTEMS system, java.lang.String field1) throws OException
```

Transmits a table of data to an external system. The external system is specified by the system argument. This function is designed to be used in Settlement Desktop Output plugins. When the system argument is set to OUTBOUND_SYSTEMS.OUTBOUND_MQ, the external system is an IBM MQ Series Queue. The table of data will be converted to a text string and placed on an MQ Series queue. The text string will be formatted properly to interface to the NEON Swift messaging solution. Feld1 is optional and specifies the Message Type. Field2 is optional and specifies the Application group. Field3 is optional and specifies the MQ Connex Bridge that will send the message to MQ. If not provided, then it will utilize the bridge specified in the environment variable AB_OUTBOUND_MQ_CONNEX_BRIDGE. MINIMUM_SYSTEM_VERSION: V12 SPECIFIC_CONTEXT: This function is designed to be used in Settlement Desktop Output plugins.

**Parameters**
- data_table - the table that contains the data to send.
- system - the outbound system which is OUTBOUND_SYSTEMS.OUTBOUND_NOTES, OUTBOUND_SYSTEMS.OUTBOUND_MQ, or OUTBOUND_SYSTEMS.OUTBOUND_EXT_SYS.
- field1 - An optional field to include as part of the data sent. For MQ, this is the Message Type.

**Returns:** TRUE (1) on success, FALSE (0) on error.

**Throws**
- OException - OException if any error occurs.

**AvsFunction:** OUTBOUND_Send

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class testOutboundSendJVS implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table process_data = argt.getTable("process_data", 1); Table gen_data = process_data.getTable("user_data", 1); String message_type = "OLF_IC_Security_Sett"; // MQ connex bridge specified in environment variable AB_OUTBOUND_MQ_CONNEX_BRIDGE. OutboundDoc.send(gen_data, OUTBOUND_SYSTEMS.OUTBOUND_MQ, message_type); } }

### `send`

```java
public static int send( Table data_table, OUTBOUND_SYSTEMS system, java.lang.String field1, java.lang.String field2) throws OException
```

Transmits a table of data to an external system. The external system is specified by the system argument. This function is designed to be used in Settlement Desktop Output plugins. When the system argument is set to OUTBOUND_SYSTEMS.OUTBOUND_MQ, the external system is an IBM MQ Series Queue. The table of data will be converted to a text string and placed on an MQ Series queue. The text string will be formatted properly to interface to the NEON Swift messaging solution. Feld1 is optional and specifies the Message Type. Field2 is optional and specifies the Application group. Field3 is optional and specifies the MQ Connex Bridge that will send the message to MQ. If not provided, then it will utilize the bridge specified in the environment variable AB_OUTBOUND_MQ_CONNEX_BRIDGE. MINIMUM_SYSTEM_VERSION: V12 SPECIFIC_CONTEXT: This function is designed to be used in Settlement Desktop Output plugins.

**Parameters**
- data_table - the table that contains the data to send.
- system - the outbound system which is OUTBOUND_SYSTEMS.OUTBOUND_NOTES, OUTBOUND_SYSTEMS.OUTBOUND_MQ, or OUTBOUND_SYSTEMS.OUTBOUND_EXT_SYS.
- field1 - An optional field to include as part of the data sent. For MQ, this is the Message Type.
- field2 - An optional field to include as part of the data sent. For MQ, this is the Application Group.

**Returns:** TRUE (1) on success, FALSE (0) on error.

**Throws**
- OException - OException if any error occurs.

**AvsFunction:** OUTBOUND_Send

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class testOutboundSendJVS implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table process_data = argt.getTable("process_data", 1); Table gen_data = process_data.getTable("user_data", 1); String message_type = "OLF_IC_Security_Sett"; String application_group = "OLF_EXTMSG_OUT"; // MQ connex bridge specified in environment variable AB_OUTBOUND_MQ_CONNEX_BRIDGE. OutboundDoc.send(gen_data, OUTBOUND_SYSTEMS.OUTBOUND_MQ, message_type, application_group); } }

### `send`

```java
public static int send( Table data_table, OUTBOUND_SYSTEMS system, java.lang.String field1, java.lang.String field2, java.lang.String field3) throws OException
```

Transmits a table of data to an external system. The external system is specified by the system argument. This function is designed to be used in Settlement Desktop Output plugins. When the system argument is set to OUTBOUND_SYSTEMS.OUTBOUND_MQ, the external system is an IBM MQ Series Queue. The table of data will be converted to a text string and placed on an MQ Series queue. The text string will be formatted properly to interface to the NEON Swift messaging solution. Feld1 is optional and specifies the Message Type. Field2 is optional and specifies the Application group. Field3 is optional and specifies the MQ Connex Bridge that will send the message to MQ. If not provided, then it will utilize the bridge specified in the environment variable AB_OUTBOUND_MQ_CONNEX_BRIDGE. MINIMUM_SYSTEM_VERSION: V12 SPECIFIC_CONTEXT: This function is designed to be used in Settlement Desktop Output plugins.

**Parameters**
- data_table - the table that contains the data to send.
- system - the outbound system which is OUTBOUND_SYSTEMS.OUTBOUND_NOTES, OUTBOUND_SYSTEMS.OUTBOUND_MQ, or OUTBOUND_SYSTEMS.OUTBOUND_EXT_SYS.
- field1 - An optional field to include as part of the data sent. For MQ, this is the Message Type.
- field2 - An optional field to include as part of the data sent. For MQ, this is the Application Group.
- field3 - An optional field. For MQ, this is the MQ Connex Bridge to send to.

**Returns:** TRUE (1) on success, FALSE (0) on error.

**Throws**
- OException - OException if any error occurs.

**AvsFunction:** OUTBOUND_Send

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class testOutboundSendJVS implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table process_data = argt.getTable("process_data", 1); Table gen_data = process_data.getTable("user_data", 1); String message_type = "OLF_IC_Security_Sett"; String application_group = "OLF_EXTMSG_OUT"; String mq_connex_bridge = "MQBridge"; OutboundDoc.send(gen_data, OUTBOUND_SYSTEMS.OUTBOUND_MQ, message_type, application_group, mq_connex_bridge); } }

### `updateStatus`

```java
public static int updateStatus( OUTBOUND_SYSTEMS system) throws OException
```

Update status from Outbound System, including Lotus Notes, MS Exchange, and MQ. The function updateStatus () will update the status in the confirmation module to generated if the event was successfully generated. Receives one of the following enumerations as an argument: OUTBOUND_SYSTEMS.OUTBOUND_EXCH OUTBOUND_SYSTEMS.OUTBOUND_EXT_SYS OUTBOUND_SYSTEMS.OUTBOUND_MQ OUTBOUND_SYSTEMS.OUTBOUND_NOTES OUTBOUND_SYSTEMS.OUTBOUND_RV

**Parameters**
- system - the enumeration which is OUTBOUND_SYSTEMS.OUTBOUND_NOTES,OUTBOUND_SYSTEMS.OUTBOUND_MQ, or OUTBOUND_SYSTEMS.OUTBOUND_EXT_SYS.

**Returns:** TRUE (1) on success, FALSE (0) on error.

**Throws**
- OException

**AvsFunction:** OUTBOUND_UpdateStatus

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // //Report Description: //This report processes STP exceptions and document generation. Script should be continually //running. // Table event_advice_release_tbl, event_pmt_release_tbl; int query_id; String where_str; // The following script function updates statuses from a specified Outbound System such as //Lotus Notes and MQ. Parameters that can be passed are: OUTBOUND_SYSTEMS.OUTBOUND_NOTES, OUTBOUND_SYSTEMS.OUTBOUND_MQ, OUTBOUND_SYSTEMS.OUTBOUND_EXT_SYS OutboundDoc.updateStatus(OUTBOUND_SYSTEMS.OUTBOUND_MQ); // The following script function processes documents for Straight Through Exception Processing. //In other words, runs 'released' events through STP Rule Engine. OutboundDoc.processSTPExceptions(); // The following script function processes documents for given event numbers. //In other words, for events that have completed STP Processing and are now available for document //generation, this runs the event document script (which publishes to Lotus Notes or MQS queue OutboundDoc.processPending(); // The following script function releases a table of specified events to the STP process. Can either //run a saved query or create an SQL query to get desired event numbers //file://Build table of events which are advice/confirms which are to be released using a saved query event_advice_release_tbl = Table.tableNew(); query_id = Query.run("STP rule all confirms"); where_str = "unique_id = " + query_id; try { DBaseTable.loadFromDbWithSQL(event_advice_release_tbl, "query_result", "query_result", where_str); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); event_advice_release_tbl.destroy(); Util.exitFail(); } // event_advice_release_tbl.viewTable(); // Release advices OutboundDoc.releaseEvent(event_advice_release_tbl, 0, 0); // Build table of events which are payments to be released using a saved query event_pmt_release_tbl = Table.tableNew(); query_id = Query.run("STP rule all cash settlements"); where_str = "unique_id = " + query_id; try { DBaseTable.loadFromDbWithSQL(event_pmt_release_tbl, "query_result", "query_result", where_str); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); event_advice_release_tbl.destroy(); event_pmt_release_tbl.destroy(); Util.exitFail(); } // Release payments // OutboundDoc.releaseEvent(event_pmt_release_tbl, 1, 1); } }

### `getRelatedDocNum`

```java
@Deprecated public static int getRelatedDocNum(int event_num) throws OException
```

Deprecated.

**Parameters**
- event_num - event number

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** OUTBOUND_GetRelatedDocNumDeprecated

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // ************************************************************************************************ // // This example is from STD_LN_Commodity_Confirm.mls. // // ************************************************************************************************ Table tran_data_table, argt; String prior_doc_num, today_string = ""; int event_num = 0; argt = context.getArgumentsTable(); tran_data_table = Table.tableNew(); // get prior document number of this deal prior_doc_num = Str.intToStr(OutboundDoc.getRelatedDocNum(event_num)); NotesDoc.setField("prior_doc_num", prior_doc_num); NotesDoc.addTranField (TRANSACTION_FIELD.TRAN_TRADE_DATE, "generated_date"); NotesDoc.addTranField (TRANSACTION_FIELD.TRAN_INTERNAL_CONTACT, "generated_by"); NotesDoc.setField("confirm_date", today_string); NotesDoc.setField ("Status" ,"Await Documentation"); NotesDoc.setField("SendTo","conf_archive"); tran_data_table.destroy(); // send argt table to Notes OutboundDoc.send(argt, OUTBOUND_SYSTEMS.OUTBOUND_NOTES); } }

### `getRelatedMessageId`

```java
@Deprecated public static java.lang.String getRelatedMessageId(int event_num, int advice_pymt) throws OException
```

Deprecated.

**Parameters**
- event_num - event number
- advice_pymt - confirmation (0) or settlement (1).

**Returns:** a string of document number, appended with 'A' if advice_pymt equals to PROCCESS_CONFIRMATION, 'P' otherwise, or empty string if there is no document number.

**Throws**
- OException

**AvsFunction:** OUTBOUND_GetRelatedMessageId_Deprecated

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // *********************************************************************************************** // // The following example is an excerpt from STD_MQ_Physical_Pymt.mls. // // *********************************************************************************************** Table event_table, net_tran_nums, ab_position; int tran_num, ins_num, event_num, event_type, event_date, deal_tracking_num, int_account_id, ext_account_id, int_settle_id, ext_settle_id, toolset_id, ins_para_seq_num; double total_position; String rmessage_id; event_table = Table.tableNew(); // ------------------------------------------------------------------------------- // Retrieve Event Fields // ------------------------------------------------------------------------------- tran_num = event_table.getInt("tran_num", 1); ins_num = event_table.getInt("ins_num", 1); event_num = event_table.getInt("event_num", 1); event_type = event_table.getInt("event_type", 1); event_date = event_table.getInt("event_date", 1); deal_tracking_num = event_table.getInt("deal_tracking_num", 1); int_account_id = event_table.getInt("int_account_id", 1); ext_account_id = event_table.getInt("ext_account_id", 1); int_settle_id = event_table.getInt("int_settle_id", 1); ext_settle_id = event_table.getInt("ext_settle_id", 1); toolset_id = event_table.getInt("toolset", 1); ins_para_seq_num = event_table.getInt("ins_para_seq_num", 1); NotesDoc.setField("abt_tran_status", event_table ,"tran_status", 1); NotesDoc.setField("ate_event_type", event_table ,"event_type", 1); NotesDoc.setField("abt_trade_date", event_table, "trade_date", 1); NotesDoc.setField("abt_toolset", event_table, "toolset", 1); NotesDoc.setField("abt_tran_num", event_table, "tran_num", 1); NotesDoc.setField("abt_deal_tracking_num", event_table, "deal_tracking_num", 1); NotesDoc.setField("ate_pymt_type", event_table, "pymt_type", 1); net_tran_nums = Table.tableNew(); net_tran_nums.addCol("tran_num", COL_TYPE_ENUM.COL_INT); event_table.copyColDistinct("tran_num", net_tran_nums, "tran_num"); // get total position on all the netted deals ab_position = Table.tableNew(); ab_position.addCol("tran_num", COL_TYPE_ENUM.COL_INT); ab_position.addCol("position", COL_TYPE_ENUM.COL_DOUBLE); try { DBaseTable.loadFromDb(ab_position, "ab_tran", net_tran_nums); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); event_table.destroy(); net_tran_nums.destroy(); ab_position.destroy(); Util.exitFail(); } total_position = ab_position.sumRangeDouble("position", 1, ab_position.getNumRows()); //OConsole.oprint("\n total_position = "); //OConsole.oprint(total_position); ab_position.destroy(); // 0 = Advice, 1 = Payment rmessage_id = OutboundDoc.getRelatedMessageId(event_num, 0); NotesDoc.setField("message_id_related", rmessage_id); } }

### `processSTPExceptions`

```java
public static int processSTPExceptions() throws OException
```

The function processSTPExceptions () will process the STP exceptions a. If there is a hit the event will be placed in the reconciliation module. This is a mix of tables with majority of it coming from the stp_exception_hit table. This exception can be validated if the validate table option on the rule in checked. It will then be placed on the outbound_event_pending table and is ready to be generated to LN/MQ. (The event still remains on the outbound_event released table and will only be removed after it is successfully generated to LN/MQ.) b.if it passes the exception rules it is placed on the outbound_event_pending table and is ready to be generated to LN/MQ. (The event still remains on the outbound_event released table and will only be removed after it is successfully generated to LN/MQ.) Process Straight Though Process Exceptions Need to have security privilege of STP_PROCESS_EXCEPTIONS (19090).

**Returns:** One(1) on success, zero on failure.

**Throws**
- OException

**AvsFunction:** OUTBOUND_ProcessSTPExceptions

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // //Report Description: //This report processes STP exceptions and document generation. Script should be continually //running. // Table event_advice_release_tbl, event_pmt_release_tbl; int query_id; String where_str; // The following script function updates statuses from a specified Outbound System such as //Lotus Notes and MQ. Parameters that can be passed are: OUTBOUND_SYSTEMS.OUTBOUND_NOTES, OUTBOUND_SYSTEMS.OUTBOUND_MQ, OUTBOUND_SYSTEMS.OUTBOUND_EXT_SYS OutboundDoc.updateStatus(OUTBOUND_SYSTEMS.OUTBOUND_MQ); // The following script function processes documents for Straight Through Exception Processing. //In other words, runs 'released' events through STP Rule Engine. OutboundDoc.processSTPExceptions(); // The following script function processes documents for given event numbers. //In other words, for events that have completed STP Processing and are now available for document //generation, this runs the event document script (which publishes to Lotus Notes or MQS queue OutboundDoc.processPending(); // The following script function releases a table of specified events to the STP process. Can either //run a saved query or create an SQL query to get desired event numbers //file://Build table of events which are advice/confirms which are to be released using a saved query event_advice_release_tbl = Table.tableNew(); query_id = Query.run("STP rule all confirms"); where_str = "unique_id = " + query_id; try { DBaseTable.loadFromDbWithSQL(event_advice_release_tbl, "query_result", "query_result", where_str); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); event_advice_release_tbl.destroy(); Util.exitFail(); } // event_advice_release_tbl.viewTable(); // Release advices OutboundDoc.releaseEvent(event_advice_release_tbl, 0, 0); // Build table of events which are payments to be released using a saved query event_pmt_release_tbl = Table.tableNew(); query_id = Query.run("STP rule all cash settlements"); where_str = "unique_id = " + query_id; try { DBaseTable.loadFromDbWithSQL(event_pmt_release_tbl, "query_result", "query_result", where_str); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); event_advice_release_tbl.destroy(); event_pmt_release_tbl.destroy(); Util.exitFail(); } // Release payments // OutboundDoc.releaseEvent(event_pmt_release_tbl, 1, 1); } }

### `processSTPExceptions`

```java
@Deprecated public static int processSTPExceptions(int event_num) throws OException
```

Deprecated.

**Parameters**
- event_num - The integer event number that we wish to process

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** OUTBOUND_ProcessSTPExceptionsByEventDeprecated

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // //Report Description: //This report processes STP exceptions and document generation. Script should be continually //running. // Table event_advice_release_tbl, event_pmt_release_tbl; int query_id, event_num = 0; String where_str; // The following script function updates statuses from a specified Outbound System such as //Lotus Notes and MQ. Parameters that can be passed are: OUTBOUND_SYSTEMS.OUTBOUND_NOTES, OUTBOUND_SYSTEMS.OUTBOUND_MQ, OUTBOUND_SYSTEMS.OUTBOUND_EXT_SYS OutboundDoc.updateStatus(OUTBOUND_SYSTEMS.OUTBOUND_MQ); // The following script function processes documents for Straight Through Exception Processing. //In other words, runs 'released' events through STP Rule Engine. OutboundDoc.processSTPExceptions(event_num); // The following script function processes documents for given event numbers. //In other words, for events that have completed STP Processing and are now available for document //generation, this runs the event document script (which publishes to Lotus Notes or MQS queue OutboundDoc.processPending(event_num); // The following script function releases a table of specified events to the STP process. Can either //run a saved query or create an SQL query to get desired event numbers //file://Build table of events which are advice/confirms which are to be released using a saved query event_advice_release_tbl = Table.tableNew(); query_id = Query.run("STP rule all confirms"); where_str = "unique_id = " + query_id; try { DBaseTable.loadFromDbWithSQL(event_advice_release_tbl, "query_result", "query_result", where_str); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); event_advice_release_tbl.destroy(); Util.exitFail(); } // event_advice_release_tbl.viewTable(); // Release advices OutboundDoc.releaseEvent(event_advice_release_tbl, 0, 0); // Build table of events which are payments to be released using a saved query event_pmt_release_tbl = Table.tableNew(); query_id = Query.run("STP rule all cash settlements"); where_str = "unique_id = " + query_id; try { DBaseTable.loadFromDbWithSQL(event_pmt_release_tbl, "query_result", "query_result", where_str); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); event_advice_release_tbl.destroy(); event_pmt_release_tbl.destroy(); Util.exitFail(); } // Release payments // OutboundDoc.releaseEvent(event_pmt_release_tbl, 1, 1); } }

### `releaseEvent`

```java
public static int releaseEvent(int event_num, int advice_pymt, int confirm_pymt) throws OException
```

Releases events into STP Exception Processing and write the event to the outbound_event_released table.

**Parameters**
- event_num - event number
- advice_pymt - Flag to indicate release of event for confirmation (0) or settlement (1).
- confirm_pymt - Flag to indicate release of event for settlement for advice (0) or pymt (1).

**Returns:** One(1) on success, zero on failure.

**Throws**
- OException

**AvsFunction:** OUTBOUND_ReleaseEvent

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // //Report Description: //This report processes STP exceptions and document generation. Script should be continually //running. // Table event_advice_release_tbl, event_pmt_release_tbl; int query_id; String where_str; // The following script function updates statuses from a specified Outbound System such as //Lotus Notes and MQ. Parameters that can be passed are: OUTBOUND_SYSTEMS.OUTBOUND_NOTES, OUTBOUND_SYSTEMS.OUTBOUND_MQ, OUTBOUND_SYSTEMS.OUTBOUND_EXT_SYS OutboundDoc.updateStatus(OUTBOUND_SYSTEMS.OUTBOUND_MQ); // The following script function processes documents for Straight Through Exception Processing. //In other words, runs 'released' events through STP Rule Engine. OutboundDoc.processSTPExceptions(); // The following script function processes documents for given event numbers. //In other words, for events that have completed STP Processing and are now available for document //generation, this runs the event document script (which publishes to Lotus Notes or MQS queue OutboundDoc.processPending(); // The following script function releases a table of specified events to the STP process. Can either //run a saved query or create an SQL query to get desired event numbers //file://Build table of events which are advice/confirms which are to be released using a saved query event_advice_release_tbl = Table.tableNew(); query_id = Query.run("STP rule all confirms"); where_str = "unique_id = " + query_id; try { DBaseTable.loadFromDbWithSQL(event_advice_release_tbl, "query_result", "query_result", where_str); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); event_advice_release_tbl.destroy(); Util.exitFail(); } // event_advice_release_tbl.viewTable(); // Release advices OutboundDoc.releaseEvent(event_advice_release_tbl, 0, 0); // Build table of events which are payments to be released using a saved query event_pmt_release_tbl = Table.tableNew(); query_id = Query.run("STP rule all cash settlements"); where_str = "unique_id = " + query_id; try { DBaseTable.loadFromDbWithSQL(event_pmt_release_tbl, "query_result", "query_result", where_str); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); event_advice_release_tbl.destroy(); event_pmt_release_tbl.destroy(); Util.exitFail(); } // Release payments // OutboundDoc.releaseEvent(event_pmt_release_tbl, 1, 1); } }

### `releaseEvent`

```java
public static int releaseEvent( Table t, int advice_pymt, int confirm_pymt) throws OException
```

Releases event into STP Exception Processing and write the event to the outbound_event_released table.

**Parameters**
- t - events table
- advice_pymt - Flag to indicate release of event for confirmation (0) or settlement (1).
- confirm_pymt -

**Returns:** One(1) on success, zero on failure.

**Throws**
- OException

**AvsFunction:** OUTBOUND_ReleaseNettedEvents

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // //Report Description: //This report processes STP exceptions and document generation. Script should be continually //running. // Table event_advice_release_tbl, event_pmt_release_tbl; int query_id; String where_str; // The following script function updates statuses from a specified Outbound System such as //Lotus Notes and MQ. Parameters that can be passed are: OUTBOUND_SYSTEMS.OUTBOUND_NOTES, OUTBOUND_SYSTEMS.OUTBOUND_MQ, OUTBOUND_SYSTEMS.OUTBOUND_EXT_SYS OutboundDoc.updateStatus(OUTBOUND_SYSTEMS.OUTBOUND_MQ); // The following script function processes documents for Straight Through Exception Processing. //In other words, runs 'released' events through STP Rule Engine. OutboundDoc.processSTPExceptions(); // The following script function processes documents for given event numbers. //In other words, for events that have completed STP Processing and are now available for document //generation, this runs the event document script (which publishes to Lotus Notes or MQS queue OutboundDoc.processPending(); // The following script function releases a table of specified events to the STP process. Can either //run a saved query or create an SQL query to get desired event numbers //file://Build table of events which are advice/confirms which are to be released using a saved query event_advice_release_tbl = Table.tableNew(); query_id = Query.run("STP rule all confirms"); where_str = "unique_id = " + query_id; try { DBaseTable.loadFromDbWithSQL(event_advice_release_tbl, "query_result", "query_result", where_str); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); event_advice_release_tbl.destroy(); Util.exitFail(); } // event_advice_release_tbl.viewTable(); // Release advices OutboundDoc.releaseEvent(event_advice_release_tbl, 0, 0); // Build table of events which are payments to be released using a saved query event_pmt_release_tbl = Table.tableNew(); query_id = Query.run("STP rule all cash settlements"); where_str = "unique_id = " + query_id; try { DBaseTable.loadFromDbWithSQL(event_pmt_release_tbl, "query_result", "query_result", where_str); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); event_advice_release_tbl.destroy(); event_pmt_release_tbl.destroy(); Util.exitFail(); } // Release payments // OutboundDoc.releaseEvent(event_pmt_release_tbl, 1, 1); } }

### `processPending`

```java
public static int processPending() throws OException
```

Processes Pending Outbound Documents. Outbound Documents are generated based on the corresponding Event Document information. The function processPending () generates all the events in the outbound_event_pending table to LN?MQ. (if an event number is passed to this function as an argument it will only process that event) If the event was generated successfully it is removed from the outbound_event_released table and the outbound_event_pending table.

**Returns:** One(1) on success, zero on failure.

**Throws**
- OException

**AvsFunction:** OUTBOUND_ProcessPending

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // //Report Description: //This report processes STP exceptions and document generation. Script should be continually //running. // Table event_advice_release_tbl, event_pmt_release_tbl; int query_id; String where_str; // The following script function updates statuses from a specified Outbound System such as //Lotus Notes and MQ. Parameters that can be passed are: OUTBOUND_SYSTEMS.OUTBOUND_NOTES, OUTBOUND_SYSTEMS.OUTBOUND_MQ, OUTBOUND_SYSTEMS.OUTBOUND_EXT_SYS OutboundDoc.updateStatus(OUTBOUND_SYSTEMS.OUTBOUND_MQ); // The following script function processes documents for Straight Through Exception Processing. //In other words, runs 'released' events through STP Rule Engine. OutboundDoc.processSTPExceptions(); // The following script function processes documents for given event numbers. //In other words, for events that have completed STP Processing and are now available for document //generation, this runs the event document script (which publishes to Lotus Notes or MQS queue OutboundDoc.processPending(); // The following script function releases a table of specified events to the STP process. Can either //run a saved query or create an SQL query to get desired event numbers //file://Build table of events which are advice/confirms which are to be released using a saved query event_advice_release_tbl = Table.tableNew(); query_id = Query.run("STP rule all confirms"); where_str = "unique_id = " + query_id; try { DBaseTable.loadFromDbWithSQL(event_advice_release_tbl, "query_result", "query_result", where_str); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); event_advice_release_tbl.destroy(); Util.exitFail(); } // event_advice_release_tbl.viewTable(); // Release advices OutboundDoc.releaseEvent(event_advice_release_tbl, 0, 0); // Build table of events which are payments to be released using a saved query event_pmt_release_tbl = Table.tableNew(); query_id = Query.run("STP rule all cash settlements"); where_str = "unique_id = " + query_id; try { DBaseTable.loadFromDbWithSQL(event_pmt_release_tbl, "query_result", "query_result", where_str); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); event_advice_release_tbl.destroy(); event_pmt_release_tbl.destroy(); Util.exitFail(); } // Release payments // OutboundDoc.releaseEvent(event_pmt_release_tbl, 1, 1); } }

### `processPending`

```java
@Deprecated public static int processPending(int event_num) throws OException
```

Deprecated.

**Parameters**
- event_num -

**Returns:** One(1) on success, zero on failure.

**Throws**
- OException

**AvsFunction:** OUTBOUND_ProcessPendingByEventDeprecated

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // //Report Description: //This report processes STP exceptions and document generation. Script should be continually //running. // Table event_advice_release_tbl, event_pmt_release_tbl; int query_id, event_num = 0; String where_str; // The following script function updates statuses from a specified Outbound System such as //Lotus Notes and MQ. Parameters that can be passed are: OUTBOUND_SYSTEMS.OUTBOUND_NOTES, OUTBOUND_SYSTEMS.OUTBOUND_MQ, OUTBOUND_SYSTEMS.OUTBOUND_EXT_SYS OutboundDoc.updateStatus(OUTBOUND_SYSTEMS.OUTBOUND_MQ); // The following script function processes documents for Straight Through Exception Processing. //In other words, runs 'released' events through STP Rule Engine. OutboundDoc.processSTPExceptions(event_num); // The following script function processes documents for given event numbers. //In other words, for events that have completed STP Processing and are now available for document //generation, this runs the event document script (which publishes to Lotus Notes or MQS queue OutboundDoc.processPending(event_num); // The following script function releases a table of specified events to the STP process. Can either //run a saved query or create an SQL query to get desired event numbers //file://Build table of events which are advice/confirms which are to be released using a saved query event_advice_release_tbl = Table.tableNew(); query_id = Query.run("STP rule all confirms"); where_str = "unique_id = " + query_id; try { DBaseTable.loadFromDbWithSQL(event_advice_release_tbl, "query_result", "query_result", where_str); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); event_advice_release_tbl.destroy(); Util.exitFail(); } // event_advice_release_tbl.viewTable(); // Release advices OutboundDoc.releaseEvent(event_advice_release_tbl, 0, 0); // Build table of events which are payments to be released using a saved query event_pmt_release_tbl = Table.tableNew(); query_id = Query.run("STP rule all cash settlements"); where_str = "unique_id = " + query_id; try { DBaseTable.loadFromDbWithSQL(event_pmt_release_tbl, "query_result", "query_result", where_str); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); event_advice_release_tbl.destroy(); event_pmt_release_tbl.destroy(); Util.exitFail(); } // Release payments // OutboundDoc.releaseEvent(event_pmt_release_tbl, 1, 1); } }

### `processPending`

```java
@Deprecated public static int processPending(int event_num, int document_num) throws OException
```

Deprecated.

**Parameters**
- event_num - the event number of the pending process
- document_num -

**Returns:** One(1) on success, zero on failure.

**Throws**
- OException

**AvsFunction:** OUTBOUND_ProcessPendingByEventDeprecated

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // //Report Description: //This report processes STP exceptions and document generation. Script should be continually //running. // Table event_advice_release_tbl, event_pmt_release_tbl; int query_id, event_num = 0, document_num = 0; String where_str; // The following script function updates statuses from a specified Outbound System such as //Lotus Notes and MQ. Parameters that can be passed are: OUTBOUND_SYSTEMS.OUTBOUND_NOTES, OUTBOUND_SYSTEMS.OUTBOUND_MQ, OUTBOUND_SYSTEMS.OUTBOUND_EXT_SYS OutboundDoc.updateStatus(OUTBOUND_SYSTEMS.OUTBOUND_MQ); // The following script function processes documents for Straight Through Exception Processing. //In other words, runs 'released' events through STP Rule Engine. OutboundDoc.processSTPExceptions(event_num); // The following script function processes documents for given event numbers. //In other words, for events that have completed STP Processing and are now available for document //generation, this runs the event document script (which publishes to Lotus Notes or MQS queue OutboundDoc.processPending(event_num, document_num); // The following script function releases a table of specified events to the STP process. Can either //run a saved query or create an SQL query to get desired event numbers //file://Build table of events which are advice/confirms which are to be released using a saved query event_advice_release_tbl = Table.tableNew(); query_id = Query.run("STP rule all confirms"); where_str = "unique_id = " + query_id; try { DBaseTable.loadFromDbWithSQL(event_advice_release_tbl, "query_result", "query_result", where_str); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); event_advice_release_tbl.destroy(); Util.exitFail(); } // event_advice_release_tbl.viewTable(); // Release advices OutboundDoc.releaseEvent(event_advice_release_tbl, 0, 0); // Build table of events which are payments to be released using a saved query event_pmt_release_tbl = Table.tableNew(); query_id = Query.run("STP rule all cash settlements"); where_str = "unique_id = " + query_id; try { DBaseTable.loadFromDbWithSQL(event_pmt_release_tbl, "query_result", "query_result", where_str); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); event_advice_release_tbl.destroy(); event_pmt_release_tbl.destroy(); Util.exitFail(); } // Release payments // OutboundDoc.releaseEvent(event_pmt_release_tbl, 1, 1); } }

### `setField`

```java
public static void setField(java.lang.String field_name, Table data_table, int data_col, int data_row) throws OException
```

Sets a double value to a destination field to be used during the confirmation/invoicing procedure. This function behaves exactly as its NOTES_ counterpart function. Please see the equivalent NOTES_ function for usage. The numerical value to be assigned.

**Parameters**
- field_name - The destination field name. The Lotus Notes field name when using Lotus Notes.
- data_table -
- data_col -
- data_row -

**Throws**
- OException

**AvsFunction:** OUTBOUND_SetFieldFromTable

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `setField`

```java
public static void setField(java.lang.String field_name, Table data_table, java.lang.String data_col, int data_row) throws OException
```

Sets a variable or a literal value (text or number) to be used during the confirmation/invoicing procedure. This function behaves exactly as its NOTES_ counterpart function. Please see the equivalent NOTES_ function for usage. The numerical value to be assigned.

**Parameters**
- field_name - The destination field name. The Lotus Notes field name when using Lotus Notes.
- data_table -
- data_col -
- data_row -

**Throws**
- OException

**AvsFunction:** OUTBOUND_SetFieldFromTableN

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `setField`

```java
public static void setField(java.lang.String field_name, double value) throws OException
```

Sets a value from a table cell to a destination field to be used during the confirmation/invoicing procedure. This function behaves exactly as its NOTES_ counterpart function. Please see the equivalent NOTES_ function for usage. The table variable. The row number in the table. The column number in the table.

**Parameters**
- field_name - The destination field name. The Lotus Notes field name when using Lotus Notes.
- value -

**Throws**
- OException

**AvsFunction:** OUTBOUND_SetNumberField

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

**AvsFunction:** OUTBOUND_SetListFields

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `setField`

```java
public static void setField( Table table, int item_summary) throws OException
```

Sets a list of variables or a literal values (text or number) to be used during the confirmation/invoicing procedure. This function behaves exactly as its NOTES_ counterpart function. Please see the equivalent NOTES_ function for usage. The table variable. The destination field name. The Lotus Notes field name when using Lotus Notes. The row number in the table. The column name in the table.

**Parameters**
- table -
- item_summary -

**Throws**
- OException

**AvsFunction:** OUTBOUND_SetListFields

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `setField`

```java
public static void setField(java.lang.String field_name, java.lang.String value) throws OException
```

Sets a list of variables or a literal values (text or number) to be used during the confirmation/invoicing procedure. This function behaves exactly as its NOTES_ counterpart function. Please see the equivalent NOTES_ function for usage. A table variable. (optional, default 0)

**Parameters**
- field_name -
- value -

**Throws**
- OException

**AvsFunction:** OUTBOUND_SetTextField

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `setRichTextField`

```java
public static void setRichTextField(java.lang.String field_name, Table table) throws OException
```

Sets a table created in the OpenJVS scripting language to a destination rich text field in the Lotus Notes form. This function should be used only in Event Document scripts that are to be interfaced to Lotus Notes. It is not intended for use in Settlement Advice scripts or any other type of script. Not recommended for use in V50 and above or for Commodity deal confirms.

**Parameters**
- field_name - the destination field name in the Lotus Notes form
- table - the name of the table created in the OpenJVS scripting language

**Throws**
- OException

**AvsFunction:** OUTBOUND_SetRichTextField

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `docInit`

```java
public static void docInit(java.lang.String database_name, java.lang.String form_name) throws OException
```

Specifies the Lotus Notes database and Form that are to be updated when the docInsert , send , or updateStatus functions are used to interface with Lotus Notes. This function behaves exactly as its NOTES_ counterpart function. Please see the equivalent NOTES_ function for usage.

**Parameters**
- database_name - the name of the Lotus Notes database
- form_name - the Lotus Notes form to be used

**Throws**
- OException

**AvsFunction:** OUTBOUND_DocInit

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `docInsert`

```java
public static void docInsert() throws OException
```

Used in Trading Manager to send information to Lotus Notes. This function behaves exactly as its NOTES_ counterpart function. Please see the equivalent NOTES_ function for usage. Use after docInit function.

**Throws**
- OException

**AvsFunction:** OUTBOUND_DocInsert

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `docUpdate`

```java
public static void docUpdate() throws OException
```

Use in Trading Manager script to update the status from Lotus Notes. This function behaves exactly as its NOTES_ counterpart function. Please see the equivalent NOTES_ function for usage.

**Throws**
- OException

**AvsFunction:** OUTBOUND_DocUpdate

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `deleteCashEvent`

```java
public static int deleteCashEvent( Table event_doc_table, Table argt) throws OException
```

This functions is use to delete previous cash events created via the 'script cash event creation process' before generating new cash events via the 'script cash event creation process' when processing settlements for invoice generation. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- event_doc_table - This table is populated with a list of event_num, tran_num and document_num required to dis-associate the events from the document and cancel the cash transaction.
- argt - This table contains one row of data with values required to facilitate the event_doc_table to manage the blotters and tables and the document generation process.

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** OUTBOUND_DeleteCashEvent

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table ins_num_table, argt, returnt; String where = ""; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); ins_num_table = Table.tableNew("EVENT DOCUMENT"); try { DBaseTable.loadFromDbWithSQL(ins_num_table, "t.tran_num, e.event_num, e.document_num", "ab_tran t, ab_tran_event e", where); OConsole.oprint("Problem Getting Cash Instrument"); ins_num_table.destroy(); } catch (OException exception){ Util.exitFail(); } if (ins_num_table.getNumRows() > 0){ if (OutboundDoc.deleteCashEvent(ins_num_table, argt) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ ins_num_table.destroy(); Util.exitFail(); } } ins_num_table.destroy(); Transaction.insertCashTranTable(returnt); //returnt.viewTable(); } }

### `getTranDataTable`

```java
public static Table getTranDataTable() throws OException
```

Returns a table that contains the current transaction data. NOTE: This function returns a table. The script is responsible for destroying the table. This function should be used only in Event Document scripts for Confirmation and Settlements modules and Generation scripts for the Settlement Desktop module.

**Returns:** The transaction data table, or NULL on error(or no data).

**Throws**
- OException

**AvsFunction:** OUTBOUND_GetTranDataTable

**Example:** For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.

### `updateDocStatusConf`

```java
public static int updateDocStatusConf( Table table) throws OException
```

This function updates the advice_status in the outbound_document table for an existing document. If the status is CONF_TYPES.CONF_RESET or CONF_TYPES.CONF_INCOMPLETE_RESET, the document_num is cleared and the external/internal_conf_status is reset to KNOWN in ab_tran_event. Do not use this function for Settlement Desktop documents - use the processing functions instead. This replaces the TABLE_UpdateConfStatus function which is deprecated. GUI: No exact GUI functionality, but it is similar to selecting all the events on the specified documents in the Confirmation module and processing them to the specified status.

**Parameters**
- table - The table must have two columns, both INTs. The first column is "document_num" and holds the document number (from ab_tran_event). The second column is "advice_status" and holds ids from the CONF_TYPES enum list.

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** OUTBOUND_UpdateDocStatusConf

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int document_num, retVal; Table documents; document_num = 20144; documents = Table.tableNew(); documents.addCol("document_num", COL_TYPE_ENUM.COL_INT); documents.addCol("advice_status", COL_TYPE_ENUM.COL_INT); documents.addRow(); documents.setInt("document_num", 1, document_num); documents.setInt("advice_status", 1, CONF_TYPES.CONF_RESET.toInt()); retVal = OutboundDoc.updateDocStatusConf(documents); documents.destroy(); } }

### `updateDocStatusPymt`

```java
public static int updateDocStatusPymt( Table table) throws OException
```

This function updates the pymt_status in the outbound_document table for an existing document. If the status is CONF_TYPES.CONF_RESET or CONF_TYPES.CONF_INCOMPLETE_RESET, the document_num is cleared and the external/internal_conf_status is reset to KNOWN in ab_tran_event. Do not use this function for Settlement Desktop documents - use the processing functions instead. GUI: No exact GUI functionality, but it is similar to selecting all the events on the specified documents in the Settlements module and processing them to the specified status.

**Parameters**
- table - The table must have two columns, both INTs. The first column is "document_num" and holds the document number (from ab_tran_event). The second column is "pymt_status" and holds ids from the CONF_TYPES enum list.

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** OUTBOUND_UpdateDocStatusPymt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int document_num, retVal; Table documents; document_num = 20144; documents = Table.tableNew(); documents.addCol("document_num", COL_TYPE_ENUM.COL_INT); documents.addCol("pymt_status", COL_TYPE_ENUM.COL_INT); documents.addRow(); documents.setInt("document_num", 1, document_num); documents.setInt("pymt_status", 1, CONF_TYPES.CONF_RESET.toInt()); retVal = OutboundDoc.updateDocStatusPymt(documents); documents.destroy(); } }

### `getRelatedDocNum`

```java
public static int getRelatedDocNum(long event_num) throws OException
```

Given an event number returns the document_num (invoice number) of the related transaction. Useful for amendments. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- event_num - event number

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException - OExecption due to database error

**AvsFunction:** OUTBOUND_GetRelatedDocNum

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // ************************************************************************************************ // // This example is from STD_LN_Commodity_Confirm.mls. // // ************************************************************************************************ Table tran_data_table, argt; String prior_doc_num, today_string = ""; long event_num = 0; argt = context.getArgumentsTable(); tran_data_table = Table.tableNew(); // get prior document number of this deal prior_doc_num = Str.intToStr(OutboundDoc.getRelatedDocNum(event_num)); NotesDoc.setField("prior_doc_num", prior_doc_num); NotesDoc.addTranField (TRANSACTION_FIELD.TRAN_TRADE_DATE, "generated_date"); NotesDoc.addTranField (TRANSACTION_FIELD.TRAN_INTERNAL_CONTACT, "generated_by"); NotesDoc.setField("confirm_date", today_string); NotesDoc.setField ("Status" ,"Await Documentation"); NotesDoc.setField("SendTo","conf_archive"); tran_data_table.destroy(); // send argt table to Notes OutboundDoc.send(argt, OUTBOUND_SYSTEMS.OUTBOUND_NOTES); } }

### `processPending`

```java
public static int processPending(long event_num) throws OException
```

No description documented.

**Throws**
- OException

### `processPending`

```java
public static int processPending(long event_num, int document_num) throws OException
```

Processes Pending Outbound Documents. Outbound Documents are generated based on the corresponding Event Document information. The function processPending () generates all the events in the outbound_event_pending table to LN?MQ. (if an event number is passed to this function as an argument it will only process that event) If the event was generated successfully it is removed from the outbound_event_released table and the outbound_event_pending table. MINIMUM_SYSTEM_VERSION: V14 SECURITY: 19095

**Parameters**
- event_num - the event number of the pending process
- document_num - the document number

**Returns:** One(1) on success, zero on failure.

**Throws**
- OException

**AvsFunction:** OUTBOUND_ProcessPendingByEvent

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // //Report Description: //This report processes STP exceptions and document generation. Script should be continually //running. // long event_num = 0; int document_num = 0; // The following script function processes documents for Straight Through Exception Processing. //In other words, runs 'released' events through STP Rule Engine. OutboundDoc.processSTPExceptions(event_num); // The following script function processes documents for given event numbers. //In other words, for events that have completed STP Processing and are now available for document //generation, this runs the event document script (which publishes to Lotus Notes or MQS queue OutboundDoc.processPending(event_num, document_num); } }

### `processSTPExceptions`

```java
public static int processSTPExceptions(long event_num) throws OException
```

Used to process STP exceptions for a single event number. It will be used by scripts to selectively process events for STP clearance. MINIMUM_SYSTEM_VERSION: V14 SECURITY: 19090

**Parameters**
- event_num - The integer event number that we wish to process

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** OUTBOUND_ProcessSTPExceptionsByEvent

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // //Report Description: //This report processes STP exceptions and document generation. Script should be continually //running. // long event_num = 0; // The following script function processes documents for Straight Through Exception Processing. //In other words, runs 'released' events through STP Rule Engine. OutboundDoc.processSTPExceptions(event_num); // The following script function processes documents for given event numbers. //In other words, for events that have completed STP Processing and are now available for document //generation, this runs the event document script (which publishes to Lotus Notes or MQS queue OutboundDoc.processPending(event_num); } }

### `setSTPHitStatus`

```java
public static void setSTPHitStatus() throws OException
```

This method is used by STP Exception scripts to set the Hit Status to be returned when the script completes execution. Previously, STP Exception scripts would call Util.exitFail to indicate a hit status of TRUE, and return successfully to indicate a hit status of false. Now, instead of calling Util.exitFail, the script can call OutboundDoc.setSTPHitStatus(), followed by Util.ExitSucceed. MINIMUM_SYSTEM_VERSION: V14 SPECIFIC_CONTEXT: script must be an STP Exception script (script category 7).

**Throws**
- OException

**AvsFunction:** OUTBOUND_SetSTPHitStatus

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class StpException_Fail implements IScript { public void execute(IContainerContext context) throws OException { // if the script should return a Hit OutboundDoc.setSTPHitStatus(); Util.exitSucceed(); } }

### `setSTPHitStatus`

```java
public static void setSTPHitStatus(boolean hit_status) throws OException
```

This method is used by STP Exception scripts to set the Hit Status to be returned when the script completes execution. Previously, STP Exception scripts would call Util.exitFail to indicate a hit status of TRUE, and return successfully to indicate a hit status of false. Now, instead of calling Util.exitFail, the script can call OutboundDoc.setSTPHitStatus(), followed by Util.ExitSucceed. MINIMUM_SYSTEM_VERSION: V14 SPECIFIC_CONTEXT: script must be an "STP Exception" script.

**Parameters**
- hit_status - Hit Status to return upon completion of execution.

**Throws**
- OException

**AvsFunction:** OUTBOUND_SetSTPHitStatus

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class StpException_Fail implements IScript { public void execute(IContainerContext context) throws OException { // if the script should return a Hit OutboundDoc.setSTPHitStatus(true); Util.exitSucceed(); } }

### `getRelatedMessageId`

```java
public static java.lang.String getRelatedMessageId(long event_num, int advice_pymt) throws OException
```

Given an event number and a flag for advice or pymt, return the document message_id of the related transaction. Useful for amendments. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- event_num - Event number
- advice_pymt - confirmation (0) or settlement (1).

**Returns:** a string of document number, appended with 'A' if advice_pymt equals to PROCCESS_CONFIRMATION, 'P' otherwise, or empty string if there is no document number.

**Throws**
- OException

**AvsFunction:** OUTBOUND_GetRelatedMessageId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // *********************************************************************************************** // // The following example is an excerpt from STD_MQ_Physical_Pymt.mls. // // *********************************************************************************************** Table event_table, net_tran_nums, ab_position; int tran_num, ins_num, event_type, event_date, deal_tracking_num, int_account_id, ext_account_id, int_settle_id, ext_settle_id, toolset_id, ins_para_seq_num; double total_position; String rmessage_id; long event_num; event_table = Table.tableNew(); // ------------------------------------------------------------------------------- // Retrieve Event Fields // ------------------------------------------------------------------------------- tran_num = event_table.getInt("tran_num", 1); ins_num = event_table.getInt("ins_num", 1); event_num = event_table.getInt64("event_num", 1); event_type = event_table.getInt("event_type", 1); event_date = event_table.getInt("event_date", 1); deal_tracking_num = event_table.getInt("deal_tracking_num", 1); int_account_id = event_table.getInt("int_account_id", 1); ext_account_id = event_table.getInt("ext_account_id", 1); int_settle_id = event_table.getInt("int_settle_id", 1); ext_settle_id = event_table.getInt("ext_settle_id", 1); toolset_id = event_table.getInt("toolset", 1); ins_para_seq_num = event_table.getInt("ins_para_seq_num", 1); NotesDoc.setField("abt_tran_status", event_table ,"tran_status", 1); NotesDoc.setField("ate_event_type", event_table ,"event_type", 1); NotesDoc.setField("abt_trade_date", event_table, "trade_date", 1); NotesDoc.setField("abt_toolset", event_table, "toolset", 1); NotesDoc.setField("abt_tran_num", event_table, "tran_num", 1); NotesDoc.setField("abt_deal_tracking_num", event_table, "deal_tracking_num", 1); NotesDoc.setField("ate_pymt_type", event_table, "pymt_type", 1); net_tran_nums = Table.tableNew(); net_tran_nums.addCol("tran_num", COL_TYPE_ENUM.COL_INT); event_table.copyColDistinct("tran_num", net_tran_nums, "tran_num"); // get total position on all the netted deals ab_position = Table.tableNew(); ab_position.addCol("tran_num", COL_TYPE_ENUM.COL_INT); ab_position.addCol("position", COL_TYPE_ENUM.COL_DOUBLE); try { DBaseTable.loadFromDb(ab_position, "ab_tran", net_tran_nums); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); event_table.destroy(); net_tran_nums.destroy(); ab_position.destroy(); Util.exitFail(); } total_position = ab_position.sumRangeDouble("position", 1, ab_position.getNumRows()); //OConsole.oprint("\n total_position = "); //OConsole.oprint(total_position); ab_position.destroy(); // 0 = Advice, 1 = Payment rmessage_id = OutboundDoc.getRelatedMessageId(event_num, 0); NotesDoc.setField("message_id_related", rmessage_id); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class testOutboundSendJVS implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table process_data = argt.getTable("process_data", 1); Table gen_data = process_data.getTable("user_data", 1); // MQ connex bridge specified in environment variable AB_OUTBOUND_MQ_CONNEX_BRIDGE. OutboundDoc.send(gen_data, OUTBOUND_SYSTEMS.OUTBOUND_MQ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class testOutboundSendJVS implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table process_data = argt.getTable("process_data", 1); Table gen_data = process_data.getTable("user_data", 1); String message_type = "OLF_IC_Security_Sett"; // MQ connex bridge specified in environment variable AB_OUTBOUND_MQ_CONNEX_BRIDGE. OutboundDoc.send(gen_data, OUTBOUND_SYSTEMS.OUTBOUND_MQ, message_type); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class testOutboundSendJVS implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table process_data = argt.getTable("process_data", 1); Table gen_data = process_data.getTable("user_data", 1); String message_type = "OLF_IC_Security_Sett"; String application_group = "OLF_EXTMSG_OUT"; // MQ connex bridge specified in environment variable AB_OUTBOUND_MQ_CONNEX_BRIDGE. OutboundDoc.send(gen_data, OUTBOUND_SYSTEMS.OUTBOUND_MQ, message_type, application_group); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class testOutboundSendJVS implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table process_data = argt.getTable("process_data", 1); Table gen_data = process_data.getTable("user_data", 1); String message_type = "OLF_IC_Security_Sett"; String application_group = "OLF_EXTMSG_OUT"; String mq_connex_bridge = "MQBridge"; OutboundDoc.send(gen_data, OUTBOUND_SYSTEMS.OUTBOUND_MQ, message_type, application_group, mq_connex_bridge); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // //Report Description: //This report processes STP exceptions and document generation. Script should be continually //running. // Table event_advice_release_tbl, event_pmt_release_tbl; int query_id; String where_str; // The following script function updates statuses from a specified Outbound System such as //Lotus Notes and MQ. Parameters that can be passed are: OUTBOUND_SYSTEMS.OUTBOUND_NOTES, OUTBOUND_SYSTEMS.OUTBOUND_MQ, OUTBOUND_SYSTEMS.OUTBOUND_EXT_SYS OutboundDoc.updateStatus(OUTBOUND_SYSTEMS.OUTBOUND_MQ); // The following script function processes documents for Straight Through Exception Processing. //In other words, runs 'released' events through STP Rule Engine. OutboundDoc.processSTPExceptions(); // The following script function processes documents for given event numbers. //In other words, for events that have completed STP Processing and are now available for document //generation, this runs the event document script (which publishes to Lotus Notes or MQS queue OutboundDoc.processPending(); // The following script function releases a table of specified events to the STP process. Can either //run a saved query or create an SQL query to get desired event numbers //file://Build table of events which are advice/confirms which are to be released using a saved query event_advice_release_tbl = Table.tableNew(); query_id = Query.run("STP rule all confirms"); where_str = "unique_id = " + query_id; try { DBaseTable.loadFromDbWithSQL(event_advice_release_tbl, "query_result", "query_result", where_str); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); event_advice_release_tbl.destroy(); Util.exitFail(); } // event_advice_release_tbl.viewTable(); // Release advices OutboundDoc.releaseEvent(event_advice_release_tbl, 0, 0); // Build table of events which are payments to be released using a saved query event_pmt_release_tbl = Table.tableNew(); query_id = Query.run("STP rule all cash settlements"); where_str = "unique_id = " + query_id; try { DBaseTable.loadFromDbWithSQL(event_pmt_release_tbl, "query_result", "query_result", where_str); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); event_advice_release_tbl.destroy(); event_pmt_release_tbl.destroy(); Util.exitFail(); } // Release payments // OutboundDoc.releaseEvent(event_pmt_release_tbl, 1, 1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // ************************************************************************************************ // // This example is from STD_LN_Commodity_Confirm.mls. // // ************************************************************************************************ Table tran_data_table, argt; String prior_doc_num, today_string = ""; int event_num = 0; argt = context.getArgumentsTable(); tran_data_table = Table.tableNew(); // get prior document number of this deal prior_doc_num = Str.intToStr(OutboundDoc.getRelatedDocNum(event_num)); NotesDoc.setField("prior_doc_num", prior_doc_num); NotesDoc.addTranField (TRANSACTION_FIELD.TRAN_TRADE_DATE, "generated_date"); NotesDoc.addTranField (TRANSACTION_FIELD.TRAN_INTERNAL_CONTACT, "generated_by"); NotesDoc.setField("confirm_date", today_string); NotesDoc.setField ("Status" ,"Await Documentation"); NotesDoc.setField("SendTo","conf_archive"); tran_data_table.destroy(); // send argt table to Notes OutboundDoc.send(argt, OUTBOUND_SYSTEMS.OUTBOUND_NOTES); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // *********************************************************************************************** // // The following example is an excerpt from STD_MQ_Physical_Pymt.mls. // // *********************************************************************************************** Table event_table, net_tran_nums, ab_position; int tran_num, ins_num, event_num, event_type, event_date, deal_tracking_num, int_account_id, ext_account_id, int_settle_id, ext_settle_id, toolset_id, ins_para_seq_num; double total_position; String rmessage_id; event_table = Table.tableNew(); // ------------------------------------------------------------------------------- // Retrieve Event Fields // ------------------------------------------------------------------------------- tran_num = event_table.getInt("tran_num", 1); ins_num = event_table.getInt("ins_num", 1); event_num = event_table.getInt("event_num", 1); event_type = event_table.getInt("event_type", 1); event_date = event_table.getInt("event_date", 1); deal_tracking_num = event_table.getInt("deal_tracking_num", 1); int_account_id = event_table.getInt("int_account_id", 1); ext_account_id = event_table.getInt("ext_account_id", 1); int_settle_id = event_table.getInt("int_settle_id", 1); ext_settle_id = event_table.getInt("ext_settle_id", 1); toolset_id = event_table.getInt("toolset", 1); ins_para_seq_num = event_table.getInt("ins_para_seq_num", 1); NotesDoc.setField("abt_tran_status", event_table ,"tran_status", 1); NotesDoc.setField("ate_event_type", event_table ,"event_type", 1); NotesDoc.setField("abt_trade_date", event_table, "trade_date", 1); NotesDoc.setField("abt_toolset", event_table, "toolset", 1); NotesDoc.setField("abt_tran_num", event_table, "tran_num", 1); NotesDoc.setField("abt_deal_tracking_num", event_table, "deal_tracking_num", 1); NotesDoc.setField("ate_pymt_type", event_table, "pymt_type", 1); net_tran_nums = Table.tableNew(); net_tran_nums.addCol("tran_num", COL_TYPE_ENUM.COL_INT); event_table.copyColDistinct("tran_num", net_tran_nums, "tran_num"); // get total position on all the netted deals ab_position = Table.tableNew(); ab_position.addCol("tran_num", COL_TYPE_ENUM.COL_INT); ab_position.addCol("position", COL_TYPE_ENUM.COL_DOUBLE); try { DBaseTable.loadFromDb(ab_position, "ab_tran", net_tran_nums); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); event_table.destroy(); net_tran_nums.destroy(); ab_position.destroy(); Util.exitFail(); } total_position = ab_position.sumRangeDouble("position", 1, ab_position.getNumRows()); //OConsole.oprint("\n total_position = "); //OConsole.oprint(total_position); ab_position.destroy(); // 0 = Advice, 1 = Payment rmessage_id = OutboundDoc.getRelatedMessageId(event_num, 0); NotesDoc.setField("message_id_related", rmessage_id); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // //Report Description: //This report processes STP exceptions and document generation. Script should be continually //running. // Table event_advice_release_tbl, event_pmt_release_tbl; int query_id, event_num = 0; String where_str; // The following script function updates statuses from a specified Outbound System such as //Lotus Notes and MQ. Parameters that can be passed are: OUTBOUND_SYSTEMS.OUTBOUND_NOTES, OUTBOUND_SYSTEMS.OUTBOUND_MQ, OUTBOUND_SYSTEMS.OUTBOUND_EXT_SYS OutboundDoc.updateStatus(OUTBOUND_SYSTEMS.OUTBOUND_MQ); // The following script function processes documents for Straight Through Exception Processing. //In other words, runs 'released' events through STP Rule Engine. OutboundDoc.processSTPExceptions(event_num); // The following script function processes documents for given event numbers. //In other words, for events that have completed STP Processing and are now available for document //generation, this runs the event document script (which publishes to Lotus Notes or MQS queue OutboundDoc.processPending(event_num); // The following script function releases a table of specified events to the STP process. Can either //run a saved query or create an SQL query to get desired event numbers //file://Build table of events which are advice/confirms which are to be released using a saved query event_advice_release_tbl = Table.tableNew(); query_id = Query.run("STP rule all confirms"); where_str = "unique_id = " + query_id; try { DBaseTable.loadFromDbWithSQL(event_advice_release_tbl, "query_result", "query_result", where_str); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); event_advice_release_tbl.destroy(); Util.exitFail(); } // event_advice_release_tbl.viewTable(); // Release advices OutboundDoc.releaseEvent(event_advice_release_tbl, 0, 0); // Build table of events which are payments to be released using a saved query event_pmt_release_tbl = Table.tableNew(); query_id = Query.run("STP rule all cash settlements"); where_str = "unique_id = " + query_id; try { DBaseTable.loadFromDbWithSQL(event_pmt_release_tbl, "query_result", "query_result", where_str); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); event_advice_release_tbl.destroy(); event_pmt_release_tbl.destroy(); Util.exitFail(); } // Release payments // OutboundDoc.releaseEvent(event_pmt_release_tbl, 1, 1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // //Report Description: //This report processes STP exceptions and document generation. Script should be continually //running. // Table event_advice_release_tbl, event_pmt_release_tbl; int query_id, event_num = 0, document_num = 0; String where_str; // The following script function updates statuses from a specified Outbound System such as //Lotus Notes and MQ. Parameters that can be passed are: OUTBOUND_SYSTEMS.OUTBOUND_NOTES, OUTBOUND_SYSTEMS.OUTBOUND_MQ, OUTBOUND_SYSTEMS.OUTBOUND_EXT_SYS OutboundDoc.updateStatus(OUTBOUND_SYSTEMS.OUTBOUND_MQ); // The following script function processes documents for Straight Through Exception Processing. //In other words, runs 'released' events through STP Rule Engine. OutboundDoc.processSTPExceptions(event_num); // The following script function processes documents for given event numbers. //In other words, for events that have completed STP Processing and are now available for document //generation, this runs the event document script (which publishes to Lotus Notes or MQS queue OutboundDoc.processPending(event_num, document_num); // The following script function releases a table of specified events to the STP process. Can either //run a saved query or create an SQL query to get desired event numbers //file://Build table of events which are advice/confirms which are to be released using a saved query event_advice_release_tbl = Table.tableNew(); query_id = Query.run("STP rule all confirms"); where_str = "unique_id = " + query_id; try { DBaseTable.loadFromDbWithSQL(event_advice_release_tbl, "query_result", "query_result", where_str); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); event_advice_release_tbl.destroy(); Util.exitFail(); } // event_advice_release_tbl.viewTable(); // Release advices OutboundDoc.releaseEvent(event_advice_release_tbl, 0, 0); // Build table of events which are payments to be released using a saved query event_pmt_release_tbl = Table.tableNew(); query_id = Query.run("STP rule all cash settlements"); where_str = "unique_id = " + query_id; try { DBaseTable.loadFromDbWithSQL(event_pmt_release_tbl, "query_result", "query_result", where_str); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); event_advice_release_tbl.destroy(); event_pmt_release_tbl.destroy(); Util.exitFail(); } // Release payments // OutboundDoc.releaseEvent(event_pmt_release_tbl, 1, 1); } }
```

```java
For example see the Lotus Notes Standard scripts. All Lotus Notes standard scripts start with the prefix STD_LN.
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table ins_num_table, argt, returnt; String where = ""; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); ins_num_table = Table.tableNew("EVENT DOCUMENT"); try { DBaseTable.loadFromDbWithSQL(ins_num_table, "t.tran_num, e.event_num, e.document_num", "ab_tran t, ab_tran_event e", where); OConsole.oprint("Problem Getting Cash Instrument"); ins_num_table.destroy(); } catch (OException exception){ Util.exitFail(); } if (ins_num_table.getNumRows() > 0){ if (OutboundDoc.deleteCashEvent(ins_num_table, argt) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ ins_num_table.destroy(); Util.exitFail(); } } ins_num_table.destroy(); Transaction.insertCashTranTable(returnt); //returnt.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int document_num, retVal; Table documents; document_num = 20144; documents = Table.tableNew(); documents.addCol("document_num", COL_TYPE_ENUM.COL_INT); documents.addCol("advice_status", COL_TYPE_ENUM.COL_INT); documents.addRow(); documents.setInt("document_num", 1, document_num); documents.setInt("advice_status", 1, CONF_TYPES.CONF_RESET.toInt()); retVal = OutboundDoc.updateDocStatusConf(documents); documents.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int document_num, retVal; Table documents; document_num = 20144; documents = Table.tableNew(); documents.addCol("document_num", COL_TYPE_ENUM.COL_INT); documents.addCol("pymt_status", COL_TYPE_ENUM.COL_INT); documents.addRow(); documents.setInt("document_num", 1, document_num); documents.setInt("pymt_status", 1, CONF_TYPES.CONF_RESET.toInt()); retVal = OutboundDoc.updateDocStatusPymt(documents); documents.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // ************************************************************************************************ // // This example is from STD_LN_Commodity_Confirm.mls. // // ************************************************************************************************ Table tran_data_table, argt; String prior_doc_num, today_string = ""; long event_num = 0; argt = context.getArgumentsTable(); tran_data_table = Table.tableNew(); // get prior document number of this deal prior_doc_num = Str.intToStr(OutboundDoc.getRelatedDocNum(event_num)); NotesDoc.setField("prior_doc_num", prior_doc_num); NotesDoc.addTranField (TRANSACTION_FIELD.TRAN_TRADE_DATE, "generated_date"); NotesDoc.addTranField (TRANSACTION_FIELD.TRAN_INTERNAL_CONTACT, "generated_by"); NotesDoc.setField("confirm_date", today_string); NotesDoc.setField ("Status" ,"Await Documentation"); NotesDoc.setField("SendTo","conf_archive"); tran_data_table.destroy(); // send argt table to Notes OutboundDoc.send(argt, OUTBOUND_SYSTEMS.OUTBOUND_NOTES); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // //Report Description: //This report processes STP exceptions and document generation. Script should be continually //running. // long event_num = 0; int document_num = 0; // The following script function processes documents for Straight Through Exception Processing. //In other words, runs 'released' events through STP Rule Engine. OutboundDoc.processSTPExceptions(event_num); // The following script function processes documents for given event numbers. //In other words, for events that have completed STP Processing and are now available for document //generation, this runs the event document script (which publishes to Lotus Notes or MQS queue OutboundDoc.processPending(event_num, document_num); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // //Report Description: //This report processes STP exceptions and document generation. Script should be continually //running. // long event_num = 0; // The following script function processes documents for Straight Through Exception Processing. //In other words, runs 'released' events through STP Rule Engine. OutboundDoc.processSTPExceptions(event_num); // The following script function processes documents for given event numbers. //In other words, for events that have completed STP Processing and are now available for document //generation, this runs the event document script (which publishes to Lotus Notes or MQS queue OutboundDoc.processPending(event_num); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class StpException_Fail implements IScript { public void execute(IContainerContext context) throws OException { // if the script should return a Hit OutboundDoc.setSTPHitStatus(); Util.exitSucceed(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class StpException_Fail implements IScript { public void execute(IContainerContext context) throws OException { // if the script should return a Hit OutboundDoc.setSTPHitStatus(true); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // *********************************************************************************************** // // The following example is an excerpt from STD_MQ_Physical_Pymt.mls. // // *********************************************************************************************** Table event_table, net_tran_nums, ab_position; int tran_num, ins_num, event_type, event_date, deal_tracking_num, int_account_id, ext_account_id, int_settle_id, ext_settle_id, toolset_id, ins_para_seq_num; double total_position; String rmessage_id; long event_num; event_table = Table.tableNew(); // ------------------------------------------------------------------------------- // Retrieve Event Fields // ------------------------------------------------------------------------------- tran_num = event_table.getInt("tran_num", 1); ins_num = event_table.getInt("ins_num", 1); event_num = event_table.getInt64("event_num", 1); event_type = event_table.getInt("event_type", 1); event_date = event_table.getInt("event_date", 1); deal_tracking_num = event_table.getInt("deal_tracking_num", 1); int_account_id = event_table.getInt("int_account_id", 1); ext_account_id = event_table.getInt("ext_account_id", 1); int_settle_id = event_table.getInt("int_settle_id", 1); ext_settle_id = event_table.getInt("ext_settle_id", 1); toolset_id = event_table.getInt("toolset", 1); ins_para_seq_num = event_table.getInt("ins_para_seq_num", 1); NotesDoc.setField("abt_tran_status", event_table ,"tran_status", 1); NotesDoc.setField("ate_event_type", event_table ,"event_type", 1); NotesDoc.setField("abt_trade_date", event_table, "trade_date", 1); NotesDoc.setField("abt_toolset", event_table, "toolset", 1); NotesDoc.setField("abt_tran_num", event_table, "tran_num", 1); NotesDoc.setField("abt_deal_tracking_num", event_table, "deal_tracking_num", 1); NotesDoc.setField("ate_pymt_type", event_table, "pymt_type", 1); net_tran_nums = Table.tableNew(); net_tran_nums.addCol("tran_num", COL_TYPE_ENUM.COL_INT); event_table.copyColDistinct("tran_num", net_tran_nums, "tran_num"); // get total position on all the netted deals ab_position = Table.tableNew(); ab_position.addCol("tran_num", COL_TYPE_ENUM.COL_INT); ab_position.addCol("position", COL_TYPE_ENUM.COL_DOUBLE); try { DBaseTable.loadFromDb(ab_position, "ab_tran", net_tran_nums); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); event_table.destroy(); net_tran_nums.destroy(); ab_position.destroy(); Util.exitFail(); } total_position = ab_position.sumRangeDouble("position", 1, ab_position.getNumRows()); //OConsole.oprint("\n total_position = "); //OConsole.oprint(total_position); ab_position.destroy(); // 0 = Advice, 1 = Payment rmessage_id = OutboundDoc.getRelatedMessageId(event_num, 0); NotesDoc.setField("message_id_related", rmessage_id); } }
```

## Provenance

Embedded pages: `OutboundDoc.html`, `OutboundDoc_1.html`
