# CashApplied

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class CashApplied extends java.lang.Object`

This class contains methods for dealing with payments and payment events.

## Constructors

### `CashApplied`

```java
public CashApplied()
```

No description documented.

## Methods

### `applyPaymentEvent`

```java
@Deprecated public static int applyPaymentEvent(int eventNumber, int paymentMethod, java.lang.String externalReference) throws OException
```

Deprecated.

**Parameters**
- eventNumber - event number
- paymentMethod - payment method id
- externalReference - external reference

**Returns:** Returns the new Payment ID if successful. If error, throws OException.

**Throws**
- OException - OException if if event number is invalid or payment method id is invalid.

**AvsFunction:** SCRIPT_CASH_APPLIED_ApplyPaymentEventDeprecated

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CashAppliedAPI implements IScript { public void execute(IContainerContext context) throws OException { int eventNumber; int paymentMethod, payment_id; String externalReference; try { eventNumber = 71234; paymentMethod = 1; externalReference = "CashAppliedAPI_Test"; payment_id = CashApplied.applyPaymentEvent(eventNumber, paymentMethod, externalReference); OConsole.message("New payment_id = " + payment_id + "\n"); } catch (OException e) { OConsole.message("Error: " + e.getMessage()); } } }

### `applyPaymentEvents`

```java
public static int applyPaymentEvents(int QID, int paymentMethod, java.lang.String externalReference) throws OException
```

Creates a single payment to pay the full remaining amount for each event number in the query result table (query_result). The remaining amount is the event's settle amount minus the actual amount (the amount paid so far). This creates a new record for each event in the outbound_payment table and the outbound_pymt_reconcile table in the database. ASSOCIATED_GUI_PROCESS: Cash Applied Desktop MINIMUM_SYSTEM_VERSION: V12 SECURITY: 990

**Parameters**
- QID - query result id (for query_result table)
- paymentMethod - payment method id
- externalReference - external reference

**Returns:** OLF_RETURN_SUCCEED OLF_RETURN_APP_FAILURE

**Throws**
- OException - OException if payment method id is invalid.

**AvsFunction:** SCRIPT_CASH_APPLIED_ApplyPaymentEvents

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CashAppliedAPI2 implements IScript { public void execute(IContainerContext context) throws OException { int eventNumber, qid, row; int paymentMethod; String externalReference; try { paymentMethod = 1; externalReference = "CashAppliedAPI_Test"; qid = Query.run("CashAppliedAPI_Query1"); CashApplied.applyPaymentEvents(qid, paymentMethod, externalReference); } catch (OException e) { OConsole.message("Error: " + e.getMessage()); } } }

### `applyPaymentEventsTable`

```java
public static int applyPaymentEventsTable( Table dataTable, java.lang.String eventColumnName, java.lang.String paymentMethodColumnName, java.lang.String externalReferenceColumnName) throws OException
```

Creates a single payment to pay the full remaining amount for each event number in the dataTable. The remaining amount is the event's settle amount minus the actual amount (the amount paid so far). This creates a new record for each event in the outbound_payment table and the outbound_pymt_reconcile table in the database. ASSOCIATED_GUI_PROCESS: Cash Applied Desktop MINIMUM_SYSTEM_VERSION: V12 SECURITY: 990

**Parameters**
- dataTable - table containing an integer column of event numbers, an integer column of payment method ids, and a string column of external reference strings
- eventColumnName - name of column containing event numbers
- paymentMethodColumnName - name of column containing payment method ids
- externalReferenceColumnName - name of column containing external reference strings

**Returns:** OLF_RETURN_SUCCEED OLF_RETURN_APP_FAILURE

**Throws**
- OException - OException if any payment method id is invalid.

**AvsFunction:** SCRIPT_CASH_APPLIED_ApplyPaymentEventsTable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CashAppliedAPI3 implements IScript { public void execute(IContainerContext context) throws OException { int eventNumber, qid, row; int paymentMethod; String externalReference; try { paymentMethod = 1; externalReference = "CashAppliedAPI3_Test"; Table t = new Table("t"); t.addCol("eventNumber", COL_TYPE_ENUM.COL_INT); t.addCol("paymentMethod", COL_TYPE_ENUM.COL_INT); t.addCol("externalReference", COL_TYPE_ENUM.COL_STRING); row = t.addRow(); t.setInt("eventNumber", row, 74521); t.setInt("paymentMethod", row, paymentMethod); t.setString("externalReference", row, externalReference); row = t.addRow(); t.setInt("eventNumber", row, 74522); t.setInt("paymentMethod", row, paymentMethod); t.setString("externalReference", row, externalReference); row = t.addRow(); t.setInt("eventNumber", row, 74525); t.setInt("paymentMethod", row, paymentMethod); t.setString("externalReference", row, externalReference); CashApplied.applyPaymentEventsTable(t, "eventNumber","paymentMethod","externalReference"); } catch (OException e) { OConsole.message("Error: " + e.getMessage()); } } }

### `createPaymentTable`

```java
public static Table createPaymentTable() throws OException
```

Creates a payment table for use with insertPaymentTable method. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** Table

**Throws**
- OException

**AvsFunction:** TABLE_CreatePaymentTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_Payment; tbl_Payment = CashApplied.createPaymentTable(); tbl_Payment.viewTable(); } }

### `createPaymentReconcileTable`

```java
public static Table createPaymentReconcileTable() throws OException
```

Creates a payment reconcilement table for use with insertPaymentTable method. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** Table

**Throws**
- OException

**AvsFunction:** TABLE_CreatePymtReconcileTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_Reconcile_Pmt; tbl_Reconcile_Pmt = CashApplied.createPaymentReconcileTable(); tbl_Reconcile_Pmt.viewTable(); } }

### `insertPaymentTable`

```java
public static int insertPaymentTable( Table pymt_table, Table reconcile_table, int batch_mode, Table batch_user_table) throws OException
```

This function is used in the "Automated Cash Applied" process. The function secures two tables of cash payment data held in memory per the arguments (these memory tables are derived from an external banking source, e.g. a file download of payments made via an external bank account). These memory tables are then inserted into two database tables (outbound_payment, outbound_pymt_reconcile) utilizing this function. ASSOCIATED_GUI_PROCESS: Cash Applied Desktop MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: 990

**Parameters**
- pymt_table - pointer to the table corresponded db "outbound_payment" table
- reconcile_table - pointer to the table corresponded "outbound_payment_reconcile" table
- batch_mode - 0-called from code, 1-called from script
- batch_user_table - pointer to the table corresponded "batch_user_table" table

**Returns:** OLF_RETURN_SUCCEED OLF_RETURN_APP_FAILURE

**Throws**
- OException - OExecption if method fails for any reason.

**AvsFunction:** TABLE_InsertPaymentTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int row = 0; int i_ex_b; int i_found; int ret; int svrdate; Table pymtU = Util.NULL_TABLE; Table arg_tab = Util.NULL_TABLE; Table return_tab = Util.NULL_TABLE; Table temp_tab = Util.NULL_TABLE; Table reconcile_tab = Util.NULL_TABLE; Table res_tab2 = Util.NULL_TABLE; Table pymt_tab; String distribution = ""; String date_string = ""; String svrdatestr; for (int i = 1; i <= row; i++){ i_ex_b = pymtU.getInt("ext_bunit", i); res_tab2.clearGroupBy(); res_tab2.addGroupBy("external_bunit"); res_tab2.groupBy(); i_found = res_tab2.findInt("external_bunit", i_ex_b, SEARCH_ENUM.FIRST_IN_GROUP); if (i_found < 0){ pymtU.setInt("ext_lentity", i, -1); OConsole.oprint("\nWARNING: Event with b_unit = " + i_ex_b + " not found in events.\n"); continue; } pymtU.setInt("ext_lentity" , i, res_tab2.getInt("external_lentity", i_found)); pymtU.setString("ext_reference" , i, res_tab2.getString("reference", i_found)); pymtU.setInt("version_number" , i, res_tab2.getInt("version_number", i_found)); pymtU.setInt("personnel_id" , i, res_tab2.getInt("personnel_id", i_found)); pymtU.setDateTime("pymt_date" , i, ODateTime.strToDateTime(date_string)); arg_tab.clearRows(); arg_tab.select(res_tab2, "settle_amount","external_bunit EQ " + Str.intToStr(i_ex_b)); arg_tab.setDouble(2, 1, pymtU.getDouble("pymt_amount",i)); //........... ret = Util.runScript(distribution, arg_tab, return_tab); if (ret == 0){ OConsole.oprint("\nERROR: User's script" + distribution + "not found. Program terminates"); Util.exitTerminate(0); } //........... arg_tab.copyColAppend("reconcile_amount", temp_tab, "applied_amount"); } temp_tab.copyCol("applied_amount", reconcile_tab, "applied_amount"); pymt_tab = Table.tableNew(); pymt_tab.select(pymtU,"*", "ext_lentity GT 0"); pymt_tab.delCol("unique_pymt_id"); ret = CashApplied.insertPaymentTable(pymt_tab, reconcile_tab,1); if (ret == 0){ //... 0 pymt_tab.viewTable(); reconcile_tab.viewTable(); svrdate = OCalendar.getServerDate(); svrdatestr = OCalendar.formatDateInt(svrdate, DATE_FORMAT.DATE_FORMAT_MDY_SLASH, DATE_LOCALE.DATE_LOCALE_US); OConsole.oprint("\n" + svrdatestr + " " + Util.timeGetServerTimeHMS() + " No Update for DB Tables\n"); } else { svrdate =OCalendar.getServerDate(); svrdatestr = OCalendar.formatDateInt(svrdate, DATE_FORMAT.DATE_FORMAT_MDY_SLASH, DATE_LOCALE.DATE_LOCALE_US); OConsole.oprint("\n" + svrdatestr + " " + Util.timeGetServerTimeHMS() + " Tables outbound_payment and outbound_pymt_reconcile are updated in Database\n"); } } }

### `applyPaymentEvent`

```java
public static int applyPaymentEvent(long eventNumber, int paymentMethod, java.lang.String externalReference) throws OException
```

Creates a single payment to pay the full amount or the full remaining amount of the specified Event. The remaining amount is the event's settle amount minus the actual amount (the amount paid so far). This creates a new record in the outbound_payment table and the outbound_pymt_reconcile table in the database. ASSOCIATED_GUI_PROCESS: Cash Applied Desktop MINIMUM_SYSTEM_VERSION: V14 SECURITY: 990

**Parameters**
- eventNumber - event number
- paymentMethod - Payment Method ID. This is a member of DELIVERY_CODE_TABLE.
- externalReference - External Reference. This is a string that will be stored with the payment in outbound_pymt_reconcile table.

**Returns:** Returns the new Payment ID if successful. If error, throws OException.

**Throws**
- OException - OException if if event number is invalid or payment method id is invalid.

**AvsFunction:** SCRIPT_CASH_APPLIED_ApplyPaymentEvent

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CashAppliedAPI implements IScript { public void execute(IContainerContext context) throws OException { long eventNumber; int paymentMethod, payment_id; String externalReference; try { eventNumber = 2147490343L; paymentMethod = 1; externalReference = "CashAppliedAPI_Test"; payment_id = CashApplied.applyPaymentEvent(eventNumber, paymentMethod, externalReference); OConsole.message("New payment_id = " + payment_id + "\n"); } catch (OException e) { OConsole.message("Error: " + e.getMessage()); } } }

### `applyPaymentEvent`

```java
@Deprecated public static int applyPaymentEvent(int eventNumber, int paymentMethod, java.lang.String externalReference, int actualStatus) throws OException
```

Deprecated.

**Parameters**
- eventNumber - Event Number
- paymentMethod - Payment Method
- externalReference - External Reference
- actualStatus - Payment Status

**Returns:** Returns the new Payment ID if successful. If error, throws OException.

**Throws**
- OException - OException if event number is invalid

**AvsFunction:** SCRIPT_CASH_APPLIED_ApplyPaymentEvent1Deprecated

**Example:** package com.customer.cashapplyenhancement; import com.olf.openjvs.CashApplied; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; public class CashAppliedEnhancement2 implements IScript { @Override public void execute(IContainerContext context) throws OException { int eventNumber; int paymentMethod, payment_id, actualstatus; String externalReference; try { eventNumber = 71234; paymentMethod = 1; externalReference = "CashAppliedAPI_Test"; actualstatus = 0; payment_id = CashApplied.applyPaymentEvent(eventNumber, paymentMethod, externalReference, actualstatus); OConsole.message("New payment_id = " + payment_id + "\n"); } catch (OException e) { OConsole.message("Error: " + e.getMessage()); } } }

### `applyPaymentEvent`

```java
@Deprecated public static int applyPaymentEvent(int eventNumber, int paymentMethod, java.lang.String externalReference, int actualStatus, double pymtAmount) throws OException
```

Deprecated.

**Parameters**
- eventNumber - Event Number
- paymentMethod - Payment Method ID
- externalReference - External Reference
- actualStatus - Payment Status
- pymtAmount - Payment Amount

**Returns:** Returns the new Payment ID if successful. If error, throws OException.

**Throws**
- OException - OException if the event number is null.

**AvsFunction:** SCRIPT_CASH_APPLIED_ApplyPaymentEvent2Deprecated

**Example:** package com.customer.cashapplyenhancement; import com.olf.openjvs.CashApplied; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; public class CashAppliedEnhancement2 implements IScript { @Override public void execute(IContainerContext context) throws OException { int eventNumber; int paymentMethod, payment_id, actualstatus; String externalReference; double pymt_amt; try { eventNumber = 71234; paymentMethod = 1; externalReference = "CashAppliedAPI_Test"; actualstatus = 0; pymt_amt = 200.00; payment_id = CashApplied.applyPaymentEvent(eventNumber, paymentMethod, externalReference, actualstatus, pymt_amt); OConsole.message("New payment_id = " + payment_id + "\n"); } catch (OException e) { OConsole.message("Error: " + e.getMessage()); } } }

### `applyPaymentEventsTable`

```java
public static int applyPaymentEventsTable( Table dataTable, java.lang.String eventColumnName, java.lang.String paymentMethodColumnName, java.lang.String externalReferenceColumnName, java.lang.String statusCol) throws OException
```

Creates a single payment to pay the full remaining amount for each event number in the dataTable. The remaining amount is the event's settle amount minus the actual amount (the amount paid so far). This creates a new record for each event in the outbound_payment table and the outbound_pymt_reconcile table in the database. ASSOCIATED_GUI_PROCESS: Cash Applied Desktop MINIMUM_SYSTEM_VERSION: V12 SECURITY: 990

**Parameters**
- dataTable - Data Table
- eventColumnName - Column with event numbers
- paymentMethodColumnName - Column with payment method
- externalReferenceColumnName - Column with external reference
- statusCol - Column with payment status

**Returns:** OLF_RETURN_CODE

**Throws**
- OException - OException if event number is invalid.

**AvsFunction:** SCRIPT_CASH_APPLIED_ApplyPaymentEventsTable1

**Example:** package com.customer.cashapplyenhancement; import com.olf.openjvs.CashApplied; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.ODateTime; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.PAYMENT_STATUS_ENUM; public class CashApplyEnhancementScript implements IScript { private final String scriptName = "CashApplyEnhancementScript"; private void print(String message) throws OException { OConsole.oprint("\n\n\n\n\t" + scriptName + " - " + ODateTime.getServerCurrentDateTime().toString() + " - " + message + "\n\n\n\n\n"); } @Override public void execute(IContainerContext context) throws OException { print("START"); int row = 0; int paymentMethod = 1; String externalReference = scriptName; try { Table table = new Table("t"); table.addCol("eventNumber", COL_TYPE_ENUM.COL_INT); table.addCol("paymentMethod", COL_TYPE_ENUM.COL_INT); table.addCol("externalReference", COL_TYPE_ENUM.COL_STRING); table.addCol("paymentStatus", COL_TYPE_ENUM.COL_INT); table.addCol("paymentAmount", COL_TYPE_ENUM.COL_DOUBLE); row = table.addRow(); table.setInt("eventNumber", row, 74521); table.setInt("paymentMethod", row, paymentMethod); table.setString("externalReference", row, externalReference); table.setInt("paymentStatus", row, PAYMENT_STATUS_ENUM.PAYMENT_STATUS_INCOMPLETE.toInt()); table.setDouble("paymentAmount", row, 100); row = table.addRow(); table.setInt("eventNumber", row, 74522); table.setInt("paymentMethod", row, paymentMethod); table.setString("externalReference", row, externalReference); table.setInt("paymentStatus", row, PAYMENT_STATUS_ENUM.PAYMENT_STATUS_INCOMPLETE.toInt()); table.setDouble("paymentAmount", row, 200); row = table.addRow(); table.setInt("eventNumber", row, 74525); table.setInt("paymentMethod", row, paymentMethod); table.setString("externalReference", row, externalReference); table.setInt("paymentStatus", row, PAYMENT_STATUS_ENUM.PAYMENT_STATUS_INCOMPLETE.toInt()); table.setDouble("paymentAmount", row, 300); CashApplied.applyPaymentEventsTable(table, "eventNumber", "paymentMethod", "externalReference", "paymentStatus", "paymentAmount"); } catch (OException oException) { print("Error: " + oException.getMessage()); } print("END"); } }

### `applyPaymentEventsTable`

```java
public static int applyPaymentEventsTable( Table dataTable, java.lang.String eventColumnName, java.lang.String paymentMethodColumnName, java.lang.String externalReferenceColumnName, java.lang.String statusCol, java.lang.String amountCol) throws OException
```

Creates a single payment for each event number in the dataTable. The amount of each payment is specified in 'amountCol' column. If this column isn't provided, then the amount paid will be the remaining amount, or the event's settle amount minus the actual amount (the amount paid so far). This creates a new record for each event in the outbound_payment table and the outbound_pymt_reconcile table in the database. ASSOCIATED_GUI_PROCESS: Cash Applied Desktop MINIMUM_SYSTEM_VERSION: V12 SECURITY: 990

**Parameters**
- dataTable - Data Table
- eventColumnName - Column with event numbers
- paymentMethodColumnName - Column with payment method
- externalReferenceColumnName - Column with external reference
- statusCol - Colum with payment status
- amountCol - Column with payment amount

**Returns:** OLF_RETURN_CODE

**Throws**
- OException - OException if event number is invalid.

**AvsFunction:** SCRIPT_CASH_APPLIED_ApplyPaymentEventsTable2

**Example:** package com.customer.cashapplyenhancement; import com.olf.openjvs.CashApplied; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.ODateTime; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.PAYMENT_STATUS_ENUM; public class CashApplyEnhancementScript implements IScript { private final String scriptName = "CashApplyEnhancementScript"; private void print(String message) throws OException { OConsole.oprint("\n\n\n\n\t" + scriptName + " - " + ODateTime.getServerCurrentDateTime().toString() + " - " + message + "\n\n\n\n\n"); } @Override public void execute(IContainerContext context) throws OException { print("START"); int row = 0; int paymentMethod = 1; String externalReference = scriptName; try { Table table = new Table("t"); table.addCol("eventNumber", COL_TYPE_ENUM.COL_INT); table.addCol("paymentMethod", COL_TYPE_ENUM.COL_INT); table.addCol("externalReference", COL_TYPE_ENUM.COL_STRING); table.addCol("paymentStatus", COL_TYPE_ENUM.COL_INT); table.addCol("paymentAmount", COL_TYPE_ENUM.COL_DOUBLE); row = table.addRow(); table.setInt("eventNumber", row, 74521); table.setInt("paymentMethod", row, paymentMethod); table.setString("externalReference", row, externalReference); table.setInt("paymentStatus", row, PAYMENT_STATUS_ENUM.PAYMENT_STATUS_INCOMPLETE.toInt()); table.setDouble("paymentAmount", row, 100); row = table.addRow(); table.setInt("eventNumber", row, 74522); table.setInt("paymentMethod", row, paymentMethod); table.setString("externalReference", row, externalReference); table.setInt("paymentStatus", row, PAYMENT_STATUS_ENUM.PAYMENT_STATUS_INCOMPLETE.toInt()); table.setDouble("paymentAmount", row, 200); row = table.addRow(); table.setInt("eventNumber", row, 74525); table.setInt("paymentMethod", row, paymentMethod); table.setString("externalReference", row, externalReference); table.setInt("paymentStatus", row, PAYMENT_STATUS_ENUM.PAYMENT_STATUS_INCOMPLETE.toInt()); table.setDouble("paymentAmount", row, 300); CashApplied.applyPaymentEventsTable(table, "eventNumber", "paymentMethod", "externalReference", "paymentStatus", "paymentAmount"); } catch (OException oException) { print("Error: " + oException.getMessage()); } print("END"); } }

### `applyPaymentEventsTable`

```java
public static int applyPaymentEventsTable( Table dataTable, java.lang.String eventColumnName, java.lang.String paymentMethodColumnName, java.lang.String externalReferenceColumnName, java.lang.String statusCol, java.lang.String amountCol, java.lang.String paymentIdCol) throws OException
```

Creates a single payment for each event number in the dataTable. The amount of each payment is specified in 'amountCol' column. If this column isn't provided, then the amount paid will be the remaining amount, or the event's settle amount minus the actual amount (the amount paid so far). This creates a new record for each event in the outbound_payment table and the outbound_pymt_reconcile table in the database. if column 'paymentIDCol' is provided, it will be filled with the new payment id upon completion. ASSOCIATED_GUI_PROCESS: Cash Applied Desktop MINIMUM_SYSTEM_VERSION: V15 SECURITY: 990

**Parameters**
- dataTable - Data Table
- eventColumnName - Column with event numbers
- paymentMethodColumnName - Column with payment method
- externalReferenceColumnName - Column with external reference
- statusCol - Colum with payment status
- amountCol - Column with payment amount
- paymentIdCol - Column to be filled with new payment ids upon completion

**Returns:** OLF_RETURN_CODE

**Throws**
- OException - OException if event number is invalid.

**AvsFunction:** SCRIPT_CASH_APPLIED_ApplyPaymentEventsTable3

**Example:** package com.customer.cashapplyenhancement; import com.olf.openjvs.CashApplied; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.ODateTime; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.PAYMENT_STATUS_ENUM; public class CashApplyEnhancementScript implements IScript { public void execute(IContainerContext context) throws OException { int row = 0; int paymentMethod = 1; String externalReference = "Test"; try { Table table = new Table("t"); table.addCol("eventNumber", COL_TYPE_ENUM.COL_INT64); table.addCol("paymentMethod", COL_TYPE_ENUM.COL_INT); table.addCol("externalReference", COL_TYPE_ENUM.COL_STRING); table.addCol("paymentStatus", COL_TYPE_ENUM.COL_INT); table.addCol("paymentAmount", COL_TYPE_ENUM.COL_DOUBLE); table.addCol("paymentID", COL_TYPE_ENUM.COL_INT); row = table.addRow(); table.setInt64("eventNumber", row, 2147490343L); table.setInt("paymentMethod", row, paymentMethod); table.setString("externalReference", row, externalReference); table.setInt("paymentStatus", row, PAYMENT_STATUS_ENUM.PAYMENT_STATUS_INCOMPLETE.toInt()); table.setDouble("paymentAmount", row, 100); row = table.addRow(); table.setInt64("eventNumber", row, 2147490344L); table.setInt("paymentMethod", row, paymentMethod); table.setString("externalReference", row, externalReference); table.setInt("paymentStatus", row, PAYMENT_STATUS_ENUM.PAYMENT_STATUS_INCOMPLETE.toInt()); table.setDouble("paymentAmount", row, 200); row = table.addRow(); table.setInt64("eventNumber", row, 2147490345L); table.setInt("paymentMethod", row, paymentMethod); table.setString("externalReference", row, externalReference); table.setInt("paymentStatus", row, PAYMENT_STATUS_ENUM.PAYMENT_STATUS_INCOMPLETE.toInt()); table.setDouble("paymentAmount", row, 300); CashApplied.applyPaymentEventsTable(table, "eventNumber", "paymentMethod", "externalReference", "paymentStatus", "paymentAmount", "paymentID"); // view results table.viewTable(); } catch (OException oException) { OConsole.oprint("Error: " + oException.getMessage()); } } }

### `applyPaymentEvent`

```java
public static int applyPaymentEvent(long eventNumber, int paymentMethod, java.lang.String externalReference, int actualStatus) throws OException
```

Creates a single payment to pay the full amount or the full remaining amount of the specified Event. The remaining amount is the event's settle amount minus the actual amount (the amount paid so far). This creates a new record in the outbound_payment table and the outbound_pymt_reconcile table in the database. ASSOCIATED_GUI_PROCESS: Cash Applied Desktop MINIMUM_SYSTEM_VERSION: V14 SECURITY: 990

**Parameters**
- eventNumber - Event Number
- paymentMethod - Payment Method ID. This is a member of DELIVERY_CODE_TABLE.
- externalReference - External Reference. This is a string that will be stored with the payment in outbound_pymt_reconcile table.
- actualStatus - Payment Status. This is a member of PAYMENT_STATUS_TABLE.

**Returns:** Returns the new Payment ID if successful. If error, throws OException.

**Throws**
- OException - OException if event number is invalid

**AvsFunction:** SCRIPT_CASH_APPLIED_ApplyPaymentEvent1

**Example:** package com.customer.cashapplyenhancement; import com.olf.openjvs.CashApplied; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; public class CashAppliedEnhancement2 implements IScript { @Override public void execute(IContainerContext context) throws OException { long eventNumber; int paymentMethod, payment_id, actualstatus; String externalReference; try { eventNumber = 2147490343L; paymentMethod = 1; externalReference = "CashAppliedAPI_Test"; actualstatus = 0; payment_id = CashApplied.applyPaymentEvent(eventNumber, paymentMethod, externalReference, actualstatus); OConsole.message("New payment_id = " + payment_id + "\n"); } catch (OException e) { OConsole.message("Error: " + e.getMessage()); } } }

### `applyPaymentEvent`

```java
public static int applyPaymentEvent(long eventNumber, int paymentMethod, java.lang.String externalReference, int actualStatus, double pymtAmount) throws OException
```

Creates a single payment to pay the specified amount to the specified Event. This creates a new record in the outbound_payment table and the outbound_pymt_reconcile table in the database. ASSOCIATED_GUI_PROCESS: Cash Applied Desktop MINIMUM_SYSTEM_VERSION: V14 SECURITY: 990

**Parameters**
- eventNumber - Event Number
- paymentMethod - Payment Method ID. This is a member of DELIVERY_CODE_TABLE.
- externalReference - External Reference. This is a string that will be stored with the payment in outbound_pymt_reconcile table.
- actualStatus - Payment Status. This is a member of PAYMENT_STATUS_TABLE.
- pymtAmount - Payment Amount. This amount will be added to the event's actual amount.

**Returns:** Returns the new Payment ID if successful. If error, throws OException.

**Throws**
- OException - OException if the event number is null.

**AvsFunction:** SCRIPT_CASH_APPLIED_ApplyPaymentEvent2

**Example:** package com.customer.cashapplyenhancement; import com.olf.openjvs.CashApplied; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; public class CashAppliedEnhancement2 implements IScript { @Override public void execute(IContainerContext context) throws OException { long eventNumber; int paymentMethod, payment_id, actualstatus; String externalReference; double pymt_amt; try { eventNumber = 2147490343L; paymentMethod = 1; externalReference = "CashAppliedAPI_Test"; actualstatus = 0; pymt_amt = 200.00; payment_id = CashApplied.applyPaymentEvent(eventNumber, paymentMethod, externalReference, actualstatus, pymt_amt); OConsole.message("New payment_id = " + payment_id + "\n"); } catch (OException e) { OConsole.message("Error: " + e.getMessage()); } } }

### `payDeal`

```java
public static int payDeal(int deal_tracking_num, int paymentMethod, java.lang.String externalReference) throws OException
```

No description documented.

**Throws**
- OException

### `payDeal`

```java
public static int payDeal(int deal_tracking_num, int paymentMethod, java.lang.String externalReference, PAYMENT_STATUS_ENUM actualStatus) throws OException
```

Creates a single payment for every Cash or Tax Settlement Event on the specified Cash Transaction deal. For each event it pays the full remaining amount. The remaining amount is the event's settle amount minus the actual amount (the amount paid so far). This creates a new record in outbound_payment and outbound_pymt_reconcile database tables for each event. If actual_status is specified, the event?s actual_status will be updated also (database table and field: ab_tran_event_settle.actual_status) ASSOCIATED_GUI_PROCESS: Cash Applied Desktop MINIMUM_SYSTEM_VERSION: V14 SECURITY: 990

**Parameters**
- deal_tracking_num - Deal Tracking Number. The deal must be a Cash toolset.
- paymentMethod - id of payment method. Member of DELIVERY_CODE_TABLE. (stored in database table delivery_code).
- externalReference - External Reference. This is a string that will be stored with the payment in outbound_pymt_reconcile table.
- actualStatus - payment status (member of PAYMENT_STATUS_ENUM)

**Returns:** OLF_RETURN_SUCCEED OLF_RETURN_APP_FAILURE

**Throws**
- OException - OException if any parameters are invalid

**AvsFunction:** SCRIPT_CASH_APPLIED_PayDeal

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CASH_APPLIED_PayDeal implements IScript { public void execute(IContainerContext context) throws OException { try { int deal_num = 66594; int paymentMethod = Ref.getValue(SHM_USR_TABLES_ENUM.DELIVERY_CODE_TABLE, "SWIFT"); String externalReference = " CashApplied_PayDeal_Test"; PAYMENT_STATUS_ENUM actualStatus = PAYMENT_STATUS_ENUM.PAYMENT_STATUS_COMPLETE; CashApplied.payDeal(deal_num, paymentMethod, externalReference, actualStatus); } catch (OException e) { OConsole.message("Error: " + e.getMessage()); } } }

### `payDocument`

```java
public static int payDocument(int document_number, int paymentMethod, java.lang.String externalReference) throws OException
```

No description documented.

**Throws**
- OException

### `payDocument`

```java
public static int payDocument(int document_number, int paymentMethod, java.lang.String externalReference, PAYMENT_STATUS_ENUM actualStatus) throws OException
```

Creates a single payment for every Cash or Tax Settlement Event on the specified Back Office Document. For each event it pays the full remaining amount. The remaining amount is the event's settle amount minus the actual amount (the amount paid so far). This creates a new record in outbound_payment and outbound_pymt_reconcile database tables for each event. If actual_status is specified, the event?s actual_status will be updated also (database table and field: ab_tran_event_settle.actual_status) ASSOCIATED_GUI_PROCESS: Cash Applied Desktop MINIMUM_SYSTEM_VERSION: V14 SECURITY: 990

**Parameters**
- document_number - Document Number (for Settlement Desktop/ Back Office documents)
- paymentMethod - id of payment method (stored in delivery_code table, table id: DELIVERY_CODE_TABLE)
- externalReference - External Reference. This is a string that will be stored with the payment in outbound_pymt_reconcile table.
- actualStatus - payment status (member of PAYMENT_STATUS_ENUM)

**Returns:** OLF_RETURN_SUCCEED OLF_RETURN_APP_FAILURE

**Throws**
- OException - OException if any parameters are invalid

**AvsFunction:** SCRIPT_CASH_APPLIED_PayDoc

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CASH_APPLIED_PayDoc implements IScript { public void execute(IContainerContext context) throws OException { try { int document_num = 49094; int paymentMethod = Ref.getValue(SHM_USR_TABLES_ENUM.DELIVERY_CODE_TABLE, "SWIFT"); String externalReference = "CashApplied_PayDoc_Test"; PAYMENT_STATUS_ENUM actualStatus = PAYMENT_STATUS_ENUM.PAYMENT_STATUS_COMPLETE; CashApplied.payDocument(document_num, paymentMethod, externalReference, actualStatus); } catch (OException e) { OConsole.message("Error: " + e.getMessage()); } } }

### `applyPaymentEvent`

```java
public static int applyPaymentEvent(long eventNumber, int paymentMethod, java.lang.String externalReference, int actualStatus, double pymtAmount, int pymtDate) throws OException
```

Creates a single payment to pay the specified amount to the specified Event. This creates a new record in the outbound_payment table and the outbound_pymt_reconcile table in the database. ASSOCIATED_GUI_PROCESS: Cash Applied Desktop MINIMUM_SYSTEM_VERSION: V15 SECURITY: 990

**Parameters**
- eventNumber - Event Number
- paymentMethod - Payment Method ID. This is a member of DELIVERY_CODE_TABLE.
- externalReference - External Reference. This is a string that will be stored with the payment in outbound_pymt_reconcile table.
- actualStatus - Payment Status. This is a member of PAYMENT_STATUS_TABLE.
- pymtAmount - Payment Amount. This amount will be added to the event's actual amount.
- pymtDate - Payment Date. This overrides the default value of the current date.

**Returns:** Returns the new Payment ID if successful. If error, throws OException.

**Throws**
- OException - OException if the event number is null.

**AvsFunction:** SCRIPT_CASH_APPLIED_ApplyPaymentEvent3

**Example:** package com.customer.cashapplyenhancement; import com.olf.openjvs.CashApplied; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; public class CashAppliedEnhancement2 implements IScript { @Override public void execute(IContainerContext context) throws OException { long eventNumber; int paymentMethod, payment_id, actualstatus; String externalReference; double pymt_amt; int pymtDate; try { eventNumber = 2147490343L; paymentMethod = 1; externalReference = "CashAppliedAPI_Test"; actualstatus = 0; pymt_amt = 200.00; pymtDate = ODateTime.strDateTimeToDate("01/01/2015"); payment_id = CashApplied.applyPaymentEvent(eventNumber, paymentMethod, externalReference, actualstatus, pymt_amt, pymtDate); OConsole.message("New payment_id = " + payment_id + "\n"); } catch (OException e) { OConsole.message("Error: " + e.getMessage()); } } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CashAppliedAPI implements IScript { public void execute(IContainerContext context) throws OException { int eventNumber; int paymentMethod, payment_id; String externalReference; try { eventNumber = 71234; paymentMethod = 1; externalReference = "CashAppliedAPI_Test"; payment_id = CashApplied.applyPaymentEvent(eventNumber, paymentMethod, externalReference); OConsole.message("New payment_id = " + payment_id + "\n"); } catch (OException e) { OConsole.message("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CashAppliedAPI2 implements IScript { public void execute(IContainerContext context) throws OException { int eventNumber, qid, row; int paymentMethod; String externalReference; try { paymentMethod = 1; externalReference = "CashAppliedAPI_Test"; qid = Query.run("CashAppliedAPI_Query1"); CashApplied.applyPaymentEvents(qid, paymentMethod, externalReference); } catch (OException e) { OConsole.message("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CashAppliedAPI3 implements IScript { public void execute(IContainerContext context) throws OException { int eventNumber, qid, row; int paymentMethod; String externalReference; try { paymentMethod = 1; externalReference = "CashAppliedAPI3_Test"; Table t = new Table("t"); t.addCol("eventNumber", COL_TYPE_ENUM.COL_INT); t.addCol("paymentMethod", COL_TYPE_ENUM.COL_INT); t.addCol("externalReference", COL_TYPE_ENUM.COL_STRING); row = t.addRow(); t.setInt("eventNumber", row, 74521); t.setInt("paymentMethod", row, paymentMethod); t.setString("externalReference", row, externalReference); row = t.addRow(); t.setInt("eventNumber", row, 74522); t.setInt("paymentMethod", row, paymentMethod); t.setString("externalReference", row, externalReference); row = t.addRow(); t.setInt("eventNumber", row, 74525); t.setInt("paymentMethod", row, paymentMethod); t.setString("externalReference", row, externalReference); CashApplied.applyPaymentEventsTable(t, "eventNumber","paymentMethod","externalReference"); } catch (OException e) { OConsole.message("Error: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_Payment; tbl_Payment = CashApplied.createPaymentTable(); tbl_Payment.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_Reconcile_Pmt; tbl_Reconcile_Pmt = CashApplied.createPaymentReconcileTable(); tbl_Reconcile_Pmt.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int row = 0; int i_ex_b; int i_found; int ret; int svrdate; Table pymtU = Util.NULL_TABLE; Table arg_tab = Util.NULL_TABLE; Table return_tab = Util.NULL_TABLE; Table temp_tab = Util.NULL_TABLE; Table reconcile_tab = Util.NULL_TABLE; Table res_tab2 = Util.NULL_TABLE; Table pymt_tab; String distribution = ""; String date_string = ""; String svrdatestr; for (int i = 1; i <= row; i++){ i_ex_b = pymtU.getInt("ext_bunit", i); res_tab2.clearGroupBy(); res_tab2.addGroupBy("external_bunit"); res_tab2.groupBy(); i_found = res_tab2.findInt("external_bunit", i_ex_b, SEARCH_ENUM.FIRST_IN_GROUP); if (i_found < 0){ pymtU.setInt("ext_lentity", i, -1); OConsole.oprint("\nWARNING: Event with b_unit = " + i_ex_b + " not found in events.\n"); continue; } pymtU.setInt("ext_lentity" , i, res_tab2.getInt("external_lentity", i_found)); pymtU.setString("ext_reference" , i, res_tab2.getString("reference", i_found)); pymtU.setInt("version_number" , i, res_tab2.getInt("version_number", i_found)); pymtU.setInt("personnel_id" , i, res_tab2.getInt("personnel_id", i_found)); pymtU.setDateTime("pymt_date" , i, ODateTime.strToDateTime(date_string)); arg_tab.clearRows(); arg_tab.select(res_tab2, "settle_amount","external_bunit EQ " + Str.intToStr(i_ex_b)); arg_tab.setDouble(2, 1, pymtU.getDouble("pymt_amount",i)); //........... ret = Util.runScript(distribution, arg_tab, return_tab); if (ret == 0){ OConsole.oprint("\nERROR: User's script" + distribution + "not found. Program terminates"); Util.exitTerminate(0); } //........... arg_tab.copyColAppend("reconcile_amount", temp_tab, "applied_amount"); } temp_tab.copyCol("applied_amount", reconcile_tab, "applied_amount"); pymt_tab = Table.tableNew(); pymt_tab.select(pymtU,"*", "ext_lentity GT 0"); pymt_tab.delCol("unique_pymt_id"); ret = CashApplied.insertPaymentTable(pymt_tab, reconcile_tab,1); if (ret == 0){ //... 0 pymt_tab.viewTable(); reconcile_tab.viewTable(); svrdate = OCalendar.getServerDate(); svrdatestr = OCalendar.formatDateInt(svrdate, DATE_FORMAT.DATE_FORMAT_MDY_SLASH, DATE_LOCALE.DATE_LOCALE_US); OConsole.oprint("\n" + svrdatestr + " " + Util.timeGetServerTimeHMS() + " No Update for DB Tables\n"); } else { svrdate =OCalendar.getServerDate(); svrdatestr = OCalendar.formatDateInt(svrdate, DATE_FORMAT.DATE_FORMAT_MDY_SLASH, DATE_LOCALE.DATE_LOCALE_US); OConsole.oprint("\n" + svrdatestr + " " + Util.timeGetServerTimeHMS() + " Tables outbound_payment and outbound_pymt_reconcile are updated in Database\n"); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CashAppliedAPI implements IScript { public void execute(IContainerContext context) throws OException { long eventNumber; int paymentMethod, payment_id; String externalReference; try { eventNumber = 2147490343L; paymentMethod = 1; externalReference = "CashAppliedAPI_Test"; payment_id = CashApplied.applyPaymentEvent(eventNumber, paymentMethod, externalReference); OConsole.message("New payment_id = " + payment_id + "\n"); } catch (OException e) { OConsole.message("Error: " + e.getMessage()); } } }
```

```java
package com.customer.cashapplyenhancement; import com.olf.openjvs.CashApplied; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; public class CashAppliedEnhancement2 implements IScript { @Override public void execute(IContainerContext context) throws OException { int eventNumber; int paymentMethod, payment_id, actualstatus; String externalReference; try { eventNumber = 71234; paymentMethod = 1; externalReference = "CashAppliedAPI_Test"; actualstatus = 0; payment_id = CashApplied.applyPaymentEvent(eventNumber, paymentMethod, externalReference, actualstatus); OConsole.message("New payment_id = " + payment_id + "\n"); } catch (OException e) { OConsole.message("Error: " + e.getMessage()); } } }
```

```java
package com.customer.cashapplyenhancement; import com.olf.openjvs.CashApplied; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; public class CashAppliedEnhancement2 implements IScript { @Override public void execute(IContainerContext context) throws OException { int eventNumber; int paymentMethod, payment_id, actualstatus; String externalReference; double pymt_amt; try { eventNumber = 71234; paymentMethod = 1; externalReference = "CashAppliedAPI_Test"; actualstatus = 0; pymt_amt = 200.00; payment_id = CashApplied.applyPaymentEvent(eventNumber, paymentMethod, externalReference, actualstatus, pymt_amt); OConsole.message("New payment_id = " + payment_id + "\n"); } catch (OException e) { OConsole.message("Error: " + e.getMessage()); } } }
```

```java
package com.customer.cashapplyenhancement; import com.olf.openjvs.CashApplied; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.ODateTime; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.PAYMENT_STATUS_ENUM; public class CashApplyEnhancementScript implements IScript { private final String scriptName = "CashApplyEnhancementScript"; private void print(String message) throws OException { OConsole.oprint("\n\n\n\n\t" + scriptName + " - " + ODateTime.getServerCurrentDateTime().toString() + " - " + message + "\n\n\n\n\n"); } @Override public void execute(IContainerContext context) throws OException { print("START"); int row = 0; int paymentMethod = 1; String externalReference = scriptName; try { Table table = new Table("t"); table.addCol("eventNumber", COL_TYPE_ENUM.COL_INT); table.addCol("paymentMethod", COL_TYPE_ENUM.COL_INT); table.addCol("externalReference", COL_TYPE_ENUM.COL_STRING); table.addCol("paymentStatus", COL_TYPE_ENUM.COL_INT); table.addCol("paymentAmount", COL_TYPE_ENUM.COL_DOUBLE); row = table.addRow(); table.setInt("eventNumber", row, 74521); table.setInt("paymentMethod", row, paymentMethod); table.setString("externalReference", row, externalReference); table.setInt("paymentStatus", row, PAYMENT_STATUS_ENUM.PAYMENT_STATUS_INCOMPLETE.toInt()); table.setDouble("paymentAmount", row, 100); row = table.addRow(); table.setInt("eventNumber", row, 74522); table.setInt("paymentMethod", row, paymentMethod); table.setString("externalReference", row, externalReference); table.setInt("paymentStatus", row, PAYMENT_STATUS_ENUM.PAYMENT_STATUS_INCOMPLETE.toInt()); table.setDouble("paymentAmount", row, 200); row = table.addRow(); table.setInt("eventNumber", row, 74525); table.setInt("paymentMethod", row, paymentMethod); table.setString("externalReference", row, externalReference); table.setInt("paymentStatus", row, PAYMENT_STATUS_ENUM.PAYMENT_STATUS_INCOMPLETE.toInt()); table.setDouble("paymentAmount", row, 300); CashApplied.applyPaymentEventsTable(table, "eventNumber", "paymentMethod", "externalReference", "paymentStatus", "paymentAmount"); } catch (OException oException) { print("Error: " + oException.getMessage()); } print("END"); } }
```

```java
package com.customer.cashapplyenhancement; import com.olf.openjvs.CashApplied; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.ODateTime; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.PAYMENT_STATUS_ENUM; public class CashApplyEnhancementScript implements IScript { public void execute(IContainerContext context) throws OException { int row = 0; int paymentMethod = 1; String externalReference = "Test"; try { Table table = new Table("t"); table.addCol("eventNumber", COL_TYPE_ENUM.COL_INT64); table.addCol("paymentMethod", COL_TYPE_ENUM.COL_INT); table.addCol("externalReference", COL_TYPE_ENUM.COL_STRING); table.addCol("paymentStatus", COL_TYPE_ENUM.COL_INT); table.addCol("paymentAmount", COL_TYPE_ENUM.COL_DOUBLE); table.addCol("paymentID", COL_TYPE_ENUM.COL_INT); row = table.addRow(); table.setInt64("eventNumber", row, 2147490343L); table.setInt("paymentMethod", row, paymentMethod); table.setString("externalReference", row, externalReference); table.setInt("paymentStatus", row, PAYMENT_STATUS_ENUM.PAYMENT_STATUS_INCOMPLETE.toInt()); table.setDouble("paymentAmount", row, 100); row = table.addRow(); table.setInt64("eventNumber", row, 2147490344L); table.setInt("paymentMethod", row, paymentMethod); table.setString("externalReference", row, externalReference); table.setInt("paymentStatus", row, PAYMENT_STATUS_ENUM.PAYMENT_STATUS_INCOMPLETE.toInt()); table.setDouble("paymentAmount", row, 200); row = table.addRow(); table.setInt64("eventNumber", row, 2147490345L); table.setInt("paymentMethod", row, paymentMethod); table.setString("externalReference", row, externalReference); table.setInt("paymentStatus", row, PAYMENT_STATUS_ENUM.PAYMENT_STATUS_INCOMPLETE.toInt()); table.setDouble("paymentAmount", row, 300); CashApplied.applyPaymentEventsTable(table, "eventNumber", "paymentMethod", "externalReference", "paymentStatus", "paymentAmount", "paymentID"); // view results table.viewTable(); } catch (OException oException) { OConsole.oprint("Error: " + oException.getMessage()); } } }
```

```java
package com.customer.cashapplyenhancement; import com.olf.openjvs.CashApplied; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; public class CashAppliedEnhancement2 implements IScript { @Override public void execute(IContainerContext context) throws OException { long eventNumber; int paymentMethod, payment_id, actualstatus; String externalReference; try { eventNumber = 2147490343L; paymentMethod = 1; externalReference = "CashAppliedAPI_Test"; actualstatus = 0; payment_id = CashApplied.applyPaymentEvent(eventNumber, paymentMethod, externalReference, actualstatus); OConsole.message("New payment_id = " + payment_id + "\n"); } catch (OException e) { OConsole.message("Error: " + e.getMessage()); } } }
```

```java
package com.customer.cashapplyenhancement; import com.olf.openjvs.CashApplied; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; public class CashAppliedEnhancement2 implements IScript { @Override public void execute(IContainerContext context) throws OException { long eventNumber; int paymentMethod, payment_id, actualstatus; String externalReference; double pymt_amt; try { eventNumber = 2147490343L; paymentMethod = 1; externalReference = "CashAppliedAPI_Test"; actualstatus = 0; pymt_amt = 200.00; payment_id = CashApplied.applyPaymentEvent(eventNumber, paymentMethod, externalReference, actualstatus, pymt_amt); OConsole.message("New payment_id = " + payment_id + "\n"); } catch (OException e) { OConsole.message("Error: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CASH_APPLIED_PayDeal implements IScript { public void execute(IContainerContext context) throws OException { try { int deal_num = 66594; int paymentMethod = Ref.getValue(SHM_USR_TABLES_ENUM.DELIVERY_CODE_TABLE, "SWIFT"); String externalReference = " CashApplied_PayDeal_Test"; PAYMENT_STATUS_ENUM actualStatus = PAYMENT_STATUS_ENUM.PAYMENT_STATUS_COMPLETE; CashApplied.payDeal(deal_num, paymentMethod, externalReference, actualStatus); } catch (OException e) { OConsole.message("Error: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CASH_APPLIED_PayDoc implements IScript { public void execute(IContainerContext context) throws OException { try { int document_num = 49094; int paymentMethod = Ref.getValue(SHM_USR_TABLES_ENUM.DELIVERY_CODE_TABLE, "SWIFT"); String externalReference = "CashApplied_PayDoc_Test"; PAYMENT_STATUS_ENUM actualStatus = PAYMENT_STATUS_ENUM.PAYMENT_STATUS_COMPLETE; CashApplied.payDocument(document_num, paymentMethod, externalReference, actualStatus); } catch (OException e) { OConsole.message("Error: " + e.getMessage()); } } }
```

```java
package com.customer.cashapplyenhancement; import com.olf.openjvs.CashApplied; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; public class CashAppliedEnhancement2 implements IScript { @Override public void execute(IContainerContext context) throws OException { long eventNumber; int paymentMethod, payment_id, actualstatus; String externalReference; double pymt_amt; int pymtDate; try { eventNumber = 2147490343L; paymentMethod = 1; externalReference = "CashAppliedAPI_Test"; actualstatus = 0; pymt_amt = 200.00; pymtDate = ODateTime.strDateTimeToDate("01/01/2015"); payment_id = CashApplied.applyPaymentEvent(eventNumber, paymentMethod, externalReference, actualstatus, pymt_amt, pymtDate); OConsole.message("New payment_id = " + payment_id + "\n"); } catch (OException e) { OConsole.message("Error: " + e.getMessage()); } } }
```

## Provenance

Embedded pages: `CashApplied.html`, `CashApplied_1.html`
