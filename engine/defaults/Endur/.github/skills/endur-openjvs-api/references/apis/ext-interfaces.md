# ExtInterfaces

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class ExtInterfaces extends java.lang.Object`

This class provides functions for dealing with ticket output feed

## Constructors

### `ExtInterfaces`

```java
public ExtInterfaces()
```

No description documented.

## Methods

### `insertError`

```java
public static int insertError(int system_ref, java.lang.String server_ref, java.lang.String ticket_ref, int error_id, java.lang.String error_text) throws OException
```

Inserts a record into the tof_ticket_error database table if the record to be inserted has not already been inserted. A record consists of (system_ref, server_ref, ticket_ref, error_id, error_text). Designed for use in TOF related scripts.

**Parameters**
- system_ref - System reference
- server_ref - Server reference
- ticket_ref - Ticket reference
- error_id - Error identifier
- error_text - Error text

**Returns:** Always returns zero (0).

**Throws**
- OException

**AvsFunction:** TOF_InsertError

**Example:** / ******************************** / ExtInterfaces.insertError * / ******************************** int Format_Insert_Ticket_Error_Table(Table Table_To_Format); //TOF_Insert_Ticket_Error Table ticket_data; String logfile, log_string, this_scriptname, calling_script; String tof_sys_chnl, tof_urs_chnl; int system_ref; String server_ref, ticket_ref; int error_id, retvalue; String error_text; // ticket_data_raw = argt.getTable( "source_table" , 1); // ticket_status = argt.getInt( "status_required" , 1); ticket_data = argt.getTable( "result_table" , 1); logfile = argt.getString( "log_file" , 1); tof_sys_chnl = argt.getString( "tof_sys_chnl" , 1); tof_urs_chnl = argt.getString( "tof_urs_chnl" , 1); // query_result = argt.getTable( "query_table" , 1); // query_statement = argt.getTable( "sql" , 1); calling_script = argt.getString( "script_name" , 1); this_scriptname = "TOF_Insert_Ticket_Error"; system_ref = ticket_data.getInt("system_ref" , 1); server_ref = ticket_data.getString("server_ref" , 1); ticket_ref = ticket_data.getString("ticket_ref" , 1); error_id = ticket_data.getInt( "error_id" , 1); error_text = ticket_data.getString( "error_text" , 1); retvalue = 0; retvalue = ExtInterfaces.insertError( system_ref, server_ref, ticket_ref, error_id, error_text ); if(retvalue != 1) { log_string = calling_script + "\tProblem with Stored Procedure tof_insert_error"; + Util.errorWriteString(logfile, log_string); Broadcast.sendMessage(log_string, BROADCAST_PRIORITIES.HIGH_PRIORITY, CHANNEL, tof_sys_chnl); ticket_data.printTableToHtml( Util.getEnv("AB_OUTDIR")+ "\\ticket_data_error.htm"); Util.exitFail(); } } int Format_Insert_Ticket_Error_Table(Table Table_To_Format) { Table_To_Format.addCol( "system_ref" , COL_TYPE_ENUM.COL_INT); Table_To_Format.addCol( "server_ref" , COL_TYPE_ENUM.COL_STRING); Table_To_Format.addCol( "ticket_ref" , COL_TYPE_ENUM.COL_STRING); Table_To_Format.addCol( "error_id" , COL_TYPE_ENUM.COL_INT); Table_To_Format.addCol( "error_text" , COL_TYPE_ENUM.COL_STRING); return 1;

### `setHeaderStatus`

```java
public static int setHeaderStatus(int system_ref, java.lang.String server_ref, java.lang.String ticket_ref, int deal_status, int tran_group_num) throws OException
```

Updates the deal_status field of the tof_ticket_headerdatabase table where the where clause uses (system_ref, server_ref,ticket_ref) and the assignments use (deal_status, tran_group_num). Designed for use in TOF related scripts.

**Parameters**
- system_ref - System reference
- server_ref - Server reference
- ticket_ref - Ticket reference
- deal_status - Deal status
- tran_group_num - Transaction group number

**Returns:** Always returns zero (0).

**Throws**
- OException

**AvsFunction:** TOF_SetHeaderStatus

**Example:** / ******************************** / ExtInterfaces.setHeaderStatus * / ******************************** int Format_Update_Ticket_Header_Table(Table Table_To_Format); //TOF_Update_Ticket_Header Table ticket_data; String logfile, log_string, this_scriptname, calling_script; String tof_sys_chnl, tof_urs_chnl; int system_ref; String server_ref, ticket_ref; int retvalue, i; int deal_status, tran_group_num; // ticket_data_raw = argt.getTable( "source_table" , 1); // ticket_status = argt.getInt( "status_required" , 1); ticket_data = argt.getTable( "result_table" , 1); logfile = argt.getString( "log_file" , 1); tof_sys_chnl = argt.getString( "tof_sys_chnl" , 1); tof_urs_chnl = argt.getString( "tof_urs_chnl" , 1); // query_result = argt.getTable( "query_table" , 1); // query_statement = argt.getTable( "sql" , 1); calling_script = argt.getString( "script_name" , 1); this_scriptname = "TOF_Update_Ticket_Header"; for (i = 1; i<= ticket_data.getNumRows() ; i++ ) { system_ref = ticket_data.getInt("system_ref" , i); server_ref = ticket_data.getString("server_ref" , i); ticket_ref = ticket_data.getString("ticket_ref" , i); tran_group_num = ticket_data.getInt( "tran_group_num" , i); deal_status = ticket_data.getInt( "deal_status_after" , i); retvalue = 0; retvalue = ExtInterfaces.setHeaderStatus( system_ref, server_ref, ticket_ref, deal_status, tran_group_num ); if (retvalue != 1) { log_string = calling_script + "\tProblem with Stored Procedure tof_set_header_status"; + Util.errorWriteString( logfile, log_string); Broadcast.sendMessage( log_string, BROADCAST_PRIORITIES.HIGH_PRIORITY, CHANNEL, tof_sys_chnl); ticket_data.printTableToHtml( Util.getEnv("AB_OUTDIR")+ "\\ticket_data_error.htm"); Util.exitFail(); } } } int Format_Update_Ticket_Header_Table(Table Table_To_Format) { Table_To_Format.addCol( "system_ref" , COL_TYPE_ENUM.COL_INT); Table_To_Format.addCol( "server_ref" , COL_TYPE_ENUM.COL_STRING); Table_To_Format.addCol( "ticket_ref" , COL_TYPE_ENUM.COL_STRING); Table_To_Format.addCol( "deal_status" , COL_TYPE_ENUM.COL_INT); Table_To_Format.addCol( "enterprise_tran_grp_number" , COL_TYPE_ENUM.COL_INT); return 1;

## Source examples

```java
/ ******************************** / ExtInterfaces.insertError * / ******************************** int Format_Insert_Ticket_Error_Table(Table Table_To_Format); //TOF_Insert_Ticket_Error Table ticket_data; String logfile, log_string, this_scriptname, calling_script; String tof_sys_chnl, tof_urs_chnl; int system_ref; String server_ref, ticket_ref; int error_id, retvalue; String error_text; // ticket_data_raw = argt.getTable( "source_table" , 1); // ticket_status = argt.getInt( "status_required" , 1); ticket_data = argt.getTable( "result_table" , 1); logfile = argt.getString( "log_file" , 1); tof_sys_chnl = argt.getString( "tof_sys_chnl" , 1); tof_urs_chnl = argt.getString( "tof_urs_chnl" , 1); // query_result = argt.getTable( "query_table" , 1); // query_statement = argt.getTable( "sql" , 1); calling_script = argt.getString( "script_name" , 1); this_scriptname = "TOF_Insert_Ticket_Error"; system_ref = ticket_data.getInt("system_ref" , 1); server_ref = ticket_data.getString("server_ref" , 1); ticket_ref = ticket_data.getString("ticket_ref" , 1); error_id = ticket_data.getInt( "error_id" , 1); error_text = ticket_data.getString( "error_text" , 1); retvalue = 0; retvalue = ExtInterfaces.insertError( system_ref, server_ref, ticket_ref, error_id, error_text ); if(retvalue != 1) { log_string = calling_script + "\tProblem with Stored Procedure tof_insert_error"; + Util.errorWriteString(logfile, log_string); Broadcast.sendMessage(log_string, BROADCAST_PRIORITIES.HIGH_PRIORITY, CHANNEL, tof_sys_chnl); ticket_data.printTableToHtml( Util.getEnv("AB_OUTDIR")+ "\\ticket_data_error.htm"); Util.exitFail(); } } int Format_Insert_Ticket_Error_Table(Table Table_To_Format) { Table_To_Format.addCol( "system_ref" , COL_TYPE_ENUM.COL_INT); Table_To_Format.addCol( "server_ref" , COL_TYPE_ENUM.COL_STRING); Table_To_Format.addCol( "ticket_ref" , COL_TYPE_ENUM.COL_STRING); Table_To_Format.addCol( "error_id" , COL_TYPE_ENUM.COL_INT); Table_To_Format.addCol( "error_text" , COL_TYPE_ENUM.COL_STRING); return 1;
```

```java
/ ******************************** / ExtInterfaces.setHeaderStatus * / ******************************** int Format_Update_Ticket_Header_Table(Table Table_To_Format); //TOF_Update_Ticket_Header Table ticket_data; String logfile, log_string, this_scriptname, calling_script; String tof_sys_chnl, tof_urs_chnl; int system_ref; String server_ref, ticket_ref; int retvalue, i; int deal_status, tran_group_num; // ticket_data_raw = argt.getTable( "source_table" , 1); // ticket_status = argt.getInt( "status_required" , 1); ticket_data = argt.getTable( "result_table" , 1); logfile = argt.getString( "log_file" , 1); tof_sys_chnl = argt.getString( "tof_sys_chnl" , 1); tof_urs_chnl = argt.getString( "tof_urs_chnl" , 1); // query_result = argt.getTable( "query_table" , 1); // query_statement = argt.getTable( "sql" , 1); calling_script = argt.getString( "script_name" , 1); this_scriptname = "TOF_Update_Ticket_Header"; for (i = 1; i<= ticket_data.getNumRows() ; i++ ) { system_ref = ticket_data.getInt("system_ref" , i); server_ref = ticket_data.getString("server_ref" , i); ticket_ref = ticket_data.getString("ticket_ref" , i); tran_group_num = ticket_data.getInt( "tran_group_num" , i); deal_status = ticket_data.getInt( "deal_status_after" , i); retvalue = 0; retvalue = ExtInterfaces.setHeaderStatus( system_ref, server_ref, ticket_ref, deal_status, tran_group_num ); if (retvalue != 1) { log_string = calling_script + "\tProblem with Stored Procedure tof_set_header_status"; + Util.errorWriteString( logfile, log_string); Broadcast.sendMessage( log_string, BROADCAST_PRIORITIES.HIGH_PRIORITY, CHANNEL, tof_sys_chnl); ticket_data.printTableToHtml( Util.getEnv("AB_OUTDIR")+ "\\ticket_data_error.htm"); Util.exitFail(); } } } int Format_Update_Ticket_Header_Table(Table Table_To_Format) { Table_To_Format.addCol( "system_ref" , COL_TYPE_ENUM.COL_INT); Table_To_Format.addCol( "server_ref" , COL_TYPE_ENUM.COL_STRING); Table_To_Format.addCol( "ticket_ref" , COL_TYPE_ENUM.COL_STRING); Table_To_Format.addCol( "deal_status" , COL_TYPE_ENUM.COL_INT); Table_To_Format.addCol( "enterprise_tran_grp_number" , COL_TYPE_ENUM.COL_INT); return 1;
```

## Provenance

Embedded pages: `ExtInterfaces.html`, `ExtInterfaces_1.html`
