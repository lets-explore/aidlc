# TradeMaint

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class TradeMaint extends java.lang.Object`

This class provides functionality for trade maintenance such as maturing trades and handling hedges.

## Constructors

### `TradeMaint`

```java
public TradeMaint()
```

No description documented.

## Methods

### `tmaintGetOrigTran`

```java
public static Transaction tmaintGetOrigTran() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** TMAINT_GetOrigTran

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt; Transaction tran; Instrument ins; int start_date, maturity_date; double notional, rate; argt = context.getArgumentsTable(); argt.printTable(); tran = TradeMaint.tmaintGetOrigTran(); ins = tran.getInsFromTran(); start_date = argt.getInt("Start Date", 1); maturity_date = argt.getInt("Maturity Date", 1); notional = argt.getDouble("Roll Amount", 1); rate = argt.getDouble("Rate %", 1); ins.setStartDate(start_date); ins.setMatDate(maturity_date); ins.setNotnl(notional); ins.setFixedRate(rate); // This function will do nothing if the param is floating TradeMaint.tmaintAddTran(tran, TRAN_TYPE_ENUM.TRAN_TYPE_ROLL.toInt()); Util.exitSucceed(); } }

### `tmaintAddTran`

```java
public static int tmaintAddTran( Transaction tran, int composer_tran_type) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran -
- composer_tran_type -

**Throws**
- OException

**AvsFunction:** TMAINT_AddTran

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt; Transaction tran; Instrument ins; int start_date, maturity_date; double notional, rate; argt = context.getArgumentsTable(); argt.printTable(); tran = TradeMaint.tmaintGetOrigTran(); ins = tran.getInsFromTran(); start_date = argt.getInt("Start Date", 1); maturity_date = argt.getInt("Maturity Date", 1); notional = argt.getDouble("Roll Amount", 1); rate = argt.getDouble("Rate %", 1); ins.setStartDate(start_date); ins.setMatDate(maturity_date); ins.setNotnl(notional); ins.setFixedRate(rate); // This function will do nothing if the param is floating TradeMaint.tmaintAddTran(tran, TRAN_TYPE_ENUM.TRAN_TYPE_ROLL.toInt()); Util.exitSucceed(); } }

### `tmaintAddTran`

```java
public static int tmaintAddTran( Transaction tran, int composer_tran_type, int source_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran -
- composer_tran_type -
- source_id -

**Throws**
- OException

**AvsFunction:** TMAINT_AddTran

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt; Transaction tran; Instrument ins; int start_date, maturity_date; double notional, rate; argt = context.getArgumentsTable(); argt.printTable(); tran = TradeMaint.tmaintGetOrigTran(); ins = tran.getInsFromTran(); start_date = argt.getInt("Start Date", 1); maturity_date = argt.getInt("Maturity Date", 1); notional = argt.getDouble("Roll Amount", 1); rate = argt.getDouble("Rate %", 1); ins.setStartDate(start_date); ins.setMatDate(maturity_date); ins.setNotnl(notional); ins.setFixedRate(rate); // This function will do nothing if the param is floating TradeMaint.tmaintAddTran(tran, TRAN_TYPE_ENUM.TRAN_TYPE_ROLL.toInt(), 0); Util.exitSucceed(); } }

### `tmaintAddTran`

```java
public static int tmaintAddTran( Transaction tran, int composer_tran_type, int source_id, int side) throws OException
```

Adds a transaction to a composer deal. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran - a handle of transaction
- composer_tran_type - the type of deal
- source_id -
- side -

**Throws**
- OException

**AvsFunction:** TMAINT_AddTran

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt; Transaction tran; Instrument ins; int start_date, maturity_date; double notional, rate; argt = context.getArgumentsTable(); argt.printTable(); tran = TradeMaint.tmaintGetOrigTran(); ins = tran.getInsFromTran(); start_date = argt.getInt("Start Date", 1); maturity_date = argt.getInt("Maturity Date", 1); notional = argt.getDouble("Roll Amount", 1); rate = argt.getDouble("Rate %", 1); ins.setStartDate(start_date); ins.setMatDate(maturity_date); ins.setNotnl(notional); ins.setFixedRate(rate); // This function will do nothing if the param is floating TradeMaint.tmaintAddTran(tran, TRAN_TYPE_ENUM.TRAN_TYPE_ROLL.toInt(), 0, 0); Util.exitSucceed(); } }

### `tmaintFlogError`

```java
public static int tmaintFlogError(java.lang.String string) throws OException
```

Records the given string in the error log. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- string - the string to be recorded.

**Throws**
- OException

**AvsFunction:** TMAINT_FlogError

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins; Transaction orig_tran = Util.NULL_TRAN; String err_str; Table param_table, profile_table; double contract_size; int delivery_type; // Get contract size and delivery type (for template lookup) ins = orig_tran.getInsFromTran(); if (Instrument.isNull(ins) != 0){ err_str = "Future transaction is missing master ins\n"; TradeMaint.tmaintFlogError(err_str); Util.exitFail(); } param_table = ins.paramToTable(); profile_table = ins.profileToTable(); delivery_type = param_table.getInt("delivery_type", 1); contract_size = profile_table.getDouble("notnl", 1); param_table.destroy(); profile_table.destroy(); orig_tran.destroy(); } }

### `tmaintpostEfpTrigger`

```java
public static int tmaintpostEfpTrigger( Transaction tran, int pdc_seq, Transaction template_tran, Table value_tbl) throws OException
```

Posts a given profile for an EFP or Trigger deal. (Same as processing a Trigger or EFP from the Trade Maintenance menu or the blotter). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran - Pointer to a validated EFP or Trigger deal for which you wish to post. (pointer typically obtained with retrieve function).
- pdc_seq - Profile number identifying which profile you wish to post.(first profile is #1, second is #2... )
- template_tran - Pointer to template tran that will be used to create corresponding future for posted profile. (pointer typically obtained with retrieve function)
- value_tbl - A single-row table whose columns describe additional parameters. Current columns are "price" and "volume", but both are optional. If no values are specified for these, values from the floating leg are used by default. E.g. If you specify a value_tbl with only a "price" column, the posting price will be read from row 1 column 1 of your value_tbl and the entire volume will be posted.

**Throws**
- OException

**AvsFunction:** SCRIPT_TMAINT_post_efp_trigger

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Import Triggers via TradeMaint.tmaintpostEfpTrigger // // Deals are identified by their external_deal_ref, which is the unique // ID of the deal within the customer's system. It's stored as // a tran-info field in Enterprise. Table deal_tbl = Util.NULL_TABLE, bad_Deal_Table; int num_actions_processed, num_actions_successful, deal_num, valid_error_log = 0; String rec_num, time_stamp, external_deal_ref, error_log_table_name = ""; SQLHandle ssql; ssql = DBMaint.ssqlNew(); deal_tbl.addCol("tran_num", COL_TYPE_ENUM.COL_INT); bad_Deal_Table = Table.tableNew(); bad_Deal_Table.addCol("tran_num", COL_TYPE_ENUM.COL_INT); num_actions_processed = 0; num_actions_successful = 0; // For each record in user-table... for (int r = 1; r <= deal_tbl.getNumRows(); r++){ rec_num = deal_tbl.getString("rec_num", r); time_stamp = deal_tbl.getString("time_stamp", r); external_deal_ref = deal_tbl.getString("external_deal_ref", r); deal_num = Str.strToInt(deal_tbl.getString("deal_num", r)); if (deal_num <= 0){ // no deal num - external_deal_ref must be valid - lookup via external_deal_ref if (Str.isEmpty(external_deal_ref) != 0){ Transaction.importlogError( error_log_table_name, // name of error-log database table valid_error_log, // valid error-log table specified? write to file if not rec_num, // current record number external_deal_ref, // external deal ref "", // date String "E", // event type - error "EquivaTriggerImport - no deal specified"); OConsole.oprint("\nEquivaTriggerImport - no deal specified\n"); DBMaint.execSql(ssql, "update USER_Import_Trigger set import_status = '-1' where rec_num = '" + rec_num + "'"); continue; } } } } }

### `tmaintAddTriggerEvent`

```java
public static int tmaintAddTriggerEvent( Transaction tran, double qty, double price, int pdc_loc) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran -
- qty -
- price -
- pdc_loc -

**Throws**
- OException

**AvsFunction:** SCRIPT_TMAINT_add_trigger_event

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Adds Transaction Event to Transaction in Database(Not Memory) Table tblTE; Transaction tran; tran = Transaction.retrieve(23836); int retval = TradeMaint.tmaintAddTriggerEvent(tran, 250.0, 5.20, 1); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessfully Added Transaction Event"); tblTE = tran.getTranEventTable(); //See last row for added Tran Event tblTE.viewTable(); tblTE.destroy(); } else { OConsole.oprint("\nUnable to Add Transaction Event"); } } }

### `tmaintAddTriggerEvent`

```java
public static int tmaintAddTriggerEvent( Transaction tran, double qty, double price, int pdc_loc, int asof_date) throws OException
```

Adds a trigger event. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran - deal against which the Trigger event is being recorded.
- qty - quantity triggered (in same units as deal's notional). price
- price -
- pdc_loc - sequence number identifying trigger whose events are being deleted (0 for first trigger, 1 for second trigger, etc.)
- asof_date - date of this event. If -1 or omitted, the current system date (i.e. "today") is used.

**Throws**
- OException

**AvsFunction:** SCRIPT_TMAINT_add_trigger_event

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Adds Transaction Event to Transaction in Database(Not Memory) Table tblTE; Transaction tran; tran = Transaction.retrieve(23836); int retval = TradeMaint.tmaintAddTriggerEvent(tran, 250.0, 5.20, 1, -1); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessfully Added Transaction Event"); tblTE = tran.getTranEventTable(); //See last row for added Tran Event tblTE.viewTable(); tblTE.destroy(); } else { OConsole.oprint("\nUnable to Add Transaction Event"); } } }

### `tmaintAddEFPPostingEvent`

```java
public static int tmaintAddEFPPostingEvent( Transaction tran, double qty, double price, int pdc_loc) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran -
- qty -
- price -
- pdc_loc -

**Throws**
- OException

**AvsFunction:** SCRIPT_TMAINT_add_EFP_posting_event

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int EFP_tran_num = 0; Transaction tran; Instrument ins; Table profile_tbl; double notnl; // snippet to add event for posting of entire EFP deal volume at a price of 42.00 tran = Transaction.retrieve(EFP_tran_num); //<put an EFP tran num here> ins = tran.getInsFromTran(); profile_tbl = ins.profileToTable(); notnl = profile_tbl.getDouble("notnl", 1); profile_tbl.destroy(); if (TradeMaint.tmaintAddEFPPostingEvent(tran, notnl, 42.00, 0) == 0){ OConsole.oprint("ERROR: Posting event not added\n"); } } }

### `tmaintAddEFPPostingEvent`

```java
public static int tmaintAddEFPPostingEvent( Transaction tran, double qty, double price, int pdc_loc, int asof_date) throws OException
```

This function logs an EFP Posting event against the given transaction. It is used in a customer OpenJVS script, or other venue, when the customer's external processing dictates that an EFP posting event has occurred. This is a specialty function for use in scripts that process EFP deals (v41 - deals with EFP subtype in Energy LTP toolset; for v52e, and v6 this also includes EFP deals in the Commodity toolset). EFP deals often contain customer-specific processing - such functionality is implemented through OpenJVS or other external engines to provide the necessary flexibility to customers without affecting Endur core functionality. Tran must be a validated EFP deal in the Energy LTP toolset (v41) or the Commodity toolset (v52 and above). While valid in any context, this function is generally used in post-processing. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran - deal against which the EFP Post event is being recorded.
- qty - quantity posted (in same units as deal's notional).
- price - posting price (in same currency as deal).
- pdc_loc - sequence number identifying which trigger this posting represents (0 for first trigger, 1 for second trigger, etc.).
- asof_date - date of this event. If -1 or omitted, the current system date (i.e. "today") is used.

**Throws**
- OException

**AvsFunction:** SCRIPT_TMAINT_add_EFP_posting_event

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int EFP_tran_num = 0; Transaction tran; Instrument ins; Table profile_tbl; double notnl; // snippet to add event for posting of entire EFP deal volume at a price of 42.00 tran = Transaction.retrieve(EFP_tran_num); //<put an EFP tran num here> ins = tran.getInsFromTran(); profile_tbl = ins.profileToTable(); notnl = profile_tbl.getDouble("notnl", 1); profile_tbl.destroy(); if (TradeMaint.tmaintAddEFPPostingEvent(tran, notnl, 42.00, 0, -1) == 0){ OConsole.oprint("ERROR: Posting event not added\n"); } } }

### `tmaintDeleteTriggerEvents`

```java
public static int tmaintDeleteTriggerEvents(int tran_num, int pdc_loc) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num -
- pdc_loc -

**Throws**
- OException

**AvsFunction:** SCRIPT_TMAINT_delete_trigger_events

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran; Instrument ins; Table profile_tbl; double notnl; // snippet to add event for first trigger -- triggering of entire EFP deal volume at a price of 42.00. Deletes old trigger event first. tran_num = 0; //<put an EFP tran num here> tran = Transaction.retrieve(tran_num); ins = tran.getInsFromTran(); profile_tbl = ins.profileToTable(); notnl = profile_tbl.getDouble("notnl", 1); profile_tbl.destroy(); if (TradeMaint.tmaintDeleteTriggerEvents(tran_num, 1) == 0){ OConsole.oprint("ERROR: Unable to delete prior trigger event\n"); } else { if (TradeMaint.tmaintAddTriggerEvent(tran, notnl, 42.00, 1) == 0){ OConsole.oprint("ERROR: Trigger event not added\n"); } } } }

### `tmaintDeleteTriggerEvents`

```java
public static int tmaintDeleteTriggerEvents(int tran_num, int pdc_loc, int trigger_post_flag) throws OException
```

This function will remove all the TRIGGER or EFP POST events attached to the given trigger of the given deal. This would usually be done as a precursor to adding custom events with TRAN_AddTriggerEvent and/or TRAN_AddEFPPostEvent. This is a specialty function for use in scripts that process EFP deals (v41 - deals with EFP subtype in Energy LTP toolset; for v52e, and v6 this also includes EFP deals in the Commodity toolset). It can also be used for trigger deals. EFP deals often contain customer-specific processing - such functionality is implemented through OpenJVS or other external engines to provide the necessary flexibility to customers without affecting Endur core code. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num - transaction id of deal whose trigger/post events are being deleted.
- pdc_loc - sequence number identifying trigger whose events are being deleted (0 for first trigger, 1 for second trigger, etc.)
- trigger_post_flag - 0 or 1; if 0, all TRIGGER events for given trigger deleted. If 1, all EFP POST events for given trigger deleted. Defaults to 0 if not specified.

**Throws**
- OException

**AvsFunction:** SCRIPT_TMAINT_delete_trigger_events

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran; Instrument ins; Table profile_tbl; double notnl; // snippet to add event for first trigger -- triggering of entire EFP deal volume at a price of 42.00. Deletes old trigger event first. tran_num = 0; //<put an EFP tran num here> tran = Transaction.retrieve(tran_num); ins = tran.getInsFromTran(); profile_tbl = ins.profileToTable(); notnl = profile_tbl.getDouble("notnl", 1); profile_tbl.destroy(); if (TradeMaint.tmaintDeleteTriggerEvents(tran_num, 1, 0) == 0){ OConsole.oprint("ERROR: Unable to delete prior trigger event\n"); } else { if (TradeMaint.tmaintAddTriggerEvent(tran, notnl, 42.00, 1) == 0){ OConsole.oprint("ERROR: Trigger event not added\n"); } } } }

### `tmaintEFPUpdateAssoc`

```java
public static int tmaintEFPUpdateAssoc( Transaction hedge_tran, Transaction efp_tran) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- hedge_tran -
- efp_tran -

**Throws**
- OException

**AvsFunction:** SCRIPT_TMAINT_EFPUpdateAssoc

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int future_tran_num, efp_tran_num; Transaction future_tran, efp_tran; // Reassign Future to given EFP // Future can currently be associated with a canceled EFP, or no EFP at all future_tran_num = 0; //<tran number of a valid future> future_tran = Transaction.retrieve(future_tran_num); efp_tran_num = 0;//<tran number of valid efp to associate with this future> efp_tran = Transaction.retrieve(efp_tran_num); // associate future with first trigger of efp_tran if (TradeMaint.tmaintEFPUpdateAssoc(future_tran, efp_tran) == 0){ OConsole.oprint("Failed to update associations for replacement EFP Tran " + efp_tran_num + " and future " + future_tran_num + "\n"); } else { OConsole.oprint("Updated associations for replacement EFP Tran " + efp_tran_num + " and future " + future_tran_num + "\n"); } } }

### `tmaintEFPUpdateAssoc`

```java
public static int tmaintEFPUpdateAssoc( Transaction hedge_tran, Transaction efp_tran, int trigger_seq_num) throws OException
```

This function creates, breaks or modifies the association between a commodity EFP deal and a Future (EFPs can give rise to deals other than Futures - "Future" is used here for convenience). An EFP is associated with its Future(s) via its Hedge table and its events. This function modifies those associations in three different scenarios: 1) Re-associate a Future with a new EFP This may be done when prior EFP is canceled or is otherwise defunct. New Hedge association is made from new EFP to given Future. Trigger and Post events of new EFP will reference Future. EFP Open event of Future will reference new EFP. (Events of original EFP remain unchanged, for later documentation). 2) Disassociate Future from defunct EFP This may be done when prior EFP is canceled or is otherwise defunct. Hedge association between EFP and Future is removed. Events for EFP and Future remain unaffected. 3) Associate a Future with a given EFP Same as #1, except no prior EFP is involved. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- hedge_tran - Future (or other tran) that is being associated or disassociated If this Future currently has an association with a canceled EFP, that association will be modified. If this Future currently has no association with an EFP, a new association will be created. efp_tran Validated EFP tran to which hedge_tran will be associated. Omit if you just wish prior association to be broken with no new association created. To omit, specify a NULL transaction or specify hedge_tran here. trigger_seq_num Identifies which trigger of EFP is associated with this Future. Zero-based; 0 is first trigger, 1 is second trigger, etc.
- efp_tran -
- trigger_seq_num -

**Throws**
- OException

**AvsFunction:** SCRIPT_TMAINT_EFPUpdateAssoc

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int future_tran_num, efp_tran_num; Transaction future_tran, efp_tran; // Reassign Future to given EFP // Future can currently be associated with a canceled EFP, or no EFP at all future_tran_num = 0; //<tran number of a valid future> future_tran = Transaction.retrieve(future_tran_num); efp_tran_num = 0;//<tran number of valid efp to associate with this future> efp_tran = Transaction.retrieve(efp_tran_num); // associate future with first trigger of efp_tran if (TradeMaint.tmaintEFPUpdateAssoc(future_tran, efp_tran, 0) == 0){ OConsole.oprint("Failed to update associations for replacement EFP Tran " + efp_tran_num + " and future " + future_tran_num + "\n"); } else { OConsole.oprint("Updated associations for replacement EFP Tran " + efp_tran_num + " and future " + future_tran_num + "\n"); } } }

### `tmaintCreateEvergreenTable`

```java
public static Table tmaintCreateEvergreenTable(int expired) throws OException
```

This function creates, breaks or modifies the association between a commodity EFP deal and a Future (EFPs can give rise to deals other than Futures - "Future" is used here for convenience). An EFP is associated with its Future(s) via its Hedge table and its events. This function modifies those associations in three different scenarios: 1) Re-associate a Future with a new EFP This may be done when prior EFP is canceled or is otherwise defunct. New Hedge association is made from new EFP to given Future. Trigger and Post events of new EFP will reference Future. EFP Open event of Future will reference new EFP. (Events of original EFP remain unchanged, for later documentation). 2) Disassociate Future from defunct EFP This may be done when prior EFP is canceled or is otherwise defunct. Hedge association between EFP and Future is removed. Events for EFP and Future remain unaffected. 3) Associate a Future with a given EFP Same as #1, except no prior EFP is involved. Creates the tables needed by tmaintLoadEvergreens and tmaintProcessEvergreens . Both expired and non-expired table have following columns. deal_num int, ext_bunit int pa_int_ref, int service_level int start_date int end_date int eg_roll_type int eg_term_roll_period int eg_comments int eg_notice_days string eg_notify_date int extend_date int eg_process_date int In addition, the expired table has eg_roll_yn (int) column to set the process flag on each row (by default, all rows are set to process). The created tables are used to control the top (expired) and bottom (non expired) Evergreen deals in the Evergreen Process Screen (Operations->Management->Evergreen Process). The only real difference is in the Table titles, (Evergreen -- Expired vs Evergreen Not Expired) and the additional column the expired table contains Identifies which trigger of EFP is associated with this Future. Zero-based; 0 is first trigger, 1 is second trigger, etc. Validated EFP tran to which hedge_tran will be associated. Omit if you just wish prior association to be broken with no new association created. To omit, specify a NULL transaction or specify hedge_tran here. Future (or other tran) that is being associated or disassociated If this Future currently has an association with a canceled EFP, that association will be modified. If this Future currently has no association with an EFP, a new association will be created. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- expired -

**Throws**
- OException

**AvsFunction:** TMAINT_CreateEvergreenTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today; Table expired_table, non_expired_table; today = OCalendar.today(); expired_table = TradeMaint.tmaintCreateEvergreenTable(1); non_expired_table = TradeMaint.tmaintCreateEvergreenTable(0); TradeMaint.tmaintLoadEvergreens(expired_table, Util.NULL_TABLE, today); expired_table.viewTable(); TradeMaint.tmaintProcessEvergreens(expired_table); TradeMaint.tmaintLoadEvergreens(expired_table, non_expired_table, today); expired_table.viewTable(); non_expired_table.viewTable(); } }

### `tmaintProcessEvergreens`

```java
public static int tmaintProcessEvergreens( Table evergreen_table) throws OException
```

For processing evergreen deals (extending deals or modifying evergreen terms). Both expired and non-expired table have following columns. deal_num int, ext_bunit int pa_int_ref, int service_level int start_date int end_date int eg_roll_type int eg_term_roll_period int eg_comments int eg_notice_days string eg_notify_date int extend_date int eg_process_date int In addition, the expired table has eg_roll_yn (int) column to set the process flag on each row (by default, all rows are set to process). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- evergreen_table - Table , evergreen table

**Throws**
- OException

**AvsFunction:** SCRIPT_TMAINT_ProcessEvergreens

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today; Table expired_table, non_expired_table; today = OCalendar.today(); expired_table = TradeMaint.tmaintCreateEvergreenTable(1); non_expired_table = TradeMaint.tmaintCreateEvergreenTable(0); TradeMaint.tmaintLoadEvergreens(expired_table, Util.NULL_TABLE, today); expired_table.viewTable(); TradeMaint.tmaintProcessEvergreens(expired_table); TradeMaint.tmaintLoadEvergreens(expired_table, non_expired_table, today); expired_table.viewTable(); non_expired_table.viewTable(); } }

### `tmaintLoadEvergreens`

```java
public static int tmaintLoadEvergreens( Table expired_table, Table non_expired_table, int as_of_date) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- expired_table -
- non_expired_table -
- as_of_date -

**Throws**
- OException

**AvsFunction:** SCRIPT_TMAINT_LoadEvergreens

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today; Table expired_table, non_expired_table; today = OCalendar.today(); expired_table = TradeMaint.tmaintCreateEvergreenTable(1); non_expired_table = TradeMaint.tmaintCreateEvergreenTable(0); TradeMaint.tmaintLoadEvergreens(expired_table, Util.NULL_TABLE, today); expired_table.viewTable(); TradeMaint.tmaintProcessEvergreens(expired_table); TradeMaint.tmaintLoadEvergreens(expired_table, non_expired_table, today); expired_table.viewTable(); non_expired_table.viewTable(); } }

### `tmaintLoadEvergreens`

```java
public static int tmaintLoadEvergreens( Table expired_table, Table non_expired_table, int as_of_date, int expired) throws OException
```

This function creates expired/non expired table required for evergreen processing. Both expired and non-expired table have following columns. deal_num int, ext_bunit int pa_int_ref, int service_level int start_date int end_date int eg_roll_type int eg_term_roll_period int eg_comments int eg_notice_days string eg_notify_date int extend_date int eg_process_date int In addition, the expired table has eg_roll_yn (int) column to set the process flag on each row (by default, all rows are set to process). Loads expired and non-expired tables for the given expired or notify date. expired and non-expired tables should be created by calling tmaintCreateEvergreenTable . NULL_TABLE can be passed to prevent the loading. if expired is set to TRUE as of date will be considered as expired date, otherwise it will considered as notify date. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- expired_table -
- non_expired_table -
- as_of_date -
- expired -

**Throws**
- OException

**AvsFunction:** SCRIPT_TMAINT_LoadEvergreens

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today; Table expired_table, non_expired_table; today = OCalendar.today(); expired_table = TradeMaint.tmaintCreateEvergreenTable(1); non_expired_table = TradeMaint.tmaintCreateEvergreenTable(0); TradeMaint.tmaintLoadEvergreens(expired_table, Util.NULL_TABLE, today); expired_table.viewTable(); TradeMaint.tmaintProcessEvergreens(expired_table); TradeMaint.tmaintLoadEvergreens(expired_table, non_expired_table, today, 0); expired_table.viewTable(); non_expired_table.viewTable(); } }

### `tmaintUpdateCreditDerivIndexes`

```java
public static int tmaintUpdateCreditDerivIndexes() throws OException
```

This function allows the user to update the credit derivative deals in the database with the latest unapplied credit discounting index mapping changes made in the admin mgr. The credit discounting index mappings screen is accessed through the static data icon. It will update the credit group, risky discounting index & recovery rate index on all applicable deals. This is done through a full amendment of each deal. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** SCRIPT_TMAINT_UpdateCreditDerivIndexes

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TradeMaint.tmaintUpdateCreditDerivIndexes(); } }

### `cdsImportCreditDerivSetup`

```java
public static int cdsImportCreditDerivSetup(java.lang.String filename, int evenly_weight) throws OException
```

This function Imports the Credit Derivative Setup Data from the input filename. The 'evenly_weight' parameter is used to determine how to handle weighting of the Constituents Data. If 'evenly_weight' is TRUE, no matter the current values, it will force an evenly distributed weight for all constituents with the current annex (i.e. - the inported weights are ignored). If FALSE, it will attempt to use and validate all weights for the current annex, and fail if not valid. This function is used to import the Credit Derivative Setup Data from a CSV file. Forces even distribution of weights Attempts to use input values, and fails if error. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename - The path to the file needed for import.
- evenly_weight - Determines how to handle weighting

**Throws**
- OException

**AvsFunction:** SCRIPT_CDS_ImportCreditDerivSetup

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = TradeMaint.cdsImportCreditDerivSetup("c:\\test_import_cds_annex.csv", 1); // test retval for failure } }

### `cdsExportCreditDerivSetup`

```java
public static int cdsExportCreditDerivSetup(java.lang.String filename, int force_overwrite) throws OException
```

This function Imports the Credit Derivative Setup Data from the input filename. The 'evenly_weight' parameter is used to determine how to handle weighting of the Constituents Data. If 'evenly_weight' is TRUE, no matter the current values, it will force an evenly distributed weight for all constituents with the current annex (i.e. - the inported weights are ignored). If FALSE, it will attempt to use and validate all weights for the current annex, and fail if not valid. This function is used to import the Credit Derivative Setup Data from a CSV file. This can be accessed through AdminMgr --> Static Data --> Credit Derivative Setup --> File --> Export. The two parameters are prompted by the GUI (path to export file and overwrite if exists). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename - The path at which to save the export data to.
- force_overwrite - Used to determine how to handle "file exists" errors.

**Throws**
- OException

**AvsFunction:** SCRIPT_CDS_ExportCreditDerivSetup

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = TradeMaint.cdsExportCreditDerivSetup("c:\\test_export_cds_annex.csv", 1); // test retval for failure } }

### `tmaintRefreshStructGivenQuery`

```java
public static int tmaintRefreshStructGivenQuery(int qid, int cut_date, Table log, int nop, int audit) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qid -
- cut_date -
- log -
- nop -
- audit -

**Throws**
- OException

**AvsFunction:** TMAINT_RefreshStructGivenQuery

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int audit, today, qid, no_save = 0; Table log, argt; argt = context.getArgumentsTable(); // Note: The below example is an excerpt from STD_Transaction_Regeneration.mls. // audit = 0; audit = 1; today = OCalendar.today(); qid = argt.getInt("QueryId", 1); log = Table.tableNew(); TradeMaint.tmaintRefreshStructGivenQuery(qid, today, log, no_save, audit); log.viewTable(); Report.reportStart("Transaction_Regeneration.txt", "Transaction Regeneration"); } }

### `tmaintRefreshStructGivenQuery`

```java
public static int tmaintRefreshStructGivenQuery(int qid, int cut_date, Table log, int nop, int audit, int ignore_accounting_fields) throws OException
```

Refreshes the instrument structure based on the results of the query. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qid - ID of query containing instruments to be refreshed
- cut_date - cutoff-date; only instruments maturing after this cutoff-date are refreshed (i.e. instruments on/before this cutoff date are ignored)
- log - Table of log entries - tmaintRefreshStructGivenQuery adds records to this table which tell you what actions it performed. Pass in an empty table (e.g. log = tableNew () ), or a table already containing log data. If audit flag parameter is set, this will include a list of fields changed by this function.
- nop - no-operation flag - If zero, refreshed instruments are processed into the database. If non-zero, they won't - i.e. instruments are refreshed only "in-memory". Note: An audit may not include all fields if you set nop.
- audit - audit flag - If non-zero, an audit trail of all the fields altered by this function is saved to the log table (old and new values for each field modified). If zero, no audit done.
- ignore_accounting_fields -

**Throws**
- OException

**AvsFunction:** TMAINT_RefreshStructGivenQuery

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int audit, today, qid, no_save = 0; Table log, argt; argt = context.getArgumentsTable(); // Note: The below example is an excerpt from STD_Transaction_Regeneration.mls. // audit = 0; audit = 1; today = OCalendar.today(); qid = argt.getInt("QueryId", 1); log = Table.tableNew(); TradeMaint.tmaintRefreshStructGivenQuery(qid, today, log, no_save, audit, 1); log.viewTable(); Report.reportStart("Transaction_Regeneration.txt", "Transaction Regeneration"); } }

### `tmaintInsertInsFromBlob`

```java
public static int tmaintInsertInsFromBlob(int qid, Table log) throws OException
```

Inserts instruments from blobbed data. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qid - query id
- log - An allocated Table object to hold the log

**Throws**
- OException

**AvsFunction:** TMAINT_InsertInsFromBlob

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblLog, argt = Util.NULL_TABLE; int qid, retval; if (argt.getNumCols() < 1){ OConsole.oprint("\nMust run with parameter script"); } else { argt.getInt("qid", 1); qid = 0; tblLog = Table.tableNew(); retval = TradeMaint.tmaintInsertInsFromBlob(qid, tblLog); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessful insert of Blob"); } else { OConsole.oprint("\nFailed to insert Blob. Check Log Table for errors"); tblLog.viewTable(); } tblLog.destroy(); } } }

### `tmaintRefixCashMonthReset`

```java
public static int tmaintRefixCashMonthReset(int qid, Table log) throws OException
```

Refixes resets for the cash month. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qid - query id
- log - the table which holds the log of the transaction.

**Throws**
- OException

**AvsFunction:** TMAINT_RefixCashMonthReset

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, no_save, audit, today, deal_num; Table argt, log, header; argt = context.getArgumentsTable(); //The following example is an excerpt from STD_Refix_Cash_Month_Reset.mls qid = argt.getInt("QueryId", 1); log = Table.tableNew(); // set no_save to 1 to not save converted trades // set no_save to 0 to save converted trades no_save = 1; // set audit to 1 to get a detail audit report of all changes audit = 1; today = OCalendar.today(); TradeMaint.tmaintRefixCashMonthReset(qid, log); log.viewTable(); Report.reportStart("refix_cash_reset.txt", "Refix Cash Month Reset"); // each line of the log file may be just a comment or it may be a difference table header = Table.tableNew(); deal_num = -1; header = Table.tableNew(); header.addCol("log_message", COL_TYPE_ENUM.COL_STRING); header.addCol("deal_tracking_num", COL_TYPE_ENUM.COL_INT); header.formatSetWidth("log_message", 35); header.addRow(); for (int i = 1; i <= log.getNumRows(); i++){ if (log.getInt("error", i) == 1){ header.setString("log_message", 1, log.getString("log_message", i)); header.setInt("deal_tracking_num", 1, log.getInt("deal_tracking_num", i)); header.formatSetWidth("log_message", 100); Report.printTableToReport(header, REPORT_ADD_ENUM.APPEND_PAGE); header.formatSetWidth("log_message", 35); continue; } if (deal_num != log.getInt("deal_tracking_num", i)){ deal_num = log.getInt("deal_tracking_num", i); if (deal_num <= 0){ header.setString("log_message", 1, log.getString("log_message", i)); header.setInt("deal_tracking_num", 1, 0); } else { header.setString("log_message", 1, "\n\n**Refixed deal_tracking_num "); header.setInt("deal_tracking_num", 1, log.getInt("deal_tracking_num", i)); } Report.printTableToReport(header, REPORT_ADD_ENUM.APPEND_PAGE); } if (Table.isTableValid(log.getTable("audit_table", i)) == 1){ Report.printTableToReport(log.getTable("audit_table", i), REPORT_ADD_ENUM.APPEND_PAGE); } } Report.reportEnd(); log.destroy(); header.destroy(); } }

### `tmaintFixupFixings`

```java
public static int tmaintFixupFixings(int qid, Table prices, Table log, int nop, int audit) throws OException
```

This function modifies the fixing rate on past resets for OTC instruments and performs 1-step deal revalidation. This function is typically used when an incorrect rate has been previously fixed. It will correct the final fixing for the period as well as the payment. It will not execute for option periods that have already been exercised. tmaintFixupFixings is NOT supported for the Power Toolset. This function has been modified to multiply specified user table rate by the price unit conversion (between the price unit on the leg being updated and the price unit on the index specified in the input user table) before fixing specified reset date. Previously, the rate in the user table was applied without any modification. NOTE: This modification was made in V6.1 and up only and will change the way the standard OpenJVS UTIL_Fixup_Fixings_Table works. Deal legs that are updated by the script that have a price unit which differs from the price unit of index associated with the leg will have input rates adjusted by the price unit conversion before being fixed. The tmaintFixupFixings function calls the process_tran_array function, which handles processing of the deal. In V5.3R4 and above, changes were made to the process_tran_array functionality with regards to how the code handles deal processing. The code now checks the security privileges before allowing a one step amend. In V53R4 and above security privilege 656 is required. A flag to indicate whether or not to process and save the rate changes. A value of one (1) indicates the rate changes will not be processed and saved. A value of zero (0) indicates the rate changes will be processed and saved. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qid - The id of a saved query to select the deals for which past reset fixings are to be corrected.
- prices - A table with one row having the following columns:"index" (COL_TYPE_ENUM.COL_INT), the id of the projection index for which a rate correction is to be made; "source" (COL_TYPE_ENUM.COL_INT), the id of the reference source for the rate; "rfis_date" (COL_TYPE_ENUM.COL_INT);"rate" (COL_TYPE_ENUM.COL_DOUBLE), the corrected rate; "reset_date"(COL_TYPE_ENUM.COL_INT), the Julian date for reset events that are to be corrected.
- log - A pointer to a table in memory used to log the results of the function. It should be given as an empty table created with tableNew (). If the audit flag is set to one (1), the table is returned with audit information for each deal.
- nop -
- audit - A flag to indicate whether or not an audit trail will be generated. A value of one (1) indicates the log file is to be populated with audit information. A value of zero (0) indicates it is not.

**Throws**
- OException

**AvsFunction:** TMAINT_FixupFixings

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int no_save, audit, today, qid, ref_int, date_int; Table log, argt, prices; argt = context.getArgumentsTable(); no_save = 0; audit = 1; log = Table.tableNew(); today = OCalendar.today(); qid = argt.getInt("QueryId", 1); prices = Table.tableNew(); prices.addCol("index", COL_TYPE_ENUM.COL_INT); prices.addCol("source", COL_TYPE_ENUM.COL_INT); prices.addCol("rfis_date", COL_TYPE_ENUM.COL_INT); prices.addCol("rate", COL_TYPE_ENUM.COL_DOUBLE); prices.addCol("reset_date", COL_TYPE_ENUM.COL_INT); prices.addRow(); // set your values here ref_int = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "WTIPL.USD"); prices.setInt("index", 1, ref_int); ref_int = Ref.getValue(SHM_USR_TABLES_ENUM.REF_SOURCE_TABLE, "PLATTS"); prices.setInt("source", 1, ref_int); date_int = OCalendar.strToDate("09/24/99"); prices.setInt("rfis_date", 1, date_int); prices.setDouble("rate", 1, 21.855); date_int = OCalendar.strToDate("09/01/99"); prices.setInt("reset_date", 1, date_int); TradeMaint.tmaintFixupFixings(qid, prices, log, no_save, audit); // views the log file log.viewTable(); } }

### `tmaintRebookTradeGivenQuery`

```java
public static int tmaintRebookTradeGivenQuery(int qid) throws OException
```

Rebooks a trades returned by the query. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qid - query id.

**Throws**
- OException

**AvsFunction:** TMAINT_RebookTradeGivenQuery

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, retval; Table tblTrades; tblTrades = Table.tableNew(); tblTrades.addCol("deal_num", COL_TYPE_ENUM.COL_INT); tblTrades.addNumRows(2); tblTrades.setInt(1, 1, 36621); tblTrades.setInt(1, 1, 36624); qid = Query.tableQueryInsert(tblTrades, 1); retval = TradeMaint.tmaintRebookTradeGivenQuery(qid); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nRebooked Trades"); } else { OConsole.oprint("\nFailed to Rebook Trades"); } } }

### `tmaintFixPriorUnknownResets`

```java
public static int tmaintFixPriorUnknownResets(int qid) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qid -

**Throws**
- OException

**AvsFunction:** TMAINT_FixPriorUnknownResets

**Example:** Deprecated function see description for details

### `tmaintFixPriorUnknownResets`

```java
public static int tmaintFixPriorUnknownResets(int qid, int to_tran_status) throws OException
```

This function has been superceded by later functions, and should not be used. Sets prior unknown resets to known. This function does not fix the instrument. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qid - query id
- to_tran_status - (default=-1).

**Throws**
- OException

**AvsFunction:** TMAINT_FixPriorUnknownResets

**Example:** Deprecated function see description for details

### `tmaintGetTranNeedingRegen`

```java
public static int tmaintGetTranNeedingRegen( Table table) throws OException
```

Obtains a list of LTP and transport/storage deals which contain "stale" data that needs to be updated (i.e. to be regenerated). A "stale" deal is defined as: A deal with a delivery location whose index no longer matches that of the deal (i.e. someone changed index of delivery location subsequent to the deal's last regen). A deal with a delivery location whose reset-convention no longer matches that of the deal (i.e. someone changed reset-convention of delivery location subsequent to the deal's last regen). A deal whose date-sequence was altered subsequent to the deal's last regen. A deal whose holiday-list was altered subsequent to the deal's last regen. For deals involving long-term physical commodities (e.g. crude oil) or transport/storage of same, the delivery location of the commodity is directly linked to a pricing index (curve). While the function may be run at any time, regenerating trades during trading hours is not recommended. This function is recommended for standalone scripts running outside normal trading hours. Security: User must have full access to all LTP and tran-store deals on system. ADMINISTRATOR account recommended. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - an empty table to be filled by tmaintGetTranNeedingRegen . Upon return, column 1 of each row of the table contains the tran_num of a "stale" trade needing regeneration (according to the above criteria).

**Throws**
- OException

**AvsFunction:** TMAINT_GetTranNeedingRegen

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table trans_to_regen_tbl, log; int qid, today, retval, stat; trans_to_regen_tbl = Table.tableNew(); stat = TradeMaint.tmaintGetTranNeedingRegen(trans_to_regen_tbl); // do error handling if stat != OLF_RETURN_CODE.OLF_RETURN_SUCCEED // Put tran's into a query that TradeMaint.tmaintRefreshStructGivenQuery can read them from qid = Query.tableQueryInsert(trans_to_regen_tbl, 1); // do error handling if qid is zero today = OCalendar.today(); log = Table.tableNew(); // Regenerate "stale" trades retval = TradeMaint.tmaintRefreshStructGivenQuery(qid, today, log, 0, 1); } }

### `tmaintBondTranRefreshGivenQuery`

```java
public static int tmaintBondTranRefreshGivenQuery(int qid, int cut_date, Table log, int nop) throws OException
```

The function is used to regenerate a transaction on bond and money market instrument that have changed. Specifically, it is meant to regenerate transaction fields that are supposed to match the instrument definition. The fields are start date, maturity date, currency and proceeds. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qid - int , Query Id containing the Bonds and Money Market Instrument to refresh.
- cut_date - int , The cut off date to use. This is compared to the settlement date, and the function will only alter the currency and proceeds for deals where the settle_date >= cut_date
- log - Table *, A log of the work that the function performed.
- nop - int , Set to 1, means just fill the log with the work that was performed and nothing else. Set to 0, it process the deal and fills the log.

**Throws**
- OException

**AvsFunction:** TMAINT_BondTranRefreshGivenQuery

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, retval, today, nop; Table log_table; today = OCalendar.today(); qid = Query.run("Bond_Regen_list"); nop = 1; log_table = Table.tableNew(); retval = TradeMaint.tmaintBondTranRefreshGivenQuery(qid, today, log_table, nop); if (retval == 0){ OConsole.oprint("Error: Unable to Load Some deals\n"); } else { OConsole.oprint("Deals Processed Check Log Table for Details\n"); log_table.viewTable(); } log_table.destroy(); Query.clear(qid); } }

### `tmaintImportDailyDeliveryFromTable`

```java
public static int tmaintImportDailyDeliveryFromTable( Table table, java.lang.String logname) throws OException
```

Imports daily delivery details from a table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - the table data is imported from.
- logname - a character string for the logname.

**Throws**
- OException

**AvsFunction:** TMAINT_ImportDailyDeliveryFromTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String strEndDate, strPipeline = "", strZone = "", strLocation = ""; int endDate = 0, retval, row, lastRow = 0, tranNum = 0, startDate = 0, dealNum = 0; Table tranInfo_table = Util.NULL_TABLE, daily_table = Util.NULL_TABLE; double rollVolume = 0; //strEndDate = OCalendar.formatJdForDbAccess(endDate); // When Last Processed field is of date type strEndDate = Str.intToStr(endDate); // When Last Processed field is of integer type tranInfo_table.setString("value", lastRow, strEndDate); retval = Transaction.insertTranInfo(tranInfo_table, tranNum); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Failed to update Tran Info table.\n"); } for (int j = startDate; j <= endDate; j++){ row = j - startDate + 1; daily_table.addRow(); daily_table.setString("pipeline", row, strPipeline); daily_table.setString("zone", row, strZone); daily_table.setString("location", row, strLocation); daily_table.setString("date", row, OCalendar.formatJdForDbAccess(j)); daily_table.setDouble("volume", row, rollVolume); daily_table.setString("daily_type", row, "C"); daily_table.setInt("deal_num", row, dealNum); } if (daily_table.getNumRows() > 0){ retval = TradeMaint.tmaintImportDailyDeliveryFromTable(daily_table, ""); } else { OConsole.oprint("Import table is empty, nothing to import.\n"); } tranInfo_table.destroy(); daily_table.destroy(); } }

### `tmaintImportDailyDelivery`

```java
public static int tmaintImportDailyDelivery(java.lang.String filename) throws OException
```

Imports daily delivery details from a file. This function only works for EngyPhys and EngyLTP toolsets. tmaintImportDailyDelivery is an outdated function that should not be used. The correct way to update volumes and/or prices for Commodity Toolset deals is by using setField (). This function can be used to set almost any field on a deal that can be set by a user from the GUI. The trick is knowing the arguments to pass into the function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename - the file data is imported from.

**Throws**
- OException

**AvsFunction:** TMAINT_ImportDailyDelivery

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String report_dir, filename, err_str, end_string, log_file = ""; Table vols = Util.NULL_TABLE, emt_table = Util.NULL_TABLE, ab_emt_table = Util.NULL_TABLE, dgzl_table = Util.NULL_TABLE; int today, retval; // Adjust the Volumes today = OCalendar.today(); report_dir = Util.reportGetDirForDate(today); filename = report_dir + "/tmp_elect_vols.txt"; vols.hideTitles(); vols.hideColNames(); vols.printTableDumpToFile(filename); retval = TradeMaint.tmaintImportDailyDelivery(filename); if (retval < 0){ err_str = "Error: Unable to Update all of the Delivered Volumes in Enterprise"; Util.errorWriteString(log_file, err_str); end_string = "END : MAIN -> Run Log Report for script, Load Electricity Schedules <-"; Util.errorWriteString(log_file, end_string); emt_table.destroy(); ab_emt_table.destroy(); vols.destroy(); dgzl_table.destroy(); Util.exitFail(); } } }

### `tmaintgetLocationIdFromTranInfo`

```java
public static int tmaintgetLocationIdFromTranInfo(java.lang.String pipe_str, java.lang.String zone_str, java.lang.String location_str, java.lang.String subgroup_str) throws OException
```

Function not supported. Looks up a location id based on the combination of strings input. Function not supported. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pipe_str - string of pipeline name
- zone_str - string of zone name
- location_str - string of location name
- subgroup_str - string of subgroup

**Throws**
- OException

**AvsFunction:** TMAINT_get_location_id_from_tran_info

### `tmaintupdateEngyDeliveryInventory`

```java
public static int tmaintupdateEngyDeliveryInventory(int tran_num, int user_id, double position) throws OException
```

Function not supported. This routine executes a stored procedure to update Energy Position Records that are actually Comfwd Auth records. The new position is cumulative and replaces the last position. A record is added to the ab_tran_history log table as well. Only used on Sybase databases. Function not supported. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num - the transaction number of the trade to update.
- user_id - the user id number for the transaction.
- position - the total position to be set as inventory.

**Throws**
- OException

**AvsFunction:** TMAINT_update_engy_delivery_inventory

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_inv_rows = 0, tran_num, pfolio, loc_id, index, retval, today, user_id = 0; double last_position, new_position; Table inv_rec_table = Util.NULL_TABLE, auth_up = Util.NULL_TABLE; today = OCalendar.today(); // once more through inv table and check each new position // against the old position. If different, save to database and enter log entry for (int j = 1; j <= num_inv_rows; j++){ last_position = inv_rec_table.getDouble("pos_col", j); new_position = inv_rec_table.getDouble("new_pos_col", j); if (last_position == new_position){ // no changes continue; } tran_num = inv_rec_table.getInt("tran_col", j); pfolio = inv_rec_table.getInt("pfolio_col", j); loc_id = inv_rec_table.getInt("loc_id_col", j); retval = TradeMaint.tmaintupdateEngyDeliveryInventory(tran_num, user_id, new_position); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // already printed error message so just dont log and continue ... continue; } auth_up.clearRows(); // log to user table index = auth_up.addRow(); auth_up.setInt(1, index, pfolio); auth_up.setInt(2, index, loc_id); auth_up.setDouble(3, index, last_position); auth_up.setDouble(4, index, new_position); auth_up.setInt(5, index, tran_num); auth_up.setDateTimeByParts(6, index, today, 0); DBUserTable.insert(auth_up); } } }

### `gpidxSubgroupFromLocation`

```java
@Deprecated public static int gpidxSubgroupFromLocation(int location_id) throws OException
```

Deprecated.

**Parameters**
- location_id - The id of the location for which the index subgroup is to be returned.

**Throws**
- OException

**AvsFunction:** gp_idx_subgroup_from_location

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, subgroup_id; location_id = 40003; subgroup_id = TradeMaint.gpidxSubgroupFromLocation(location_id); //enter valid location here OConsole.oprint (subgroup_id); } }

### `hedgeComputeHedgeVolumes`

```java
public static Table hedgeComputeHedgeVolumes( Table hedge_delta, Table trade_delta) throws OException
```

For the given hedge and trade deltas, computes the volumes needed on the hedge. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- hedge_delta - a hedge table
- trade_delta - a trade table

**Throws**
- OException

**AvsFunction:** HEDGE_ComputeHedgeVolumes

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table affected_index, hedge_table, trade_delta, hedge_delta, hedge_vols, item_list, argt; Instrument trade_ins, hedge_ins; Transaction hedge_tran; int num_hedges; argt = TradeMaint.hedgeCreateArgt(); hedge_table = TradeMaint.hedgeGetHedgeTable(argt); hedge_tran = TradeMaint.hedgeGetHedge(hedge_table, 312); num_hedges = TradeMaint.hedgeGetNumHedges(hedge_table); item_list = Table.tableNew(); trade_ins = TradeMaint.hedgeGetTrade(argt); hedge_ins = hedge_tran.getInsFromTran(); trade_delta = TradeMaint.hedgeComputeTradeDelta(trade_ins); hedge_delta = TradeMaint.hedgeComputeHedgeDelta(hedge_ins); hedge_vols = TradeMaint.hedgeComputeHedgeVolumes(hedge_delta, trade_delta); TradeMaint.hedgeSetVolumesOnHedge(hedge_ins, 0, hedge_vols, 0); TradeMaint.hedgeApplyTradeParameters(trade_ins, hedge_ins, item_list); affected_index = TradeMaint.hedgeAdjustTradeDelta(trade_delta, hedge_delta, hedge_vols); affected_index.viewTable(); affected_index.destroy(); trade_delta.destroy(); hedge_delta.destroy(); hedge_vols.destroy(); item_list.destroy(); argt.destroy(); } }

### `hedgeComputeHedgeDelta`

```java
public static Table hedgeComputeHedgeDelta( Instrument ins_data) throws OException
```

Returns the Delta exposures for the given hedging instrument. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ins_data - a handle of instrument.

**Throws**
- OException

**AvsFunction:** HEDGE_ComputeHedgeDelta

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table affected_index, hedge_table, trade_delta, hedge_delta, hedge_vols, item_list, argt; Instrument trade_ins, hedge_ins; Transaction hedge_tran; int num_hedges; argt = TradeMaint.hedgeCreateArgt(); hedge_table = TradeMaint.hedgeGetHedgeTable(argt); hedge_tran = TradeMaint.hedgeGetHedge(hedge_table, 312); num_hedges = TradeMaint.hedgeGetNumHedges(hedge_table); item_list = Table.tableNew(); trade_ins = TradeMaint.hedgeGetTrade(argt); hedge_ins = hedge_tran.getInsFromTran(); trade_delta = TradeMaint.hedgeComputeTradeDelta(trade_ins); hedge_delta = TradeMaint.hedgeComputeHedgeDelta(hedge_ins); hedge_vols = TradeMaint.hedgeComputeHedgeVolumes(hedge_delta, trade_delta); TradeMaint.hedgeSetVolumesOnHedge(hedge_ins, 0, hedge_vols, 0); TradeMaint.hedgeApplyTradeParameters(trade_ins, hedge_ins, item_list); affected_index = TradeMaint.hedgeAdjustTradeDelta(trade_delta, hedge_delta, hedge_vols); affected_index.viewTable(); affected_index.destroy(); trade_delta.destroy(); hedge_delta.destroy(); hedge_vols.destroy(); item_list.destroy(); argt.destroy(); } }

### `hedgeComputeTradeDelta`

```java
public static Table hedgeComputeTradeDelta( Instrument ins_data) throws OException
```

Returns the Delta exposures for the given trading instrument. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ins_data - a handle of instrument

**Throws**
- OException

**AvsFunction:** HEDGE_ComputeTradeDelta

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table affected_index, hedge_table, trade_delta, hedge_delta, hedge_vols, item_list, argt; Instrument trade_ins, hedge_ins; Transaction hedge_tran; int num_hedges; argt = TradeMaint.hedgeCreateArgt(); hedge_table = TradeMaint.hedgeGetHedgeTable(argt); hedge_tran = TradeMaint.hedgeGetHedge(hedge_table, 312); num_hedges = TradeMaint.hedgeGetNumHedges(hedge_table); item_list = Table.tableNew(); trade_ins = TradeMaint.hedgeGetTrade(argt); hedge_ins = hedge_tran.getInsFromTran(); trade_delta = TradeMaint.hedgeComputeTradeDelta(trade_ins); hedge_delta = TradeMaint.hedgeComputeHedgeDelta(hedge_ins); hedge_vols = TradeMaint.hedgeComputeHedgeVolumes(hedge_delta, trade_delta); TradeMaint.hedgeSetVolumesOnHedge(hedge_ins, 0, hedge_vols, 0); TradeMaint.hedgeApplyTradeParameters(trade_ins, hedge_ins, item_list); affected_index = TradeMaint.hedgeAdjustTradeDelta(trade_delta, hedge_delta, hedge_vols); affected_index.viewTable(); affected_index.destroy(); trade_delta.destroy(); hedge_delta.destroy(); hedge_vols.destroy(); item_list.destroy(); argt.destroy(); } }

### `hedgeApplyTradeParameters`

```java
public static void hedgeApplyTradeParameters( Instrument trade_ins, Instrument hedge_ins) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_ins -
- hedge_ins -

**Throws**
- OException

**AvsFunction:** HEDGE_ApplyTradeParameters

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table affected_index, hedge_table, trade_delta, hedge_delta, hedge_vols, argt; Instrument trade_ins, hedge_ins; Transaction hedge_tran; int num_hedges; argt = TradeMaint.hedgeCreateArgt(); hedge_table = TradeMaint.hedgeGetHedgeTable(argt); hedge_tran = TradeMaint.hedgeGetHedge(hedge_table, 312); num_hedges = TradeMaint.hedgeGetNumHedges(hedge_table); trade_ins = TradeMaint.hedgeGetTrade(argt); hedge_ins = hedge_tran.getInsFromTran(); trade_delta = TradeMaint.hedgeComputeTradeDelta(trade_ins); hedge_delta = TradeMaint.hedgeComputeHedgeDelta(hedge_ins); hedge_vols = TradeMaint.hedgeComputeHedgeVolumes(hedge_delta, trade_delta); TradeMaint.hedgeSetVolumesOnHedge(hedge_ins, 0, hedge_vols, 0); TradeMaint.hedgeApplyTradeParameters(trade_ins, hedge_ins); affected_index = TradeMaint.hedgeAdjustTradeDelta(trade_delta, hedge_delta, hedge_vols); affected_index.viewTable(); affected_index.destroy(); trade_delta.destroy(); hedge_delta.destroy(); hedge_vols.destroy(); argt.destroy(); } }

### `hedgeApplyTradeParameters`

```java
public static void hedgeApplyTradeParameters( Instrument trade_ins, Instrument hedge_ins, Table item_list) throws OException
```

Applies the parameters (TRANF_FIELD.TRANF_START_DATE,TRANF_FIELD.TRANF_SETTLE_DATE, TRANF_FIELD.TRANF_MAT_DATE, TRANF_FIELD.TRANF_PROJ_INDEX, TRANF_FIELD.TRANF_RATE, TRANF_FIELD.TRANF_NOTNL) of the trading transaction and instrument to the hedging transaction using calls to setField either from the item_list, or, if it is empty, from the trading transaction and instrument structure. Finally Regens the hedging instrument. a table variable. a table variable a table variable MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_ins -
- hedge_ins -
- item_list -

**Throws**
- OException

**AvsFunction:** HEDGE_ApplyTradeParameters

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table affected_index, hedge_table, trade_delta, hedge_delta, hedge_vols, item_list, argt; Instrument trade_ins, hedge_ins; Transaction hedge_tran; int num_hedges; argt = TradeMaint.hedgeCreateArgt(); hedge_table = TradeMaint.hedgeGetHedgeTable(argt); hedge_tran = TradeMaint.hedgeGetHedge(hedge_table, 312); num_hedges = TradeMaint.hedgeGetNumHedges(hedge_table); item_list = Table.tableNew(); trade_ins = TradeMaint.hedgeGetTrade(argt); hedge_ins = hedge_tran.getInsFromTran(); trade_delta = TradeMaint.hedgeComputeTradeDelta(trade_ins); hedge_delta = TradeMaint.hedgeComputeHedgeDelta(hedge_ins); hedge_vols = TradeMaint.hedgeComputeHedgeVolumes(hedge_delta, trade_delta); TradeMaint.hedgeSetVolumesOnHedge(hedge_ins, 0, hedge_vols, 0); TradeMaint.hedgeApplyTradeParameters(trade_ins, hedge_ins, item_list); affected_index = TradeMaint.hedgeAdjustTradeDelta(trade_delta, hedge_delta, hedge_vols); affected_index.viewTable(); affected_index.destroy(); trade_delta.destroy(); hedge_delta.destroy(); hedge_vols.destroy(); item_list.destroy(); argt.destroy(); } }

### `hedgeAdjustTradeDelta`

```java
public static Table hedgeAdjustTradeDelta( Table trade_delta, Table hedge_delta, Table hedge_vols) throws OException
```

Returns a table with a list of indexes affected by the hedge and their corresponding trade deltas. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_delta - a table variable
- hedge_delta - a table variable
- hedge_vols - a table variable.

**Throws**
- OException

**AvsFunction:** HEDGE_AdjustTradeDelta

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table affected_index, hedge_table, trade_delta, hedge_delta, hedge_vols, item_list, argt; Instrument trade_ins, hedge_ins; Transaction hedge_tran; int num_hedges; argt = TradeMaint.hedgeCreateArgt(); hedge_table = TradeMaint.hedgeGetHedgeTable(argt); hedge_tran = TradeMaint.hedgeGetHedge(hedge_table, 312); num_hedges = TradeMaint.hedgeGetNumHedges(hedge_table); item_list = Table.tableNew(); trade_ins = TradeMaint.hedgeGetTrade(argt); hedge_ins = hedge_tran.getInsFromTran(); trade_delta = TradeMaint.hedgeComputeTradeDelta(trade_ins); hedge_delta = TradeMaint.hedgeComputeHedgeDelta(hedge_ins); hedge_vols = TradeMaint.hedgeComputeHedgeVolumes(hedge_delta, trade_delta); TradeMaint.hedgeSetVolumesOnHedge(hedge_ins, 0, hedge_vols, 0); TradeMaint.hedgeApplyTradeParameters(trade_ins, hedge_ins, item_list); affected_index = TradeMaint.hedgeAdjustTradeDelta(trade_delta, hedge_delta, hedge_vols); affected_index.viewTable(); affected_index.destroy(); trade_delta.destroy(); hedge_delta.destroy(); hedge_vols.destroy(); item_list.destroy(); argt.destroy(); } }

### `hedgeGetTrade`

```java
public static Instrument hedgeGetTrade( Table argt) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- argt -

**Throws**
- OException

**AvsFunction:** HEDGE_GetTrade

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String filename, start_str, end_str, prod_str, bs_str, loc_str; int bs_id; Table argt, t; Transaction tran; Instrument ins_data; argt = context.getArgumentsTable(); filename = "hedge_script.log"; Util.errorInitLog(filename); start_str = "Starting Hedge_Power.mls"; end_str = "Leaving Hedge_Power.mls"; Util.errorWriteString(filename, start_str); ins_data = TradeMaint.hedgeGetTrade(argt); tran = Transaction.getTranFromIns(ins_data); t = TradeMaint.hedgeCreateHedgeTable(); TradeMaint.hedgeSetHedgeTable(argt, t); // Get the Product and Location prod_str = tran.getField(TRANF_FIELD.TRANF_PWR_PRODUCT.toInt(), 0, ""); bs_str = tran.getField(TRANF_FIELD.TRANF_BUY_SELL.toInt(), 0, ""); bs_id = Ref.getValue(SHM_USR_TABLES_ENUM.BUY_SELL_TABLE, bs_str); loc_str = tran.getField(TRANF_FIELD.TRANF_POR_LOCATION.toInt(), 0, ""); if (Str.equal(loc_str, "") == 1){ loc_str = tran.getField(TRANF_FIELD.TRANF_POD_LOCATION.toInt(), 0, ""); } } }

### `hedgeSetHedgeForTrade`

```java
public static void hedgeSetHedgeForTrade( Table argt, Transaction hedge_tran, int risk_type) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- argt -
- hedge_tran -
- risk_type -

**Throws**
- OException

**AvsFunction:** SCRIPT_HEDGE_SetHedgeForTrade

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String full_ins_type_str, ins_type_str, ext_pfolio_str; Transaction hedge_tran, tran = Util.NULL_TRAN; Instrument hedge_ins_data, ins_data = Util.NULL_INS_DATA; Table hedge_config = Util.NULL_TABLE, t = Util.NULL_TABLE; int ext_pfolio; full_ins_type_str = tran.getField(TRANF_FIELD.TRANF_INS_TYPE.toInt(), 0, ""); ins_type_str = Str.substr(full_ins_type_str, 0, 3); if (Str.equal(ins_type_str, "PO-") == 1){ hedge_tran = tran.copy(); hedge_ins_data = hedge_tran.getInsFromTran(); tran.flipBuySell(); ext_pfolio_str = hedge_config.getString("option_pfolio", 1); ext_pfolio = Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, ext_pfolio_str); hedge_ins_data.setInternalBunit(ins_data.getInternalBunit()); hedge_ins_data.setInternalLentity(ins_data.getInternalLentity()); hedge_ins_data.setInternalPortfolio(ins_data.getInternalPortfolio()); hedge_ins_data.setExternalBunit(ins_data.getInternalBunit()); hedge_ins_data.setExternalLentity(ins_data.getInternalLentity()); hedge_ins_data.setExternalPortfolio(ext_pfolio); hedge_tran.setField(TRANF_FIELD.TRANF_PREMIUM.toInt(), 0, "", "0.0"); TradeMaint.hedgeSetHedgeForTrade(t, hedge_tran, 2); } } }

### `hedgeSetHedgeForTrade`

```java
public static void hedgeSetHedgeForTrade( Table argt, Transaction hedge_tran, int risk_type, double fill_price) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- argt -
- hedge_tran -
- risk_type -
- fill_price -

**Throws**
- OException

**AvsFunction:** SCRIPT_HEDGE_SetHedgeForTrade

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String full_ins_type_str, ins_type_str, ext_pfolio_str; Transaction hedge_tran, tran = Util.NULL_TRAN; Instrument hedge_ins_data, ins_data = Util.NULL_INS_DATA; Table hedge_config = Util.NULL_TABLE, t = Util.NULL_TABLE; int ext_pfolio; full_ins_type_str = tran.getField(TRANF_FIELD.TRANF_INS_TYPE.toInt(), 0, ""); ins_type_str = Str.substr(full_ins_type_str, 0, 3); if (Str.equal(ins_type_str, "PO-") == 1){ hedge_tran = tran.copy(); hedge_ins_data = hedge_tran.getInsFromTran(); tran.flipBuySell(); ext_pfolio_str = hedge_config.getString("option_pfolio", 1); ext_pfolio = Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, ext_pfolio_str); hedge_ins_data.setInternalBunit(ins_data.getInternalBunit()); hedge_ins_data.setInternalLentity(ins_data.getInternalLentity()); hedge_ins_data.setInternalPortfolio(ins_data.getInternalPortfolio()); hedge_ins_data.setExternalBunit(ins_data.getInternalBunit()); hedge_ins_data.setExternalLentity(ins_data.getInternalLentity()); hedge_ins_data.setExternalPortfolio(ext_pfolio); hedge_tran.setField(TRANF_FIELD.TRANF_PREMIUM.toInt(), 0, "", "0.0"); TradeMaint.hedgeSetHedgeForTrade(t, hedge_tran, 2, 0.0); } } }

### `hedgeSetHedgeForTrade`

```java
public static void hedgeSetHedgeForTrade( Table argt, Transaction hedge_tran, int risk_type, double fill_price, Table index_list_jvsgiveupownership) throws OException
```

Adds a row to the hedge table and sets the cells with the input parameters. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- argt - Parameter table
- hedge_tran - A transaction pointer for a hedge transaction.
- risk_type - specifies the hedge type
- fill_price - sets the fill price default value to 0.0
- index_list_jvsgiveupownership - sets the default value of the index list to 0.

**Throws**
- OException

**AvsFunction:** SCRIPT_HEDGE_SetHedgeForTrade

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String full_ins_type_str, ins_type_str, ext_pfolio_str; Transaction hedge_tran, tran = Util.NULL_TRAN; Instrument hedge_ins_data, ins_data = Util.NULL_INS_DATA; Table hedge_config = Util.NULL_TABLE, t = Util.NULL_TABLE; int ext_pfolio; full_ins_type_str = tran.getField(TRANF_FIELD.TRANF_INS_TYPE.toInt(), 0, ""); ins_type_str = Str.substr(full_ins_type_str, 0, 3); if (Str.equal(ins_type_str, "PO-") == 1){ hedge_tran = tran.copy(); hedge_ins_data = hedge_tran.getInsFromTran(); tran.flipBuySell(); ext_pfolio_str = hedge_config.getString("option_pfolio", 1); ext_pfolio = Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, ext_pfolio_str); hedge_ins_data.setInternalBunit(ins_data.getInternalBunit()); hedge_ins_data.setInternalLentity(ins_data.getInternalLentity()); hedge_ins_data.setInternalPortfolio(ins_data.getInternalPortfolio()); hedge_ins_data.setExternalBunit(ins_data.getInternalBunit()); hedge_ins_data.setExternalLentity(ins_data.getInternalLentity()); hedge_ins_data.setExternalPortfolio(ext_pfolio); hedge_tran.setField(TRANF_FIELD.TRANF_PREMIUM.toInt(), 0, "", "0.0"); TradeMaint.hedgeSetHedgeForTrade(t, hedge_tran, 2, 0.0, Util.NULL_TABLE); } } }

### `hedgeCreateArgt`

```java
public static Table hedgeCreateArgt() throws OException
```

Creates a table structure with 2 columns trade_ins(COL_TYPE_ENUM.COL_PTR), and hedge_table, (COL_TYPE_ENUM.COL_TABLE). MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** HEDGE_CreateArgt

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table affected_index, hedge_table, trade_delta, hedge_delta, hedge_vols, item_list, argt; Instrument trade_ins, hedge_ins; Transaction hedge_tran; int num_hedges; argt = TradeMaint.hedgeCreateArgt(); hedge_table = TradeMaint.hedgeGetHedgeTable(argt); hedge_tran = TradeMaint.hedgeGetHedge(hedge_table, 312); num_hedges = TradeMaint.hedgeGetNumHedges(hedge_table); item_list = Table.tableNew(); trade_ins = TradeMaint.hedgeGetTrade(argt); hedge_ins = hedge_tran.getInsFromTran(); trade_delta = TradeMaint.hedgeComputeTradeDelta(trade_ins); hedge_delta = TradeMaint.hedgeComputeHedgeDelta(hedge_ins); hedge_vols = TradeMaint.hedgeComputeHedgeVolumes(hedge_delta, trade_delta); TradeMaint.hedgeSetVolumesOnHedge(hedge_ins, 0, hedge_vols, 0); TradeMaint.hedgeApplyTradeParameters(trade_ins, hedge_ins, item_list); affected_index = TradeMaint.hedgeAdjustTradeDelta(trade_delta, hedge_delta, hedge_vols); affected_index.viewTable(); affected_index.destroy(); trade_delta.destroy(); hedge_delta.destroy(); hedge_vols.destroy(); item_list.destroy(); argt.destroy(); } }

### `hedgeSetHedgeTable`

```java
public static void hedgeSetHedgeTable( Table argt, Table hedge_table_jvsgiveupownership) throws OException
```

Sets the row 1 cell under the hedge_table col in argt with given hedge table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- argt - Parameter table
- hedge_table_jvsgiveupownership - A pointer to a hedge table.

**Throws**
- OException

**AvsFunction:** SCRIPT_HEDGE_SetHedgeTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String filename, start_str, end_str, prod_str, bs_str, loc_str; Instrument ins_data; Table argt = Util.NULL_TABLE, t; Transaction tran; int bs_id; filename = "hedge_script.log"; Util.errorInitLog(filename); start_str = "Starting Hedge_Power.mls"; end_str = "Leaving Hedge_Power.mls"; Util.errorWriteString(filename, start_str); ins_data = TradeMaint.hedgeGetTrade(argt); tran = Transaction.getTranFromIns(ins_data); t = TradeMaint.hedgeCreateHedgeTable(); TradeMaint.hedgeSetHedgeTable(argt, t); // Get the Product and Location prod_str = tran.getField(TRANF_FIELD.TRANF_PWR_PRODUCT.toInt(), 0, ""); bs_str = tran.getField(TRANF_FIELD.TRANF_BUY_SELL.toInt(), 0, ""); bs_id = Ref.getValue(SHM_USR_TABLES_ENUM.BUY_SELL_TABLE, bs_str); loc_str = tran.getField(TRANF_FIELD.TRANF_POR_LOCATION.toInt(), 0, ""); if (Str.equal(loc_str, "") == 1){ loc_str = tran.getField(TRANF_FIELD.TRANF_POD_LOCATION.toInt(), 0, ""); } } }

### `hedgeCreateHedgeTable`

```java
public static Table hedgeCreateHedgeTable() throws OException
```

Creates a table structure with the following columns: active (COL_TYPE_ENUM.COL_INT), hedge_tran (COL_TYPE_ENUM.COL_TRAN), deal_num (COL_TYPE_ENUM.COL_INT), hedge_type(COL_TYPE_ENUM.COL_INT), risk_type (COL_TYPE_ENUM.COL_INT), fill_price (COL_TYPE_ENUM.COL_DOUBLE), index_list(COL_TYPE_ENUM.COL_TABLE), hedge_date (COL_TYPE_ENUM.COL_DATE_TIME), volume (COL_TYPE_ENUM.COL_DOUBLE), hedge_volume(COL_TYPE_ENUM.COL_DOUBLE), deal_source_id (COL_TYPE_ENUM.COL_INT), param_seq_num (COL_TYPE_ENUM.COL_INT), personnel_id(COL_TYPE_ENUM.COL_INT), row_creation (COL_TYPE_ENUM.COL_DATE_TIME) Also hides and formats them as needed and even sets callback functions for special columns. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** HEDGE_CreateHedgeTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String filename, start_str, end_str, prod_str, bs_str, loc_str; int bs_id; Table argt, t; Transaction tran; Instrument ins_data; argt = context.getArgumentsTable(); filename = "hedge_script.log"; Util.errorInitLog(filename); start_str = "Starting Hedge_Power.mls"; end_str = "Leaving Hedge_Power.mls"; Util.errorWriteString(filename, start_str); ins_data = TradeMaint.hedgeGetTrade(argt); tran = Transaction.getTranFromIns(ins_data); t = TradeMaint.hedgeCreateHedgeTable(); TradeMaint.hedgeSetHedgeTable(argt, t); // Get the Product and Location prod_str = tran.getField(TRANF_FIELD.TRANF_PWR_PRODUCT.toInt(), 0, ""); bs_str = tran.getField(TRANF_FIELD.TRANF_BUY_SELL.toInt(), 0, ""); bs_id = Ref.getValue(SHM_USR_TABLES_ENUM.BUY_SELL_TABLE, bs_str); loc_str = tran.getField(TRANF_FIELD.TRANF_POR_LOCATION.toInt(), 0, ""); if (Str.equal(loc_str, "") == 1){ loc_str = tran.getField(TRANF_FIELD.TRANF_POD_LOCATION.toInt(), 0, ""); } } }

### `hedgeSetVolumesOnHedge`

```java
public static void hedgeSetVolumesOnHedge( Instrument hedge_ins_data, int side, Table volumes, int method) throws OException
```

Sets the volumes for the hedging. Typically is called after running hedgeComputeHedgeVolumes . MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- hedge_ins_data - a handle of hedge instrument
- side - side number
- volumes - volumes table
- method - sets the method

**Throws**
- OException

**AvsFunction:** HEDGE_SetVolumesOnHedge

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table affected_index, hedge_table, trade_delta, hedge_delta, hedge_vols, item_list, argt; Instrument trade_ins, hedge_ins; Transaction hedge_tran; int num_hedges; argt = TradeMaint.hedgeCreateArgt(); hedge_table = TradeMaint.hedgeGetHedgeTable(argt); hedge_tran = TradeMaint.hedgeGetHedge(hedge_table, 312); num_hedges = TradeMaint.hedgeGetNumHedges(hedge_table); item_list = Table.tableNew(); trade_ins = TradeMaint.hedgeGetTrade(argt); hedge_ins = hedge_tran.getInsFromTran(); trade_delta = TradeMaint.hedgeComputeTradeDelta(trade_ins); hedge_delta = TradeMaint.hedgeComputeHedgeDelta(hedge_ins); hedge_vols = TradeMaint.hedgeComputeHedgeVolumes(hedge_delta, trade_delta); TradeMaint.hedgeSetVolumesOnHedge(hedge_ins, 0, hedge_vols, 0); TradeMaint.hedgeApplyTradeParameters(trade_ins, hedge_ins, item_list); affected_index = TradeMaint.hedgeAdjustTradeDelta(trade_delta, hedge_delta, hedge_vols); affected_index.viewTable(); affected_index.destroy(); trade_delta.destroy(); hedge_delta.destroy(); hedge_vols.destroy(); item_list.destroy(); argt.destroy(); } }

### `hedgeGetHedgeTable`

```java
public static Table hedgeGetHedgeTable( Table argt) throws OException
```

Returns the hedge table if one was available or else creates one in argt and returns it. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- argt - parameter table

**Throws**
- OException

**AvsFunction:** HEDGE_GetHedgeTable

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table affected_index, hedge_table, trade_delta, hedge_delta, hedge_vols, item_list, argt; Instrument trade_ins, hedge_ins; Transaction hedge_tran; int num_hedges; argt = TradeMaint.hedgeCreateArgt(); hedge_table = TradeMaint.hedgeGetHedgeTable(argt); hedge_tran = TradeMaint.hedgeGetHedge(hedge_table, 312); num_hedges = TradeMaint.hedgeGetNumHedges(hedge_table); item_list = Table.tableNew(); trade_ins = TradeMaint.hedgeGetTrade(argt); hedge_ins = hedge_tran.getInsFromTran(); trade_delta = TradeMaint.hedgeComputeTradeDelta(trade_ins); hedge_delta = TradeMaint.hedgeComputeHedgeDelta(hedge_ins); hedge_vols = TradeMaint.hedgeComputeHedgeVolumes(hedge_delta, trade_delta); TradeMaint.hedgeSetVolumesOnHedge(hedge_ins, 0, hedge_vols, 0); TradeMaint.hedgeApplyTradeParameters(trade_ins, hedge_ins, item_list); affected_index = TradeMaint.hedgeAdjustTradeDelta(trade_delta, hedge_delta, hedge_vols); affected_index.viewTable(); affected_index.destroy(); trade_delta.destroy(); hedge_delta.destroy(); hedge_vols.destroy(); item_list.destroy(); argt.destroy(); } }

### `hedgeGetNumHedges`

```java
public static int hedgeGetNumHedges( Table hedge_table) throws OException
```

Returns the number of rows in the hedge table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- hedge_table - A pointer to a hedge table.

**Throws**
- OException

**AvsFunction:** HEDGE_GetNumHedges

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table affected_index, hedge_table, trade_delta, hedge_delta, hedge_vols, item_list, argt; Instrument trade_ins, hedge_ins; Transaction hedge_tran; int num_hedges; argt = TradeMaint.hedgeCreateArgt(); hedge_table = TradeMaint.hedgeGetHedgeTable(argt); hedge_tran = TradeMaint.hedgeGetHedge(hedge_table, 312); num_hedges = TradeMaint.hedgeGetNumHedges(hedge_table); item_list = Table.tableNew(); trade_ins = TradeMaint.hedgeGetTrade(argt); hedge_ins = hedge_tran.getInsFromTran(); trade_delta = TradeMaint.hedgeComputeTradeDelta(trade_ins); hedge_delta = TradeMaint.hedgeComputeHedgeDelta(hedge_ins); hedge_vols = TradeMaint.hedgeComputeHedgeVolumes(hedge_delta, trade_delta); TradeMaint.hedgeSetVolumesOnHedge(hedge_ins, 0, hedge_vols, 0); TradeMaint.hedgeApplyTradeParameters(trade_ins, hedge_ins, item_list); affected_index = TradeMaint.hedgeAdjustTradeDelta(trade_delta, hedge_delta, hedge_vols); affected_index.viewTable(); affected_index.destroy(); trade_delta.destroy(); hedge_delta.destroy(); hedge_vols.destroy(); item_list.destroy(); argt.destroy(); } }

### `hedgeGetHedge`

```java
public static Transaction hedgeGetHedge( Table hedge_table, int hedge_number) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- hedge_table -
- hedge_number -

**Throws**
- OException

**AvsFunction:** HEDGE_GetHedge

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table affected_index, hedge_table, trade_delta, hedge_delta, hedge_vols, item_list, argt; Instrument trade_ins, hedge_ins; Transaction hedge_tran; int num_hedges; argt = TradeMaint.hedgeCreateArgt(); hedge_table = TradeMaint.hedgeGetHedgeTable(argt); hedge_tran = TradeMaint.hedgeGetHedge(hedge_table, 312); num_hedges = TradeMaint.hedgeGetNumHedges(hedge_table); item_list = Table.tableNew(); trade_ins = TradeMaint.hedgeGetTrade(argt); hedge_ins = hedge_tran.getInsFromTran(); trade_delta = TradeMaint.hedgeComputeTradeDelta(trade_ins); hedge_delta = TradeMaint.hedgeComputeHedgeDelta(hedge_ins); hedge_vols = TradeMaint.hedgeComputeHedgeVolumes(hedge_delta, trade_delta); TradeMaint.hedgeSetVolumesOnHedge(hedge_ins, 0, hedge_vols, 0); TradeMaint.hedgeApplyTradeParameters(trade_ins, hedge_ins, item_list); affected_index = TradeMaint.hedgeAdjustTradeDelta(trade_delta, hedge_delta, hedge_vols); affected_index.viewTable(); affected_index.destroy(); trade_delta.destroy(); hedge_delta.destroy(); hedge_vols.destroy(); item_list.destroy(); argt.destroy(); } }

### `hedgeUnLink`

```java
public static int hedgeUnLink( Transaction hedge_tran, Transaction tran) throws OException
```

Breaks the hedge-link between one or more deals and a hedge deal. Hedge links are made with the hedgeUpdateLink () api. GUI: Trade Manager -> Commodity Input -> Misc -> Hedge. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- hedge_tran - hedge transaction that is being linked/unlinked. Must be a VALIDATED tran.
- tran - transaction that hedge_tran is to hedge. If tran is NULL, or matches hedge_tran, this function only disassociates existing hedge link for hedge_tran. - i.e. unlink. Must be a VALIDATED tran if not null.

**Throws**
- OException

**AvsFunction:** HEDGE_UnLink

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction hedge1, tran1; int retval; hedge1 = Transaction.retrieve(23645); tran1 = Transaction.retrieve(23678); retval = TradeMaint.hedgeUpdateLink(hedge1, tran1, 1, 2); // link retval = TradeMaint.hedgeUnLink(hedge1, tran1); // unlink // see results of operation in the hedge_association table. hedge1.destroy(); tran1.destroy(); OConsole.oprint ("Done\n"); } }

### `hedgeUpdateLink`

```java
public static int hedgeUpdateLink( Transaction hedge_tran, Transaction tran) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- hedge_tran -
- tran -

**Throws**
- OException

**AvsFunction:** SCRIPT_HEDGE_UpdateLink

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, hedge_tran_num, retval; Transaction tran, hedge_tran; tran_num = 0; //<fill in with tran-num of transaction to be hedged> hedge_tran_num = 0; //<fill in with tran-num of hedge transaction> // In real code for Transaction.retrieve, test with Transaction.isNull // afterward to verify success tran = Transaction.retrieve(tran_num); hedge_tran = Transaction.retrieve(hedge_tran_num); retval = TradeMaint.hedgeUpdateLink(hedge_tran, tran); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint ("Hedged successfully\n"); retval = TradeMaint.hedgeUpdateLink(hedge_tran, hedge_tran); if (retval == 1){ OConsole.oprint ("Hedge-link broken successfully\n"); } } } }

### `hedgeUpdateLink`

```java
public static int hedgeUpdateLink( Transaction hedge_tran, Transaction tran, int side) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- hedge_tran -
- tran -
- side -

**Throws**
- OException

**AvsFunction:** SCRIPT_HEDGE_UpdateLink

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, hedge_tran_num, retval; Transaction tran, hedge_tran; tran_num = 0; //<fill in with tran-num of transaction to be hedged> hedge_tran_num = 0; //<fill in with tran-num of hedge transaction> // In real code for Transaction.retrieve, test with Transaction.isNull // afterward to verify success tran = Transaction.retrieve(tran_num); hedge_tran = Transaction.retrieve(hedge_tran_num); retval = TradeMaint.hedgeUpdateLink(hedge_tran, tran, 0); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint ("Hedged successfully\n"); retval = TradeMaint.hedgeUpdateLink(hedge_tran, hedge_tran, 0); if (retval == 1){ OConsole.oprint ("Hedge-link broken successfully\n"); } } } }

### `hedgeUpdateLink`

```java
public static int hedgeUpdateLink( Transaction hedge_tran, Transaction tran, int side, int seq) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- hedge_tran -
- tran -
- side -
- seq -

**Throws**
- OException

**AvsFunction:** SCRIPT_HEDGE_UpdateLink

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, hedge_tran_num, retval; Transaction tran, hedge_tran; tran_num = 0; //<fill in with tran-num of transaction to be hedged> hedge_tran_num = 0; //<fill in with tran-num of hedge transaction> // In real code for Transaction.retrieve, test with Transaction.isNull // afterward to verify success tran = Transaction.retrieve(tran_num); hedge_tran = Transaction.retrieve(hedge_tran_num); retval = TradeMaint.hedgeUpdateLink(hedge_tran, tran, 0, 0); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint ("Hedged successfully\n"); retval = TradeMaint.hedgeUpdateLink(hedge_tran, hedge_tran, 0, 0); if (retval == 1){ OConsole.oprint ("Hedge-link broken successfully\n"); } } } }

### `hedgeUpdateLink`

```java
public static int hedgeUpdateLink( Transaction hedge_tran, Transaction tran, int side, int seq, int hedge_type) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- hedge_tran -
- tran -
- side -
- seq -
- hedge_type -

**Throws**
- OException

**AvsFunction:** SCRIPT_HEDGE_UpdateLink

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, hedge_tran_num, retval; Transaction tran, hedge_tran; tran_num = 0; //<fill in with tran-num of transaction to be hedged> hedge_tran_num = 0; //<fill in with tran-num of hedge transaction> // In real code for Transaction.retrieve, test with Transaction.isNull // afterward to verify success tran = Transaction.retrieve(tran_num); hedge_tran = Transaction.retrieve(hedge_tran_num); retval = TradeMaint.hedgeUpdateLink(hedge_tran, tran, 0, 0, 0); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint ("Hedged successfully\n"); retval = TradeMaint.hedgeUpdateLink(hedge_tran, hedge_tran, 0, 0, 0); if (retval == 1){ OConsole.oprint ("Hedge-link broken successfully\n"); } } } }

### `hedgeUpdateLink`

```java
public static int hedgeUpdateLink( Transaction hedge_tran, Transaction tran, int side, int seq, int hedge_type, int risk_type) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- hedge_tran -
- tran -
- side -
- seq -
- hedge_type -
- risk_type -

**Throws**
- OException

**AvsFunction:** SCRIPT_HEDGE_UpdateLink

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, hedge_tran_num, retval; Transaction tran, hedge_tran; tran_num = 0; //<fill in with tran-num of transaction to be hedged> hedge_tran_num = 0; //<fill in with tran-num of hedge transaction> // In real code for Transaction.retrieve, test with Transaction.isNull // afterward to verify success tran = Transaction.retrieve(tran_num); hedge_tran = Transaction.retrieve(hedge_tran_num); retval = TradeMaint.hedgeUpdateLink(hedge_tran, tran, 0, 0, 0, 0); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint ("Hedged successfully\n"); retval = TradeMaint.hedgeUpdateLink(hedge_tran, hedge_tran, 0, 0, 0, 0); if (retval == 1){ OConsole.oprint ("Hedge-link broken successfully\n"); } } } }

### `hedgeUpdateLink`

```java
public static int hedgeUpdateLink( Transaction hedge_tran, Transaction tran, int side, int seq, int hedge_type, int risk_type, int hedge_date) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- hedge_tran -
- tran -
- side -
- seq -
- hedge_type -
- risk_type -
- hedge_date -

**Throws**
- OException

**AvsFunction:** SCRIPT_HEDGE_UpdateLink

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, hedge_tran_num, retval; Transaction tran, hedge_tran; tran_num = 0; //<fill in with tran-num of transaction to be hedged> hedge_tran_num = 0; //<fill in with tran-num of hedge transaction> // In real code for Transaction.retrieve, test with Transaction.isNull // afterward to verify success tran = Transaction.retrieve(tran_num); hedge_tran = Transaction.retrieve(hedge_tran_num); retval = TradeMaint.hedgeUpdateLink(hedge_tran, tran, 0, 0, 0, 0, 0); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint ("Hedged successfully\n"); retval = TradeMaint.hedgeUpdateLink(hedge_tran, hedge_tran, 0, 0, 0, 0, 0); if (retval == 1){ OConsole.oprint ("Hedge-link broken successfully\n"); } } } }

### `hedgeUpdateLink`

```java
public static int hedgeUpdateLink( Transaction hedge_tran, Transaction tran, int side, int seq, int hedge_type, int risk_type, int hedge_date, double fill_price) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- hedge_tran -
- tran -
- side -
- seq -
- hedge_type -
- risk_type -
- hedge_date -
- fill_price -

**Throws**
- OException

**AvsFunction:** SCRIPT_HEDGE_UpdateLink

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, hedge_tran_num, retval; Transaction tran, hedge_tran; tran_num = 0; //<fill in with tran-num of transaction to be hedged> hedge_tran_num = 0; //<fill in with tran-num of hedge transaction> // In real code for Transaction.retrieve, test with Transaction.isNull // afterward to verify success tran = Transaction.retrieve(tran_num); hedge_tran = Transaction.retrieve(hedge_tran_num); retval = TradeMaint.hedgeUpdateLink(hedge_tran, tran, 0, 0, 0, 0, 0.0); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint ("Hedged successfully\n"); retval = TradeMaint.hedgeUpdateLink(hedge_tran, hedge_tran, 0, 0, 0, 0, 0.0); if (retval == 1){ OConsole.oprint ("Hedge-link broken successfully\n"); } } } }

### `hedgeUpdateLink`

```java
public static int hedgeUpdateLink( Transaction hedge_tran, Transaction tran, int side, int seq, int hedge_type, int risk_type, int hedge_date, double fill_price, double volume) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- hedge_tran -
- tran -
- side -
- seq -
- hedge_type -
- risk_type -
- hedge_date -
- fill_price -
- volume -

**Throws**
- OException

**AvsFunction:** SCRIPT_HEDGE_UpdateLink

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, hedge_tran_num, retval; Transaction tran, hedge_tran; tran_num = 0; //<fill in with tran-num of transaction to be hedged> hedge_tran_num = 0; //<fill in with tran-num of hedge transaction> // In real code for Transaction.retrieve, test with Transaction.isNull // afterward to verify success tran = Transaction.retrieve(tran_num); hedge_tran = Transaction.retrieve(hedge_tran_num); retval = TradeMaint.hedgeUpdateLink(hedge_tran, tran, 0, 0, 0, 0, 0.0, 0.0); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint ("Hedged successfully\n"); retval = TradeMaint.hedgeUpdateLink(hedge_tran, hedge_tran, 0, 0, 0, 0, 0.0, 0.0); if (retval == 1){ OConsole.oprint ("Hedge-link broken successfully\n"); } } } }

### `hedgeUpdateLink`

```java
public static int hedgeUpdateLink( Transaction hedge_tran, Transaction tran, int side, int seq, int hedge_type, int risk_type, int hedge_date, double fill_price, double volume, double hedge_volume) throws OException
```

Make, Update or Break the hedge-link between a given deal and hedge deal. The association in the hedge_association table is created/deleted. Note: even when updating an existing link, the link is deleted and re-created, so all data supplied must be as desired (side, seq, hedge_type, etc.). The scenarios supported by this function are: A) link -- hedge_tran is not currently hedging any tran -- function creates new link: hedge_tran will hedge tran B) relink -- hedge_tran is already hedging a tran -- function will replace current tran with given tran; hedge_tran will no longer hedge its current tran, hedge_tran will now hedge given tran; -- tran can be same as current tran; do this when you wish to update fields attached to link (e.g. fill_price, volume, etc.). C) unlink -- given tran is null; hedge_tran currently hedging a tran -- function will delete association linking hedge_tran; hedge_tran will no longer be hedging any tran To unlink a single tran from a hedge_tran, instead of all trans, use the hedgeUnLink () api. Prerequisites: All transactions involved must be VALIDATED. Context: NONE. Suggested use is in an operations services post-processing script. Security: User requires update privileges for hedge_association table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- hedge_tran - hedge transaction that is being linked/unlinked. Must be a VALIDATED tran.
- tran - transaction that hedge_tran is to hedge. If tran is NULL, or matches hedge_tran, this function only disassociates existing hedge link for hedge_tran. - i.e. unlink. Must be a VALIDATED tran if not null.
- side - indicates which side of tran is being hedged. (zero-based).
- seq - Additional sequence number that applies to tran being hedged. E.g. if hedge is for trigger, seq is trigger num. Specify as 0 if not applicable.
- hedge_type - hedge type to employ when creating hedge link. Specify as 0 or any valid HEDGE_ constant.
- risk_type - risk type to employ when creating hedge link. Specify as 0, or a valid RISK_ constant.
- hedge_date - date to employ when creating hedge link. Specify as 0 if not applicable.
- fill_price - fill price to employ when creating hedge link. Specify as 0.0 if not applicable.
- volume - volume to employ when creating hedge link. Specify as 0.0 if not applicable.
- hedge_volume - hedge volume to employ when creating hedge link. Specify as 0.0 if not applicable.

**Throws**
- OException

**AvsFunction:** SCRIPT_HEDGE_UpdateLink

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, hedge_tran_num, retval; Transaction tran, hedge_tran; tran_num = 0; //<fill in with tran-num of transaction to be hedged> hedge_tran_num = 0; //<fill in with tran-num of hedge transaction> // In real code for Transaction.retrieve, test with Transaction.isNull // afterward to verify success tran = Transaction.retrieve(tran_num); hedge_tran = Transaction.retrieve(hedge_tran_num); retval = TradeMaint.hedgeUpdateLink(hedge_tran, tran, 0, 0, 0, 0, 0.0, 0.0, 0.0); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint ("Hedged successfully\n"); retval = TradeMaint.hedgeUpdateLink(hedge_tran, hedge_tran, 0, 0, 0, 0, 0.0, 0.0, 0.0); if (retval == 1){ OConsole.oprint ("Hedge-link broken successfully\n"); } } } }

### `eodGenerateInventory`

```java
@Deprecated public static int eodGenerateInventory(int bunit) throws OException
```

Deprecated.

**Parameters**
- bunit - The party id of the internal business for which inventory is to be generated.

**Throws**
- OException

**AvsFunction:** EOD_Generate_Inventory

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int bunit; String business_unit_string; Table argt, bunit_table = Util.NULL_TABLE, distinct_bunit_table = Util.NULL_TABLE; argt = context.getArgumentsTable(); //This excerpt is from STD_EOD_Generate_Inventory.mls. for (int x = 1; x <= argt.getNumRows(); x++){ bunit = argt.getInt(1, x); if (TradeMaint.eodGenerateInventory(bunit) <= 0){ business_unit_string = Table.formatRefInt(bunit, SHM_USR_TABLES_ENUM.PARTY_TABLE); OConsole.oprint("\nERROR---->EOD Generate Invetory fails on Business Unit: "); OConsole.oprint(business_unit_string); Util.exitFail(); } } bunit_table.destroy(); distinct_bunit_table.destroy(); OConsole.oprint ("\n-->Completed EOD Generate Inventory"); Util.exitSucceed(); } }

### `eodGenerateInventory`

```java
@Deprecated public static int eodGenerateInventory(int bunit, int calendar_flag) throws OException
```

Deprecated.

**Parameters**
- bunit - The party id of the internal business for which inventory is to be generated.
- calendar_flag - is a TRUE or FALSE indicator to say whether to run to next business day or next calendar day. (The default is False).

**Throws**
- OException

**AvsFunction:** EOD_Generate_Inventory_Calendar

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int bunit; String business_unit_string; Table argt, bunit_table = Util.NULL_TABLE, distinct_bunit_table = Util.NULL_TABLE; argt = context.getArgumentsTable(); //This excerpt is from STD_EOD_Generate_Inventory.mls. for (int x = 1; x <= argt.getNumRows(); x++){ bunit = argt.getInt(1, x); if (TradeMaint.eodGenerateInventory(bunit, 1) <= 0){ business_unit_string = Table.formatRefInt(bunit, SHM_USR_TABLES_ENUM.PARTY_TABLE); OConsole.oprint("\nERROR---->EOD Generate Invetory fails on Business Unit: "); OConsole.oprint(business_unit_string); Util.exitFail(); } } bunit_table.destroy(); distinct_bunit_table.destroy(); OConsole.oprint ("\n-->Completed EOD Generate Inventory"); Util.exitSucceed(); } }

### `eodPositionProcessing`

```java
@Deprecated public static int eodPositionProcessing(int bunit, Table table) throws OException
```

Deprecated.

**Parameters**
- bunit - the internal business unit id
- table - the table variable

**Throws**
- OException

**AvsFunction:** EOD_Position_Processing

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int y, bunit, work_completed; String bunit_name, table_title, report_title, file_name; Table t, argt; argt = context.getArgumentsTable(); OConsole.oprint("\n-->Begin EOD Position Processing"); work_completed = 1; argt.setColFormatAsRef(1, SHM_USR_TABLES_ENUM.PARTY_TABLE); argt.formatSetWidth("bunit", 20); argt.setColTitle("bunit", "Business Unit"); argt.printTable(); for (int x = 1; x <= argt.getNumRows(); x++){ bunit = argt.getInt(1, x); t = Table.tableNew(); if (TradeMaint.eodPositionProcessing(bunit, t) <= 0){ Util.exitFail(); } // Note: t is a table of Delivery Events that have not been completely processed // Events are flagged as exceptions if they have an invalid ending account (Settlement Account) // 1) internal_conf_status or external_conf_status are not "Known" // 2) Valid Settlement Instructions have not been assigned to the corresponding Transaction bunit_name = Table.formatRefInt(bunit, SHM_USR_TABLES_ENUM.PARTY_TABLE); table_title = "Delivery Events Pending"; report_title = "Delivery Events Exception Report for " + bunit_name; file_name = "Delivery Events Exception Report for " + bunit_name + ".exc"; // If we don't care about certain Settlements updating Nostro Accounts remove them // from the exception report y = t.getNumRows(); for (int z = y; z >= 1; z--){ if (t.getInt("event_type", z) == EVENT_TYPE_ENUM.EVENT_TYPE_CRUDE_DELIVERY.toInt()){ t.delRow(z); } if (t.getInt("event_type", z) == EVENT_TYPE_ENUM.EVENT_TYPE_NATGAS_DELIVERY.toInt()){ t.delRow(z); } if (t.getInt("event_type", z) == EVENT_TYPE_ENUM.EVENT_TYPE_OIL_DELIVERY.toInt()){ t.delRow(z); } if (t.getInt("event_type", z) == EVENT_TYPE_ENUM.EVENT_TYPE_FUEL_DELIVERY.toInt()){ t.delRow(z); } if (t.getInt("event_type", z) == EVENT_TYPE_ENUM.EVENT_TYPE_ELECTRICITY_DELIVERY.toInt()){ t.delRow(z); } } } } }

### `eodMatureTrades`

```java
@Deprecated public static int eodMatureTrades(int bunit) throws OException
```

Deprecated.

**Parameters**
- bunit -

**Throws**
- OException

**AvsFunction:** EOD_Mature_Trades

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_string, business_unit_string; int mature_up_to_this_date = 0; Table argt; argt = context.getArgumentsTable(); //The following example is an excerpt from STD_EOD_Mature_Trades.mls. // ************************* SET mature_up_to_this_date ************************************* date_string = OCalendar.formatDateInt(mature_up_to_this_date, DATE_FORMAT.DATE_FORMAT_DMLY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US) + "\n"; OConsole.oprint ("Maturing all trades closing up to and including " + date_string); for (int bunit_loop = 1; bunit_loop <= argt.getNumRows(); bunit_loop++){ if (TradeMaint.eodMatureTrades(argt.getInt(1, bunit_loop)) <= 0){ business_unit_string = Table.formatRefInt(bunit_loop, SHM_USR_TABLES_ENUM.PARTY_TABLE); OConsole.oprint("\nERROR---->EOD Mature Trades fails on Business Unit: "); OConsole.oprint(business_unit_string); Util.exitFail(); } } } }

### `eodMatureTrades`

```java
@Deprecated public static int eodMatureTrades(int bunit, int crntd) throws OException
```

Deprecated.

**Parameters**
- bunit - The party id of the internal business unit for which deals are to be matured.
- crntd - (optional, default=0) The Julian date used to determine if a deal should be matured. Deals having a close event on or before this date will be matured. The date specified cannot be greater than the current system date. If omitted, the user's Current Date will be used.

**Throws**
- OException

**AvsFunction:** EOD_Mature_Trades

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_string, business_unit_string; int mature_up_to_this_date = 0; Table argt; argt = context.getArgumentsTable(); //The following example is an excerpt from STD_EOD_Mature_Trades.mls. // ************************* SET mature_up_to_this_date ************************************* date_string = OCalendar.formatDateInt(mature_up_to_this_date, DATE_FORMAT.DATE_FORMAT_DMLY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US) + "\n"; OConsole.oprint ("Maturing all trades closing up to and including " + date_string); for (int bunit_loop = 1; bunit_loop <= argt.getNumRows(); bunit_loop++){ if (TradeMaint.eodMatureTrades(argt.getInt(1, bunit_loop), mature_up_to_this_date) <= 0){ business_unit_string = Table.formatRefInt(bunit_loop, SHM_USR_TABLES_ENUM.PARTY_TABLE); OConsole.oprint("\nERROR---->EOD Mature Trades fails on Business Unit: "); OConsole.oprint(business_unit_string); Util.exitFail(); } } } }

### `eodMatureMasterIns`

```java
@Deprecated public static int eodMatureMasterIns() throws OException
```

Deprecated.

**Throws**
- OException

**AvsFunction:** EOD_Mature_Master_Ins

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = TradeMaint.eodMatureMasterIns(); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "TradeMaint.eodMatureMasterIns() failed")); } } }

### `eodMatureMasterIns`

```java
@Deprecated public static int eodMatureMasterIns(int crntd) throws OException
```

Deprecated.

**Parameters**
- crntd -

**Throws**
- OException

**AvsFunction:** EOD_Mature_Master_Ins

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = TradeMaint.eodMatureMasterIns(36144); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "TradeMaint.eodMatureMasterIns() failed")); } } }

### `eodMatureTradesByPortfolio`

```java
@Deprecated public static int eodMatureTradesByPortfolio(int pfolio) throws OException
```

Deprecated.

**Parameters**
- pfolio - The id of the portfolio for which deals are to be matured.

**Throws**
- OException

**AvsFunction:** EOD_Mature_Trades_By_Portfolio

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = TradeMaint.eodMatureTradesByPortfolio(20002); OConsole.oprint (retval); } }

### `eodFXMarkToMarket`

```java
@Deprecated public static int eodFXMarkToMarket() throws OException
```

Deprecated.

**Throws**
- OException

**AvsFunction:** EOD_FX_MarkToMarket

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (TradeMaint.eodFXMarkToMarket() < 0){ OConsole.oprint("\nERROR----> TradeMaint.eodFXMarkToMarket Failed <----\n"); Util.exitFail(); } OConsole.oprint ("\n-->Completed EOD FX MarkToMarket"); Util.exitSucceed(); } }

### `eodUpdateBarInventory`

```java
@Deprecated public static int eodUpdateBarInventory() throws OException
```

Deprecated.

**Throws**
- OException

**AvsFunction:** EOD_Update_Bar_Inventory

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //File Name: STD_EOD_Update_Bar_Inventory.mls // //Report Description: EOD script to make bars available if they are to //be delivered tommorrow OConsole.oprint("\nRUNNING OUTBOUND SCRIPT: STD EOD Update Bar Inventory\n\n"); if (TradeMaint.eodUpdateBarInventory() <= 0){ Util.exitFail(); } OConsole.oprint ("Completed STD EOD Update Bar Inventory\n"); Util.exitSucceed(); } }

### `eodUpdateBarInventory`

```java
@Deprecated public static int eodUpdateBarInventory(int calendar_flag) throws OException
```

Deprecated.

**Parameters**
- calendar_flag - specifies when to update the bar inventory.

**Throws**
- OException

**AvsFunction:** EOD_Update_Bar_Inventory_Calendar

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //File Name: STD_EOD_Update_Bar_Inventory.mls // //Report Description: EOD script to make bars available if they are to //be delivered tommorrow OConsole.oprint("\nRUNNING OUTBOUND SCRIPT: STD EOD Update Bar Inventory\n\n"); if (TradeMaint.eodUpdateBarInventory(1) <= 0){ Util.exitFail(); } OConsole.oprint ("Completed STD EOD Update Bar Inventory\n"); Util.exitSucceed(); } }

### `eodGetRollTranTable`

```java
@Deprecated public static Table eodGetRollTranTable(int date, int tran_num, double price, double position) throws OException
```

Deprecated.

**Parameters**
- date - Today's date.
- tran_num - Tran num of trade that is expiring.
- price - Price to set on each trade, if it is 0 or below 0, the MID price is pulled from the market curve for the expiration date of this new trade.
- position - Position to set on each trade.

**Throws**
- OException

**AvsFunction:** EOD_Get_Roll_Tran_Table

### `eodComFutGetRollEvents`

```java
@Deprecated public static Table eodComFutGetRollEvents(int date) throws OException
```

Deprecated.

**Parameters**
- date - Today's date, will do all dates up to and including date.

**Throws**
- OException

**AvsFunction:** EOD_ComFut_Get_Roll_Events

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int roll_up_to_this_date; Table event_table = Util.NULL_TABLE; roll_up_to_this_date = OCalendar.today(); // puts events that match criteria of comfut trades that must be rolled at // expiration_date of today into event_table if (event_table == TradeMaint.eodComFutGetRollEvents(roll_up_to_this_date)){ // Do something with the event_table data } } }

### `eodSetRollTranSourcesTable`

```java
@Deprecated public static int eodSetRollTranSourcesTable( Table trade_table, Table sources_table) throws OException
```

Deprecated.

**Parameters**
- trade_table -
- sources_table -

**Throws**
- OException

**AvsFunction:** EOD_SetRollTranSourcesTable

**Example:** Deprecated function see description for details

### `eodComFutProcessRollTranTable`

```java
@Deprecated public static int eodComFutProcessRollTranTable(int event_num, int parent_tran_num, int parent_ins_num, Table tran_array_table) throws OException
```

Deprecated.

**Parameters**
- event_num - Event num of trade that was being rolled.
- parent_tran_num - Original trade tran num.
- parent_ins_num - Original trade ins num.
- tran_array_table - Trades that were generated by calling EndOfday.getRollTranTable and are ready to be booked.

**Throws**
- OException

**AvsFunction:** EOD_ComFut_Process_Roll_Tran_Table_Deprecated

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tran_num_table = Util.NULL_TABLE, trade_table = Util.NULL_TABLE; int retval, avg_price = 0, event_num = 0, tran_num = 0, ins_num = 0; //The following example is an excerpt from STD_EOD_ComFut_Roll_Trades. if (tran_num_table != Util.NULL_TABLE){ retval = TradeMaint.eodComFutProcessMultiEventRollTranTable(tran_num_table, ins_num, trade_table); if ((retval > 0) && (avg_price > 0)){ TradeMaint.tableCloseOutTrade(tran_num_table, 1, 0); } else { retval = TradeMaint.eodComFutProcessRollTranTable(event_num, tran_num, ins_num, trade_table); } } } }

### `eodComFutProcessMultiEventRollTranTable`

```java
@Deprecated public static int eodComFutProcessMultiEventRollTranTable( Table tran_event_table, int parent_ins_num, Table tran_table) throws OException
```

Deprecated.

**Parameters**
- tran_event_table - Expiring events table
- parent_ins_num - parent instrument number
- tran_table - Rollover trans table.

**Throws**
- OException

**AvsFunction:** EOD_ComFutProcessMultiEventRollTranTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table trade_table, tran_num_table = Util.NULL_TABLE; int row, numrows, retval, num_trade_rows, toolset, tran_num = 0, roll_up_to_this_date = 0, price = 0, position = 0, event_num = 0, ins_num = 0; String ticker, reference; Transaction tran; // builds a table of trades that will be booked as a result of the // original trade expiring (ins_numbers are pulled off of ins_settle_rollover table) if (tran_num_table != Util.NULL_TABLE){ tran_num = tran_num_table.getInt("tran_num", 1); } trade_table = TradeMaint.eodGetRollTranTable(roll_up_to_this_date, tran_num, price, position); // IF YOU WANT TO CHANGE ANYTHING ON THE TRADES BEING BOOKED, YOU SHOULD DO IT // NOW - transactions are in column 1 on each row if (trade_table != Util.NULL_TABLE){ num_trade_rows = trade_table.getNumRows(); for (int i = 1; i <= num_trade_rows; i++){ // I am changing reference field on generated trades to be holding // ticker appended by '-Roll' for ComFuts and reference appended by - Roll for Comphys tran = trade_table.getTran(1, i); toolset = tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt(), 0, ""); if (toolset == TOOLSET_ENUM.COM_FUT_TOOLSET.toInt()){ ticker = tran.getField(TRANF_FIELD.TRANF_TICKER.toInt(), 0, ""); reference = ticker + "-Roll"; tran.setField(TRANF_FIELD.TRANF_REFERENCE.toInt(), 0, "", reference); } } // process trades in trade table and reset the original event internal_conf_status // to known. All new trades are created with open event as an FUTURES_DELIVERY_OPEN event if (tran_num_table != Util.NULL_TABLE){ retval = TradeMaint.eodComFutProcessMultiEventRollTranTable(tran_num_table, ins_num, trade_table); } else { retval = TradeMaint.eodComFutProcessRollTranTable(event_num, tran_num, ins_num, trade_table); if (retval <= 0){ OConsole.oprint ("\n-->EOD Generate ComFut Roll Failed Processing for tran: " + tran_num); } trade_table.destroy(); } } } }

### `eodUpdateCorporateActions`

```java
@Deprecated public static int eodUpdateCorporateActions() throws OException
```

Deprecated.

**Throws**
- OException

**AvsFunction:** EOD_Update_Corporate_Actions

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStarting STD_EOD_Generate_Inventory\n\n"); //Compare current date to the record date. if (TradeMaint.eodUpdateCorporateActions() <= 0){ Util.exitFail(); } OConsole.oprint ("Completed STD_EOD_Generate_Inventory \n"); Util.exitSucceed(); } }

### `eodUpdateCorporateActions`

```java
@Deprecated public static int eodUpdateCorporateActions(int processing_option) throws OException
```

Deprecated.

**Parameters**
- processing_option -

**Throws**
- OException

**AvsFunction:** EOD_Update_Corporate_Actions

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStarting STD_EOD_Generate_Inventory\n\n"); //Compare current date to day before ex-date. if (TradeMaint.eodUpdateCorporateActions(1) <= 0){ Util.exitFail(); } OConsole.oprint ("Completed STD_EOD_Generate_Inventory \n"); Util.exitSucceed(); } }

### `eodUpdateCorporateActions`

```java
@Deprecated public static int eodUpdateCorporateActions(int processing_option, int processing_date) throws OException
```

Deprecated.

**Parameters**
- processing_option - This determines which date to use when deciding if a corporate action should be processed. 0, use the record date (this is current functionality) 1, use 1 good business day before the ex-date The default is 0, leaving existing functionality intact. Anything other then a 0 or 1 will be processed using the default, record date.
- processing_date - This overrides using the current date for comparison Use processing date to compare to the date in 1). The default processing date is "current date", leaving existing functionality intact

**Throws**
- OException

**AvsFunction:** EOD_Update_Corporate_Actions

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int julian_date; OConsole.oprint("\nStarting STD_EOD_Generate_Inventory\n\n"); julian_date = OCalendar.convertYYYYMMDDToJd("20070115"); //Compare julian_date to day before ex-date. if (TradeMaint.eodUpdateCorporateActions(1, julian_date) <= 0){ Util.exitFail(); } OConsole.oprint ("Completed STD_EOD_Generate_Inventory \n"); Util.exitSucceed(); } }

### `tableCloseOutTransFIFOByPfolioIns`

```java
@Deprecated public static int tableCloseOutTransFIFOByPfolioIns(int pfolio, int ins_num) throws OException
```

Deprecated.

**Parameters**
- pfolio - The portfolio id
- ins_num - The instrument Number

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutTransFIFOByPfolioIns

**Example:** *** DEPRECATED *** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ins_num, pfolio, retval; String strBunit; strBunit = "Chase Co."; pfolio = Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, strBunit); //Closeout all in the portfolio with the shared ins num ins_num = 12345; retval = TradeMaint.tableCloseOutTransFIFOByPfolioIns(pfolio, ins_num); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nClosed out trades successfully"); } else { OConsole.oprint("\nUnable to closeout trades"); } } }

### `tableCloseOutTransLIFOByPfolioIns`

```java
@Deprecated public static int tableCloseOutTransLIFOByPfolioIns(int pfolio, int ins_num) throws OException
```

Deprecated.

**Parameters**
- pfolio - Portfolio id
- ins_num - Instrument Number

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutTransLIFOByPfolioIns

**Example:** *** DEPRECATED *** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ins_num, pfolio, retval; String strBunit; strBunit = "Chase Co."; pfolio = Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, strBunit); //Closeout all in the portfolio with the shared ins num ins_num = 12345; retval = TradeMaint.tableCloseOutTransLIFOByPfolioIns(pfolio, ins_num); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nClosed out trades successfully"); } else { OConsole.oprint("\nUnable to closeout trades"); } } }

### `tableCloseOutTransFIFOByQid`

```java
@Deprecated public static int tableCloseOutTransFIFOByQid(int qid) throws OException
```

Deprecated.

**Parameters**
- qid - the query id

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutTransFIFOByQid

**Example:** *** DEPRECATED *** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int FIFO, LIFO, qid, retval; String afs_filename, err_str, sFileName, error_log_file; Table afs_table, argt = Util.NULL_TABLE; //set the flag to 1 to choose FIFO or LIFO methodology to closeout trades FIFO = 1; LIFO = 0; afs_filename = "FIFO_Closeout"; sFileName = "STD_Adhoc_FIFO"; error_log_file = Util.errorInitScriptErrorLog(sFileName); OConsole.oprint("\nSTD Adhoc FIFO Started"); qid = argt.getInt("QueryId", 1); if (qid <= 0){ OConsole.oprint("\nInvalid QueryId....Unable to Proceed"); Util.exitFail(); } afs_table = Table.tableNew(); afs_table.addCol("date", COL_TYPE_ENUM.COL_INT); if (Afs.retrieveTable(afs_table, afs_filename) == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed"); afs_table.destroy(); Util.exitFail(); } if (afs_table.getNumRows() > 0){ OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed"); afs_table.destroy(); Util.exitFail(); } afs_table.addRow(); afs_table.setInt(1, 1, OCalendar.today()); if (Afs.saveTable(afs_table, afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nCouldn't Save Lock File to DB"); afs_table.destroy(); Util.exitFail(); } // Match off deals based on the queried deals selected in the browser if (FIFO == 1){ OConsole.oprint("\nUsing FIFO method"); retval = TradeMaint.tableCloseOutTransFIFOByQid(qid); } else { OConsole.oprint("\nUsing LIFO method"); retval = TradeMaint.tableCloseOutTransLIFOByQid(qid); } afs_table.destroy(); if (Afs.deleteTable(afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = "Match-Off complete, Could NOT remove AFS Lock Table " + afs_filename; OConsole.oprint("\n"+err_str); Util.exitFail(); } if (retval != 1){ OConsole.oprint("\nFailed to Close Out"); Util.exitFail(); } OConsole.oprint("\nSTD Adhoc FIFO Ended"); Util.exitSucceed(); } }

### `tableCloseOutTransLIFOByQid`

```java
@Deprecated public static int tableCloseOutTransLIFOByQid(int qid) throws OException
```

Deprecated.

**Parameters**
- qid - the query id

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutTransLIFOByQid

**Example:** *** DEPRECATED *** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int FIFO, LIFO, qid, retval; String afs_filename, err_str, sFileName, error_log_file; Table afs_table, argt = Util.NULL_TABLE; //set the flag to 1 to choose FIFO or LIFO methodology to closeout trades FIFO = 1; LIFO = 0; afs_filename = "FIFO_Closeout"; sFileName = "STD_Adhoc_FIFO"; error_log_file = Util.errorInitScriptErrorLog(sFileName); OConsole.oprint("\nSTD Adhoc FIFO Started"); qid = argt.getInt("QueryId", 1); if (qid <= 0){ OConsole.oprint("\nInvalid QueryId....Unable to Proceed"); Util.exitFail(); } afs_table = Table.tableNew(); afs_table.addCol("date", COL_TYPE_ENUM.COL_INT); if (Afs.retrieveTable(afs_table, afs_filename) == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed"); afs_table.destroy(); Util.exitFail(); } if (afs_table.getNumRows() > 0){ OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed"); afs_table.destroy(); Util.exitFail(); } afs_table.addRow(); afs_table.setInt(1, 1, OCalendar.today()); if (Afs.saveTable(afs_table, afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nCouldn't Save Lock File to DB"); afs_table.destroy(); Util.exitFail(); } // Match off deals based on the queried deals selected in the browser if (FIFO == 1){ OConsole.oprint("\nUsing FIFO method"); retval = TradeMaint.tableCloseOutTransFIFOByQid(qid); } else { OConsole.oprint("\nUsing LIFO method"); retval = TradeMaint.tableCloseOutTransLIFOByQid(qid); } afs_table.destroy(); if (Afs.deleteTable(afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = "Match-Off complete, Could NOT remove AFS Lock Table " + afs_filename; OConsole.oprint("\n"+err_str); Util.exitFail(); } if (retval != 1){ OConsole.oprint("\nFailed to Close Out"); Util.exitFail(); } OConsole.oprint("\nSTD Adhoc FIFO Ended"); Util.exitSucceed(); } }

### `tableCloseOutTransLIFOByPfolios`

```java
@Deprecated public static int tableCloseOutTransLIFOByPfolios( Table pfolio_list) throws OException
```

Deprecated.

**Parameters**
- pfolio_list - A Table containing a list of portfolio id's.

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutTransLIFOByPfolios

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String strPfolio = "Jim's Bonds"; Table tblPfolios; int pfolio, retval; tblPfolios = Table.tableNew(); tblPfolios.addCol("pfolio_id", COL_TYPE_ENUM.COL_INT); tblPfolios.addRow(); strPfolio = "Jim's Bonds"; pfolio = Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, strPfolio); tblPfolios.setInt(1, 1, pfolio); //Closeout all the portfolio in table retval = TradeMaint.tableCloseOutTransLIFOByPfolios(tblPfolios); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nClosed out trades successfully"); } else { OConsole.oprint("\nUnable to closeout trades"); } } }

### `tableCloseOutTransFIFOByPfolios`

```java
@Deprecated public static int tableCloseOutTransFIFOByPfolios( Table pfolio_list) throws OException
```

Deprecated.

**Parameters**
- pfolio_list - A one-column table containing a list of portfolio id's.

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutTransFIFOByPfolios

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String strPfolio = "Jim's Bonds"; Table tblPfolios; int pfolio, retval; tblPfolios = Table.tableNew(); tblPfolios.addCol("pfolio_id", COL_TYPE_ENUM.COL_INT); tblPfolios.addRow(); strPfolio = "Jim's Bonds"; pfolio = Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, strPfolio); tblPfolios.setInt(1, 1, pfolio); //Closeout all the portfolio in table retval = TradeMaint.tableCloseOutTransFIFOByPfolios(tblPfolios); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nClosed out trades successfully"); } else { OConsole.oprint("\nUnable to closeout trades"); } } }

### `tableCloseOutAllTransFIFO`

```java
@Deprecated public static int tableCloseOutAllTransFIFO(int bunit) throws OException
```

Deprecated.

**Parameters**
- bunit - Internal Business Unit id..

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutAllTransFIFO

**Example:** *** DEPRECATED *** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String strBunit; int bunit, retval; strBunit = "Chase Co."; bunit = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, strBunit); //Closeout all trades with for this business unit(FIFO) retval = TradeMaint.tableCloseOutAllTransFIFO(bunit); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nClosed out trades successfully"); } else { OConsole.oprint("\nUnable to closeout trades"); } } }

### `tableCloseOutAllTransLIFO`

```java
@Deprecated public static int tableCloseOutAllTransLIFO(int bunit) throws OException
```

Deprecated.

**Parameters**
- bunit - Internal Business Unit id..

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutAllTransLIFO

**Example:** *** DEPRECATED *** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String strBunit; int bunit, retval; strBunit = "Chase Co."; bunit = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, strBunit); //Closeout all trades with for this business unit(LIFO) retval = TradeMaint.tableCloseOutAllTransLIFO(bunit); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nClosed out trades successfully"); } else { OConsole.oprint("\nUnable to closeout trades"); } } }

### `tableCloseOutTransFIFOByQidDateRange`

```java
@Deprecated public static int tableCloseOutTransFIFOByQidDateRange(int qid, int start_date, int end_date) throws OException
```

Deprecated.

**Parameters**
- qid - the query id
- start_date - a Julian date
- end_date - a Julian date

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutTransFIFOByQidDateRange

**Example:** *** DEPRECATED *** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int FIFO, LIFO, start, end, qid, retval; String afs_filename, err_str, sFileName, error_log_file; Table afs_table, argt = Util.NULL_TABLE; //set the flag to 1 to choose FIFO or LIFO methodology to closeout trades FIFO = 1; LIFO = 0; start = OCalendar.getSOM(OCalendar.today()); end = OCalendar.getEOM(OCalendar.today()); sFileName = "STD_Adhoc_FIFO"; error_log_file = Util.errorInitScriptErrorLog(sFileName); OConsole.oprint("\nSTD Adhoc FIFO Started"); qid = argt.getInt("QueryId", 1); if (qid <= 0){ OConsole.oprint("\nInvalid QueryId....Unable to Proceed"); Util.exitFail(); } afs_table = Table.tableNew(); afs_filename = "FIFO_Closeout"; afs_table.addCol("date", COL_TYPE_ENUM.COL_INT); if (Afs.retrieveTable(afs_table, afs_filename) == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed"); afs_table.destroy(); Util.exitFail(); } if (afs_table.getNumRows() > 0){ OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed"); afs_table.destroy(); Util.exitFail(); } afs_table.addRow(); afs_table.setInt(1, 1, OCalendar.today()); if (Afs.saveTable(afs_table, afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nCouldn't Save Lock File to DB"); afs_table.destroy(); Util.exitFail(); } // Match off deals based on the queried deals selected in the browser if (FIFO == 1){ OConsole.oprint("\nUsing FIFO method"); retval = TradeMaint.tableCloseOutTransFIFOByQidDateRange(qid, start, end); } else { OConsole.oprint("\nUsing LIFO method"); retval = TradeMaint.tableCloseOutTransLIFOByQidDateRange(qid, start, end); } afs_table.destroy(); if (Afs.deleteTable(afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = "Match-Off complete, Could NOT remove AFS Lock Table " + afs_filename; OConsole.oprint("\n"+err_str); Util.exitFail(); } if (retval != 1){ OConsole.oprint("\nFailed to Close Out"); Util.exitFail(); } OConsole.oprint("\nSTD Adhoc FIFO Ended"); Util.exitSucceed(); } }

### `tableCloseOutTransLIFOByQidDateRange`

```java
@Deprecated public static int tableCloseOutTransLIFOByQidDateRange(int qid, int start_date, int end_date) throws OException
```

Deprecated.

**Parameters**
- qid - the query id
- start_date - a Julian date
- end_date - a Julian date

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutTransLIFOByQidDateRange

**Example:** *** DEPRECATED *** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int FIFO, LIFO, start, end, qid, retval; String afs_filename, err_str, sFileName, error_log_file; Table afs_table, argt = Util.NULL_TABLE; //set the flag to 1 to choose FIFO or LIFO methodology to closeout trades FIFO = 1; LIFO = 0; start = OCalendar.getSOM(OCalendar.today()); end = OCalendar.getEOM(OCalendar.today()); sFileName = "STD_Adhoc_FIFO"; error_log_file = Util.errorInitScriptErrorLog(sFileName); OConsole.oprint("\nSTD Adhoc FIFO Started"); qid = argt.getInt("QueryId", 1); if (qid <= 0){ OConsole.oprint("\nInvalid QueryId....Unable to Proceed"); Util.exitFail(); } afs_table = Table.tableNew(); afs_filename = "FIFO_Closeout"; afs_table.addCol("date", COL_TYPE_ENUM.COL_INT); if (Afs.retrieveTable(afs_table, afs_filename) == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed"); afs_table.destroy(); Util.exitFail(); } if (afs_table.getNumRows() > 0){ OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed"); afs_table.destroy(); Util.exitFail(); } afs_table.addRow(); afs_table.setInt(1, 1, OCalendar.today()); if (Afs.saveTable(afs_table, afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nCouldn't Save Lock File to DB"); afs_table.destroy(); Util.exitFail(); } // Match off deals based on the queried deals selected in the browser if (FIFO == 1){ OConsole.oprint("\nUsing FIFO method"); retval = TradeMaint.tableCloseOutTransFIFOByQidDateRange(qid, start, end); } else { OConsole.oprint("\nUsing LIFO method"); retval = TradeMaint.tableCloseOutTransLIFOByQidDateRange(qid, start, end); } afs_table.destroy(); if (Afs.deleteTable(afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = "Match-Off complete, Could NOT remove AFS Lock Table " + afs_filename; OConsole.oprint("\n"+err_str); Util.exitFail(); } if (retval != 1){ OConsole.oprint("\nFailed to Close Out"); Util.exitFail(); } OConsole.oprint("\nSTD Adhoc FIFO Ended"); Util.exitSucceed(); } }

### `tableUnwindCloseOutByDateId`

```java
@Deprecated public static int tableUnwindCloseOutByDateId(int date, int id) throws OException
```

Deprecated.

**Parameters**
- date - the Julian date to unwind.
- id - the id for the portfolio combination.

**Throws**
- OException

**AvsFunction:** TABLE_UnwindCloseOutByDateId

**Example:** package com.customer.glossary; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String strPfolio="Bob's Trades", strQuery, dateStr; int pfolio = Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, strPfolio); int date= OCalendar.today(); int ins_num = 12345; int process_id, retval; Table tran_match = Table.tableNew(); dateStr = OCalendar.formatJdForDbAccess(date); strQuery = " Select process_id from tran_match " + " where status = 1 "+ " and ins_num = " + Integer.toString(ins_num) + " and pfolio = " + Integer.toString(pfolio) + " and run_time = '" + dateStr + "'"; DBaseTable.execISql(tran_match, strQuery); process_id = tran_match.getInt(1,1); retval = TradeMaint.tableUnwindCloseoutByDateId(date, process_id); if(retval==OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nSuccessful unwinding trades"); } else { OConsole.oprint("\nNot able to unwind trades"); } } }

### `tableUnwindCloseOutByDate`

```java
@Deprecated public static int tableUnwindCloseOutByDate(int date) throws OException
```

Deprecated.

**Parameters**
- date - the Julian date to unwind.

**Throws**
- OException

**AvsFunction:** TABLE_UnwindCloseOutByDate

**Example:** package com.customer; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retVal; int today = OCalendar.today(); retVal = TradeMaint.tableUnwindCloseoutByDate(today); if (retVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { throw new OException("ERROR: Unable to unwind closeouts"); } } }

### `tableUnwindCloseOutByDateRange`

```java
@Deprecated public static int tableUnwindCloseOutByDateRange(int start_date, int end_date) throws OException
```

Deprecated.

**Parameters**
- start_date - a Julian date
- end_date - a Julian date

**Throws**
- OException

**AvsFunction:** TABLE_UnwindCloseOutByDateRange

**Example:** package com.customer; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retVal; int today = OCalendar.today(); int lastMonth = OCalendar.getSOM(OCalendar.getSOM(today)-1); retVal = TradeMaint.tableUnwindCloseoutByDateRange(lastMonth, today); if (retVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { throw new OException("ERROR: Unable to unwind closeouts"); } } }

### `tableUpdatePortfolio`

```java
public static int tableUpdatePortfolio( Table table, java.lang.String tran_col, java.lang.String bunit_col, java.lang.String pfolio_col, java.lang.String version_col) throws OException
```

This function has been included for backwards compatibility ONLY. It will not be supported for any version of Endur/Findur. Updates the portfolio id and internal business unit id in the database for the given list of transactions. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to a table having the list of transactions to be updated. The table must have columns for the information listed below. the following columns: tran_num (COL_TYPE_ENUM.COL_INT), internal_bunit(COL_TYPE_ENUM.COL_INT), internal_portfolio (COL_TYPE_ENUM.COL_INT), version_number (COL_TYPE_ENUM.COL_INT).
- tran_col - The name of the tran_num column.
- bunit_col - The name of the internal business unit id column.
- pfolio_col - The name of the portfolio id column.
- version_col - The name of the column having the version number of the transaction to be updated.

**Throws**
- OException

**AvsFunction:** TABLE_UpdatePortfolioN

**Example:** Deprecated function see description for details

### `tableUpdatePortfolio`

```java
public static int tableUpdatePortfolio( Table table, int tran_col, int bunit_col, int pfolio_col, int version_col) throws OException
```

This function has been included for backwards compatibility ONLY. It will not be supported for any version of Endur/Findur. Updates the portfolio id and internal business unit id in the database for the given list of transactions. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to a table having the list of transactions to be updated. The table must have columns for the information listed below. the following columns: tran_num (COL_TYPE_ENUM.COL_INT), internal_bunit(COL_TYPE_ENUM.COL_INT), internal_portfolio (COL_TYPE_ENUM.COL_INT), version_number (COL_TYPE_ENUM.COL_INT).
- tran_col - The number of the tran_num column.
- bunit_col - The number of the internal business unit id column.
- pfolio_col - The number of the portfolio id column.
- version_col - The number of the column having the version number of the transaction to be updated.

**Throws**
- OException

**AvsFunction:** TABLE_UpdatePortfolio

**Example:** Deprecated function see description for details

### `tableCloseOutTrade`

```java
@Deprecated public static int tableCloseOutTrade( Table table, java.lang.String tran_col) throws OException
```

Deprecated.

**Parameters**
- table -
- tran_col -

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutTradeN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tran_num_table, argt = Util.NULL_TABLE; int retval; tran_num_table = argt.getTable("closeout_trades", 1); //Closeout all trades with tran nums from this table using default version of trade retval = TradeMaint.tableCloseOutTrade(tran_num_table, "tran_num"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nClosed out trades successfully"); } else { OConsole.oprint("\nUnable to closeout trades"); } } }

### `tableCloseOutTrade`

```java
@Deprecated public static int tableCloseOutTrade( Table table, java.lang.String tran_col, java.lang.String version_col) throws OException
```

Deprecated.

**Parameters**
- table - A pointer to a table that contains the list of transactions to be closed out. The table must have a column named tran_num of type COL_TYPE_ENUM.COL_INT that contains ttran_num.
- tran_col - The name of the column containing the tran_nums.
- version_col - The name of the column containing the version number of the transaction to be closed out. Set to zero (0) to use the default version.

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutTradeN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tran_num_table, argt = Util.NULL_TABLE; int retval; tran_num_table = argt.getTable("closeout_trades", 1); //Closeout all trades with tran nums from this table using default version of trade retval = TradeMaint.tableCloseOutTrade(tran_num_table, "tran_num", ""); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nClosed out trades successfully"); } else { OConsole.oprint("\nUnable to closeout trades"); } } }

### `tableCloseOutTrade`

```java
@Deprecated public static int tableCloseOutTrade( Table table, int tran_col) throws OException
```

Deprecated.

**Parameters**
- table -
- tran_col -

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutTrade

**Example:** *** DEPRECATED *** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tran_num_table, argt = Util.NULL_TABLE; int retval; tran_num_table = argt.getTable("closeout_trades", 1); //Closeout all trades with tran nums from this table using default version of trade retval = TradeMaint.tableCloseOutTrade(tran_num_table, 1); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nClosed out trades successfully"); } else { OConsole.oprint("\nUnable to closeout trades"); } } }

### `tableCloseOutTrade`

```java
@Deprecated public static int tableCloseOutTrade( Table table, int tran_col, int version_col) throws OException
```

Deprecated.

**Parameters**
- table - A pointer to a table that contains the list of transactions to be closed out. The table must have a column named tran_num of type COL_TYPE_ENUM.COL_INT that contains ttran_num.
- tran_col - The number of the column containing the tran_nums.
- version_col - The number of the column containing the version number of the transaction to be closed out. Set to zero (0) to use the default version.

**Throws**
- OException

**AvsFunction:** TABLE_CloseOutTrade

**Example:** *** DEPRECATED *** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tran_num_table, argt = Util.NULL_TABLE; int retval; tran_num_table = argt.getTable("closeout_trades", 1); //Closeout all trades with tran nums from this table using default version of trade retval = TradeMaint.tableCloseOutTrade(tran_num_table, 1, 0); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nClosed out trades successfully"); } else { OConsole.oprint("\nUnable to closeout trades"); } } }

### `tableMoveOpenPositions`

```java
public static int tableMoveOpenPositions( Table table, int tran_col, int inventory_tran_num) throws OException
```

This function can be used to aggregate the position from multiple bond trades into a single trade. It is somewhat analogous to closeouts, except that no PNL is realized, and all of the trades remain validated. Only the open position is moved. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - a table containing a column of tran numbers
- tran_col - the column number in tran_table that contains the tran numbers
- inventory_tran_num - tran number of the deal that the positions from the transactions in tran_table will be moved into.

**Throws**
- OException

**AvsFunction:** TABLE_MoveOpenPositions

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = Table.tableNew("transactions"); t.addCol("tran_num", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, 25678); // the position from tran 25678 will be moved into tran 25003 TradeMaint.tableMoveOpenPositions(t, 1, 25003); } }

### `closeoutFifoAvgPriceByPfolioIns`

```java
@Deprecated public static int closeoutFifoAvgPriceByPfolioIns(int pfolio, int ins_num, int use_prior_avg_price, Table report) throws OException
```

Deprecated.

**Parameters**
- pfolio - The portfolio id.
- ins_num - The instrument number.
- use_prior_avg_price - A flag to indicate whether or not the prior average price should be used. 1=Use prior average price, 0=Do not use prior average price.
- report - A pointer to a table having the following structure: proc_id(COL_TYPE_ENUM.COL_INT), pfolio (COL_TYPE_ENUM.COL_INT), old_deal (COL_TYPE_ENUM.COL_INT), new_deal (COL_TYPE_ENUM.COL_INT), position(COL_TYPE_ENUM.COL_DOUBLE), price (COL_TYPE_ENUM.COL_DOUBLE), avg_position (COL_TYPE_ENUM.COL_DOUBLE), message(COL_TYPE_ENUM.COL_STRING)

**Throws**
- OException

**AvsFunction:** CLOSEOUT_FifoAvgPriceByPfolioIns

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pfolio, ins_num, use_prior_avg_price; Table report; pfolio = 20020; ins_num = 20020; use_prior_avg_price = 1; report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) if (TradeMaint.closeoutFifoAvgPriceByPfolioIns(pfolio, ins_num, use_prior_avg_price, report) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }

### `closeoutFifoAvgPriceByPfolios`

```java
@Deprecated public static int closeoutFifoAvgPriceByPfolios( Table pfolio_list, int use_prior_avg_price, Table report) throws OException
```

Deprecated.

**Parameters**
- pfolio_list - A pointer to a table containing a list of portfolio ids.
- use_prior_avg_price - A flag to indicate whether or not the prior average price should be used. 1=Use prior average price, 0=Do not use prior average price.
- report - A pointer to a table having the following structure: proc_id(COL_TYPE_ENUM.COL_INT), pfolio (COL_TYPE_ENUM.COL_INT), old_deal (COL_TYPE_ENUM.COL_INT), new_deal (COL_TYPE_ENUM.COL_INT), position(COL_TYPE_ENUM.COL_DOUBLE), price (COL_TYPE_ENUM.COL_DOUBLE), avg_position (COL_TYPE_ENUM.COL_DOUBLE), message(COL_TYPE_ENUM.COL_STRING)

**Throws**
- OException

**AvsFunction:** CLOSEOUT_FifoAvgPriceByPfolios

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pfolio, use_prior_avg_price; Table report, pfolio_list; pfolio = 20020; use_prior_avg_price = 1; report = Table.tableNew(); pfolio_list = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) pfolio_list.addCol("pfolio", COL_TYPE_ENUM.COL_INT); pfolio_list.addRowsWithValues("20020"); // Add more pfolios on the table // ... if (TradeMaint.closeoutFifoAvgPriceByPfolios(pfolio_list, use_prior_avg_price, report) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }

### `closeoutLifoAvgPriceByPfolios`

```java
@Deprecated public static int closeoutLifoAvgPriceByPfolios( Table pfolio_list, int use_prior_avg_price, Table report) throws OException
```

Deprecated.

**Parameters**
- pfolio_list - A pointer to a table containing a list of portfolio ids.
- use_prior_avg_price - A flag to indicate whether or not the prior average price should be used. 1=Use prior average price, 0=Do not use prior average price.
- report - A pointer to a table having the following structure: proc_id(COL_TYPE_ENUM.COL_INT), pfolio (COL_TYPE_ENUM.COL_INT), old_deal (COL_TYPE_ENUM.COL_INT), new_deal (COL_TYPE_ENUM.COL_INT), position(COL_TYPE_ENUM.COL_DOUBLE), price (COL_TYPE_ENUM.COL_DOUBLE), avg_position (COL_TYPE_ENUM.COL_DOUBLE), message(COL_TYPE_ENUM.COL_STRING)

**Throws**
- OException

**AvsFunction:** CLOSEOUT_LifoAvgPriceByPfolios

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pfolio, use_prior_avg_price; Table pfolio_tbl, report; pfolio_tbl = Table.tableNew("Portfolio IDs"); pfolio_tbl.addCol("pfolio", COL_TYPE_ENUM.COL_INT); pfolio_tbl.addNumRows(2); pfolio = 20020; pfolio_tbl.setInt("pfolio", 1, pfolio); pfolio = 20021; pfolio_tbl.setInt("pfolio", 2, pfolio); use_prior_avg_price = 1; report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) if (TradeMaint.closeoutLifoAvgPriceByPfolios(pfolio_tbl, use_prior_avg_price, report) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }

### `closeoutFifoAvgPriceByBunit`

```java
@Deprecated public static int closeoutFifoAvgPriceByBunit(int bunit, int use_prior_avg_price, Table report) throws OException
```

Deprecated.

**Parameters**
- bunit - The business unit id.
- use_prior_avg_price - A flag to indicate whether or not the prior average price should be used. 1=Use prior average price, 0=Do not use prior average price.
- report - A pointer to a table having the following structure: proc_id(COL_TYPE_ENUM.COL_INT), pfolio (COL_TYPE_ENUM.COL_INT), old_deal (COL_TYPE_ENUM.COL_INT), new_deal (COL_TYPE_ENUM.COL_INT), position(COL_TYPE_ENUM.COL_DOUBLE), price (COL_TYPE_ENUM.COL_DOUBLE), avg_position (COL_TYPE_ENUM.COL_DOUBLE), message(COL_TYPE_ENUM.COL_STRING)

**Throws**
- OException

**AvsFunction:** CLOSEOUT_FifoAvgPriceByBunit

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int bunit, use_prior_avg_price; Table report; bunit = 20020; use_prior_avg_price = 1; report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) if (TradeMaint.closeoutFifoAvgPriceByBunit(bunit, use_prior_avg_price, report) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }

### `closeoutFifoAvgPriceByQid`

```java
@Deprecated public static int closeoutFifoAvgPriceByQid(int qid, int use_prior_avg_price, Table report) throws OException
```

Deprecated.

**Parameters**
- qid - The query id number.
- use_prior_avg_price - A flag to indicate whether or not the prior average price should be used. 1=Use prior average price, 0=Do not use prior average price.
- report - A pointer to a table having the following structure: proc_id(COL_TYPE_ENUM.COL_INT), pfolio (COL_TYPE_ENUM.COL_INT), old_deal (COL_TYPE_ENUM.COL_INT), new_deal (COL_TYPE_ENUM.COL_INT), position(COL_TYPE_ENUM.COL_DOUBLE), price (COL_TYPE_ENUM.COL_DOUBLE), avg_position (COL_TYPE_ENUM.COL_DOUBLE), message(COL_TYPE_ENUM.COL_STRING)

**Throws**
- OException

**AvsFunction:** CLOSEOUT_FifoAvgPriceByQid

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, use_prior_avg_price; Table report; qid = 20020; use_prior_avg_price = 1; report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) if (TradeMaint.closeoutFifoAvgPriceByQid(qid, use_prior_avg_price, report) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }

### `closeoutLifoAvgPriceByQid`

```java
@Deprecated public static int closeoutLifoAvgPriceByQid(int qid, int use_prior_avg_price, Table report) throws OException
```

Deprecated.

**Parameters**
- qid - The query id number.
- use_prior_avg_price - A flag to indicate whether or not the prior average price should be used. 1=Use prior average price, 0=Do not use prior average price.
- report - A pointer to a table having the following structure: proc_id(COL_TYPE_ENUM.COL_INT), pfolio (COL_TYPE_ENUM.COL_INT), old_deal (COL_TYPE_ENUM.COL_INT), new_deal (COL_TYPE_ENUM.COL_INT), position(COL_TYPE_ENUM.COL_DOUBLE), price (COL_TYPE_ENUM.COL_DOUBLE), avg_position (COL_TYPE_ENUM.COL_DOUBLE), message(COL_TYPE_ENUM.COL_STRING)

**Throws**
- OException

**AvsFunction:** CLOSEOUT_LifoAvgPriceByQid

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, use_prior_avg_price; Table report; qid = 20020; use_prior_avg_price = 1; report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) if (TradeMaint.closeoutLifoAvgPriceByQid(qid, use_prior_avg_price, report) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }

### `closeoutFifoAvgPriceByQidDateRange`

```java
@Deprecated public static int closeoutFifoAvgPriceByQidDateRange(int qid, int start_date, int end_date, int use_prior_avg_price, Table report) throws OException
```

Deprecated.

**Parameters**
- qid - The query id number.
- start_date - The Julian date of the start of the date range.
- end_date - The Julian date of the end of the date range.
- use_prior_avg_price - A flag to indicate whether or not the prior average price should be used. 1=Use prior average price, 0=Do not use prior average price.
- report - A pointer to a table having the following structure: proc_id(COL_TYPE_ENUM.COL_INT), pfolio (COL_TYPE_ENUM.COL_INT), old_deal (COL_TYPE_ENUM.COL_INT), new_deal (COL_TYPE_ENUM.COL_INT), position(COL_TYPE_ENUM.COL_DOUBLE), price (COL_TYPE_ENUM.COL_DOUBLE), avg_position (COL_TYPE_ENUM.COL_DOUBLE), message(COL_TYPE_ENUM.COL_STRING)

**Throws**
- OException

**AvsFunction:** CLOSEOUT_FifoAvgPriceByQidDateRange

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, use_prior_avg_price, start_date, end_date; Table report; qid = 20020; start_date = 36330; end_date = 36360; use_prior_avg_price = 1; report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) if (TradeMaint.closeoutFifoAvgPriceByQidDateRange(qid, start_date, end_date, use_prior_avg_price, report) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }

### `closeoutLifoAvgPriceByQidDateRange`

```java
@Deprecated public static int closeoutLifoAvgPriceByQidDateRange(int qid, int start_date, int end_date, int use_prior_avg_price, Table report) throws OException
```

Deprecated.

**Parameters**
- qid - The query id number.
- start_date - The Julian date of the start of the date range.
- end_date - The Julian date of the end of the date range.
- use_prior_avg_price - A flag to indicate whether or not the prior average price should be used. 1=Use prior average price, 0=Do not use prior average price.
- report - A pointer to a table having the following structure: proc_id(COL_TYPE_ENUM.COL_INT), pfolio (COL_TYPE_ENUM.COL_INT), old_deal (COL_TYPE_ENUM.COL_INT), new_deal (COL_TYPE_ENUM.COL_INT), position(COL_TYPE_ENUM.COL_DOUBLE), price (COL_TYPE_ENUM.COL_DOUBLE), avg_position (COL_TYPE_ENUM.COL_DOUBLE), message(COL_TYPE_ENUM.COL_STRING)

**Throws**
- OException

**AvsFunction:** CLOSEOUT_LifoAvgPriceByQidDateRange

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, start_date, end_date, use_prior_avg_price; Table report; qid= 20020; start_date = 36330; end_date = 36360; use_prior_avg_price = 1; report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) if (TradeMaint.closeoutLifoAvgPriceByQidDateRange(qid, start_date, end_date, use_prior_avg_price, report) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }

### `closeoutByDefinition`

```java
@Deprecated public static int closeoutByDefinition(java.lang.String szDefName) throws OException
```

Deprecated.

**Parameters**
- szDefName -

**Throws**
- OException

**AvsFunction:** CLOSEOUT_ByDefinition

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = TradeMaint.closeoutByDefinition("My Closeout"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("success\n"); } else { OConsole.oprint("failed\n"); } } }

### `closeoutByDefinition`

```java
@Deprecated public static int closeoutByDefinition(java.lang.String szDefName, int iQryID) throws OException
```

Deprecated.

**Parameters**
- szDefName - The name of the saved closeout definition to run.
- iQryID - This is the optional query id containing all the transactions you want to close out. If this argument is 0 or unspecified, the query on the closeout definition will be used.

**Throws**
- OException

**AvsFunction:** CLOSEOUT_ByDefinition

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, qid; qid = Query.run("My Closeout Query"); retval = TradeMaint.closeoutByDefinition("My Closeout", qid); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("success\n"); } else { OConsole.oprint("failed\n"); } } }

### `closeoutInsertMatch`

```java
@Deprecated public static int closeoutInsertMatch(int deal_num, int deal_num2, double new_pos, double new_pos2, double match_pos, double avg_price) throws OException
```

Deprecated.

**Parameters**
- deal_num -
- deal_num2 -
- new_pos -
- new_pos2 -
- match_pos -
- avg_price -

**Throws**
- OException

**AvsFunction:** CLOSEOUT_InsertMatch

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table base = Util.NULL_TABLE, active = Util.NULL_TABLE; int base_deal_num, base_sign, base_tran_num, base_tran_version, y_start = 0, active_deal_num, active_sign, active_tran_num, active_tran_version; double base_pos, base_price, active_pos, active_price, match_pos; for (int x = 1; x <= base.getNumRows(); x++){ // the base_tran_num is the deal_tracking_num base_deal_num = base.getInt("deal_num_col", x); base_pos = base.getDouble("pos_col", x); base_sign = base.getInt("sign_col", x); base_tran_num = base.getInt("tran_num_col", x); base_price = base.getDouble("price_col", x); base_tran_version = base.getInt("version_col", x); for (int y = y_start; y <= active.getNumRows(); y++){ active_deal_num = active.getInt("deal_num_col", y); active_pos = active.getDouble("pos_col", y); active_sign = active.getInt("sign_col", y); active_tran_num = active.getInt("tran_num_col", y); active_price = active.getDouble("price_col", y); active_tran_version = active.getInt("version_col", y); if (base_sign == active_sign){ // the deal has the same sign as the current active list base.copyRowAdd(x, active); } else if (Math.abs(active_pos) == Math.abs(base_pos)){ // the new deal is same pos as active match_pos = -1 * base_pos; active.setDouble("pos_col", y, active_pos + base_pos); TradeMaint.closeoutInsertMatch(base_deal_num, active_deal_num, 0.0, 0.0, match_pos, active_price); } } } } }

### `closeoutInsertMatch`

```java
@Deprecated public static int closeoutInsertMatch(int deal_num, int deal_num2, double new_pos, double new_pos2, double match_pos, double avg_price, double recover_pos) throws OException
```

Deprecated.

**Parameters**
- deal_num -
- deal_num2 -
- new_pos -
- new_pos2 -
- match_pos -
- avg_price -
- recover_pos -

**Throws**
- OException

**AvsFunction:** CLOSEOUT_InsertMatch

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table base = Util.NULL_TABLE, active = Util.NULL_TABLE; int base_deal_num, base_sign, base_tran_num, base_tran_version, y_start = 0, active_deal_num, active_sign, active_tran_num, active_tran_version; double base_pos, base_price, active_pos, active_price, match_pos; for (int x = 1; x <= base.getNumRows(); x++){ // the base_tran_num is the deal_tracking_num base_deal_num = base.getInt("deal_num_col", x); base_pos = base.getDouble("pos_col", x); base_sign = base.getInt("sign_col", x); base_tran_num = base.getInt("tran_num_col", x); base_price = base.getDouble("price_col", x); base_tran_version = base.getInt("version_col", x); for (int y = y_start; y <= active.getNumRows(); y++){ active_deal_num = active.getInt("deal_num_col", y); active_pos = active.getDouble("pos_col", y); active_sign = active.getInt("sign_col", y); active_tran_num = active.getInt("tran_num_col", y); active_price = active.getDouble("price_col", y); active_tran_version = active.getInt("version_col", y); if (base_sign == active_sign){ // the deal has the same sign as the current active list base.copyRowAdd(x, active); } else if (Math.abs(active_pos) == Math.abs(base_pos)){ // the new deal is same pos as active match_pos = -1 * base_pos; active.setDouble("pos_col", y, active_pos + base_pos); TradeMaint.closeoutInsertMatch(base_deal_num, active_deal_num, 0.0, 0.0, match_pos, active_price, 0.0); } } } } }

### `closeoutInsertMatch`

```java
@Deprecated public static int closeoutInsertMatch(int deal_num, int deal_num2, double new_pos, double new_pos2, double match_pos, double avg_price, double recover_pos, double recover_price) throws OException
```

Deprecated.

**Parameters**
- deal_num - deal_tracking_num of the first deal
- deal_num2 - deal_tracking_num of the second deal
- new_pos - new position of the first deal after this match
- new_pos2 - new position of the second deal after this match
- match_pos - matched position for this closeout
- avg_price - price of the instrument for this closeout
- recover_pos - 0.0 : this is the saved average position that we can use to calculate the next average price in the next closeout. It is defaulted to 0.
- recover_price - 0.0 : this is the saved average price that we can use to calculate the next average price in the next closeout. It is defaulted to 0.

**Throws**
- OException

**AvsFunction:** CLOSEOUT_InsertMatch

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table base = Util.NULL_TABLE, active = Util.NULL_TABLE; int base_deal_num, base_sign, base_tran_num, base_tran_version, y_start = 0, active_deal_num, active_sign, active_tran_num, active_tran_version; double base_pos, base_price, active_pos, active_price, match_pos; for (int x = 1; x <= base.getNumRows(); x++){ // the base_tran_num is the deal_tracking_num base_deal_num = base.getInt("deal_num_col", x); base_pos = base.getDouble("pos_col", x); base_sign = base.getInt("sign_col", x); base_tran_num = base.getInt("tran_num_col", x); base_price = base.getDouble("price_col", x); base_tran_version = base.getInt("version_col", x); for (int y = y_start; y <= active.getNumRows(); y++){ active_deal_num = active.getInt("deal_num_col", y); active_pos = active.getDouble("pos_col", y); active_sign = active.getInt("sign_col", y); active_tran_num = active.getInt("tran_num_col", y); active_price = active.getDouble("price_col", y); active_tran_version = active.getInt("version_col", y); if (base_sign == active_sign){ // the deal has the same sign as the current active list base.copyRowAdd(x, active); } else if (Math.abs(active_pos) == Math.abs(base_pos)){ // the new deal is same pos as active match_pos = -1 * base_pos; active.setDouble("pos_col", y, active_pos + base_pos); TradeMaint.closeoutInsertMatch(base_deal_num, active_deal_num, 0.0, 0.0, match_pos, active_price, 0.0, 0.0); } } } } }

### `tranViewTransaction`

```java
@Deprecated public static int tranViewTransaction( Transaction tran) throws OException
```

Deprecated.

**Parameters**
- tran - Transaction* , The transaction to display.

**Throws**
- OException

**AvsFunction:** SCRIPT_TRAN_ViewTransaction

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int callback_type, r, col, row, cell_type; Transaction tran; String s, name, format; Table t, t2, menu, returnt = Util.NULL_TABLE; ODateTime dt; callback_type = returnt.scriptDataGetCallbackType(); if (callback_type == SCRIPT_PANEL_CALLBACK_TYPE_ENUM.SCRIPT_PANEL_INIT.toInt()){ t = Table.tableNew("cell based table"); t.addCol("cell", COL_TYPE_ENUM.COL_CELL); r = t.addRow(); t.setCellString(1, r, "John Q. Smith", "bg=black,fg=green,symbol=PERSON"); r = t.addRow(); t.setCellInt(1, r, 83547, "bg=white,fg=blue,edit=1"); r = t.addRow(); t.setCellDate(1, r, 25672, ""); r = t.addRow(); t.setCellTime(1, r, 3600, ""); r = t.addRow(); t.setCellDouble(1, r, 1.2345, ""); r = t.addRow(); t2 = Table.tableNew("Embedded Table"); t.setCellTable(1, r, t2, "dblclick=1"); r = t.addRow(); tran = Transaction.retrieve(25080); t.setCellTran(1, r, tran, "dblclick=1"); r = t.addRow(); dt = ODateTime.dtNew(); dt.setDateTime(25672, 3600); t.setCellDateTime(1, r, dt, ""); r = t.addRow(); t.setCellString(1, r, "RED", "menu=COLOR,fg=RED"); t.scriptDataMoveListBox("top=25,left=4,right=5,bottom=5"); t.viewTable(); } else if (callback_type == SCRIPT_PANEL_CALLBACK_TYPE_ENUM.SCRIPT_PANEL_EDIT.toInt()){ col = returnt.scriptDataGetCallbackCol(); row = returnt.scriptDataGetCallbackRow(); s = returnt.scriptDataGetCallbackEditData(); name = returnt.scriptDataGetCallbackName(); format = returnt.getCellFormat(col, row); cell_type = returnt.getCellType(col, row); if (Str.equal(name, "COLOR") != 0){ returnt.setCellString(col, row, s, "menu=COLOR,fg="+s); } else if (cell_type == TABLE_COL_CELL_TYPE_ENUM.CELL_TYPE_STRING.toInt()){ returnt.setCellString(col, row, s, format); } else if (cell_type == TABLE_COL_CELL_TYPE_ENUM.CELL_TYPE_INT.toInt()){ returnt.setCellInt(col, row, Str.strToInt(s), format); } else if (callback_type == SCRIPT_PANEL_CALLBACK_TYPE_ENUM.SCRIPT_PANEL_MENU.toInt()){ col = returnt.scriptDataGetCallbackCol(); row = returnt.scriptDataGetCallbackRow(); s = returnt.scriptDataGetCallbackEditData(); name = returnt.scriptDataGetCallbackName(); menu = Table.tableNew("MENU Table"); menu.addCol("Color", COL_TYPE_ENUM.COL_STRING); menu.addNumRows(4); menu.setString(1, 1, "RED"); menu.setString(1, 2, "BLUE"); menu.setString(1, 3, "BLACK"); menu.setString(1, 4, "GREEN"); returnt.scriptDataSetMenu(menu); } else if (callback_type == SCRIPT_PANEL_CALLBACK_TYPE_ENUM.SCRIPT_PANEL_DBLCLICK.toInt()){ col = returnt.scriptDataGetCallbackCol(); row = returnt.scriptDataGetCallbackRow(); cell_type = returnt.getCellType(col, row); if (cell_type == TABLE_COL_CELL_TYPE_ENUM.CELL_TYPE_TABLE.toInt()){ returnt.getCellTable(col, row).viewTable(); } else if (cell_type == TABLE_COL_CELL_TYPE_ENUM.CELL_TYPE_TRAN.toInt()){ TradeMaint.tranViewTransaction(returnt.getCellTran(col, row), 0); } } } } }

### `tranSetUserDataTable`

```java
@Deprecated public static int tranSetUserDataTable( Transaction tran, java.lang.String data_name, Table t) throws OException
```

Deprecated.

**Parameters**
- tran -
- data_name -
- t -

**Throws**
- OException

**AvsFunction:** SCRIPT_tran_set_user_data_table

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Table t; // note: the following Retrive_Original_Tran function works in // trade input scripts or trading ops services pre-processing scripts tran = OpService.retrieveOriginalTran(1); t = Table.tableNew("TABLE_TEST"); t.addCol("COLUMN", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, 656); TradeMaint.tranSetUserDataInt(tran, "INTEGER", 123450); TradeMaint.tranSetUserDataString(tran, "STRING", "ABCDEFG"); TradeMaint.tranSetUserDataDouble(tran, "DOUBLE", 453.324); TradeMaint.tranSetUserDataTable(tran, "Table", t); t = TradeMaint.tranGetAllUserData(tran); t.viewTable(); } }

### `tranSetUserDataTable`

```java
@Deprecated public static int tranSetUserDataTable( Transaction tran, java.lang.String data_name, Table t, java.lang.String format) throws OException
```

Deprecated.

**Parameters**
- tran - specifies the transaction
- data_name - table t can be referenced by the name 'data_name' to retrieve it using the function tranGetUserDataTable .
- t - Assigns table 't' to the transaction 'tran'
- format -

**Throws**
- OException

**AvsFunction:** SCRIPT_tran_set_user_data_table

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Table t; // note: the following Retrive_Original_Tran function works in // trade input scripts or trading ops services pre-processing scripts tran = OpService.retrieveOriginalTran(1); t = Table.tableNew("TABLE_TEST"); t.addCol("COLUMN", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, 656); TradeMaint.tranSetUserDataInt(tran, "INTEGER", 123450, ""); TradeMaint.tranSetUserDataString(tran, "STRING", "ABCDEFG", ""); TradeMaint.tranSetUserDataDouble(tran, "DOUBLE", 453.324, ""); TradeMaint.tranSetUserDataTable(tran, "Table", t, ""); t = TradeMaint.tranGetAllUserData(tran); t.viewTable(); } }

### `tranSetUserDataString`

```java
@Deprecated public static int tranSetUserDataString( Transaction tran, java.lang.String data_name, java.lang.String s) throws OException
```

Deprecated.

**Parameters**
- tran -
- data_name -
- s -

**Throws**
- OException

**AvsFunction:** SCRIPT_tran_set_user_data_string

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Table t; // note: the following Retrive_Original_Tran function works in // trade input scripts or trading ops services pre-processing scripts tran = OpService.retrieveOriginalTran(1); t = Table.tableNew("TABLE_TEST"); t.addCol("COLUMN", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, 656); TradeMaint.tranSetUserDataInt(tran, "INTEGER", 123450); TradeMaint.tranSetUserDataString(tran, "STRING", "ABCDEFG"); TradeMaint.tranSetUserDataDouble(tran, "DOUBLE", 453.324); TradeMaint.tranSetUserDataTable(tran, "Table", t); t = TradeMaint.tranGetAllUserData(tran); t.viewTable(); } }

### `tranSetUserDataString`

```java
@Deprecated public static int tranSetUserDataString( Transaction tran, java.lang.String data_name, java.lang.String s, java.lang.String format) throws OException
```

Deprecated.

**Parameters**
- tran - specifies the transaction
- data_name - table can be referenced by the name 'data_name' to retrieve it using the function tranGetUserDataString .
- s - Assigns string 's' to the transaction 'tran' format
- format -

**Throws**
- OException

**AvsFunction:** SCRIPT_tran_set_user_data_string

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Table t; // note: the following Retrive_Original_Tran function works in // trade input scripts or trading ops services pre-processing scripts tran = OpService.retrieveOriginalTran(1); t = Table.tableNew("TABLE_TEST"); t.addCol("COLUMN", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, 656); TradeMaint.tranSetUserDataInt(tran, "INTEGER", 123450, ""); TradeMaint.tranSetUserDataString(tran, "STRING", "ABCDEFG", ""); TradeMaint.tranSetUserDataDouble(tran, "DOUBLE", 453.324, ""); TradeMaint.tranSetUserDataTable(tran, "Table", t, ""); t = TradeMaint.tranGetAllUserData(tran); t.viewTable(); } }

### `tranSetUserDataInt`

```java
@Deprecated public static int tranSetUserDataInt( Transaction tran, java.lang.String data_name, int value) throws OException
```

Deprecated.

**Parameters**
- tran -
- data_name -
- value -

**Throws**
- OException

**AvsFunction:** SCRIPT_tran_set_user_data_int

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Table t; // note: the following Retrive_Original_Tran function works in // trade input scripts or trading ops services pre-processing scripts tran = OpService.retrieveOriginalTran(1); t = Table.tableNew("TABLE_TEST"); t.addCol("COLUMN", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, 656); TradeMaint.tranSetUserDataInt(tran, "INTEGER", 123450); TradeMaint.tranSetUserDataString(tran, "STRING", "ABCDEFG"); TradeMaint.tranSetUserDataDouble(tran, "DOUBLE", 453.324); TradeMaint.tranSetUserDataTable(tran, "Table", t); t = TradeMaint.tranGetAllUserData(tran); t.viewTable(); } }

### `tranSetUserDataInt`

```java
@Deprecated public static int tranSetUserDataInt( Transaction tran, java.lang.String data_name, int value, java.lang.String format) throws OException
```

Deprecated.

**Parameters**
- tran - specifies the transaction
- data_name - table can be referenced by the name 'data_name' to retrieve it using the function tranGetUserDataInt .
- value - Assigns integer value 'value' to the transaction 'tran'. Format
- format -

**Throws**
- OException

**AvsFunction:** SCRIPT_tran_set_user_data_int

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Table t; // note: the following Retrive_Original_Tran function works in // trade input scripts or trading ops services pre-processing scripts tran = OpService.retrieveOriginalTran(1); t = Table.tableNew("TABLE_TEST"); t.addCol("COLUMN", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, 656); TradeMaint.tranSetUserDataInt(tran, "INTEGER", 123450, ""); TradeMaint.tranSetUserDataString(tran, "STRING", "ABCDEFG", ""); TradeMaint.tranSetUserDataDouble(tran, "DOUBLE", 453.324, ""); TradeMaint.tranSetUserDataTable(tran, "Table", t, ""); t = TradeMaint.tranGetAllUserData(tran); t.viewTable(); } }

### `tranSetUserDataDouble`

```java
@Deprecated public static int tranSetUserDataDouble( Transaction tran, java.lang.String data_name, double value) throws OException
```

Deprecated.

**Parameters**
- tran -
- data_name -
- value -

**Throws**
- OException

**AvsFunction:** SCRIPT_tran_set_user_data_double

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Table t; // note: the following Retrive_Original_Tran function works in // trade input scripts or trading ops services pre-processing scripts tran = OpService.retrieveOriginalTran(1); t = Table.tableNew("TABLE_TEST"); t.addCol("COLUMN", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, 656); TradeMaint.tranSetUserDataInt(tran, "INTEGER", 123450); TradeMaint.tranSetUserDataString(tran, "STRING", "ABCDEFG"); TradeMaint.tranSetUserDataDouble(tran, "DOUBLE", 453.324); TradeMaint.tranSetUserDataTable(tran, "Table", t); t = TradeMaint.tranGetAllUserData(tran); t.viewTable(); } }

### `tranSetUserDataDouble`

```java
@Deprecated public static int tranSetUserDataDouble( Transaction tran, java.lang.String data_name, double value, java.lang.String format) throws OException
```

Deprecated.

**Parameters**
- tran - specifies the transaction
- data_name - table can be referenced by the name 'data_name' to retrieve it using the function tranGetUserDataInt .
- value - Assigns the double value 'value' to the transaction 'tran'.
- format -

**Throws**
- OException

**AvsFunction:** SCRIPT_tran_set_user_data_double

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Table t; // note: the following Retrive_Original_Tran function works in // trade input scripts or trading ops services pre-processing scripts tran = OpService.retrieveOriginalTran(1); t = Table.tableNew("TABLE_TEST"); t.addCol("COLUMN", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, 656); TradeMaint.tranSetUserDataInt(tran, "INTEGER", 123450, ""); TradeMaint.tranSetUserDataString(tran, "STRING", "ABCDEFG", ""); TradeMaint.tranSetUserDataDouble(tran, "DOUBLE", 453.324, ""); TradeMaint.tranSetUserDataTable(tran, "Table", t, ""); t = TradeMaint.tranGetAllUserData(tran); t.viewTable(); } }

### `tranGetUserDataTable`

```java
@Deprecated public static Table tranGetUserDataTable( Transaction tran, java.lang.String data_name) throws OException
```

Deprecated.

**Parameters**
- tran - specifies the transaction
- data_name - Retrieves a table that was previously assigned to the transaction 'tran' and referenced by the name 'data_name'

**Throws**
- OException

**AvsFunction:** SCRIPT_tran_get_user_data_table

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Table t; // note: the following Retrive_Original_Tran function works in // trade input scripts or trading ops services pre-processing scripts tran = OpService.retrieveOriginalTran(1); t = Table.tableNew("TABLE_TEST"); t.addCol("COLUMN", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, 656); TradeMaint.tranSetUserDataInt(tran, "INTEGER", 123450); TradeMaint.tranSetUserDataString(tran, "STRING", "ABCDEFG"); TradeMaint.tranSetUserDataDouble(tran, "DOUBLE", 453.324); TradeMaint.tranSetUserDataTable(tran, "Table", t); t = TradeMaint.tranGetAllUserData(tran); t.viewTable(); } }

### `tranGetUserDataString`

```java
@Deprecated public static java.lang.String tranGetUserDataString( Transaction tran, java.lang.String data_name) throws OException
```

Deprecated.

**Parameters**
- tran -
- data_name -

**Throws**
- OException

**AvsFunction:** SCRIPT_tran_get_user_data_string

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Table t; // note: the following Retrive_Original_Tran function works in // trade input scripts or trading ops services pre-processing scripts tran = OpService.retrieveOriginalTran(1); t = Table.tableNew("TABLE_TEST"); t.addCol("COLUMN", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, 656); TradeMaint.tranSetUserDataInt(tran, "INTEGER", 123450); TradeMaint.tranSetUserDataString(tran, "STRING", "ABCDEFG"); TradeMaint.tranSetUserDataDouble(tran, "DOUBLE", 453.324); TradeMaint.tranSetUserDataTable(tran, "Table", t); t = TradeMaint.tranGetAllUserData(tran); t.viewTable(); } }

### `tranGetUserDataInt`

```java
@Deprecated public static int tranGetUserDataInt( Transaction tran, java.lang.String data_name) throws OException
```

Deprecated.

**Parameters**
- tran - specifies the transaction
- data_name - Retrieves an integer value that was previously assigned to the transaction 'tran' and referenced by the name 'data_name'

**Throws**
- OException

**AvsFunction:** SCRIPT_tran_get_user_data_int

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Table t; // note: the following Retrive_Original_Tran function works in // trade input scripts or trading ops services pre-processing scripts tran = OpService.retrieveOriginalTran(1); t = Table.tableNew("TABLE_TEST"); t.addCol("COLUMN", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, 656); TradeMaint.tranSetUserDataInt(tran, "INTEGER", 123450); TradeMaint.tranSetUserDataString(tran, "STRING", "ABCDEFG"); TradeMaint.tranSetUserDataDouble(tran, "DOUBLE", 453.324); TradeMaint.tranSetUserDataTable(tran, "Table", t); t = TradeMaint.tranGetAllUserData(tran); t.viewTable(); } }

### `tranGetUserDataDouble`

```java
@Deprecated public static double tranGetUserDataDouble( Transaction tran, java.lang.String data_name) throws OException
```

Deprecated.

**Parameters**
- tran - specifies the transaction
- data_name - Retrieves a double value that was previously assigned to the transaction 'tran' and referenced by the name 'data_name'

**Throws**
- OException

**AvsFunction:** SCRIPT_tran_get_user_data_double

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Table t; // note: the following Retrive_Original_Tran function works in // trade input scripts or trading ops services pre-processing scripts tran = OpService.retrieveOriginalTran(1); t = Table.tableNew("TABLE_TEST"); t.addCol("COLUMN", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, 656); TradeMaint.tranSetUserDataInt(tran, "INTEGER", 123450); TradeMaint.tranSetUserDataString(tran, "STRING", "ABCDEFG"); TradeMaint.tranSetUserDataDouble(tran, "DOUBLE", 453.324); TradeMaint.tranSetUserDataTable(tran, "Table", t); t = TradeMaint.tranGetAllUserData(tran); t.viewTable(); } }

### `tranGetAllUserData`

```java
@Deprecated public static Table tranGetAllUserData( Transaction tran) throws OException
```

Deprecated.

**Parameters**
- tran - specifies the transaction

**Throws**
- OException

**AvsFunction:** SCRIPT_tran_get_all_user_data

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Table t; // note: the following Retrive_Original_Tran function works in // trade input scripts or trading ops services pre-processing scripts tran = OpService.retrieveOriginalTran(1); t = Table.tableNew("TABLE_TEST"); t.addCol("COLUMN", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, 656); TradeMaint.tranSetUserDataInt(tran, "INTEGER", 123450); TradeMaint.tranSetUserDataString(tran, "STRING", "ABCDEFG"); TradeMaint.tranSetUserDataDouble(tran, "DOUBLE", 453.324); TradeMaint.tranSetUserDataTable(tran, "Table", t); t = TradeMaint.tranGetAllUserData(tran); t.viewTable(); } }

### `tranViewTransaction`

```java
@Deprecated public static int tranViewTransaction( Transaction tran, int param_seq_num) throws OException
```

Deprecated.

**Parameters**
- tran - The transaction to display.
- param_seq_num - The side of the transaction to default the display

**Throws**
- OException

**AvsFunction:** SCRIPT_TRAN_ViewTransactionWithSide

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int callback_type, r, col, row, cell_type; Transaction tran; String s, name, format; Table t, t2, menu, returnt = Util.NULL_TABLE; ODateTime dt; callback_type = returnt.scriptDataGetCallbackType(); if (callback_type == SCRIPT_PANEL_CALLBACK_TYPE_ENUM.SCRIPT_PANEL_INIT.toInt()){ t = Table.tableNew("cell based table"); t.addCol("cell", COL_TYPE_ENUM.COL_CELL); r = t.addRow(); t.setCellString(1, r, "John Q. Smith", "bg=black,fg=green,symbol=PERSON"); r = t.addRow(); t.setCellInt(1, r, 83547, "bg=white,fg=blue,edit=1"); r = t.addRow(); t.setCellDate(1, r, 25672, ""); r = t.addRow(); t.setCellTime(1, r, 3600, ""); r = t.addRow(); t.setCellDouble(1, r, 1.2345, ""); r = t.addRow(); t2 = Table.tableNew("Embedded Table"); t.setCellTable(1, r, t2, "dblclick=1"); r = t.addRow(); tran = Transaction.retrieve(25080); t.setCellTran(1, r, tran, "dblclick=1"); r = t.addRow(); dt = ODateTime.dtNew(); dt.setDateTime(25672, 3600); t.setCellDateTime(1, r, dt, ""); r = t.addRow(); t.setCellString(1, r, "RED", "menu=COLOR,fg=RED"); t.scriptDataMoveListBox("top=25,left=4,right=5,bottom=5"); t.viewTable(); } else if (callback_type == SCRIPT_PANEL_CALLBACK_TYPE_ENUM.SCRIPT_PANEL_EDIT.toInt()){ col = returnt.scriptDataGetCallbackCol(); row = returnt.scriptDataGetCallbackRow(); s = returnt.scriptDataGetCallbackEditData(); name = returnt.scriptDataGetCallbackName(); format = returnt.getCellFormat(col, row); cell_type = returnt.getCellType(col, row); if (Str.equal(name, "COLOR") != 0){ returnt.setCellString(col, row, s, "menu=COLOR,fg="+s); } else if (cell_type == TABLE_COL_CELL_TYPE_ENUM.CELL_TYPE_STRING.toInt()){ returnt.setCellString(col, row, s, format); } else if (cell_type == TABLE_COL_CELL_TYPE_ENUM.CELL_TYPE_INT.toInt()){ returnt.setCellInt(col, row, Str.strToInt(s), format); } else if (callback_type == SCRIPT_PANEL_CALLBACK_TYPE_ENUM.SCRIPT_PANEL_MENU.toInt()){ col = returnt.scriptDataGetCallbackCol(); row = returnt.scriptDataGetCallbackRow(); s = returnt.scriptDataGetCallbackEditData(); name = returnt.scriptDataGetCallbackName(); menu = Table.tableNew("MENU Table"); menu.addCol("Color", COL_TYPE_ENUM.COL_STRING); menu.addNumRows(4); menu.setString(1, 1, "RED"); menu.setString(1, 2, "BLUE"); menu.setString(1, 3, "BLACK"); menu.setString(1, 4, "GREEN"); returnt.scriptDataSetMenu(menu); } else if (callback_type == SCRIPT_PANEL_CALLBACK_TYPE_ENUM.SCRIPT_PANEL_DBLCLICK.toInt()){ col = returnt.scriptDataGetCallbackCol(); row = returnt.scriptDataGetCallbackRow(); cell_type = returnt.getCellType(col, row); if (cell_type == TABLE_COL_CELL_TYPE_ENUM.CELL_TYPE_TABLE.toInt()){ returnt.getCellTable(col, row).viewTable(); } else if (cell_type == TABLE_COL_CELL_TYPE_ENUM.CELL_TYPE_TRAN.toInt()){ TradeMaint.tranViewTransaction(returnt.getCellTran(col, row)); } } } } }

### `tmaintGetAuxTranProcessTable`

```java
public static Table tmaintGetAuxTranProcessTable() throws OException
```

Returns the TMAINT auxiliary transaction process table. MINIMUM_SYSTEM_VERSION: V90R1

**Throws**
- OException - An OException is thrown on failure.

**AvsFunction:** TMAINT_GetAuxTranProcessTable

**Example:** package standard.process; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // // note: this is a quick sample on how the tmaint.getAuxTranProcessTable function // can be used, to work properly it expects the TMAINT structure to be set // up, which means that this script needs to be called from the core code. // int hedge_deal_num = 21033; // use your deal number for a hedge deal. int aux_process_row = 0; Table aux_process_table = TradeMaint.tmaintGetAuxTranProcessTable(); Table ab_tran = Table.tableNew( "abtran table" ); String err_str; DBaseTable.loadFromDbWithSQL( ab_tran, "tran_num, version_number", "ab_tran", "deal_tracking_num = " + hedge_deal_num + " and current_flag = 1" ); if ((1 != ab_tran.getNumRows()) || (aux_process_table == null)) { err_str = "Error cancelling hedge deal num "+hedge_deal_num; TradeMaint.tmaintFlogError( err_str ); OConsole.oprint("\n"); OConsole.oprint( err_str ); Util.exitFail(); } else { aux_process_row = aux_process_table.addRow(); aux_process_table.setInt( "tran_num", aux_process_row, ab_tran.getInt( 1, 1 ) ); aux_process_table.setInt( "process_to_status", aux_process_row, TRAN_STATUS_ENUM.TRAN_STATUS_CANCELLED.toInt() ); } aux_process_table.viewTable(); } }

### `efpPostingReversal`

```java
public static int efpPostingReversal( Transaction tran, int side, int seq_num_2) throws OException
```

This method reverses the posting of EFP. If the EFP was multi posted, where more than one EFP is associated with a future contract, all the EFPs posted together will be reversed. After calling this function, the transaction must be saved. This function should be called to reverse EFPs, if the EFPs were posted by setting the status to Posted and saving the transaction PREREQUISITES: EFP that will be reversed must be posted already. ASSOCIATED_GUI_PROCESS: The functionality implemented by this method is available through the EFP window. Posting reversal is available as a menu option under the maintenance and right click menu. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- tran - Transaction
- side - Financial side
- seq_num_2 - EFP number. This is a 0 based field.

**Returns:** Returns OLF_RETURN_SUCCEED on success.

**Throws**
- OException - Throws OException if the method cannot successfully revers the EFP posting.

**AvsFunction:** TMAINT_efpPostingReversal

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestPostingReversal implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; try { tran = Transaction.retrieve(30035); if (tran == null) { throw new OException ("Failed to retrieve tran 30035"); } TradeMaint.efpPostingReversal(tran, 2, 0); tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException oe) { OConsole.oprint (oe.toString()); } finally { if (tran != null) { tran.destroy(); } } } }

### `commodityValidateTran`

```java
public static OLF_RETURN_CODE commodityValidateTran( Table tran_and_args, Table validation_selection_list) throws OException
```

Allows the user to perform integrity checks on a table of transactions. The list of selectable integrity checks can be found in the COMM_DEAL_VALIDATION_ENUM enum. The caller is responsible for freeing the transactions. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- tran_and_args - Table of transactions in column one to be validated.
- validation_selection_list - Table of intergers in column one containing an enum from COMM_DEAL_VALIDATION_ENUM selecting the validation to perform.

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE on failure

**Throws**
- OException

**AvsFunction:** TMAINT_CommodityValidateTran

**Example:** package com.customer.dealvalidationframework; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DealValidationFrameworkScript implements IScript { public void execute(IContainerContext context) throws OException { Table validation_selection = null; Table trans = null; try { // setup the validation selections validation_selection = Table.tableNew("validation_selection"); validation_selection.addCol("validation_enum", COL_TYPE_ENUM.COL_INT); validation_selection.addRow(); validation_selection.setInt(1, 1, COMM_DEAL_VALIDATION_ENUM.COMM_DEAL_ALL_VALIDATIONS.toInt()); // setup the list of trans to validate trans = Table.tableNew("trans_and_args"); trans.addCol("tran", COL_TYPE_ENUM.COL_TRAN); trans.addRow(); trans.setTran(1, 1, Transaction.retrieve(38344)); trans.addRow(); trans.setTran(1, 2, Transaction.retrieve(38347)); // validate the trans TradeMaint.commodityValidateTran(trans, validation_selection); } catch (OException exception){ OConsole.oprint("Error during deal validation: " + exception.getMessage() + "\n"); Util.exitFail(); } finally { if ( null != validation_selection ) validation_selection.dispose(); if ( null != trans ) trans.dispose(); } } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt; Transaction tran; Instrument ins; int start_date, maturity_date; double notional, rate; argt = context.getArgumentsTable(); argt.printTable(); tran = TradeMaint.tmaintGetOrigTran(); ins = tran.getInsFromTran(); start_date = argt.getInt("Start Date", 1); maturity_date = argt.getInt("Maturity Date", 1); notional = argt.getDouble("Roll Amount", 1); rate = argt.getDouble("Rate %", 1); ins.setStartDate(start_date); ins.setMatDate(maturity_date); ins.setNotnl(notional); ins.setFixedRate(rate); // This function will do nothing if the param is floating TradeMaint.tmaintAddTran(tran, TRAN_TYPE_ENUM.TRAN_TYPE_ROLL.toInt()); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt; Transaction tran; Instrument ins; int start_date, maturity_date; double notional, rate; argt = context.getArgumentsTable(); argt.printTable(); tran = TradeMaint.tmaintGetOrigTran(); ins = tran.getInsFromTran(); start_date = argt.getInt("Start Date", 1); maturity_date = argt.getInt("Maturity Date", 1); notional = argt.getDouble("Roll Amount", 1); rate = argt.getDouble("Rate %", 1); ins.setStartDate(start_date); ins.setMatDate(maturity_date); ins.setNotnl(notional); ins.setFixedRate(rate); // This function will do nothing if the param is floating TradeMaint.tmaintAddTran(tran, TRAN_TYPE_ENUM.TRAN_TYPE_ROLL.toInt(), 0); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt; Transaction tran; Instrument ins; int start_date, maturity_date; double notional, rate; argt = context.getArgumentsTable(); argt.printTable(); tran = TradeMaint.tmaintGetOrigTran(); ins = tran.getInsFromTran(); start_date = argt.getInt("Start Date", 1); maturity_date = argt.getInt("Maturity Date", 1); notional = argt.getDouble("Roll Amount", 1); rate = argt.getDouble("Rate %", 1); ins.setStartDate(start_date); ins.setMatDate(maturity_date); ins.setNotnl(notional); ins.setFixedRate(rate); // This function will do nothing if the param is floating TradeMaint.tmaintAddTran(tran, TRAN_TYPE_ENUM.TRAN_TYPE_ROLL.toInt(), 0, 0); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins; Transaction orig_tran = Util.NULL_TRAN; String err_str; Table param_table, profile_table; double contract_size; int delivery_type; // Get contract size and delivery type (for template lookup) ins = orig_tran.getInsFromTran(); if (Instrument.isNull(ins) != 0){ err_str = "Future transaction is missing master ins\n"; TradeMaint.tmaintFlogError(err_str); Util.exitFail(); } param_table = ins.paramToTable(); profile_table = ins.profileToTable(); delivery_type = param_table.getInt("delivery_type", 1); contract_size = profile_table.getDouble("notnl", 1); param_table.destroy(); profile_table.destroy(); orig_tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Import Triggers via TradeMaint.tmaintpostEfpTrigger // // Deals are identified by their external_deal_ref, which is the unique // ID of the deal within the customer's system. It's stored as // a tran-info field in Enterprise. Table deal_tbl = Util.NULL_TABLE, bad_Deal_Table; int num_actions_processed, num_actions_successful, deal_num, valid_error_log = 0; String rec_num, time_stamp, external_deal_ref, error_log_table_name = ""; SQLHandle ssql; ssql = DBMaint.ssqlNew(); deal_tbl.addCol("tran_num", COL_TYPE_ENUM.COL_INT); bad_Deal_Table = Table.tableNew(); bad_Deal_Table.addCol("tran_num", COL_TYPE_ENUM.COL_INT); num_actions_processed = 0; num_actions_successful = 0; // For each record in user-table... for (int r = 1; r <= deal_tbl.getNumRows(); r++){ rec_num = deal_tbl.getString("rec_num", r); time_stamp = deal_tbl.getString("time_stamp", r); external_deal_ref = deal_tbl.getString("external_deal_ref", r); deal_num = Str.strToInt(deal_tbl.getString("deal_num", r)); if (deal_num <= 0){ // no deal num - external_deal_ref must be valid - lookup via external_deal_ref if (Str.isEmpty(external_deal_ref) != 0){ Transaction.importlogError( error_log_table_name, // name of error-log database table valid_error_log, // valid error-log table specified? write to file if not rec_num, // current record number external_deal_ref, // external deal ref "", // date String "E", // event type - error "EquivaTriggerImport - no deal specified"); OConsole.oprint("\nEquivaTriggerImport - no deal specified\n"); DBMaint.execSql(ssql, "update USER_Import_Trigger set import_status = '-1' where rec_num = '" + rec_num + "'"); continue; } } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Adds Transaction Event to Transaction in Database(Not Memory) Table tblTE; Transaction tran; tran = Transaction.retrieve(23836); int retval = TradeMaint.tmaintAddTriggerEvent(tran, 250.0, 5.20, 1); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessfully Added Transaction Event"); tblTE = tran.getTranEventTable(); //See last row for added Tran Event tblTE.viewTable(); tblTE.destroy(); } else { OConsole.oprint("\nUnable to Add Transaction Event"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Adds Transaction Event to Transaction in Database(Not Memory) Table tblTE; Transaction tran; tran = Transaction.retrieve(23836); int retval = TradeMaint.tmaintAddTriggerEvent(tran, 250.0, 5.20, 1, -1); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessfully Added Transaction Event"); tblTE = tran.getTranEventTable(); //See last row for added Tran Event tblTE.viewTable(); tblTE.destroy(); } else { OConsole.oprint("\nUnable to Add Transaction Event"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int EFP_tran_num = 0; Transaction tran; Instrument ins; Table profile_tbl; double notnl; // snippet to add event for posting of entire EFP deal volume at a price of 42.00 tran = Transaction.retrieve(EFP_tran_num); //<put an EFP tran num here> ins = tran.getInsFromTran(); profile_tbl = ins.profileToTable(); notnl = profile_tbl.getDouble("notnl", 1); profile_tbl.destroy(); if (TradeMaint.tmaintAddEFPPostingEvent(tran, notnl, 42.00, 0) == 0){ OConsole.oprint("ERROR: Posting event not added\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int EFP_tran_num = 0; Transaction tran; Instrument ins; Table profile_tbl; double notnl; // snippet to add event for posting of entire EFP deal volume at a price of 42.00 tran = Transaction.retrieve(EFP_tran_num); //<put an EFP tran num here> ins = tran.getInsFromTran(); profile_tbl = ins.profileToTable(); notnl = profile_tbl.getDouble("notnl", 1); profile_tbl.destroy(); if (TradeMaint.tmaintAddEFPPostingEvent(tran, notnl, 42.00, 0, -1) == 0){ OConsole.oprint("ERROR: Posting event not added\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran; Instrument ins; Table profile_tbl; double notnl; // snippet to add event for first trigger -- triggering of entire EFP deal volume at a price of 42.00. Deletes old trigger event first. tran_num = 0; //<put an EFP tran num here> tran = Transaction.retrieve(tran_num); ins = tran.getInsFromTran(); profile_tbl = ins.profileToTable(); notnl = profile_tbl.getDouble("notnl", 1); profile_tbl.destroy(); if (TradeMaint.tmaintDeleteTriggerEvents(tran_num, 1) == 0){ OConsole.oprint("ERROR: Unable to delete prior trigger event\n"); } else { if (TradeMaint.tmaintAddTriggerEvent(tran, notnl, 42.00, 1) == 0){ OConsole.oprint("ERROR: Trigger event not added\n"); } } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran; Instrument ins; Table profile_tbl; double notnl; // snippet to add event for first trigger -- triggering of entire EFP deal volume at a price of 42.00. Deletes old trigger event first. tran_num = 0; //<put an EFP tran num here> tran = Transaction.retrieve(tran_num); ins = tran.getInsFromTran(); profile_tbl = ins.profileToTable(); notnl = profile_tbl.getDouble("notnl", 1); profile_tbl.destroy(); if (TradeMaint.tmaintDeleteTriggerEvents(tran_num, 1, 0) == 0){ OConsole.oprint("ERROR: Unable to delete prior trigger event\n"); } else { if (TradeMaint.tmaintAddTriggerEvent(tran, notnl, 42.00, 1) == 0){ OConsole.oprint("ERROR: Trigger event not added\n"); } } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int future_tran_num, efp_tran_num; Transaction future_tran, efp_tran; // Reassign Future to given EFP // Future can currently be associated with a canceled EFP, or no EFP at all future_tran_num = 0; //<tran number of a valid future> future_tran = Transaction.retrieve(future_tran_num); efp_tran_num = 0;//<tran number of valid efp to associate with this future> efp_tran = Transaction.retrieve(efp_tran_num); // associate future with first trigger of efp_tran if (TradeMaint.tmaintEFPUpdateAssoc(future_tran, efp_tran) == 0){ OConsole.oprint("Failed to update associations for replacement EFP Tran " + efp_tran_num + " and future " + future_tran_num + "\n"); } else { OConsole.oprint("Updated associations for replacement EFP Tran " + efp_tran_num + " and future " + future_tran_num + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int future_tran_num, efp_tran_num; Transaction future_tran, efp_tran; // Reassign Future to given EFP // Future can currently be associated with a canceled EFP, or no EFP at all future_tran_num = 0; //<tran number of a valid future> future_tran = Transaction.retrieve(future_tran_num); efp_tran_num = 0;//<tran number of valid efp to associate with this future> efp_tran = Transaction.retrieve(efp_tran_num); // associate future with first trigger of efp_tran if (TradeMaint.tmaintEFPUpdateAssoc(future_tran, efp_tran, 0) == 0){ OConsole.oprint("Failed to update associations for replacement EFP Tran " + efp_tran_num + " and future " + future_tran_num + "\n"); } else { OConsole.oprint("Updated associations for replacement EFP Tran " + efp_tran_num + " and future " + future_tran_num + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today; Table expired_table, non_expired_table; today = OCalendar.today(); expired_table = TradeMaint.tmaintCreateEvergreenTable(1); non_expired_table = TradeMaint.tmaintCreateEvergreenTable(0); TradeMaint.tmaintLoadEvergreens(expired_table, Util.NULL_TABLE, today); expired_table.viewTable(); TradeMaint.tmaintProcessEvergreens(expired_table); TradeMaint.tmaintLoadEvergreens(expired_table, non_expired_table, today); expired_table.viewTable(); non_expired_table.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today; Table expired_table, non_expired_table; today = OCalendar.today(); expired_table = TradeMaint.tmaintCreateEvergreenTable(1); non_expired_table = TradeMaint.tmaintCreateEvergreenTable(0); TradeMaint.tmaintLoadEvergreens(expired_table, Util.NULL_TABLE, today); expired_table.viewTable(); TradeMaint.tmaintProcessEvergreens(expired_table); TradeMaint.tmaintLoadEvergreens(expired_table, non_expired_table, today, 0); expired_table.viewTable(); non_expired_table.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TradeMaint.tmaintUpdateCreditDerivIndexes(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = TradeMaint.cdsImportCreditDerivSetup("c:\\test_import_cds_annex.csv", 1); // test retval for failure } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = TradeMaint.cdsExportCreditDerivSetup("c:\\test_export_cds_annex.csv", 1); // test retval for failure } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int audit, today, qid, no_save = 0; Table log, argt; argt = context.getArgumentsTable(); // Note: The below example is an excerpt from STD_Transaction_Regeneration.mls. // audit = 0; audit = 1; today = OCalendar.today(); qid = argt.getInt("QueryId", 1); log = Table.tableNew(); TradeMaint.tmaintRefreshStructGivenQuery(qid, today, log, no_save, audit); log.viewTable(); Report.reportStart("Transaction_Regeneration.txt", "Transaction Regeneration"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int audit, today, qid, no_save = 0; Table log, argt; argt = context.getArgumentsTable(); // Note: The below example is an excerpt from STD_Transaction_Regeneration.mls. // audit = 0; audit = 1; today = OCalendar.today(); qid = argt.getInt("QueryId", 1); log = Table.tableNew(); TradeMaint.tmaintRefreshStructGivenQuery(qid, today, log, no_save, audit, 1); log.viewTable(); Report.reportStart("Transaction_Regeneration.txt", "Transaction Regeneration"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblLog, argt = Util.NULL_TABLE; int qid, retval; if (argt.getNumCols() < 1){ OConsole.oprint("\nMust run with parameter script"); } else { argt.getInt("qid", 1); qid = 0; tblLog = Table.tableNew(); retval = TradeMaint.tmaintInsertInsFromBlob(qid, tblLog); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessful insert of Blob"); } else { OConsole.oprint("\nFailed to insert Blob. Check Log Table for errors"); tblLog.viewTable(); } tblLog.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, no_save, audit, today, deal_num; Table argt, log, header; argt = context.getArgumentsTable(); //The following example is an excerpt from STD_Refix_Cash_Month_Reset.mls qid = argt.getInt("QueryId", 1); log = Table.tableNew(); // set no_save to 1 to not save converted trades // set no_save to 0 to save converted trades no_save = 1; // set audit to 1 to get a detail audit report of all changes audit = 1; today = OCalendar.today(); TradeMaint.tmaintRefixCashMonthReset(qid, log); log.viewTable(); Report.reportStart("refix_cash_reset.txt", "Refix Cash Month Reset"); // each line of the log file may be just a comment or it may be a difference table header = Table.tableNew(); deal_num = -1; header = Table.tableNew(); header.addCol("log_message", COL_TYPE_ENUM.COL_STRING); header.addCol("deal_tracking_num", COL_TYPE_ENUM.COL_INT); header.formatSetWidth("log_message", 35); header.addRow(); for (int i = 1; i <= log.getNumRows(); i++){ if (log.getInt("error", i) == 1){ header.setString("log_message", 1, log.getString("log_message", i)); header.setInt("deal_tracking_num", 1, log.getInt("deal_tracking_num", i)); header.formatSetWidth("log_message", 100); Report.printTableToReport(header, REPORT_ADD_ENUM.APPEND_PAGE); header.formatSetWidth("log_message", 35); continue; } if (deal_num != log.getInt("deal_tracking_num", i)){ deal_num = log.getInt("deal_tracking_num", i); if (deal_num <= 0){ header.setString("log_message", 1, log.getString("log_message", i)); header.setInt("deal_tracking_num", 1, 0); } else { header.setString("log_message", 1, "\n\n**Refixed deal_tracking_num "); header.setInt("deal_tracking_num", 1, log.getInt("deal_tracking_num", i)); } Report.printTableToReport(header, REPORT_ADD_ENUM.APPEND_PAGE); } if (Table.isTableValid(log.getTable("audit_table", i)) == 1){ Report.printTableToReport(log.getTable("audit_table", i), REPORT_ADD_ENUM.APPEND_PAGE); } } Report.reportEnd(); log.destroy(); header.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int no_save, audit, today, qid, ref_int, date_int; Table log, argt, prices; argt = context.getArgumentsTable(); no_save = 0; audit = 1; log = Table.tableNew(); today = OCalendar.today(); qid = argt.getInt("QueryId", 1); prices = Table.tableNew(); prices.addCol("index", COL_TYPE_ENUM.COL_INT); prices.addCol("source", COL_TYPE_ENUM.COL_INT); prices.addCol("rfis_date", COL_TYPE_ENUM.COL_INT); prices.addCol("rate", COL_TYPE_ENUM.COL_DOUBLE); prices.addCol("reset_date", COL_TYPE_ENUM.COL_INT); prices.addRow(); // set your values here ref_int = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "WTIPL.USD"); prices.setInt("index", 1, ref_int); ref_int = Ref.getValue(SHM_USR_TABLES_ENUM.REF_SOURCE_TABLE, "PLATTS"); prices.setInt("source", 1, ref_int); date_int = OCalendar.strToDate("09/24/99"); prices.setInt("rfis_date", 1, date_int); prices.setDouble("rate", 1, 21.855); date_int = OCalendar.strToDate("09/01/99"); prices.setInt("reset_date", 1, date_int); TradeMaint.tmaintFixupFixings(qid, prices, log, no_save, audit); // views the log file log.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, retval; Table tblTrades; tblTrades = Table.tableNew(); tblTrades.addCol("deal_num", COL_TYPE_ENUM.COL_INT); tblTrades.addNumRows(2); tblTrades.setInt(1, 1, 36621); tblTrades.setInt(1, 1, 36624); qid = Query.tableQueryInsert(tblTrades, 1); retval = TradeMaint.tmaintRebookTradeGivenQuery(qid); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nRebooked Trades"); } else { OConsole.oprint("\nFailed to Rebook Trades"); } } }
```

```java
Deprecated function see description for details
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table trans_to_regen_tbl, log; int qid, today, retval, stat; trans_to_regen_tbl = Table.tableNew(); stat = TradeMaint.tmaintGetTranNeedingRegen(trans_to_regen_tbl); // do error handling if stat != OLF_RETURN_CODE.OLF_RETURN_SUCCEED // Put tran's into a query that TradeMaint.tmaintRefreshStructGivenQuery can read them from qid = Query.tableQueryInsert(trans_to_regen_tbl, 1); // do error handling if qid is zero today = OCalendar.today(); log = Table.tableNew(); // Regenerate "stale" trades retval = TradeMaint.tmaintRefreshStructGivenQuery(qid, today, log, 0, 1); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, retval, today, nop; Table log_table; today = OCalendar.today(); qid = Query.run("Bond_Regen_list"); nop = 1; log_table = Table.tableNew(); retval = TradeMaint.tmaintBondTranRefreshGivenQuery(qid, today, log_table, nop); if (retval == 0){ OConsole.oprint("Error: Unable to Load Some deals\n"); } else { OConsole.oprint("Deals Processed Check Log Table for Details\n"); log_table.viewTable(); } log_table.destroy(); Query.clear(qid); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String strEndDate, strPipeline = "", strZone = "", strLocation = ""; int endDate = 0, retval, row, lastRow = 0, tranNum = 0, startDate = 0, dealNum = 0; Table tranInfo_table = Util.NULL_TABLE, daily_table = Util.NULL_TABLE; double rollVolume = 0; //strEndDate = OCalendar.formatJdForDbAccess(endDate); // When Last Processed field is of date type strEndDate = Str.intToStr(endDate); // When Last Processed field is of integer type tranInfo_table.setString("value", lastRow, strEndDate); retval = Transaction.insertTranInfo(tranInfo_table, tranNum); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Failed to update Tran Info table.\n"); } for (int j = startDate; j <= endDate; j++){ row = j - startDate + 1; daily_table.addRow(); daily_table.setString("pipeline", row, strPipeline); daily_table.setString("zone", row, strZone); daily_table.setString("location", row, strLocation); daily_table.setString("date", row, OCalendar.formatJdForDbAccess(j)); daily_table.setDouble("volume", row, rollVolume); daily_table.setString("daily_type", row, "C"); daily_table.setInt("deal_num", row, dealNum); } if (daily_table.getNumRows() > 0){ retval = TradeMaint.tmaintImportDailyDeliveryFromTable(daily_table, ""); } else { OConsole.oprint("Import table is empty, nothing to import.\n"); } tranInfo_table.destroy(); daily_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String report_dir, filename, err_str, end_string, log_file = ""; Table vols = Util.NULL_TABLE, emt_table = Util.NULL_TABLE, ab_emt_table = Util.NULL_TABLE, dgzl_table = Util.NULL_TABLE; int today, retval; // Adjust the Volumes today = OCalendar.today(); report_dir = Util.reportGetDirForDate(today); filename = report_dir + "/tmp_elect_vols.txt"; vols.hideTitles(); vols.hideColNames(); vols.printTableDumpToFile(filename); retval = TradeMaint.tmaintImportDailyDelivery(filename); if (retval < 0){ err_str = "Error: Unable to Update all of the Delivered Volumes in Enterprise"; Util.errorWriteString(log_file, err_str); end_string = "END : MAIN -> Run Log Report for script, Load Electricity Schedules <-"; Util.errorWriteString(log_file, end_string); emt_table.destroy(); ab_emt_table.destroy(); vols.destroy(); dgzl_table.destroy(); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_inv_rows = 0, tran_num, pfolio, loc_id, index, retval, today, user_id = 0; double last_position, new_position; Table inv_rec_table = Util.NULL_TABLE, auth_up = Util.NULL_TABLE; today = OCalendar.today(); // once more through inv table and check each new position // against the old position. If different, save to database and enter log entry for (int j = 1; j <= num_inv_rows; j++){ last_position = inv_rec_table.getDouble("pos_col", j); new_position = inv_rec_table.getDouble("new_pos_col", j); if (last_position == new_position){ // no changes continue; } tran_num = inv_rec_table.getInt("tran_col", j); pfolio = inv_rec_table.getInt("pfolio_col", j); loc_id = inv_rec_table.getInt("loc_id_col", j); retval = TradeMaint.tmaintupdateEngyDeliveryInventory(tran_num, user_id, new_position); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // already printed error message so just dont log and continue ... continue; } auth_up.clearRows(); // log to user table index = auth_up.addRow(); auth_up.setInt(1, index, pfolio); auth_up.setInt(2, index, loc_id); auth_up.setDouble(3, index, last_position); auth_up.setDouble(4, index, new_position); auth_up.setInt(5, index, tran_num); auth_up.setDateTimeByParts(6, index, today, 0); DBUserTable.insert(auth_up); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, subgroup_id; location_id = 40003; subgroup_id = TradeMaint.gpidxSubgroupFromLocation(location_id); //enter valid location here OConsole.oprint (subgroup_id); } }
```

```java
package com.customer.rkoche; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table affected_index, hedge_table, trade_delta, hedge_delta, hedge_vols, item_list, argt; Instrument trade_ins, hedge_ins; Transaction hedge_tran; int num_hedges; argt = TradeMaint.hedgeCreateArgt(); hedge_table = TradeMaint.hedgeGetHedgeTable(argt); hedge_tran = TradeMaint.hedgeGetHedge(hedge_table, 312); num_hedges = TradeMaint.hedgeGetNumHedges(hedge_table); item_list = Table.tableNew(); trade_ins = TradeMaint.hedgeGetTrade(argt); hedge_ins = hedge_tran.getInsFromTran(); trade_delta = TradeMaint.hedgeComputeTradeDelta(trade_ins); hedge_delta = TradeMaint.hedgeComputeHedgeDelta(hedge_ins); hedge_vols = TradeMaint.hedgeComputeHedgeVolumes(hedge_delta, trade_delta); TradeMaint.hedgeSetVolumesOnHedge(hedge_ins, 0, hedge_vols, 0); TradeMaint.hedgeApplyTradeParameters(trade_ins, hedge_ins, item_list); affected_index = TradeMaint.hedgeAdjustTradeDelta(trade_delta, hedge_delta, hedge_vols); affected_index.viewTable(); affected_index.destroy(); trade_delta.destroy(); hedge_delta.destroy(); hedge_vols.destroy(); item_list.destroy(); argt.destroy(); } }
```

```java
package com.customer.rkoche; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table affected_index, hedge_table, trade_delta, hedge_delta, hedge_vols, argt; Instrument trade_ins, hedge_ins; Transaction hedge_tran; int num_hedges; argt = TradeMaint.hedgeCreateArgt(); hedge_table = TradeMaint.hedgeGetHedgeTable(argt); hedge_tran = TradeMaint.hedgeGetHedge(hedge_table, 312); num_hedges = TradeMaint.hedgeGetNumHedges(hedge_table); trade_ins = TradeMaint.hedgeGetTrade(argt); hedge_ins = hedge_tran.getInsFromTran(); trade_delta = TradeMaint.hedgeComputeTradeDelta(trade_ins); hedge_delta = TradeMaint.hedgeComputeHedgeDelta(hedge_ins); hedge_vols = TradeMaint.hedgeComputeHedgeVolumes(hedge_delta, trade_delta); TradeMaint.hedgeSetVolumesOnHedge(hedge_ins, 0, hedge_vols, 0); TradeMaint.hedgeApplyTradeParameters(trade_ins, hedge_ins); affected_index = TradeMaint.hedgeAdjustTradeDelta(trade_delta, hedge_delta, hedge_vols); affected_index.viewTable(); affected_index.destroy(); trade_delta.destroy(); hedge_delta.destroy(); hedge_vols.destroy(); argt.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String filename, start_str, end_str, prod_str, bs_str, loc_str; int bs_id; Table argt, t; Transaction tran; Instrument ins_data; argt = context.getArgumentsTable(); filename = "hedge_script.log"; Util.errorInitLog(filename); start_str = "Starting Hedge_Power.mls"; end_str = "Leaving Hedge_Power.mls"; Util.errorWriteString(filename, start_str); ins_data = TradeMaint.hedgeGetTrade(argt); tran = Transaction.getTranFromIns(ins_data); t = TradeMaint.hedgeCreateHedgeTable(); TradeMaint.hedgeSetHedgeTable(argt, t); // Get the Product and Location prod_str = tran.getField(TRANF_FIELD.TRANF_PWR_PRODUCT.toInt(), 0, ""); bs_str = tran.getField(TRANF_FIELD.TRANF_BUY_SELL.toInt(), 0, ""); bs_id = Ref.getValue(SHM_USR_TABLES_ENUM.BUY_SELL_TABLE, bs_str); loc_str = tran.getField(TRANF_FIELD.TRANF_POR_LOCATION.toInt(), 0, ""); if (Str.equal(loc_str, "") == 1){ loc_str = tran.getField(TRANF_FIELD.TRANF_POD_LOCATION.toInt(), 0, ""); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String full_ins_type_str, ins_type_str, ext_pfolio_str; Transaction hedge_tran, tran = Util.NULL_TRAN; Instrument hedge_ins_data, ins_data = Util.NULL_INS_DATA; Table hedge_config = Util.NULL_TABLE, t = Util.NULL_TABLE; int ext_pfolio; full_ins_type_str = tran.getField(TRANF_FIELD.TRANF_INS_TYPE.toInt(), 0, ""); ins_type_str = Str.substr(full_ins_type_str, 0, 3); if (Str.equal(ins_type_str, "PO-") == 1){ hedge_tran = tran.copy(); hedge_ins_data = hedge_tran.getInsFromTran(); tran.flipBuySell(); ext_pfolio_str = hedge_config.getString("option_pfolio", 1); ext_pfolio = Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, ext_pfolio_str); hedge_ins_data.setInternalBunit(ins_data.getInternalBunit()); hedge_ins_data.setInternalLentity(ins_data.getInternalLentity()); hedge_ins_data.setInternalPortfolio(ins_data.getInternalPortfolio()); hedge_ins_data.setExternalBunit(ins_data.getInternalBunit()); hedge_ins_data.setExternalLentity(ins_data.getInternalLentity()); hedge_ins_data.setExternalPortfolio(ext_pfolio); hedge_tran.setField(TRANF_FIELD.TRANF_PREMIUM.toInt(), 0, "", "0.0"); TradeMaint.hedgeSetHedgeForTrade(t, hedge_tran, 2); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String full_ins_type_str, ins_type_str, ext_pfolio_str; Transaction hedge_tran, tran = Util.NULL_TRAN; Instrument hedge_ins_data, ins_data = Util.NULL_INS_DATA; Table hedge_config = Util.NULL_TABLE, t = Util.NULL_TABLE; int ext_pfolio; full_ins_type_str = tran.getField(TRANF_FIELD.TRANF_INS_TYPE.toInt(), 0, ""); ins_type_str = Str.substr(full_ins_type_str, 0, 3); if (Str.equal(ins_type_str, "PO-") == 1){ hedge_tran = tran.copy(); hedge_ins_data = hedge_tran.getInsFromTran(); tran.flipBuySell(); ext_pfolio_str = hedge_config.getString("option_pfolio", 1); ext_pfolio = Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, ext_pfolio_str); hedge_ins_data.setInternalBunit(ins_data.getInternalBunit()); hedge_ins_data.setInternalLentity(ins_data.getInternalLentity()); hedge_ins_data.setInternalPortfolio(ins_data.getInternalPortfolio()); hedge_ins_data.setExternalBunit(ins_data.getInternalBunit()); hedge_ins_data.setExternalLentity(ins_data.getInternalLentity()); hedge_ins_data.setExternalPortfolio(ext_pfolio); hedge_tran.setField(TRANF_FIELD.TRANF_PREMIUM.toInt(), 0, "", "0.0"); TradeMaint.hedgeSetHedgeForTrade(t, hedge_tran, 2, 0.0); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String full_ins_type_str, ins_type_str, ext_pfolio_str; Transaction hedge_tran, tran = Util.NULL_TRAN; Instrument hedge_ins_data, ins_data = Util.NULL_INS_DATA; Table hedge_config = Util.NULL_TABLE, t = Util.NULL_TABLE; int ext_pfolio; full_ins_type_str = tran.getField(TRANF_FIELD.TRANF_INS_TYPE.toInt(), 0, ""); ins_type_str = Str.substr(full_ins_type_str, 0, 3); if (Str.equal(ins_type_str, "PO-") == 1){ hedge_tran = tran.copy(); hedge_ins_data = hedge_tran.getInsFromTran(); tran.flipBuySell(); ext_pfolio_str = hedge_config.getString("option_pfolio", 1); ext_pfolio = Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, ext_pfolio_str); hedge_ins_data.setInternalBunit(ins_data.getInternalBunit()); hedge_ins_data.setInternalLentity(ins_data.getInternalLentity()); hedge_ins_data.setInternalPortfolio(ins_data.getInternalPortfolio()); hedge_ins_data.setExternalBunit(ins_data.getInternalBunit()); hedge_ins_data.setExternalLentity(ins_data.getInternalLentity()); hedge_ins_data.setExternalPortfolio(ext_pfolio); hedge_tran.setField(TRANF_FIELD.TRANF_PREMIUM.toInt(), 0, "", "0.0"); TradeMaint.hedgeSetHedgeForTrade(t, hedge_tran, 2, 0.0, Util.NULL_TABLE); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String filename, start_str, end_str, prod_str, bs_str, loc_str; Instrument ins_data; Table argt = Util.NULL_TABLE, t; Transaction tran; int bs_id; filename = "hedge_script.log"; Util.errorInitLog(filename); start_str = "Starting Hedge_Power.mls"; end_str = "Leaving Hedge_Power.mls"; Util.errorWriteString(filename, start_str); ins_data = TradeMaint.hedgeGetTrade(argt); tran = Transaction.getTranFromIns(ins_data); t = TradeMaint.hedgeCreateHedgeTable(); TradeMaint.hedgeSetHedgeTable(argt, t); // Get the Product and Location prod_str = tran.getField(TRANF_FIELD.TRANF_PWR_PRODUCT.toInt(), 0, ""); bs_str = tran.getField(TRANF_FIELD.TRANF_BUY_SELL.toInt(), 0, ""); bs_id = Ref.getValue(SHM_USR_TABLES_ENUM.BUY_SELL_TABLE, bs_str); loc_str = tran.getField(TRANF_FIELD.TRANF_POR_LOCATION.toInt(), 0, ""); if (Str.equal(loc_str, "") == 1){ loc_str = tran.getField(TRANF_FIELD.TRANF_POD_LOCATION.toInt(), 0, ""); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction hedge1, tran1; int retval; hedge1 = Transaction.retrieve(23645); tran1 = Transaction.retrieve(23678); retval = TradeMaint.hedgeUpdateLink(hedge1, tran1, 1, 2); // link retval = TradeMaint.hedgeUnLink(hedge1, tran1); // unlink // see results of operation in the hedge_association table. hedge1.destroy(); tran1.destroy(); OConsole.oprint ("Done\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, hedge_tran_num, retval; Transaction tran, hedge_tran; tran_num = 0; //<fill in with tran-num of transaction to be hedged> hedge_tran_num = 0; //<fill in with tran-num of hedge transaction> // In real code for Transaction.retrieve, test with Transaction.isNull // afterward to verify success tran = Transaction.retrieve(tran_num); hedge_tran = Transaction.retrieve(hedge_tran_num); retval = TradeMaint.hedgeUpdateLink(hedge_tran, tran); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint ("Hedged successfully\n"); retval = TradeMaint.hedgeUpdateLink(hedge_tran, hedge_tran); if (retval == 1){ OConsole.oprint ("Hedge-link broken successfully\n"); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, hedge_tran_num, retval; Transaction tran, hedge_tran; tran_num = 0; //<fill in with tran-num of transaction to be hedged> hedge_tran_num = 0; //<fill in with tran-num of hedge transaction> // In real code for Transaction.retrieve, test with Transaction.isNull // afterward to verify success tran = Transaction.retrieve(tran_num); hedge_tran = Transaction.retrieve(hedge_tran_num); retval = TradeMaint.hedgeUpdateLink(hedge_tran, tran, 0); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint ("Hedged successfully\n"); retval = TradeMaint.hedgeUpdateLink(hedge_tran, hedge_tran, 0); if (retval == 1){ OConsole.oprint ("Hedge-link broken successfully\n"); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, hedge_tran_num, retval; Transaction tran, hedge_tran; tran_num = 0; //<fill in with tran-num of transaction to be hedged> hedge_tran_num = 0; //<fill in with tran-num of hedge transaction> // In real code for Transaction.retrieve, test with Transaction.isNull // afterward to verify success tran = Transaction.retrieve(tran_num); hedge_tran = Transaction.retrieve(hedge_tran_num); retval = TradeMaint.hedgeUpdateLink(hedge_tran, tran, 0, 0); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint ("Hedged successfully\n"); retval = TradeMaint.hedgeUpdateLink(hedge_tran, hedge_tran, 0, 0); if (retval == 1){ OConsole.oprint ("Hedge-link broken successfully\n"); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, hedge_tran_num, retval; Transaction tran, hedge_tran; tran_num = 0; //<fill in with tran-num of transaction to be hedged> hedge_tran_num = 0; //<fill in with tran-num of hedge transaction> // In real code for Transaction.retrieve, test with Transaction.isNull // afterward to verify success tran = Transaction.retrieve(tran_num); hedge_tran = Transaction.retrieve(hedge_tran_num); retval = TradeMaint.hedgeUpdateLink(hedge_tran, tran, 0, 0, 0); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint ("Hedged successfully\n"); retval = TradeMaint.hedgeUpdateLink(hedge_tran, hedge_tran, 0, 0, 0); if (retval == 1){ OConsole.oprint ("Hedge-link broken successfully\n"); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, hedge_tran_num, retval; Transaction tran, hedge_tran; tran_num = 0; //<fill in with tran-num of transaction to be hedged> hedge_tran_num = 0; //<fill in with tran-num of hedge transaction> // In real code for Transaction.retrieve, test with Transaction.isNull // afterward to verify success tran = Transaction.retrieve(tran_num); hedge_tran = Transaction.retrieve(hedge_tran_num); retval = TradeMaint.hedgeUpdateLink(hedge_tran, tran, 0, 0, 0, 0); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint ("Hedged successfully\n"); retval = TradeMaint.hedgeUpdateLink(hedge_tran, hedge_tran, 0, 0, 0, 0); if (retval == 1){ OConsole.oprint ("Hedge-link broken successfully\n"); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, hedge_tran_num, retval; Transaction tran, hedge_tran; tran_num = 0; //<fill in with tran-num of transaction to be hedged> hedge_tran_num = 0; //<fill in with tran-num of hedge transaction> // In real code for Transaction.retrieve, test with Transaction.isNull // afterward to verify success tran = Transaction.retrieve(tran_num); hedge_tran = Transaction.retrieve(hedge_tran_num); retval = TradeMaint.hedgeUpdateLink(hedge_tran, tran, 0, 0, 0, 0, 0); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint ("Hedged successfully\n"); retval = TradeMaint.hedgeUpdateLink(hedge_tran, hedge_tran, 0, 0, 0, 0, 0); if (retval == 1){ OConsole.oprint ("Hedge-link broken successfully\n"); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, hedge_tran_num, retval; Transaction tran, hedge_tran; tran_num = 0; //<fill in with tran-num of transaction to be hedged> hedge_tran_num = 0; //<fill in with tran-num of hedge transaction> // In real code for Transaction.retrieve, test with Transaction.isNull // afterward to verify success tran = Transaction.retrieve(tran_num); hedge_tran = Transaction.retrieve(hedge_tran_num); retval = TradeMaint.hedgeUpdateLink(hedge_tran, tran, 0, 0, 0, 0, 0.0); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint ("Hedged successfully\n"); retval = TradeMaint.hedgeUpdateLink(hedge_tran, hedge_tran, 0, 0, 0, 0, 0.0); if (retval == 1){ OConsole.oprint ("Hedge-link broken successfully\n"); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, hedge_tran_num, retval; Transaction tran, hedge_tran; tran_num = 0; //<fill in with tran-num of transaction to be hedged> hedge_tran_num = 0; //<fill in with tran-num of hedge transaction> // In real code for Transaction.retrieve, test with Transaction.isNull // afterward to verify success tran = Transaction.retrieve(tran_num); hedge_tran = Transaction.retrieve(hedge_tran_num); retval = TradeMaint.hedgeUpdateLink(hedge_tran, tran, 0, 0, 0, 0, 0.0, 0.0); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint ("Hedged successfully\n"); retval = TradeMaint.hedgeUpdateLink(hedge_tran, hedge_tran, 0, 0, 0, 0, 0.0, 0.0); if (retval == 1){ OConsole.oprint ("Hedge-link broken successfully\n"); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, hedge_tran_num, retval; Transaction tran, hedge_tran; tran_num = 0; //<fill in with tran-num of transaction to be hedged> hedge_tran_num = 0; //<fill in with tran-num of hedge transaction> // In real code for Transaction.retrieve, test with Transaction.isNull // afterward to verify success tran = Transaction.retrieve(tran_num); hedge_tran = Transaction.retrieve(hedge_tran_num); retval = TradeMaint.hedgeUpdateLink(hedge_tran, tran, 0, 0, 0, 0, 0.0, 0.0, 0.0); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint ("Hedged successfully\n"); retval = TradeMaint.hedgeUpdateLink(hedge_tran, hedge_tran, 0, 0, 0, 0, 0.0, 0.0, 0.0); if (retval == 1){ OConsole.oprint ("Hedge-link broken successfully\n"); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int bunit; String business_unit_string; Table argt, bunit_table = Util.NULL_TABLE, distinct_bunit_table = Util.NULL_TABLE; argt = context.getArgumentsTable(); //This excerpt is from STD_EOD_Generate_Inventory.mls. for (int x = 1; x <= argt.getNumRows(); x++){ bunit = argt.getInt(1, x); if (TradeMaint.eodGenerateInventory(bunit) <= 0){ business_unit_string = Table.formatRefInt(bunit, SHM_USR_TABLES_ENUM.PARTY_TABLE); OConsole.oprint("\nERROR---->EOD Generate Invetory fails on Business Unit: "); OConsole.oprint(business_unit_string); Util.exitFail(); } } bunit_table.destroy(); distinct_bunit_table.destroy(); OConsole.oprint ("\n-->Completed EOD Generate Inventory"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int bunit; String business_unit_string; Table argt, bunit_table = Util.NULL_TABLE, distinct_bunit_table = Util.NULL_TABLE; argt = context.getArgumentsTable(); //This excerpt is from STD_EOD_Generate_Inventory.mls. for (int x = 1; x <= argt.getNumRows(); x++){ bunit = argt.getInt(1, x); if (TradeMaint.eodGenerateInventory(bunit, 1) <= 0){ business_unit_string = Table.formatRefInt(bunit, SHM_USR_TABLES_ENUM.PARTY_TABLE); OConsole.oprint("\nERROR---->EOD Generate Invetory fails on Business Unit: "); OConsole.oprint(business_unit_string); Util.exitFail(); } } bunit_table.destroy(); distinct_bunit_table.destroy(); OConsole.oprint ("\n-->Completed EOD Generate Inventory"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int y, bunit, work_completed; String bunit_name, table_title, report_title, file_name; Table t, argt; argt = context.getArgumentsTable(); OConsole.oprint("\n-->Begin EOD Position Processing"); work_completed = 1; argt.setColFormatAsRef(1, SHM_USR_TABLES_ENUM.PARTY_TABLE); argt.formatSetWidth("bunit", 20); argt.setColTitle("bunit", "Business Unit"); argt.printTable(); for (int x = 1; x <= argt.getNumRows(); x++){ bunit = argt.getInt(1, x); t = Table.tableNew(); if (TradeMaint.eodPositionProcessing(bunit, t) <= 0){ Util.exitFail(); } // Note: t is a table of Delivery Events that have not been completely processed // Events are flagged as exceptions if they have an invalid ending account (Settlement Account) // 1) internal_conf_status or external_conf_status are not "Known" // 2) Valid Settlement Instructions have not been assigned to the corresponding Transaction bunit_name = Table.formatRefInt(bunit, SHM_USR_TABLES_ENUM.PARTY_TABLE); table_title = "Delivery Events Pending"; report_title = "Delivery Events Exception Report for " + bunit_name; file_name = "Delivery Events Exception Report for " + bunit_name + ".exc"; // If we don't care about certain Settlements updating Nostro Accounts remove them // from the exception report y = t.getNumRows(); for (int z = y; z >= 1; z--){ if (t.getInt("event_type", z) == EVENT_TYPE_ENUM.EVENT_TYPE_CRUDE_DELIVERY.toInt()){ t.delRow(z); } if (t.getInt("event_type", z) == EVENT_TYPE_ENUM.EVENT_TYPE_NATGAS_DELIVERY.toInt()){ t.delRow(z); } if (t.getInt("event_type", z) == EVENT_TYPE_ENUM.EVENT_TYPE_OIL_DELIVERY.toInt()){ t.delRow(z); } if (t.getInt("event_type", z) == EVENT_TYPE_ENUM.EVENT_TYPE_FUEL_DELIVERY.toInt()){ t.delRow(z); } if (t.getInt("event_type", z) == EVENT_TYPE_ENUM.EVENT_TYPE_ELECTRICITY_DELIVERY.toInt()){ t.delRow(z); } } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_string, business_unit_string; int mature_up_to_this_date = 0; Table argt; argt = context.getArgumentsTable(); //The following example is an excerpt from STD_EOD_Mature_Trades.mls. // ************************* SET mature_up_to_this_date ************************************* date_string = OCalendar.formatDateInt(mature_up_to_this_date, DATE_FORMAT.DATE_FORMAT_DMLY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US) + "\n"; OConsole.oprint ("Maturing all trades closing up to and including " + date_string); for (int bunit_loop = 1; bunit_loop <= argt.getNumRows(); bunit_loop++){ if (TradeMaint.eodMatureTrades(argt.getInt(1, bunit_loop)) <= 0){ business_unit_string = Table.formatRefInt(bunit_loop, SHM_USR_TABLES_ENUM.PARTY_TABLE); OConsole.oprint("\nERROR---->EOD Mature Trades fails on Business Unit: "); OConsole.oprint(business_unit_string); Util.exitFail(); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_string, business_unit_string; int mature_up_to_this_date = 0; Table argt; argt = context.getArgumentsTable(); //The following example is an excerpt from STD_EOD_Mature_Trades.mls. // ************************* SET mature_up_to_this_date ************************************* date_string = OCalendar.formatDateInt(mature_up_to_this_date, DATE_FORMAT.DATE_FORMAT_DMLY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US) + "\n"; OConsole.oprint ("Maturing all trades closing up to and including " + date_string); for (int bunit_loop = 1; bunit_loop <= argt.getNumRows(); bunit_loop++){ if (TradeMaint.eodMatureTrades(argt.getInt(1, bunit_loop), mature_up_to_this_date) <= 0){ business_unit_string = Table.formatRefInt(bunit_loop, SHM_USR_TABLES_ENUM.PARTY_TABLE); OConsole.oprint("\nERROR---->EOD Mature Trades fails on Business Unit: "); OConsole.oprint(business_unit_string); Util.exitFail(); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = TradeMaint.eodMatureMasterIns(); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "TradeMaint.eodMatureMasterIns() failed")); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = TradeMaint.eodMatureMasterIns(36144); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "TradeMaint.eodMatureMasterIns() failed")); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = TradeMaint.eodMatureTradesByPortfolio(20002); OConsole.oprint (retval); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (TradeMaint.eodFXMarkToMarket() < 0){ OConsole.oprint("\nERROR----> TradeMaint.eodFXMarkToMarket Failed <----\n"); Util.exitFail(); } OConsole.oprint ("\n-->Completed EOD FX MarkToMarket"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //File Name: STD_EOD_Update_Bar_Inventory.mls // //Report Description: EOD script to make bars available if they are to //be delivered tommorrow OConsole.oprint("\nRUNNING OUTBOUND SCRIPT: STD EOD Update Bar Inventory\n\n"); if (TradeMaint.eodUpdateBarInventory() <= 0){ Util.exitFail(); } OConsole.oprint ("Completed STD EOD Update Bar Inventory\n"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //File Name: STD_EOD_Update_Bar_Inventory.mls // //Report Description: EOD script to make bars available if they are to //be delivered tommorrow OConsole.oprint("\nRUNNING OUTBOUND SCRIPT: STD EOD Update Bar Inventory\n\n"); if (TradeMaint.eodUpdateBarInventory(1) <= 0){ Util.exitFail(); } OConsole.oprint ("Completed STD EOD Update Bar Inventory\n"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int roll_up_to_this_date; Table event_table = Util.NULL_TABLE; roll_up_to_this_date = OCalendar.today(); // puts events that match criteria of comfut trades that must be rolled at // expiration_date of today into event_table if (event_table == TradeMaint.eodComFutGetRollEvents(roll_up_to_this_date)){ // Do something with the event_table data } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tran_num_table = Util.NULL_TABLE, trade_table = Util.NULL_TABLE; int retval, avg_price = 0, event_num = 0, tran_num = 0, ins_num = 0; //The following example is an excerpt from STD_EOD_ComFut_Roll_Trades. if (tran_num_table != Util.NULL_TABLE){ retval = TradeMaint.eodComFutProcessMultiEventRollTranTable(tran_num_table, ins_num, trade_table); if ((retval > 0) && (avg_price > 0)){ TradeMaint.tableCloseOutTrade(tran_num_table, 1, 0); } else { retval = TradeMaint.eodComFutProcessRollTranTable(event_num, tran_num, ins_num, trade_table); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table trade_table, tran_num_table = Util.NULL_TABLE; int row, numrows, retval, num_trade_rows, toolset, tran_num = 0, roll_up_to_this_date = 0, price = 0, position = 0, event_num = 0, ins_num = 0; String ticker, reference; Transaction tran; // builds a table of trades that will be booked as a result of the // original trade expiring (ins_numbers are pulled off of ins_settle_rollover table) if (tran_num_table != Util.NULL_TABLE){ tran_num = tran_num_table.getInt("tran_num", 1); } trade_table = TradeMaint.eodGetRollTranTable(roll_up_to_this_date, tran_num, price, position); // IF YOU WANT TO CHANGE ANYTHING ON THE TRADES BEING BOOKED, YOU SHOULD DO IT // NOW - transactions are in column 1 on each row if (trade_table != Util.NULL_TABLE){ num_trade_rows = trade_table.getNumRows(); for (int i = 1; i <= num_trade_rows; i++){ // I am changing reference field on generated trades to be holding // ticker appended by '-Roll' for ComFuts and reference appended by - Roll for Comphys tran = trade_table.getTran(1, i); toolset = tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt(), 0, ""); if (toolset == TOOLSET_ENUM.COM_FUT_TOOLSET.toInt()){ ticker = tran.getField(TRANF_FIELD.TRANF_TICKER.toInt(), 0, ""); reference = ticker + "-Roll"; tran.setField(TRANF_FIELD.TRANF_REFERENCE.toInt(), 0, "", reference); } } // process trades in trade table and reset the original event internal_conf_status // to known. All new trades are created with open event as an FUTURES_DELIVERY_OPEN event if (tran_num_table != Util.NULL_TABLE){ retval = TradeMaint.eodComFutProcessMultiEventRollTranTable(tran_num_table, ins_num, trade_table); } else { retval = TradeMaint.eodComFutProcessRollTranTable(event_num, tran_num, ins_num, trade_table); if (retval <= 0){ OConsole.oprint ("\n-->EOD Generate ComFut Roll Failed Processing for tran: " + tran_num); } trade_table.destroy(); } } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStarting STD_EOD_Generate_Inventory\n\n"); //Compare current date to the record date. if (TradeMaint.eodUpdateCorporateActions() <= 0){ Util.exitFail(); } OConsole.oprint ("Completed STD_EOD_Generate_Inventory \n"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nStarting STD_EOD_Generate_Inventory\n\n"); //Compare current date to day before ex-date. if (TradeMaint.eodUpdateCorporateActions(1) <= 0){ Util.exitFail(); } OConsole.oprint ("Completed STD_EOD_Generate_Inventory \n"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int julian_date; OConsole.oprint("\nStarting STD_EOD_Generate_Inventory\n\n"); julian_date = OCalendar.convertYYYYMMDDToJd("20070115"); //Compare julian_date to day before ex-date. if (TradeMaint.eodUpdateCorporateActions(1, julian_date) <= 0){ Util.exitFail(); } OConsole.oprint ("Completed STD_EOD_Generate_Inventory \n"); Util.exitSucceed(); } }
```

```java
*** DEPRECATED *** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ins_num, pfolio, retval; String strBunit; strBunit = "Chase Co."; pfolio = Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, strBunit); //Closeout all in the portfolio with the shared ins num ins_num = 12345; retval = TradeMaint.tableCloseOutTransFIFOByPfolioIns(pfolio, ins_num); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nClosed out trades successfully"); } else { OConsole.oprint("\nUnable to closeout trades"); } } }
```

```java
*** DEPRECATED *** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ins_num, pfolio, retval; String strBunit; strBunit = "Chase Co."; pfolio = Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, strBunit); //Closeout all in the portfolio with the shared ins num ins_num = 12345; retval = TradeMaint.tableCloseOutTransLIFOByPfolioIns(pfolio, ins_num); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nClosed out trades successfully"); } else { OConsole.oprint("\nUnable to closeout trades"); } } }
```

```java
*** DEPRECATED *** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int FIFO, LIFO, qid, retval; String afs_filename, err_str, sFileName, error_log_file; Table afs_table, argt = Util.NULL_TABLE; //set the flag to 1 to choose FIFO or LIFO methodology to closeout trades FIFO = 1; LIFO = 0; afs_filename = "FIFO_Closeout"; sFileName = "STD_Adhoc_FIFO"; error_log_file = Util.errorInitScriptErrorLog(sFileName); OConsole.oprint("\nSTD Adhoc FIFO Started"); qid = argt.getInt("QueryId", 1); if (qid <= 0){ OConsole.oprint("\nInvalid QueryId....Unable to Proceed"); Util.exitFail(); } afs_table = Table.tableNew(); afs_table.addCol("date", COL_TYPE_ENUM.COL_INT); if (Afs.retrieveTable(afs_table, afs_filename) == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed"); afs_table.destroy(); Util.exitFail(); } if (afs_table.getNumRows() > 0){ OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed"); afs_table.destroy(); Util.exitFail(); } afs_table.addRow(); afs_table.setInt(1, 1, OCalendar.today()); if (Afs.saveTable(afs_table, afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nCouldn't Save Lock File to DB"); afs_table.destroy(); Util.exitFail(); } // Match off deals based on the queried deals selected in the browser if (FIFO == 1){ OConsole.oprint("\nUsing FIFO method"); retval = TradeMaint.tableCloseOutTransFIFOByQid(qid); } else { OConsole.oprint("\nUsing LIFO method"); retval = TradeMaint.tableCloseOutTransLIFOByQid(qid); } afs_table.destroy(); if (Afs.deleteTable(afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = "Match-Off complete, Could NOT remove AFS Lock Table " + afs_filename; OConsole.oprint("\n"+err_str); Util.exitFail(); } if (retval != 1){ OConsole.oprint("\nFailed to Close Out"); Util.exitFail(); } OConsole.oprint("\nSTD Adhoc FIFO Ended"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String strPfolio = "Jim's Bonds"; Table tblPfolios; int pfolio, retval; tblPfolios = Table.tableNew(); tblPfolios.addCol("pfolio_id", COL_TYPE_ENUM.COL_INT); tblPfolios.addRow(); strPfolio = "Jim's Bonds"; pfolio = Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, strPfolio); tblPfolios.setInt(1, 1, pfolio); //Closeout all the portfolio in table retval = TradeMaint.tableCloseOutTransLIFOByPfolios(tblPfolios); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nClosed out trades successfully"); } else { OConsole.oprint("\nUnable to closeout trades"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String strPfolio = "Jim's Bonds"; Table tblPfolios; int pfolio, retval; tblPfolios = Table.tableNew(); tblPfolios.addCol("pfolio_id", COL_TYPE_ENUM.COL_INT); tblPfolios.addRow(); strPfolio = "Jim's Bonds"; pfolio = Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, strPfolio); tblPfolios.setInt(1, 1, pfolio); //Closeout all the portfolio in table retval = TradeMaint.tableCloseOutTransFIFOByPfolios(tblPfolios); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nClosed out trades successfully"); } else { OConsole.oprint("\nUnable to closeout trades"); } } }
```

```java
*** DEPRECATED *** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String strBunit; int bunit, retval; strBunit = "Chase Co."; bunit = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, strBunit); //Closeout all trades with for this business unit(FIFO) retval = TradeMaint.tableCloseOutAllTransFIFO(bunit); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nClosed out trades successfully"); } else { OConsole.oprint("\nUnable to closeout trades"); } } }
```

```java
*** DEPRECATED *** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String strBunit; int bunit, retval; strBunit = "Chase Co."; bunit = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, strBunit); //Closeout all trades with for this business unit(LIFO) retval = TradeMaint.tableCloseOutAllTransLIFO(bunit); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nClosed out trades successfully"); } else { OConsole.oprint("\nUnable to closeout trades"); } } }
```

```java
*** DEPRECATED *** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int FIFO, LIFO, start, end, qid, retval; String afs_filename, err_str, sFileName, error_log_file; Table afs_table, argt = Util.NULL_TABLE; //set the flag to 1 to choose FIFO or LIFO methodology to closeout trades FIFO = 1; LIFO = 0; start = OCalendar.getSOM(OCalendar.today()); end = OCalendar.getEOM(OCalendar.today()); sFileName = "STD_Adhoc_FIFO"; error_log_file = Util.errorInitScriptErrorLog(sFileName); OConsole.oprint("\nSTD Adhoc FIFO Started"); qid = argt.getInt("QueryId", 1); if (qid <= 0){ OConsole.oprint("\nInvalid QueryId....Unable to Proceed"); Util.exitFail(); } afs_table = Table.tableNew(); afs_filename = "FIFO_Closeout"; afs_table.addCol("date", COL_TYPE_ENUM.COL_INT); if (Afs.retrieveTable(afs_table, afs_filename) == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed"); afs_table.destroy(); Util.exitFail(); } if (afs_table.getNumRows() > 0){ OConsole.oprint("\nFIFO Match in Progress....Unable to Proceed"); afs_table.destroy(); Util.exitFail(); } afs_table.addRow(); afs_table.setInt(1, 1, OCalendar.today()); if (Afs.saveTable(afs_table, afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nCouldn't Save Lock File to DB"); afs_table.destroy(); Util.exitFail(); } // Match off deals based on the queried deals selected in the browser if (FIFO == 1){ OConsole.oprint("\nUsing FIFO method"); retval = TradeMaint.tableCloseOutTransFIFOByQidDateRange(qid, start, end); } else { OConsole.oprint("\nUsing LIFO method"); retval = TradeMaint.tableCloseOutTransLIFOByQidDateRange(qid, start, end); } afs_table.destroy(); if (Afs.deleteTable(afs_filename) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ err_str = "Match-Off complete, Could NOT remove AFS Lock Table " + afs_filename; OConsole.oprint("\n"+err_str); Util.exitFail(); } if (retval != 1){ OConsole.oprint("\nFailed to Close Out"); Util.exitFail(); } OConsole.oprint("\nSTD Adhoc FIFO Ended"); Util.exitSucceed(); } }
```

```java
package com.customer.glossary; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String strPfolio="Bob's Trades", strQuery, dateStr; int pfolio = Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, strPfolio); int date= OCalendar.today(); int ins_num = 12345; int process_id, retval; Table tran_match = Table.tableNew(); dateStr = OCalendar.formatJdForDbAccess(date); strQuery = " Select process_id from tran_match " + " where status = 1 "+ " and ins_num = " + Integer.toString(ins_num) + " and pfolio = " + Integer.toString(pfolio) + " and run_time = '" + dateStr + "'"; DBaseTable.execISql(tran_match, strQuery); process_id = tran_match.getInt(1,1); retval = TradeMaint.tableUnwindCloseoutByDateId(date, process_id); if(retval==OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("\nSuccessful unwinding trades"); } else { OConsole.oprint("\nNot able to unwind trades"); } } }
```

```java
package com.customer; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retVal; int today = OCalendar.today(); retVal = TradeMaint.tableUnwindCloseoutByDate(today); if (retVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { throw new OException("ERROR: Unable to unwind closeouts"); } } }
```

```java
package com.customer; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retVal; int today = OCalendar.today(); int lastMonth = OCalendar.getSOM(OCalendar.getSOM(today)-1); retVal = TradeMaint.tableUnwindCloseoutByDateRange(lastMonth, today); if (retVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { throw new OException("ERROR: Unable to unwind closeouts"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tran_num_table, argt = Util.NULL_TABLE; int retval; tran_num_table = argt.getTable("closeout_trades", 1); //Closeout all trades with tran nums from this table using default version of trade retval = TradeMaint.tableCloseOutTrade(tran_num_table, "tran_num"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nClosed out trades successfully"); } else { OConsole.oprint("\nUnable to closeout trades"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tran_num_table, argt = Util.NULL_TABLE; int retval; tran_num_table = argt.getTable("closeout_trades", 1); //Closeout all trades with tran nums from this table using default version of trade retval = TradeMaint.tableCloseOutTrade(tran_num_table, "tran_num", ""); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nClosed out trades successfully"); } else { OConsole.oprint("\nUnable to closeout trades"); } } }
```

```java
*** DEPRECATED *** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tran_num_table, argt = Util.NULL_TABLE; int retval; tran_num_table = argt.getTable("closeout_trades", 1); //Closeout all trades with tran nums from this table using default version of trade retval = TradeMaint.tableCloseOutTrade(tran_num_table, 1); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nClosed out trades successfully"); } else { OConsole.oprint("\nUnable to closeout trades"); } } }
```

```java
*** DEPRECATED *** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tran_num_table, argt = Util.NULL_TABLE; int retval; tran_num_table = argt.getTable("closeout_trades", 1); //Closeout all trades with tran nums from this table using default version of trade retval = TradeMaint.tableCloseOutTrade(tran_num_table, 1, 0); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nClosed out trades successfully"); } else { OConsole.oprint("\nUnable to closeout trades"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = Table.tableNew("transactions"); t.addCol("tran_num", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, 25678); // the position from tran 25678 will be moved into tran 25003 TradeMaint.tableMoveOpenPositions(t, 1, 25003); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pfolio, ins_num, use_prior_avg_price; Table report; pfolio = 20020; ins_num = 20020; use_prior_avg_price = 1; report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) if (TradeMaint.closeoutFifoAvgPriceByPfolioIns(pfolio, ins_num, use_prior_avg_price, report) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pfolio, use_prior_avg_price; Table report, pfolio_list; pfolio = 20020; use_prior_avg_price = 1; report = Table.tableNew(); pfolio_list = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) pfolio_list.addCol("pfolio", COL_TYPE_ENUM.COL_INT); pfolio_list.addRowsWithValues("20020"); // Add more pfolios on the table // ... if (TradeMaint.closeoutFifoAvgPriceByPfolios(pfolio_list, use_prior_avg_price, report) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pfolio, use_prior_avg_price; Table pfolio_tbl, report; pfolio_tbl = Table.tableNew("Portfolio IDs"); pfolio_tbl.addCol("pfolio", COL_TYPE_ENUM.COL_INT); pfolio_tbl.addNumRows(2); pfolio = 20020; pfolio_tbl.setInt("pfolio", 1, pfolio); pfolio = 20021; pfolio_tbl.setInt("pfolio", 2, pfolio); use_prior_avg_price = 1; report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) if (TradeMaint.closeoutLifoAvgPriceByPfolios(pfolio_tbl, use_prior_avg_price, report) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int bunit, use_prior_avg_price; Table report; bunit = 20020; use_prior_avg_price = 1; report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) if (TradeMaint.closeoutFifoAvgPriceByBunit(bunit, use_prior_avg_price, report) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, use_prior_avg_price; Table report; qid = 20020; use_prior_avg_price = 1; report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) if (TradeMaint.closeoutFifoAvgPriceByQid(qid, use_prior_avg_price, report) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, use_prior_avg_price; Table report; qid = 20020; use_prior_avg_price = 1; report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) if (TradeMaint.closeoutLifoAvgPriceByQid(qid, use_prior_avg_price, report) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, use_prior_avg_price, start_date, end_date; Table report; qid = 20020; start_date = 36330; end_date = 36360; use_prior_avg_price = 1; report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) if (TradeMaint.closeoutFifoAvgPriceByQidDateRange(qid, start_date, end_date, use_prior_avg_price, report) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, start_date, end_date, use_prior_avg_price; Table report; qid= 20020; start_date = 36330; end_date = 36360; use_prior_avg_price = 1; report = Table.tableNew(); // fill the report table with the following data. // report - A pointer to a table having the following structure: // proc_id(COL_TYPE_ENUM.COL_INT), // pfolio (COL_TYPE_ENUM.COL_INT), // old_deal (COL_TYPE_ENUM.COL_INT), // new_deal (COL_TYPE_ENUM.COL_INT), // position(COL_TYPE_ENUM.COL_DOUBLE), // price (COL_TYPE_ENUM.COL_DOUBLE), // avg_position (COL_TYPE_ENUM.COL_DOUBLE), // message(COL_TYPE_ENUM.COL_STRING) if (TradeMaint.closeoutLifoAvgPriceByQidDateRange(qid, start_date, end_date, use_prior_avg_price, report) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = TradeMaint.closeoutByDefinition("My Closeout"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("success\n"); } else { OConsole.oprint("failed\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, qid; qid = Query.run("My Closeout Query"); retval = TradeMaint.closeoutByDefinition("My Closeout", qid); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("success\n"); } else { OConsole.oprint("failed\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table base = Util.NULL_TABLE, active = Util.NULL_TABLE; int base_deal_num, base_sign, base_tran_num, base_tran_version, y_start = 0, active_deal_num, active_sign, active_tran_num, active_tran_version; double base_pos, base_price, active_pos, active_price, match_pos; for (int x = 1; x <= base.getNumRows(); x++){ // the base_tran_num is the deal_tracking_num base_deal_num = base.getInt("deal_num_col", x); base_pos = base.getDouble("pos_col", x); base_sign = base.getInt("sign_col", x); base_tran_num = base.getInt("tran_num_col", x); base_price = base.getDouble("price_col", x); base_tran_version = base.getInt("version_col", x); for (int y = y_start; y <= active.getNumRows(); y++){ active_deal_num = active.getInt("deal_num_col", y); active_pos = active.getDouble("pos_col", y); active_sign = active.getInt("sign_col", y); active_tran_num = active.getInt("tran_num_col", y); active_price = active.getDouble("price_col", y); active_tran_version = active.getInt("version_col", y); if (base_sign == active_sign){ // the deal has the same sign as the current active list base.copyRowAdd(x, active); } else if (Math.abs(active_pos) == Math.abs(base_pos)){ // the new deal is same pos as active match_pos = -1 * base_pos; active.setDouble("pos_col", y, active_pos + base_pos); TradeMaint.closeoutInsertMatch(base_deal_num, active_deal_num, 0.0, 0.0, match_pos, active_price); } } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table base = Util.NULL_TABLE, active = Util.NULL_TABLE; int base_deal_num, base_sign, base_tran_num, base_tran_version, y_start = 0, active_deal_num, active_sign, active_tran_num, active_tran_version; double base_pos, base_price, active_pos, active_price, match_pos; for (int x = 1; x <= base.getNumRows(); x++){ // the base_tran_num is the deal_tracking_num base_deal_num = base.getInt("deal_num_col", x); base_pos = base.getDouble("pos_col", x); base_sign = base.getInt("sign_col", x); base_tran_num = base.getInt("tran_num_col", x); base_price = base.getDouble("price_col", x); base_tran_version = base.getInt("version_col", x); for (int y = y_start; y <= active.getNumRows(); y++){ active_deal_num = active.getInt("deal_num_col", y); active_pos = active.getDouble("pos_col", y); active_sign = active.getInt("sign_col", y); active_tran_num = active.getInt("tran_num_col", y); active_price = active.getDouble("price_col", y); active_tran_version = active.getInt("version_col", y); if (base_sign == active_sign){ // the deal has the same sign as the current active list base.copyRowAdd(x, active); } else if (Math.abs(active_pos) == Math.abs(base_pos)){ // the new deal is same pos as active match_pos = -1 * base_pos; active.setDouble("pos_col", y, active_pos + base_pos); TradeMaint.closeoutInsertMatch(base_deal_num, active_deal_num, 0.0, 0.0, match_pos, active_price, 0.0); } } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table base = Util.NULL_TABLE, active = Util.NULL_TABLE; int base_deal_num, base_sign, base_tran_num, base_tran_version, y_start = 0, active_deal_num, active_sign, active_tran_num, active_tran_version; double base_pos, base_price, active_pos, active_price, match_pos; for (int x = 1; x <= base.getNumRows(); x++){ // the base_tran_num is the deal_tracking_num base_deal_num = base.getInt("deal_num_col", x); base_pos = base.getDouble("pos_col", x); base_sign = base.getInt("sign_col", x); base_tran_num = base.getInt("tran_num_col", x); base_price = base.getDouble("price_col", x); base_tran_version = base.getInt("version_col", x); for (int y = y_start; y <= active.getNumRows(); y++){ active_deal_num = active.getInt("deal_num_col", y); active_pos = active.getDouble("pos_col", y); active_sign = active.getInt("sign_col", y); active_tran_num = active.getInt("tran_num_col", y); active_price = active.getDouble("price_col", y); active_tran_version = active.getInt("version_col", y); if (base_sign == active_sign){ // the deal has the same sign as the current active list base.copyRowAdd(x, active); } else if (Math.abs(active_pos) == Math.abs(base_pos)){ // the new deal is same pos as active match_pos = -1 * base_pos; active.setDouble("pos_col", y, active_pos + base_pos); TradeMaint.closeoutInsertMatch(base_deal_num, active_deal_num, 0.0, 0.0, match_pos, active_price, 0.0, 0.0); } } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int callback_type, r, col, row, cell_type; Transaction tran; String s, name, format; Table t, t2, menu, returnt = Util.NULL_TABLE; ODateTime dt; callback_type = returnt.scriptDataGetCallbackType(); if (callback_type == SCRIPT_PANEL_CALLBACK_TYPE_ENUM.SCRIPT_PANEL_INIT.toInt()){ t = Table.tableNew("cell based table"); t.addCol("cell", COL_TYPE_ENUM.COL_CELL); r = t.addRow(); t.setCellString(1, r, "John Q. Smith", "bg=black,fg=green,symbol=PERSON"); r = t.addRow(); t.setCellInt(1, r, 83547, "bg=white,fg=blue,edit=1"); r = t.addRow(); t.setCellDate(1, r, 25672, ""); r = t.addRow(); t.setCellTime(1, r, 3600, ""); r = t.addRow(); t.setCellDouble(1, r, 1.2345, ""); r = t.addRow(); t2 = Table.tableNew("Embedded Table"); t.setCellTable(1, r, t2, "dblclick=1"); r = t.addRow(); tran = Transaction.retrieve(25080); t.setCellTran(1, r, tran, "dblclick=1"); r = t.addRow(); dt = ODateTime.dtNew(); dt.setDateTime(25672, 3600); t.setCellDateTime(1, r, dt, ""); r = t.addRow(); t.setCellString(1, r, "RED", "menu=COLOR,fg=RED"); t.scriptDataMoveListBox("top=25,left=4,right=5,bottom=5"); t.viewTable(); } else if (callback_type == SCRIPT_PANEL_CALLBACK_TYPE_ENUM.SCRIPT_PANEL_EDIT.toInt()){ col = returnt.scriptDataGetCallbackCol(); row = returnt.scriptDataGetCallbackRow(); s = returnt.scriptDataGetCallbackEditData(); name = returnt.scriptDataGetCallbackName(); format = returnt.getCellFormat(col, row); cell_type = returnt.getCellType(col, row); if (Str.equal(name, "COLOR") != 0){ returnt.setCellString(col, row, s, "menu=COLOR,fg="+s); } else if (cell_type == TABLE_COL_CELL_TYPE_ENUM.CELL_TYPE_STRING.toInt()){ returnt.setCellString(col, row, s, format); } else if (cell_type == TABLE_COL_CELL_TYPE_ENUM.CELL_TYPE_INT.toInt()){ returnt.setCellInt(col, row, Str.strToInt(s), format); } else if (callback_type == SCRIPT_PANEL_CALLBACK_TYPE_ENUM.SCRIPT_PANEL_MENU.toInt()){ col = returnt.scriptDataGetCallbackCol(); row = returnt.scriptDataGetCallbackRow(); s = returnt.scriptDataGetCallbackEditData(); name = returnt.scriptDataGetCallbackName(); menu = Table.tableNew("MENU Table"); menu.addCol("Color", COL_TYPE_ENUM.COL_STRING); menu.addNumRows(4); menu.setString(1, 1, "RED"); menu.setString(1, 2, "BLUE"); menu.setString(1, 3, "BLACK"); menu.setString(1, 4, "GREEN"); returnt.scriptDataSetMenu(menu); } else if (callback_type == SCRIPT_PANEL_CALLBACK_TYPE_ENUM.SCRIPT_PANEL_DBLCLICK.toInt()){ col = returnt.scriptDataGetCallbackCol(); row = returnt.scriptDataGetCallbackRow(); cell_type = returnt.getCellType(col, row); if (cell_type == TABLE_COL_CELL_TYPE_ENUM.CELL_TYPE_TABLE.toInt()){ returnt.getCellTable(col, row).viewTable(); } else if (cell_type == TABLE_COL_CELL_TYPE_ENUM.CELL_TYPE_TRAN.toInt()){ TradeMaint.tranViewTransaction(returnt.getCellTran(col, row), 0); } } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Table t; // note: the following Retrive_Original_Tran function works in // trade input scripts or trading ops services pre-processing scripts tran = OpService.retrieveOriginalTran(1); t = Table.tableNew("TABLE_TEST"); t.addCol("COLUMN", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, 656); TradeMaint.tranSetUserDataInt(tran, "INTEGER", 123450); TradeMaint.tranSetUserDataString(tran, "STRING", "ABCDEFG"); TradeMaint.tranSetUserDataDouble(tran, "DOUBLE", 453.324); TradeMaint.tranSetUserDataTable(tran, "Table", t); t = TradeMaint.tranGetAllUserData(tran); t.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Table t; // note: the following Retrive_Original_Tran function works in // trade input scripts or trading ops services pre-processing scripts tran = OpService.retrieveOriginalTran(1); t = Table.tableNew("TABLE_TEST"); t.addCol("COLUMN", COL_TYPE_ENUM.COL_INT); t.addRow(); t.setInt(1, 1, 656); TradeMaint.tranSetUserDataInt(tran, "INTEGER", 123450, ""); TradeMaint.tranSetUserDataString(tran, "STRING", "ABCDEFG", ""); TradeMaint.tranSetUserDataDouble(tran, "DOUBLE", 453.324, ""); TradeMaint.tranSetUserDataTable(tran, "Table", t, ""); t = TradeMaint.tranGetAllUserData(tran); t.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int callback_type, r, col, row, cell_type; Transaction tran; String s, name, format; Table t, t2, menu, returnt = Util.NULL_TABLE; ODateTime dt; callback_type = returnt.scriptDataGetCallbackType(); if (callback_type == SCRIPT_PANEL_CALLBACK_TYPE_ENUM.SCRIPT_PANEL_INIT.toInt()){ t = Table.tableNew("cell based table"); t.addCol("cell", COL_TYPE_ENUM.COL_CELL); r = t.addRow(); t.setCellString(1, r, "John Q. Smith", "bg=black,fg=green,symbol=PERSON"); r = t.addRow(); t.setCellInt(1, r, 83547, "bg=white,fg=blue,edit=1"); r = t.addRow(); t.setCellDate(1, r, 25672, ""); r = t.addRow(); t.setCellTime(1, r, 3600, ""); r = t.addRow(); t.setCellDouble(1, r, 1.2345, ""); r = t.addRow(); t2 = Table.tableNew("Embedded Table"); t.setCellTable(1, r, t2, "dblclick=1"); r = t.addRow(); tran = Transaction.retrieve(25080); t.setCellTran(1, r, tran, "dblclick=1"); r = t.addRow(); dt = ODateTime.dtNew(); dt.setDateTime(25672, 3600); t.setCellDateTime(1, r, dt, ""); r = t.addRow(); t.setCellString(1, r, "RED", "menu=COLOR,fg=RED"); t.scriptDataMoveListBox("top=25,left=4,right=5,bottom=5"); t.viewTable(); } else if (callback_type == SCRIPT_PANEL_CALLBACK_TYPE_ENUM.SCRIPT_PANEL_EDIT.toInt()){ col = returnt.scriptDataGetCallbackCol(); row = returnt.scriptDataGetCallbackRow(); s = returnt.scriptDataGetCallbackEditData(); name = returnt.scriptDataGetCallbackName(); format = returnt.getCellFormat(col, row); cell_type = returnt.getCellType(col, row); if (Str.equal(name, "COLOR") != 0){ returnt.setCellString(col, row, s, "menu=COLOR,fg="+s); } else if (cell_type == TABLE_COL_CELL_TYPE_ENUM.CELL_TYPE_STRING.toInt()){ returnt.setCellString(col, row, s, format); } else if (cell_type == TABLE_COL_CELL_TYPE_ENUM.CELL_TYPE_INT.toInt()){ returnt.setCellInt(col, row, Str.strToInt(s), format); } else if (callback_type == SCRIPT_PANEL_CALLBACK_TYPE_ENUM.SCRIPT_PANEL_MENU.toInt()){ col = returnt.scriptDataGetCallbackCol(); row = returnt.scriptDataGetCallbackRow(); s = returnt.scriptDataGetCallbackEditData(); name = returnt.scriptDataGetCallbackName(); menu = Table.tableNew("MENU Table"); menu.addCol("Color", COL_TYPE_ENUM.COL_STRING); menu.addNumRows(4); menu.setString(1, 1, "RED"); menu.setString(1, 2, "BLUE"); menu.setString(1, 3, "BLACK"); menu.setString(1, 4, "GREEN"); returnt.scriptDataSetMenu(menu); } else if (callback_type == SCRIPT_PANEL_CALLBACK_TYPE_ENUM.SCRIPT_PANEL_DBLCLICK.toInt()){ col = returnt.scriptDataGetCallbackCol(); row = returnt.scriptDataGetCallbackRow(); cell_type = returnt.getCellType(col, row); if (cell_type == TABLE_COL_CELL_TYPE_ENUM.CELL_TYPE_TABLE.toInt()){ returnt.getCellTable(col, row).viewTable(); } else if (cell_type == TABLE_COL_CELL_TYPE_ENUM.CELL_TYPE_TRAN.toInt()){ TradeMaint.tranViewTransaction(returnt.getCellTran(col, row)); } } } } }
```

```java
package standard.process; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // // note: this is a quick sample on how the tmaint.getAuxTranProcessTable function // can be used, to work properly it expects the TMAINT structure to be set // up, which means that this script needs to be called from the core code. // int hedge_deal_num = 21033; // use your deal number for a hedge deal. int aux_process_row = 0; Table aux_process_table = TradeMaint.tmaintGetAuxTranProcessTable(); Table ab_tran = Table.tableNew( "abtran table" ); String err_str; DBaseTable.loadFromDbWithSQL( ab_tran, "tran_num, version_number", "ab_tran", "deal_tracking_num = " + hedge_deal_num + " and current_flag = 1" ); if ((1 != ab_tran.getNumRows()) || (aux_process_table == null)) { err_str = "Error cancelling hedge deal num "+hedge_deal_num; TradeMaint.tmaintFlogError( err_str ); OConsole.oprint("\n"); OConsole.oprint( err_str ); Util.exitFail(); } else { aux_process_row = aux_process_table.addRow(); aux_process_table.setInt( "tran_num", aux_process_row, ab_tran.getInt( 1, 1 ) ); aux_process_table.setInt( "process_to_status", aux_process_row, TRAN_STATUS_ENUM.TRAN_STATUS_CANCELLED.toInt() ); } aux_process_table.viewTable(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestPostingReversal implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; try { tran = Transaction.retrieve(30035); if (tran == null) { throw new OException ("Failed to retrieve tran 30035"); } TradeMaint.efpPostingReversal(tran, 2, 0); tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException oe) { OConsole.oprint (oe.toString()); } finally { if (tran != null) { tran.destroy(); } } } }
```

```java
package com.customer.dealvalidationframework; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DealValidationFrameworkScript implements IScript { public void execute(IContainerContext context) throws OException { Table validation_selection = null; Table trans = null; try { // setup the validation selections validation_selection = Table.tableNew("validation_selection"); validation_selection.addCol("validation_enum", COL_TYPE_ENUM.COL_INT); validation_selection.addRow(); validation_selection.setInt(1, 1, COMM_DEAL_VALIDATION_ENUM.COMM_DEAL_ALL_VALIDATIONS.toInt()); // setup the list of trans to validate trans = Table.tableNew("trans_and_args"); trans.addCol("tran", COL_TYPE_ENUM.COL_TRAN); trans.addRow(); trans.setTran(1, 1, Transaction.retrieve(38344)); trans.addRow(); trans.setTran(1, 2, Transaction.retrieve(38347)); // validate the trans TradeMaint.commodityValidateTran(trans, validation_selection); } catch (OException exception){ OConsole.oprint("Error during deal validation: " + exception.getMessage() + "\n"); Util.exitFail(); } finally { if ( null != validation_selection ) validation_selection.dispose(); if ( null != trans ) trans.dispose(); } } }
```

## Provenance

Embedded pages: `TradeMaint.html`, `TradeMaint_1.html`
