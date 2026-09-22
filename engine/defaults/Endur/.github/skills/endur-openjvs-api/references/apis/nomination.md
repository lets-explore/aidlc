# Nomination

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Nomination extends OIntPtr implements java.lang.AutoCloseable`

This class contains methods to create, alter or update a Nomination object.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static Nomination wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `dispose`

```java
public void dispose()
```

Dispose method, releases underlying C resources

### `close`

```java
public void close()
```

The Default method for cleaning up any resources owned by the object

**Specified by:** close in interface java.lang.AutoCloseable

### `destroy`

```java
public void destroy() throws OException
```

Destroy a nomination record. Nomination memory structures should be destroyed to free system memory after they are no longer needed. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** NOM_Destroy

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; nom = Nomination.create(); // ... // ... nom.destroy(); } }

### `duplicate`

```java
public Nomination duplicate() throws OException
```

Duplicates the src_nom record by making a deep copy. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** NOM_Duplicate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination src_nom, dst_nom; src_nom = Nomination.create(); // ... // ... dst_nom = src_nom.duplicate(); // ... // ... src_nom.destroy(); dst_nom.destroy(); } }

### `process`

```java
public int process( Table booking_data, DELIVERY_STATUS_ENUM delivery_status, NOM_PROCESS_ACTION_ENUM nom_process_action, Table status_table) throws OException
```

Processes a nomination. This command requires a nomination pointer and a nomination booking table along with a request action. Nominations will be created or adjusted according to the parameters and data captured. Upon success or failure the function will return a status value and description of the actions that were taken and the delivery_id(s) of the nomination(s) that were created or altered. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- booking_data - booking data
- delivery_status - delivery status (use bundled enumerations)
- nom_process_action - action to take on the nomination (use bundled enumerations)
- status_table - contains return status and message

**Throws**
- OException

**AvsFunction:** NOM_Process

**Example:** // Created Nomination(s) Sample import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table bookingTable, statusTable; //this section will book a new nom using NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE Nomination nomination = Nomination.create(); bookingTable = NomCreate.createData(); statusTable = Table.tableNew(); String pipeName = "gasPipe1"; int receiptDealNum = 22306; int deliveryDealNum = 22200; Transaction receiptTransaction = Transaction.retrieve(receiptDealNum); Transaction deliveryTransaction = Transaction.retrieve(deliveryDealNum); String nomDate = "15-mar-2019"; String contractName = "pipe1"; nomination.setField(NOMF_FIELD.NOMF_NOMINATION_PIPELINE_ID.toInt(), 0, "", pipeName); nomination.setField(NOMF_FIELD.NOMF_NOMINATION_START_DATE.toInt(), 0, "", nomDate); nomination.setField(NOMF_FIELD.NOMF_NOMINATION_END_DATE.toInt(), 0, "", nomDate); nomination.setField(NOMF_FIELD.NOMF_GLOBAL_GAS_DAY.toInt(), 0, "", nomDate); nomination.setField(NOMF_FIELD.NOMF_NOMINATION_SERVICE_PROVIDER_CONTRACT_ID.toInt(), 0, "", contractName); NomCreate.addPurchaseRow(bookingTable, receiptTransaction.getInsFromTran().getDealNum(), 1, receiptTransaction.getFieldInt(TRANF_FIELD.TRANF_LOCATION.toInt(), 1), receiptTransaction.getTranNum(), 0, 10000.00, 100.00, receiptTransaction.getExternalLentity()); NomCreate.addSaleRow(bookingTable, deliveryTransaction.getInsFromTran().getDealNum(), 1, deliveryTransaction.getFieldInt(TRANF_FIELD.TRANF_LOCATION.toInt(), 1), deliveryTransaction.getTranNum(), 0, 10000.00, 0.00); nomination.process(bookingTable, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, statusTable); Table bookedNomTable = bookingTable.getTable("booked_nom_table", 1); int numRows = bookedNomTable.getNumRows(); OConsole.oprint(numRows + " Nominations were booked\n"); for (int row = 1; row <= numRows; row++) { int deliveryID = bookedNomTable.getInt("delivery_id", row); double fuel = bookedNomTable.getDouble("fuel", row); OConsole.oprint("[Nomination " + row + "] Delivery ID: " + deliveryID + ", Fuel: " + fuel + "\n"); } statusTable.setTableTitle("after create from template"); statusTable.viewTable(); //this section will book a copy of the nom we just booked using int deliveryID = bookedNomTable.getInt("delivery_id", 1); Nomination bookedNom = Nomination.retrieve (deliveryID); bookedNom.process(Util.NULL_TABLE, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_EXISTING, statusTable); statusTable.setTableTitle("after copy"); statusTable.viewTable(); //this section will delete the copy bookedNom.process(Util.NULL_TABLE, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_DELETE, statusTable); statusTable.setTableTitle("after delete"); statusTable.viewTable(); NomCreate.Destroy(bookingTable); statusTable.destroy(); receiptTransaction.destroy(); deliveryTransaction.destroy(); bookedNom.destroy(); } }

### `processDescribe`

```java
public int processDescribe( Table booking_data, DELIVERY_STATUS_ENUM delivery_status, NOM_PROCESS_ACTION_ENUM nom_process_action, Table status_table) throws OException
```

This function does determines whether booking data is valid or not. The failure reason will be recorded in the status table. In scripts, this precedes the process function. This command provides the equivalent functionality of the "Status" bar at the bottom of the Nom Creation and Nom Management screen. If the system detects any problems with the data in the nomination or Nom Booking tables this command will return the appropriate status message. It is basically a preview of the Nom_Process function and should always be called before calling Nom_Process. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- booking_data - a table containing booking data
- delivery_status - delivery status
- nom_process_action - processing action to take
- status_table - contains return status and message

**Throws**
- OException

**AvsFunction:** NOM_ProcessDescribe

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table, status_table; int retval, delivery_id; delivery_id = 20138; status_table = Table.tableNew(); booking_table = NomCreate.createData(); NomCreate.addPurchaseRow(booking_table, 29613, 1, 40019, 37314, 29613, 35805, 8300, 150); NomCreate.addSaleRow(booking_table, 29613, 1, 40019, 37314, 29613, 35805, 8300, 150); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); retval = nom.processDescribe( booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_ADD_TO_OLD_PATH, status_table); status_table.viewTable(); retval = nom.process( booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_ADD_TO_OLD_PATH, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); NomCreate.Destroy(booking_table); } }

### `copyToNom`

```java
public void copyToNom( Nomination dest_nomination) throws OException
```

Copies a nomination. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dest_nomination -

**Throws**
- OException

**AvsFunction:** NOM_Copy

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination src_nom, dst_nom; src_nom = Nomination.create(); dst_nom = Nomination.create(); // ... // ... src_nom.copyToNom(dst_nom); // ... // ... src_nom.destroy(); dst_nom.destroy(); } }

### `getRates`

```java
public Table getRates() throws OException
```

Returns a table of rates applicable to the given nomination. Security: ADMIN_MGR_RATE_DEF_MODULE GUI: Trade Manager/ Nomination Creation, Nomination Management, or Quantity Management (single day only): Right-click on nomination listing panel, Select Rates menu item. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** NOM_Rates

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table rates; nom = Nomination.getNom(1); rates = nom.getRates(); rates.viewTable(); nom.destroy(); rates.destroy(); } }

### `getRatesWitTable`

```java
public int getRatesWitTable( Table results) throws OException
```

Returns a table of rates applicable to the given nomination into a pre-existing rate result table. This function should be used after calling getRates () for perfomance improvement where getRates () would normally be called many times in one session. It will resuse the results table instead of creating a new one for each call. This function will empty the results table one each call prior to loading in new results. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- results - a table returned by the getRates () OpenJVS call.

**Throws**
- OException

**AvsFunction:** NOM_RatesWithTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table rates, argt, noms, rate_detail, returnt; int qid, noms_row_count, noms_delivery_id_col, noms_nom_ptr_col, noms_row, rate_detail_delivery_id_col, delivery_id; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); rates = argt.getTable("rates", 1); qid = Query.tableQueryInsert(rates, "delivery_id"); noms = Nomination.retrieveByQid(qid); noms_row_count = noms.getNumRows(); noms_delivery_id_col = noms.getColNum("delivery_id"); noms_nom_ptr_col = noms.getColNum("nom_ptr"); noms_row = -1; rate_detail = Util.NULL_TABLE; rate_detail_delivery_id_col = 0; for (noms_row = 1; noms_row <= noms_row_count; ++noms_row){ delivery_id = noms.getInt(noms_delivery_id_col, noms_row); Nomination nom = noms.getNom(noms_nom_ptr_col, noms_row); if (rate_detail == Util.NULL_TABLE){ rate_detail = nom.getRates(); if (rate_detail == Util.NULL_TABLE){ continue; } rate_detail.insertCol("delivery_id", 1, COL_TYPE_ENUM.COL_INT); rate_detail_delivery_id_col = 1; rate_detail.setColValInt(rate_detail_delivery_id_col, delivery_id); rate_detail.copyTableToTable(returnt); } else { int ret = nom.getRatesWitTable(rate_detail); if (ret != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ continue; } rate_detail.setColValInt(rate_detail_delivery_id_col, delivery_id); rate_detail.copyRowAddAll(returnt); } } if (noms != Util.NULL_TABLE){ noms.destroy(); } if (rate_detail != Util.NULL_TABLE){ rate_detail.destroy(); } Util.exitSucceed(); } }

### `setField`

```java
public int setField(int field, int side, java.lang.String name, java.lang.String edit_string) throws OException
```

No description documented.

**Parameters**
- field -
- side -
- name -
- edit_string -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_SetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { // This example must be run as a post-process operations service script triggered by a nomination booking public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int side, seq, new_seq; String str; Table argt = Util.NULL_TABLE; nom = Nomination.getNom(1); tran = argt.getTran("tran", 1); side = argt.getInt("side", 1); seq = argt.getInt("seq", 1); // update volume calc type in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Volume Calc Type I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // update pay/rec in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Pay/Rec I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // the number of freight must be synchronized with prenom script new_seq = seq; str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party II"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party II", "Freight Rate II", "Volume Calc Type II", "Pay/Rec II"); } str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party III"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party III", "Freight Rate III", "Volume Calc Type III", "Pay/Rec III"); } Util.exitSucceed(); } int add_freight(Nomination nom, Transaction tran, int side, int model_seq, int seq, String party_name, String rate_name, String vct_name, String pay_rec_name) throws OException{ int ret, delivery_id; String str; delivery_id = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()); ret = tran.groupAdd(TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), side, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), model_seq, delivery_id, 0, -1); if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()!=ret) return ret; // Set counter party str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, party_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_COUNTERPARTY.toInt(), side, "", str, seq); // Set Fee(Rate) str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, rate_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE.toInt(), side, "", str, seq); // Set volume calc type str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, vct_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // Set Pay/Rec str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, pay_rec_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // Toggle Volume filed ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "Actual", seq); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "BAV", seq); return ret; } }

### `setField`

```java
public int setField(int field, int side, java.lang.String name, java.lang.String edit_string, int seq_num_2) throws OException
```

No description documented.

**Parameters**
- field -
- side -
- name -
- edit_string -
- seq_num_2 -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_SetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { // This example must be run as a post-process operations service script triggered by a nomination booking public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int side, seq, new_seq; String str; Table argt = Util.NULL_TABLE; nom = Nomination.getNom(1); tran = argt.getTran("tran", 1); side = argt.getInt("side", 1); seq = argt.getInt("seq", 1); // update volume calc type in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Volume Calc Type I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // update pay/rec in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Pay/Rec I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // the number of freight must be synchronized with prenom script new_seq = seq; str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party II"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party II", "Freight Rate II", "Volume Calc Type II", "Pay/Rec II"); } str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party III"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party III", "Freight Rate III", "Volume Calc Type III", "Pay/Rec III"); } Util.exitSucceed(); } int add_freight(Nomination nom, Transaction tran, int side, int model_seq, int seq, String party_name, String rate_name, String vct_name, String pay_rec_name) throws OException{ int ret, delivery_id; String str; delivery_id = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()); ret = tran.groupAdd(TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), side, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), model_seq, delivery_id, 0, -1); if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()!=ret) return ret; // Set counter party str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, party_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_COUNTERPARTY.toInt(), side, "", str, seq); // Set Fee(Rate) str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, rate_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE.toInt(), side, "", str, seq); // Set volume calc type str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, vct_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // Set Pay/Rec str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, pay_rec_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // Toggle Volume filed ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "Actual", seq); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "BAV", seq); return ret; } }

### `setField`

```java
public int setField(int field, int side, java.lang.String name, java.lang.String edit_string, int seq_num_2, int seq_num_3) throws OException
```

No description documented.

**Parameters**
- field -
- side -
- name -
- edit_string -
- seq_num_2 -
- seq_num_3 -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_SetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { // This example must be run as a post-process operations service script triggered by a nomination booking public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int side, seq, new_seq; String str; Table argt = Util.NULL_TABLE; nom = Nomination.getNom(1); tran = argt.getTran("tran", 1); side = argt.getInt("side", 1); seq = argt.getInt("seq", 1); // update volume calc type in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Volume Calc Type I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // update pay/rec in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Pay/Rec I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // the number of freight must be synchronized with prenom script new_seq = seq; str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party II"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party II", "Freight Rate II", "Volume Calc Type II", "Pay/Rec II"); } str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party III"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party III", "Freight Rate III", "Volume Calc Type III", "Pay/Rec III"); } Util.exitSucceed(); } int add_freight(Nomination nom, Transaction tran, int side, int model_seq, int seq, String party_name, String rate_name, String vct_name, String pay_rec_name) throws OException{ int ret, delivery_id; String str; delivery_id = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()); ret = tran.groupAdd(TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), side, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), model_seq, delivery_id, 0, -1); if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()!=ret) return ret; // Set counter party str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, party_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_COUNTERPARTY.toInt(), side, "", str, seq); // Set Fee(Rate) str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, rate_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE.toInt(), side, "", str, seq); // Set volume calc type str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, vct_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // Set Pay/Rec str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, pay_rec_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // Toggle Volume filed ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "Actual", seq); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "BAV", seq); return ret; } }

### `setField`

```java
public int setField(int field, int side, java.lang.String name, java.lang.String edit_string, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

No description documented.

**Parameters**
- field -
- side -
- name -
- edit_string -
- seq_num_2 -
- seq_num_3 -
- seq_num_4 -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_SetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { // This example must be run as a post-process operations service script triggered by a nomination booking public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int side, seq, new_seq; String str; Table argt = Util.NULL_TABLE; nom = Nomination.getNom(1); tran = argt.getTran("tran", 1); side = argt.getInt("side", 1); seq = argt.getInt("seq", 1); // update volume calc type in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Volume Calc Type I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // update pay/rec in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Pay/Rec I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // the number of freight must be synchronized with prenom script new_seq = seq; str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party II"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party II", "Freight Rate II", "Volume Calc Type II", "Pay/Rec II"); } str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party III"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party III", "Freight Rate III", "Volume Calc Type III", "Pay/Rec III"); } Util.exitSucceed(); } int add_freight(Nomination nom, Transaction tran, int side, int model_seq, int seq, String party_name, String rate_name, String vct_name, String pay_rec_name) throws OException{ int ret, delivery_id; String str; delivery_id = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()); ret = tran.groupAdd(TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), side, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), model_seq, delivery_id, 0, -1); if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()!=ret) return ret; // Set counter party str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, party_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_COUNTERPARTY.toInt(), side, "", str, seq); // Set Fee(Rate) str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, rate_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE.toInt(), side, "", str, seq); // Set volume calc type str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, vct_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // Set Pay/Rec str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, pay_rec_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // Toggle Volume filed ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "Actual", seq); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "BAV", seq); return ret; } }

### `setField`

```java
public int setField(int field, int side, java.lang.String name, java.lang.String edit_string, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- field -
- side -
- name -
- edit_string -
- seq_num_2 -
- seq_num_3 -
- seq_num_4 -
- seq_num_5 -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_SetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { // This example must be run as a post-process operations service script triggered by a nomination booking public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int side, seq, new_seq; String str; Table argt = Util.NULL_TABLE; nom = Nomination.getNom(1); tran = argt.getTran("tran", 1); side = argt.getInt("side", 1); seq = argt.getInt("seq", 1); // update volume calc type in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Volume Calc Type I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // update pay/rec in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Pay/Rec I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // the number of freight must be synchronized with prenom script new_seq = seq; str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party II"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party II", "Freight Rate II", "Volume Calc Type II", "Pay/Rec II"); } str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party III"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party III", "Freight Rate III", "Volume Calc Type III", "Pay/Rec III"); } Util.exitSucceed(); } int add_freight(Nomination nom, Transaction tran, int side, int model_seq, int seq, String party_name, String rate_name, String vct_name, String pay_rec_name) throws OException{ int ret, delivery_id; String str; delivery_id = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()); ret = tran.groupAdd(TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), side, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), model_seq, delivery_id, 0, -1); if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()!=ret) return ret; // Set counter party str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, party_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_COUNTERPARTY.toInt(), side, "", str, seq); // Set Fee(Rate) str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, rate_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE.toInt(), side, "", str, seq); // Set volume calc type str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, vct_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // Set Pay/Rec str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, pay_rec_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // Toggle Volume filed ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "Actual", seq); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "BAV", seq); return ret; } }

### `groupAdd`

```java
public int groupAdd(int group, int side, int action) throws OException
```

No description documented.

**Parameters**
- group -
- side -
- action -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_GroupAdd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { // This example must be run as a post-process operations service script triggered by a nomination booking public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int side, seq, new_seq; String str; Table argt = Util.NULL_TABLE; nom = Nomination.getNom(1); tran = argt.getTran("tran", 1); side = argt.getInt("side", 1); seq = argt.getInt("seq", 1); // update volume calc type in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Volume Calc Type I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // update pay/rec in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Pay/Rec I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // the number of freight must be synchronized with prenom script new_seq = seq; str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party II"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party II", "Freight Rate II", "Volume Calc Type II", "Pay/Rec II"); } str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party III"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party III", "Freight Rate III", "Volume Calc Type III", "Pay/Rec III"); } Util.exitSucceed(); } int add_freight(Nomination nom, Transaction tran, int side, int model_seq, int seq, String party_name, String rate_name, String vct_name, String pay_rec_name) throws OException{ int ret, delivery_id; String str; delivery_id = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()); ret = tran.groupAdd(TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), side, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt()); if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()!=ret) return ret; // Set counter party str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, party_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_COUNTERPARTY.toInt(), side, "", str, seq); // Set Fee(Rate) str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, rate_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE.toInt(), side, "", str, seq); // Set volume calc type str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, vct_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // Set Pay/Rec str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, pay_rec_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // Toggle Volume filed ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "Actual", seq); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "BAV", seq); return ret; } }

### `groupAdd`

```java
public int groupAdd(int group, int side, int action, int seq_num_2) throws OException
```

No description documented.

**Parameters**
- group -
- side -
- action -
- seq_num_2 -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_GroupAdd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { // This example must be run as a post-process operations service script triggered by a nomination booking public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int side, seq, new_seq; String str; Table argt = Util.NULL_TABLE; nom = Nomination.getNom(1); tran = argt.getTran("tran", 1); side = argt.getInt("side", 1); seq = argt.getInt("seq", 1); // update volume calc type in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Volume Calc Type I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // update pay/rec in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Pay/Rec I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // the number of freight must be synchronized with prenom script new_seq = seq; str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party II"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party II", "Freight Rate II", "Volume Calc Type II", "Pay/Rec II"); } str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party III"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party III", "Freight Rate III", "Volume Calc Type III", "Pay/Rec III"); } Util.exitSucceed(); } int add_freight(Nomination nom, Transaction tran, int side, int model_seq, int seq, String party_name, String rate_name, String vct_name, String pay_rec_name) throws OException{ int ret, delivery_id; String str; delivery_id = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()); ret = tran.groupAdd(TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), side, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt()); if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()!=ret) return ret; // Set counter party str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, party_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_COUNTERPARTY.toInt(), side, "", str, seq); // Set Fee(Rate) str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, rate_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE.toInt(), side, "", str, seq); // Set volume calc type str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, vct_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // Set Pay/Rec str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, pay_rec_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // Toggle Volume filed ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "Actual", seq); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "BAV", seq); return ret; } }

### `groupAdd`

```java
public int groupAdd(int group, int side, int action, int seq_num_2, int seq_num_3) throws OException
```

No description documented.

**Parameters**
- group -
- side -
- action -
- seq_num_2 -
- seq_num_3 -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_GroupAdd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { // This example must be run as a post-process operations service script triggered by a nomination booking public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int side, seq, new_seq; String str; Table argt = Util.NULL_TABLE; nom = Nomination.getNom(1); tran = argt.getTran("tran", 1); side = argt.getInt("side", 1); seq = argt.getInt("seq", 1); // update volume calc type in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Volume Calc Type I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // update pay/rec in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Pay/Rec I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // the number of freight must be synchronized with prenom script new_seq = seq; str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party II"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party II", "Freight Rate II", "Volume Calc Type II", "Pay/Rec II"); } str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party III"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party III", "Freight Rate III", "Volume Calc Type III", "Pay/Rec III"); } Util.exitSucceed(); } int add_freight(Nomination nom, Transaction tran, int side, int model_seq, int seq, String party_name, String rate_name, String vct_name, String pay_rec_name) throws OException{ int ret, delivery_id; String str; delivery_id = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()); ret = tran.groupAdd(TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), side, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt()); if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()!=ret) return ret; // Set counter party str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, party_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_COUNTERPARTY.toInt(), side, "", str, seq); // Set Fee(Rate) str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, rate_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE.toInt(), side, "", str, seq); // Set volume calc type str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, vct_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // Set Pay/Rec str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, pay_rec_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // Toggle Volume filed ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "Actual", seq); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "BAV", seq); return ret; } }

### `groupAdd`

```java
public int groupAdd(int group, int side, int action, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

No description documented.

**Parameters**
- group -
- side -
- action -
- seq_num_2 -
- seq_num_3 -
- seq_num_4 -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_GroupAdd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { // This example must be run as a post-process operations service script triggered by a nomination booking public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int side, seq, new_seq; String str; Table argt = Util.NULL_TABLE; nom = Nomination.getNom(1); tran = argt.getTran("tran", 1); side = argt.getInt("side", 1); seq = argt.getInt("seq", 1); // update volume calc type in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Volume Calc Type I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // update pay/rec in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Pay/Rec I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // the number of freight must be synchronized with prenom script new_seq = seq; str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party II"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party II", "Freight Rate II", "Volume Calc Type II", "Pay/Rec II"); } str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party III"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party III", "Freight Rate III", "Volume Calc Type III", "Pay/Rec III"); } Util.exitSucceed(); } int add_freight(Nomination nom, Transaction tran, int side, int model_seq, int seq, String party_name, String rate_name, String vct_name, String pay_rec_name) throws OException{ int ret, delivery_id; String str; delivery_id = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()); ret = tran.groupAdd(TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), side, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt()); if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()!=ret) return ret; // Set counter party str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, party_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_COUNTERPARTY.toInt(), side, "", str, seq); // Set Fee(Rate) str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, rate_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE.toInt(), side, "", str, seq); // Set volume calc type str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, vct_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // Set Pay/Rec str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, pay_rec_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // Toggle Volume filed ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "Actual", seq); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "BAV", seq); return ret; } }

### `groupAdd`

```java
public int groupAdd(int group, int side, int action, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- group -
- side -
- action -
- seq_num_2 -
- seq_num_3 -
- seq_num_4 -
- seq_num_5 - (optional, default=-1) A qualifier applicable only to seq_num_5 level tranf groups. These are tranf groups that may have more than one value for a given seq_num_4 qualifier.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_GroupAdd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { // This example must be run as a post-process operations service script triggered by a nomination booking public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int side, seq, new_seq; String str; Table argt = Util.NULL_TABLE; nom = Nomination.getNom(1); tran = argt.getTran("tran", 1); side = argt.getInt("side", 1); seq = argt.getInt("seq", 1); // update volume calc type in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Volume Calc Type I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // update pay/rec in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Pay/Rec I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // the number of freight must be synchronized with prenom script new_seq = seq; str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party II"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party II", "Freight Rate II", "Volume Calc Type II", "Pay/Rec II"); } str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party III"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party III", "Freight Rate III", "Volume Calc Type III", "Pay/Rec III"); } Util.exitSucceed(); } int add_freight(Nomination nom, Transaction tran, int side, int model_seq, int seq, String party_name, String rate_name, String vct_name, String pay_rec_name) throws OException{ int ret, delivery_id; String str; delivery_id = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()); ret = tran.groupAdd(TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), side, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt()); if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()!=ret) return ret; // Set counter party str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, party_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_COUNTERPARTY.toInt(), side, "", str, seq); // Set Fee(Rate) str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, rate_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE.toInt(), side, "", str, seq); // Set volume calc type str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, vct_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // Set Pay/Rec str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, pay_rec_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // Toggle Volume filed ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "Actual", seq); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "BAV", seq); return ret; } }

### `getField`

```java
public java.lang.String getField(int field, int side, java.lang.String name) throws OException
```

No description documented.

**Parameters**
- field -
- side -
- name -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_GetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { // This example must be run as a post-process operations service script triggered by a nomination booking public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int side, seq, new_seq; String str; Table argt = Util.NULL_TABLE; nom = Nomination.getNom(1); tran = argt.getTran("tran", 1); side = argt.getInt("side", 1); seq = argt.getInt("seq", 1); // update volume calc type in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Volume Calc Type I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // update pay/rec in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Pay/Rec I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // the number of freight must be synchronized with prenom script new_seq = seq; str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party II"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party II", "Freight Rate II", "Volume Calc Type II", "Pay/Rec II"); } str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party III"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party III", "Freight Rate III", "Volume Calc Type III", "Pay/Rec III"); } Util.exitSucceed(); } int add_freight(Nomination nom, Transaction tran, int side, int model_seq, int seq, String party_name, String rate_name, String vct_name, String pay_rec_name) throws OException{ int ret, delivery_id; String str; delivery_id = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()); ret = tran.groupAdd(TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), side, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), model_seq, delivery_id, 0, -1); if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()!=ret) return ret; // Set counter party str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, party_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_COUNTERPARTY.toInt(), side, "", str, seq); // Set Fee(Rate) str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, rate_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE.toInt(), side, "", str, seq); // Set volume calc type str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, vct_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // Set Pay/Rec str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, pay_rec_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // Toggle Volume filed ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "Actual", seq); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "BAV", seq); return ret; } }

### `getField`

```java
public java.lang.String getField(int field, int side, java.lang.String name, int seq_num_2) throws OException
```

No description documented.

**Parameters**
- field -
- side -
- name -
- seq_num_2 -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_GetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { // This example must be run as a post-process operations service script triggered by a nomination booking public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int side, seq, new_seq; String str; Table argt = Util.NULL_TABLE; nom = Nomination.getNom(1); tran = argt.getTran("tran", 1); side = argt.getInt("side", 1); seq = argt.getInt("seq", 1); // update volume calc type in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Volume Calc Type I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // update pay/rec in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Pay/Rec I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // the number of freight must be synchronized with prenom script new_seq = seq; str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party II"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party II", "Freight Rate II", "Volume Calc Type II", "Pay/Rec II"); } str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party III"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party III", "Freight Rate III", "Volume Calc Type III", "Pay/Rec III"); } Util.exitSucceed(); } int add_freight(Nomination nom, Transaction tran, int side, int model_seq, int seq, String party_name, String rate_name, String vct_name, String pay_rec_name) throws OException{ int ret, delivery_id; String str; delivery_id = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()); ret = tran.groupAdd(TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), side, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), model_seq, delivery_id, 0, -1); if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()!=ret) return ret; // Set counter party str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, party_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_COUNTERPARTY.toInt(), side, "", str, seq); // Set Fee(Rate) str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, rate_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE.toInt(), side, "", str, seq); // Set volume calc type str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, vct_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // Set Pay/Rec str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, pay_rec_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // Toggle Volume filed ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "Actual", seq); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "BAV", seq); return ret; } }

### `getField`

```java
public java.lang.String getField(int field, int side, java.lang.String name, int seq_num_2, int seq_num_3) throws OException
```

No description documented.

**Parameters**
- field -
- side -
- name -
- seq_num_2 -
- seq_num_3 -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_GetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { // This example must be run as a post-process operations service script triggered by a nomination booking public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int side, seq, new_seq; String str; Table argt = Util.NULL_TABLE; nom = Nomination.getNom(1); tran = argt.getTran("tran", 1); side = argt.getInt("side", 1); seq = argt.getInt("seq", 1); // update volume calc type in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Volume Calc Type I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // update pay/rec in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Pay/Rec I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // the number of freight must be synchronized with prenom script new_seq = seq; str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party II"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party II", "Freight Rate II", "Volume Calc Type II", "Pay/Rec II"); } str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party III"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party III", "Freight Rate III", "Volume Calc Type III", "Pay/Rec III"); } Util.exitSucceed(); } int add_freight(Nomination nom, Transaction tran, int side, int model_seq, int seq, String party_name, String rate_name, String vct_name, String pay_rec_name) throws OException{ int ret, delivery_id; String str; delivery_id = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()); ret = tran.groupAdd(TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), side, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), model_seq, delivery_id, 0, -1); if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()!=ret) return ret; // Set counter party str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, party_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_COUNTERPARTY.toInt(), side, "", str, seq); // Set Fee(Rate) str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, rate_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE.toInt(), side, "", str, seq); // Set volume calc type str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, vct_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // Set Pay/Rec str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, pay_rec_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // Toggle Volume filed ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "Actual", seq); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "BAV", seq); return ret; } }

### `getField`

```java
public java.lang.String getField(int field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

No description documented.

**Parameters**
- field -
- side -
- name -
- seq_num_2 -
- seq_num_3 -
- seq_num_4 -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_GetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { // This example must be run as a post-process operations service script triggered by a nomination booking public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int side, seq, new_seq; String str; Table argt = Util.NULL_TABLE; nom = Nomination.getNom(1); tran = argt.getTran("tran", 1); side = argt.getInt("side", 1); seq = argt.getInt("seq", 1); // update volume calc type in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Volume Calc Type I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // update pay/rec in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Pay/Rec I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // the number of freight must be synchronized with prenom script new_seq = seq; str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party II"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party II", "Freight Rate II", "Volume Calc Type II", "Pay/Rec II"); } str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party III"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party III", "Freight Rate III", "Volume Calc Type III", "Pay/Rec III"); } Util.exitSucceed(); } int add_freight(Nomination nom, Transaction tran, int side, int model_seq, int seq, String party_name, String rate_name, String vct_name, String pay_rec_name) throws OException{ int ret, delivery_id; String str; delivery_id = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()); ret = tran.groupAdd(TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), side, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), model_seq, delivery_id, 0, -1); if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()!=ret) return ret; // Set counter party str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, party_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_COUNTERPARTY.toInt(), side, "", str, seq); // Set Fee(Rate) str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, rate_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE.toInt(), side, "", str, seq); // Set volume calc type str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, vct_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // Set Pay/Rec str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, pay_rec_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // Toggle Volume filed ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "Actual", seq); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "BAV", seq); return ret; } }

### `getField`

```java
public java.lang.String getField(int field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- field -
- side -
- name -
- seq_num_2 -
- seq_num_3 -
- seq_num_4 -
- seq_num_5 - (optional, default=-1) A qualifier applicable only to seq_num_5 level tranf fields. These are tranf fields that may have more than one value for a given seq_num_5 qualifier.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_GetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { // This example must be run as a post-process operations service script triggered by a nomination booking public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int side, seq, new_seq; String str; Table argt = Util.NULL_TABLE; nom = Nomination.getNom(1); tran = argt.getTran("tran", 1); side = argt.getInt("side", 1); seq = argt.getInt("seq", 1); // update volume calc type in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Volume Calc Type I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // update pay/rec in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Pay/Rec I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // the number of freight must be synchronized with prenom script new_seq = seq; str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party II"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party II", "Freight Rate II", "Volume Calc Type II", "Pay/Rec II"); } str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party III"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party III", "Freight Rate III", "Volume Calc Type III", "Pay/Rec III"); } Util.exitSucceed(); } int add_freight(Nomination nom, Transaction tran, int side, int model_seq, int seq, String party_name, String rate_name, String vct_name, String pay_rec_name) throws OException{ int ret, delivery_id; String str; delivery_id = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()); ret = tran.groupAdd(TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), side, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), model_seq, delivery_id, 0, -1); if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()!=ret) return ret; // Set counter party str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, party_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_COUNTERPARTY.toInt(), side, "", str, seq); // Set Fee(Rate) str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, rate_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE.toInt(), side, "", str, seq); // Set volume calc type str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, vct_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // Set Pay/Rec str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, pay_rec_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // Toggle Volume filed ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "Actual", seq); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "BAV", seq); return ret; } }

### `getFieldInt`

```java
public int getFieldInt(int field) throws OException
```

No description documented.

**Parameters**
- field -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_GetFieldInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { // This example must be run as a post-process operations service script triggered by a nomination booking public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int side, seq, new_seq; String str; Table argt = Util.NULL_TABLE; nom = Nomination.getNom(1); tran = argt.getTran("tran", 1); side = argt.getInt("side", 1); seq = argt.getInt("seq", 1); // update volume calc type in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Volume Calc Type I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // update pay/rec in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Pay/Rec I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // the number of freight must be synchronized with prenom script new_seq = seq; str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party II"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party II", "Freight Rate II", "Volume Calc Type II", "Pay/Rec II"); } str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party III"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party III", "Freight Rate III", "Volume Calc Type III", "Pay/Rec III"); } Util.exitSucceed(); } int add_freight(Nomination nom, Transaction tran, int side, int model_seq, int seq, String party_name, String rate_name, String vct_name, String pay_rec_name) throws OException{ int ret, delivery_id; String str; delivery_id = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()); ret = tran.groupAdd(TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), side, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), model_seq, delivery_id, 0, -1); if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()!=ret) return ret; // Set counter party str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, party_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_COUNTERPARTY.toInt(), side, "", str, seq); // Set Fee(Rate) str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, rate_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE.toInt(), side, "", str, seq); // Set volume calc type str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, vct_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // Set Pay/Rec str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, pay_rec_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // Toggle Volume filed ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "Actual", seq); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "BAV", seq); return ret; } }

### `getFieldInt`

```java
public int getFieldInt(int field, int side) throws OException
```

No description documented.

**Parameters**
- field -
- side -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_GetFieldInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { // This example must be run as a post-process operations service script triggered by a nomination booking public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int side, seq, new_seq; String str; Table argt = Util.NULL_TABLE; nom = Nomination.getNom(1); tran = argt.getTran("tran", 1); side = argt.getInt("side", 1); seq = argt.getInt("seq", 1); // update volume calc type in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Volume Calc Type I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // update pay/rec in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Pay/Rec I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // the number of freight must be synchronized with prenom script new_seq = seq; str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party II"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party II", "Freight Rate II", "Volume Calc Type II", "Pay/Rec II"); } str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party III"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party III", "Freight Rate III", "Volume Calc Type III", "Pay/Rec III"); } Util.exitSucceed(); } int add_freight(Nomination nom, Transaction tran, int side, int model_seq, int seq, String party_name, String rate_name, String vct_name, String pay_rec_name) throws OException{ int ret, delivery_id; String str; delivery_id = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()); ret = tran.groupAdd(TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), side, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), model_seq, delivery_id, 0, -1); if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()!=ret) return ret; // Set counter party str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, party_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_COUNTERPARTY.toInt(), side, "", str, seq); // Set Fee(Rate) str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, rate_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE.toInt(), side, "", str, seq); // Set volume calc type str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, vct_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // Set Pay/Rec str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, pay_rec_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // Toggle Volume filed ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "Actual", seq); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "BAV", seq); return ret; } }

### `getFieldInt`

```java
public int getFieldInt(int field, int side, java.lang.String name) throws OException
```

No description documented.

**Parameters**
- field -
- side -
- name -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_GetFieldInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { // This example must be run as a post-process operations service script triggered by a nomination booking public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int side, seq, new_seq; String str; Table argt = Util.NULL_TABLE; nom = Nomination.getNom(1); tran = argt.getTran("tran", 1); side = argt.getInt("side", 1); seq = argt.getInt("seq", 1); // update volume calc type in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Volume Calc Type I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // update pay/rec in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Pay/Rec I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // the number of freight must be synchronized with prenom script new_seq = seq; str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party II"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party II", "Freight Rate II", "Volume Calc Type II", "Pay/Rec II"); } str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party III"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party III", "Freight Rate III", "Volume Calc Type III", "Pay/Rec III"); } Util.exitSucceed(); } int add_freight(Nomination nom, Transaction tran, int side, int model_seq, int seq, String party_name, String rate_name, String vct_name, String pay_rec_name) throws OException{ int ret, delivery_id; String str; delivery_id = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()); ret = tran.groupAdd(TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), side, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), model_seq, delivery_id, 0, -1); if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()!=ret) return ret; // Set counter party str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, party_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_COUNTERPARTY.toInt(), side, "", str, seq); // Set Fee(Rate) str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, rate_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE.toInt(), side, "", str, seq); // Set volume calc type str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, vct_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // Set Pay/Rec str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, pay_rec_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // Toggle Volume filed ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "Actual", seq); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "BAV", seq); return ret; } }

### `getFieldInt`

```java
public int getFieldInt(int field, int side, java.lang.String name, int seq_num_2) throws OException
```

No description documented.

**Parameters**
- field -
- side -
- name -
- seq_num_2 -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_GetFieldInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { // This example must be run as a post-process operations service script triggered by a nomination booking public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int side, seq, new_seq; String str; Table argt = Util.NULL_TABLE; nom = Nomination.getNom(1); tran = argt.getTran("tran", 1); side = argt.getInt("side", 1); seq = argt.getInt("seq", 1); // update volume calc type in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Volume Calc Type I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // update pay/rec in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Pay/Rec I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // the number of freight must be synchronized with prenom script new_seq = seq; str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party II"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party II", "Freight Rate II", "Volume Calc Type II", "Pay/Rec II"); } str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party III"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party III", "Freight Rate III", "Volume Calc Type III", "Pay/Rec III"); } Util.exitSucceed(); } int add_freight(Nomination nom, Transaction tran, int side, int model_seq, int seq, String party_name, String rate_name, String vct_name, String pay_rec_name) throws OException{ int ret, delivery_id; String str; delivery_id = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()); ret = tran.groupAdd(TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), side, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), model_seq, delivery_id, 0, -1); if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()!=ret) return ret; // Set counter party str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, party_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_COUNTERPARTY.toInt(), side, "", str, seq); // Set Fee(Rate) str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, rate_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE.toInt(), side, "", str, seq); // Set volume calc type str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, vct_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // Set Pay/Rec str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, pay_rec_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // Toggle Volume filed ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "Actual", seq); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "BAV", seq); return ret; } }

### `getFieldInt`

```java
public int getFieldInt(int field, int side, java.lang.String name, int seq_num_2, int seq_num_3) throws OException
```

No description documented.

**Parameters**
- field -
- side -
- name -
- seq_num_2 -
- seq_num_3 -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_GetFieldInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { // This example must be run as a post-process operations service script triggered by a nomination booking public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int side, seq, new_seq; String str; Table argt = Util.NULL_TABLE; nom = Nomination.getNom(1); tran = argt.getTran("tran", 1); side = argt.getInt("side", 1); seq = argt.getInt("seq", 1); // update volume calc type in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Volume Calc Type I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // update pay/rec in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Pay/Rec I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // the number of freight must be synchronized with prenom script new_seq = seq; str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party II"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party II", "Freight Rate II", "Volume Calc Type II", "Pay/Rec II"); } str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party III"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party III", "Freight Rate III", "Volume Calc Type III", "Pay/Rec III"); } Util.exitSucceed(); } int add_freight(Nomination nom, Transaction tran, int side, int model_seq, int seq, String party_name, String rate_name, String vct_name, String pay_rec_name) throws OException{ int ret, delivery_id; String str; delivery_id = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()); ret = tran.groupAdd(TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), side, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), model_seq, delivery_id, 0, -1); if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()!=ret) return ret; // Set counter party str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, party_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_COUNTERPARTY.toInt(), side, "", str, seq); // Set Fee(Rate) str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, rate_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE.toInt(), side, "", str, seq); // Set volume calc type str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, vct_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // Set Pay/Rec str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, pay_rec_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // Toggle Volume filed ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "Actual", seq); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "BAV", seq); return ret; } }

### `getFieldInt`

```java
public int getFieldInt(int field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

No description documented.

**Parameters**
- field -
- side -
- name -
- seq_num_2 -
- seq_num_3 -
- seq_num_4 -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_GetFieldInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { // This example must be run as a post-process operations service script triggered by a nomination booking public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int side, seq, new_seq; String str; Table argt = Util.NULL_TABLE; nom = Nomination.getNom(1); tran = argt.getTran("tran", 1); side = argt.getInt("side", 1); seq = argt.getInt("seq", 1); // update volume calc type in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Volume Calc Type I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // update pay/rec in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Pay/Rec I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // the number of freight must be synchronized with prenom script new_seq = seq; str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party II"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party II", "Freight Rate II", "Volume Calc Type II", "Pay/Rec II"); } str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party III"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party III", "Freight Rate III", "Volume Calc Type III", "Pay/Rec III"); } Util.exitSucceed(); } int add_freight(Nomination nom, Transaction tran, int side, int model_seq, int seq, String party_name, String rate_name, String vct_name, String pay_rec_name) throws OException{ int ret, delivery_id; String str; delivery_id = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()); ret = tran.groupAdd(TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), side, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), model_seq, delivery_id, 0, -1); if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()!=ret) return ret; // Set counter party str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, party_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_COUNTERPARTY.toInt(), side, "", str, seq); // Set Fee(Rate) str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, rate_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE.toInt(), side, "", str, seq); // Set volume calc type str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, vct_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // Set Pay/Rec str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, pay_rec_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // Toggle Volume filed ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "Actual", seq); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "BAV", seq); return ret; } }

### `getFieldInt`

```java
public int getFieldInt(int field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- field -
- side -
- name -
- seq_num_2 -
- seq_num_3 -
- seq_num_4 -
- seq_num_5 - (optional, default=-1) A qualifier applicable only to seq_num_5 level tranf fields. These are tranf fields that may have more than one value for a given seq_num_2 qualifier.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_GetFieldInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { // This example must be run as a post-process operations service script triggered by a nomination booking public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int side, seq, new_seq; String str; Table argt = Util.NULL_TABLE; nom = Nomination.getNom(1); tran = argt.getTran("tran", 1); side = argt.getInt("side", 1); seq = argt.getInt("seq", 1); // update volume calc type in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Volume Calc Type I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // update pay/rec in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Pay/Rec I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // the number of freight must be synchronized with prenom script new_seq = seq; str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party II"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party II", "Freight Rate II", "Volume Calc Type II", "Pay/Rec II"); } str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party III"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party III", "Freight Rate III", "Volume Calc Type III", "Pay/Rec III"); } Util.exitSucceed(); } int add_freight(Nomination nom, Transaction tran, int side, int model_seq, int seq, String party_name, String rate_name, String vct_name, String pay_rec_name) throws OException{ int ret, delivery_id; String str; delivery_id = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()); ret = tran.groupAdd(TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), side, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), model_seq, delivery_id, 0, -1); if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()!=ret) return ret; // Set counter party str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, party_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_COUNTERPARTY.toInt(), side, "", str, seq); // Set Fee(Rate) str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, rate_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE.toInt(), side, "", str, seq); // Set volume calc type str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, vct_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // Set Pay/Rec str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, pay_rec_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // Toggle Volume filed ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "Actual", seq); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "BAV", seq); return ret; } }

### `getFieldDouble`

```java
public double getFieldDouble(int field) throws OException
```

No description documented.

**Parameters**
- field -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_GetFieldDouble

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { private static final double TOLERANCE = 0; public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; double qty, max_qty; int field = 0, trigger_start_date, trigger_end_date, tran_num; int seq_num2 = -1, seq_num3 = -1, seq_num4 = -1, seq_num5 = -1; String err_str; nom = Nomination.getNom(1); tran_num = 8312; tran = Transaction.retrieve(tran_num); qty = nom.getFieldDouble(field); trigger_start_date = nom.getFieldInt(field); trigger_end_date = nom.getFieldInt(field); max_qty = tran.getCommodityTotalDailyVolume(1, // all sides trigger_start_date, trigger_end_date, VOLUME_TYPE.VOLUME_TYPE_TRADING.toInt()); max_qty = max_qty + max_qty * TOLERANCE; tran.getCommodityTotalTriggeredVolume(0, trigger_start_date, trigger_end_date, TRIGGER_TYPE.TRIGGER_TYPE_BASIS.toInt(), 0, 0); if ((qty > 0) && (qty > max_qty)){ err_str = "Trigger Volume too large at trigger " + Str.intToStr(seq_num2) + " -- exceeds " + Str.doubleToStr(TOLERANCE * 100, 2) + "%% overtriggering tolerance\n"; TradeMaint.tmaintFlogError(err_str); OConsole.oprint("\n"); OConsole.oprint(err_str); } nom.destroy(); tran.destroy(); } }

### `getFieldDouble`

```java
public double getFieldDouble(int field, int side) throws OException
```

No description documented.

**Parameters**
- field -
- side -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_GetFieldDouble

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { private static final double TOLERANCE = 0; public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; double qty, max_qty; int field = 0, trigger_start_date, trigger_end_date, tran_num; int seq_num2 = -1, seq_num3 = -1, seq_num4 = -1, seq_num5 = -1; String err_str; nom = Nomination.getNom(1); tran_num = 8312; tran = Transaction.retrieve(tran_num); qty = nom.getFieldDouble(field, -1); trigger_start_date = nom.getFieldInt(field, -1); trigger_end_date = nom.getFieldInt(field, -1); max_qty = tran.getCommodityTotalDailyVolume(1, // all sides trigger_start_date, trigger_end_date, VOLUME_TYPE.VOLUME_TYPE_TRADING.toInt()); max_qty = max_qty + max_qty * TOLERANCE; tran.getCommodityTotalTriggeredVolume(0, trigger_start_date, trigger_end_date, TRIGGER_TYPE.TRIGGER_TYPE_BASIS.toInt(), 0, 0); if ((qty > 0) && (qty > max_qty)){ err_str = "Trigger Volume too large at trigger " + Str.intToStr(seq_num2) + " -- exceeds " + Str.doubleToStr(TOLERANCE * 100, 2) + "%% overtriggering tolerance\n"; TradeMaint.tmaintFlogError(err_str); OConsole.oprint("\n"); OConsole.oprint(err_str); } nom.destroy(); tran.destroy(); } }

### `getFieldDouble`

```java
public double getFieldDouble(int field, int side, java.lang.String name) throws OException
```

No description documented.

**Parameters**
- field -
- side -
- name -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_GetFieldDouble

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { private static final double TOLERANCE = 0; public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; double qty, max_qty; int field = 0, trigger_start_date, trigger_end_date, tran_num; int seq_num2 = -1, seq_num3 = -1, seq_num4 = -1, seq_num5 = -1; String err_str; nom = Nomination.getNom(1); tran_num = 8312; tran = Transaction.retrieve(tran_num); qty = nom.getFieldDouble(field, -1, ""); trigger_start_date = nom.getFieldInt(field, -1, ""); trigger_end_date = nom.getFieldInt(field, -1, ""); max_qty = tran.getCommodityTotalDailyVolume(1, // all sides trigger_start_date, trigger_end_date, VOLUME_TYPE.VOLUME_TYPE_TRADING.toInt()); max_qty = max_qty + max_qty * TOLERANCE; tran.getCommodityTotalTriggeredVolume(0, trigger_start_date, trigger_end_date, TRIGGER_TYPE.TRIGGER_TYPE_BASIS.toInt(), 0, 0); if ((qty > 0) && (qty > max_qty)){ err_str = "Trigger Volume too large at trigger " + Str.intToStr(seq_num2) + " -- exceeds " + Str.doubleToStr(TOLERANCE * 100, 2) + "%% overtriggering tolerance\n"; TradeMaint.tmaintFlogError(err_str); OConsole.oprint("\n"); OConsole.oprint(err_str); } nom.destroy(); tran.destroy(); } }

### `getFieldDouble`

```java
public double getFieldDouble(int field, int side, java.lang.String name, int seq_num_2) throws OException
```

No description documented.

**Parameters**
- field -
- side -
- name -
- seq_num_2 -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_GetFieldDouble

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { private static final double TOLERANCE = 0; public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; double qty, max_qty; int field = 0, trigger_start_date, trigger_end_date, tran_num; int seq_num2 = -1, seq_num3 = -1, seq_num4 = -1, seq_num5 = -1; String err_str; nom = Nomination.getNom(1); tran_num = 8312; tran = Transaction.retrieve(tran_num); qty = nom.getFieldDouble(field, -1, "", seq_num2); trigger_start_date = nom.getFieldInt(field, -1, "", seq_num2); trigger_end_date = nom.getFieldInt(field, -1, "", seq_num2); max_qty = tran.getCommodityTotalDailyVolume(1, // all sides trigger_start_date, trigger_end_date, VOLUME_TYPE.VOLUME_TYPE_TRADING.toInt()); max_qty = max_qty + max_qty * TOLERANCE; tran.getCommodityTotalTriggeredVolume(0, trigger_start_date, trigger_end_date, TRIGGER_TYPE.TRIGGER_TYPE_BASIS.toInt(), 0, 0); if ((qty > 0) && (qty > max_qty)){ err_str = "Trigger Volume too large at trigger " + Str.intToStr(seq_num2) + " -- exceeds " + Str.doubleToStr(TOLERANCE * 100, 2) + "%% overtriggering tolerance\n"; TradeMaint.tmaintFlogError(err_str); OConsole.oprint("\n"); OConsole.oprint(err_str); } nom.destroy(); tran.destroy(); } }

### `getFieldDouble`

```java
public double getFieldDouble(int field, int side, java.lang.String name, int seq_num_2, int seq_num_3) throws OException
```

No description documented.

**Parameters**
- field -
- side -
- name -
- seq_num_2 -
- seq_num_3 -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_GetFieldDouble

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { private static final double TOLERANCE = 0; public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; double qty, max_qty; int field = 0, trigger_start_date, trigger_end_date, tran_num; int seq_num2 = -1, seq_num3 = -1, seq_num4 = -1, seq_num5 = -1; String err_str; nom = Nomination.getNom(1); tran_num = 8312; tran = Transaction.retrieve(tran_num); qty = nom.getFieldDouble(field, -1, "", seq_num2, seq_num3); trigger_start_date = nom.getFieldInt(field, -1, "", seq_num2, seq_num3); trigger_end_date = nom.getFieldInt(field, -1, "", seq_num2, seq_num3); max_qty = tran.getCommodityTotalDailyVolume(1, // all sides trigger_start_date, trigger_end_date, VOLUME_TYPE.VOLUME_TYPE_TRADING.toInt()); max_qty = max_qty + max_qty * TOLERANCE; tran.getCommodityTotalTriggeredVolume(0, trigger_start_date, trigger_end_date, TRIGGER_TYPE.TRIGGER_TYPE_BASIS.toInt(), 0, 0); if ((qty > 0) && (qty > max_qty)){ err_str = "Trigger Volume too large at trigger " + Str.intToStr(seq_num2) + " -- exceeds " + Str.doubleToStr(TOLERANCE * 100, 2) + "%% overtriggering tolerance\n"; TradeMaint.tmaintFlogError(err_str); OConsole.oprint("\n"); OConsole.oprint(err_str); } nom.destroy(); tran.destroy(); } }

### `getFieldDouble`

```java
public double getFieldDouble(int field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

No description documented.

**Parameters**
- field -
- side -
- name -
- seq_num_2 -
- seq_num_3 -
- seq_num_4 -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_GetFieldDouble

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { private static final double TOLERANCE = 0; public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; double qty, max_qty; int field = 0, trigger_start_date, trigger_end_date, tran_num; int seq_num2 = -1, seq_num3 = -1, seq_num4 = -1, seq_num5 = -1; String err_str; nom = Nomination.getNom(1); tran_num = 8312; tran = Transaction.retrieve(tran_num); qty = nom.getFieldDouble(field, -1, "", seq_num2, seq_num3, seq_num4); trigger_start_date = nom.getFieldInt(field, -1, "", seq_num2, seq_num3, seq_num4); trigger_end_date = nom.getFieldInt(field, -1, "", seq_num2, seq_num3, seq_num4); max_qty = tran.getCommodityTotalDailyVolume(1, // all sides trigger_start_date, trigger_end_date, VOLUME_TYPE.VOLUME_TYPE_TRADING.toInt()); max_qty = max_qty + max_qty * TOLERANCE; tran.getCommodityTotalTriggeredVolume(0, trigger_start_date, trigger_end_date, TRIGGER_TYPE.TRIGGER_TYPE_BASIS.toInt(), 0, 0); if ((qty > 0) && (qty > max_qty)){ err_str = "Trigger Volume too large at trigger " + Str.intToStr(seq_num2) + " -- exceeds " + Str.doubleToStr(TOLERANCE * 100, 2) + "%% overtriggering tolerance\n"; TradeMaint.tmaintFlogError(err_str); OConsole.oprint("\n"); OConsole.oprint(err_str); } nom.destroy(); tran.destroy(); } }

### `getFieldDouble`

```java
public double getFieldDouble(int field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- field -
- side -
- name -
- seq_num_2 -
- seq_num_3 -
- seq_num_4 -
- seq_num_5 -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_GetFieldDouble

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { private static final double TOLERANCE = 0; public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; double qty, max_qty; int field = 0, trigger_start_date, trigger_end_date, tran_num; int seq_num2 = -1, seq_num3 = -1, seq_num4 = -1, seq_num5 = -1; String err_str; nom = Nomination.getNom(1); tran_num = 8312; tran = Transaction.retrieve(tran_num); qty = nom.getFieldDouble(field, -1, "", seq_num2, seq_num3, seq_num4, seq_num5); trigger_start_date = nom.getFieldInt(field, -1, "", seq_num2, seq_num3, seq_num4, seq_num5); trigger_end_date = nom.getFieldInt(field, -1, "", seq_num2, seq_num3, seq_num4, seq_num5); max_qty = tran.getCommodityTotalDailyVolume(1, // all sides trigger_start_date, trigger_end_date, VOLUME_TYPE.VOLUME_TYPE_TRADING.toInt()); max_qty = max_qty + max_qty * TOLERANCE; tran.getCommodityTotalTriggeredVolume(0, trigger_start_date, trigger_end_date, TRIGGER_TYPE.TRIGGER_TYPE_BASIS.toInt(), 0, 0); if ((qty > 0) && (qty > max_qty)){ err_str = "Trigger Volume too large at trigger " + Str.intToStr(seq_num2) + " -- exceeds " + Str.doubleToStr(TOLERANCE * 100, 2) + "%% overtriggering tolerance\n"; TradeMaint.tmaintFlogError(err_str); OConsole.oprint("\n"); OConsole.oprint(err_str); } nom.destroy(); tran.destroy(); } }

### `getCurrentPath`

```java
public Table getCurrentPath(int buy_sell, int location_id, int external_lentity) throws OException
```

This function finds current paths on a deal for auto-nomination. This function is used to determine if there are any existing nominations for a particular counterparty and location for a SPECIFIC DAY. If there are existing nominations they will be captured in a return table. This function is used to find available current paths on which to nominated a purchase or a sale. Security privilege Create New Nomination (43002) is required to perform pathing using the process script function. Associated GUI: Nom Creation screen offers pathing functionality by right-clicking on any row in the purchases or sales panel and choosing "Adjust Current Path" or "Add to Old Path" MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- buy_sell - flag to indicate if deal is purchase or sale
- location_id - location of the purchase/sale deal
- external_lentity - external legal entity associated with the deal

**Throws**
- OException

**AvsFunction:** NOM_GetCurrentPath

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, booking_table, purchase, sale, status_table, pathing_table; int k, retval, delivery_id, start_date, end_date, purchase_deal, purchase_tran, rec_loc, transport_deal, pool_loc, external_lentity; String detailed_status; Nomination nom; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); delivery_id = 19000; start_date = 37394; // May 20th 2002 end_date = 37394; // May 20th 2002 purchase_deal = 32301; purchase_tran = 32301; rec_loc = 41685; transport_deal = 32304; pool_loc = 40490; // Midcontinent Pool external_lentity = 20724; status_table = Table.tableNew(); OConsole.oprint("Begin Auto Nomination Creation Script\n"); //Initialize Nomination and Set Critical Nom Attributes //--------------------------------------------------------------------------- nom = Nomination.create(); // Start with the Page Controls nom.setField(NOMF_FIELD.NOMF_NOMINATION_PIPELINE_ID.toInt(), 0, "", "NGPL"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_INTERNAL_LEGAL_ENTITY.toInt(), 0, "", "BRG HOLDINGS LP_LE"); nom.setField(NOMF_FIELD.NOMF_GLOBAL_GAS_DAY.toInt(), 0, "", "12-Feb-2004"); // Select the transport contract nom.setField(NOMF_FIELD.NOMF_NOMINATION_SERVICE_PROVIDER_CONTRACT_ID.toInt(), 0, "","jr0423"); // Set other nomination attributes nom.setField(NOMF_FIELD.NOMF_NOMINATION_END_DATE.toInt(), 0, "", "12-Feb-2004"); // Create Initial Data for Purchase to Pool Nomination booking_table = NomCreate.createData(); NomCreate.addPurchaseRow(booking_table, purchase_deal, 1, rec_loc, purchase_tran, 102, 312.8, 8.312, 0); pathing_table = nom.getCurrentPath(BUY_SELL_ENUM.BUY.toInt(), rec_loc, external_lentity); for (int row = 2; row <=pathing_table.getNumRows(); row++){ pathing_table.delRow(row); } NomCreate.attachPathingTable(booking_table, pathing_table); // Process the Nomination retval = nom.processDescribe( booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_ADD_TO_OLD_PATH, status_table); detailed_status = status_table.getString( 2, 1); OConsole.oprint ("Status Message: " + retval + " " + detailed_status + "\n"); retval = nom.process( booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_APPROVED, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_ADJUST_CURRENT_PATH, status_table); detailed_status = status_table.getString( 2, 1); OConsole.oprint ("Status Message: " + retval + " " + detailed_status + "\n"); // Clean up the data created NomCreate.Destroy(booking_table); status_table.destroy(); } }

### `getCurrentPathForDecrease`

```java
public Table getCurrentPathForDecrease(int buy_sell, int location_id, int external_lentity, int deal_num) throws OException
```

Finds current paths on a deal for auto-nomination. This function is used to determine if there are any existing nominations for a particular counterparty and location for a specific day FOR A SPECIFIC DEAL. If there are existing nominations they will be captured in a table. This is useful when adjusting nominations up or down for a specific deal so that the correct nomination is adjusted. This function is used to find available current paths on which to nominate a purchase or a sale. Associated GUI: Nom Creation screen offers pathing functionality by right-clicking on any row in the purchases or sales panel and choosing "Adjust Current Path" or "Add to Old Path" MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security privilege Create New Nomination (43002) is required to perform pathing using the process script function.

**Parameters**
- buy_sell - int , flag to indicate if deal is purchase or sale
- location_id - int , location of the purchase/sale deal
- external_lentity - external legal entity associated with the deal
- deal_num - int , deal num fo be decreased

**Throws**
- OException

**AvsFunction:** NOM_GetCurrentPathForDecrease

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, booking_table, purchase, sale, status_table, pathing_table; int k, retval, delivery_id, start_date, end_date, purchase_deal, purchase_tran, rec_loc, transport_deal, pool_loc, external_lentity; String detailed_status; Nomination nom; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); delivery_id = 19000; start_date = 37394; // May 20th 2002 end_date = 37394; // May 20th 2002 purchase_deal = 32301; purchase_tran = 32301; rec_loc = 41685; transport_deal = 32304; pool_loc = 40490; // Midcontinent Pool external_lentity = 20724; status_table = Table.tableNew(); OConsole.oprint("Begin Auto Nomination Creation Script\n"); //Initialize Nomination and Set Critical Nom Attributes //--------------------------------------------------------------------------- nom = Nomination.create(); // Start with the Page Controls nom.setField(NOMF_FIELD.NOMF_NOMINATION_PIPELINE_ID.toInt(), 0, "", "NGPL"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_INTERNAL_LEGAL_ENTITY.toInt(), 0, "", "BRG HOLDINGS LP_LE"); nom.setField(NOMF_FIELD.NOMF_GLOBAL_GAS_DAY.toInt(), 0, "", "12-Feb-2004"); // Select the transport contract nom.setField(NOMF_FIELD.NOMF_NOMINATION_SERVICE_PROVIDER_CONTRACT_ID.toInt(), 0, "","jr0423"); // Set other nomination attributes nom.setField(NOMF_FIELD.NOMF_NOMINATION_END_DATE.toInt(), 0, "", "12-Feb-2004"); // Create Initial Data for Purchase to Pool Nomination booking_table = NomCreate.createData(); NomCreate.addPurchaseRow(booking_table, purchase_deal, 1, rec_loc, purchase_tran, 102, 312.8, 8.312, 0); pathing_table = nom.getCurrentPathForDecrease(BUY_SELL_ENUM.BUY.toInt(), rec_loc, external_lentity, purchase_deal); for (int row = 2; row <=pathing_table.getNumRows(); row++){ pathing_table.delRow(row); } NomCreate.attachPathingTable(booking_table, pathing_table); // Process the Nomination retval = nom.processDescribe( booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_ADD_TO_OLD_PATH, status_table); detailed_status = status_table.getString( 2, 1); OConsole.oprint ("Status Message: " + retval + " " + detailed_status + "\n"); retval = nom.process( booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_APPROVED, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_ADJUST_CURRENT_PATH, status_table); detailed_status = status_table.getString( 2, 1); OConsole.oprint ("Status Message: " + retval + " " + detailed_status + "\n"); // Clean up the data created NomCreate.Destroy(booking_table); status_table.destroy(); } }

### `getOldPath`

```java
public Table getOldPath(int buy_sell, int location_id, int external_lentity) throws OException
```

Finds current paths on a deal for auto-nomination. This function is used to determine if there are any existing nominations for a particular counterparty and location for ALL DATES. If there are existing nominations they will be captured in a return table. This function is used to find available old paths on which to nominated a purchase or a sale. Associated GUI: Nom Creation screen offers pathing functionality by right-clicking on any row in the purchases or sales panel and choosing "Adjust Current Path" or "Add to Old Path" MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security privilege Create New Nomination (43002) is required to perform pathing using the process script function.

**Parameters**
- buy_sell - int , flag to indicate if deal is purchase or sale
- location_id - int , location of the purchase/sale deal
- external_lentity - external legal entity associated with the deal

**Throws**
- OException

**AvsFunction:** NOM_GetOldPath

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, booking_table, purchase, sale, status_table, pathing_table; int k, retval, delivery_id, start_date, end_date, purchase_deal, purchase_tran, rec_loc, transport_deal, pool_loc, external_lentity; String detailed_status; Nomination nom; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); delivery_id = 19000; start_date = 37394; // May 20th 2002 end_date = 37394; // May 20th 2002 purchase_deal = 32301; purchase_tran = 32301; rec_loc = 41685; transport_deal = 32304; pool_loc = 40490; // Midcontinent Pool external_lentity = 20724; status_table = Table.tableNew(); OConsole.oprint("Begin Auto Nomination Creation Script\n"); //Initialize Nomination and Set Critical Nom Attributes //--------------------------------------------------------------------------- nom = Nomination.create(); // Start with the Page Controls nom.setField(NOMF_FIELD.NOMF_NOMINATION_PIPELINE_ID.toInt(), 0, "", "NGPL"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_INTERNAL_LEGAL_ENTITY.toInt(), 0, "", "BRG HOLDINGS LP_LE"); nom.setField(NOMF_FIELD.NOMF_GLOBAL_GAS_DAY.toInt(), 0, "", "12-Feb-2004"); // Select the transport contract nom.setField(NOMF_FIELD.NOMF_NOMINATION_SERVICE_PROVIDER_CONTRACT_ID.toInt(), 0, "","jr0423"); // Set other nomination attributes nom.setField(NOMF_FIELD.NOMF_NOMINATION_END_DATE.toInt(), 0, "", "12-Feb-2004"); // Create Initial Data for Purchase to Pool Nomination booking_table = NomCreate.createData(); NomCreate.addPurchaseRow(booking_table, purchase_deal, 1, rec_loc, purchase_tran, 102, 312.8, 8.312, 0); pathing_table = nom.getOldPath(BUY_SELL_ENUM.BUY.toInt(), rec_loc, external_lentity); for (int row = 2; row <= pathing_table.getNumRows(); row++){ pathing_table.delRow(row); } NomCreate.attachPathingTable(booking_table, pathing_table); // Process the Nomination retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_ADD_TO_OLD_PATH, status_table); detailed_status = status_table.getString( 2, 1); OConsole.oprint("Status Message: " + retval + " " + detailed_status + "\n"); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_APPROVED, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_ADJUST_CURRENT_PATH, status_table); detailed_status = status_table.getString( 2, 1); OConsole.oprint("Status Message: " + retval + " " + detailed_status + "\n"); // Clean up the data created NomCreate.Destroy(booking_table); status_table.destroy(); } }

### `addNom`

```java
public int addNom() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** NOM_AddNom

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom1, nom2; nom1 = Nomination.getNom(1); nom2 = Nomination.create(); nom1.copyToNom(nom2); nom2.addNom(); nom1.destroy(); nom2.destroy(); } }

### `saveNomInfo`

```java
public int saveNomInfo() throws OException
```

MINIMUM_SYSTEM_VERSION: V10R1

**Throws**
- OException

**AvsFunction:** NOM_SaveNomInfo

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SaveNomInfoSampleScript implements IScript { public void execute(IContainerContext context) throws OException { // any valid delivery_id int delivery_id = 12345; Nomination nom = Nomination.retrieve(delivery_id); if( nom != null ) { // Note: Nomination info fields are custom fields defined via using // This example assumes the following nom.info fields are defined: // 1) "Nom Info 1" of type String, // 2) "Nom Info 2" of type Integer, // 3) "Nom Info 3" of type Date/Time. nom.setField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Nom Info 1", "ABCD"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Nom Info 2", "1234"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Nom Info 3", "01-Jan-2010"); // bypass_opservices = 0 (FALSE). Default value is 1 (TRUE) int retval = nom.saveNomInfo(); OConsole.oprint ("Process Retval: " + retval + "\n"); nom.destroy(); } } }

### `saveNomInfo`

```java
public int saveNomInfo(int bypass_opservices) throws OException
```

MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- bypass_opservices - Specifies if op.services defined for "Nom. Info Save" action will be run. Deafult value if 1 (TRUE)

**Throws**
- OException

**AvsFunction:** NOM_SaveNomInfo

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SaveNomInfoSampleScript implements IScript { public void execute(IContainerContext context) throws OException { // any valid delivery_id int delivery_id = 12345; Nomination nom = Nomination.retrieve(delivery_id); if( nom != null ) { // Note: Nomination info fields are custom fields defined via using // This example assumes the following nom.info fields are defined: // 1) "Nom Info 1" of type String, // 2) "Nom Info 2" of type Integer, // 3) "Nom Info 3" of type Date/Time. nom.setField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Nom Info 1", "ABCD"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Nom Info 2", "1234"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Nom Info 3", "01-Jan-2010"); // bypass_opservices = 0 (FALSE). Default value is 1 (TRUE) int retval = nom.saveNomInfo(0); OConsole.oprint ("Process Retval: " + retval + "\n"); nom.destroy(); } } }

### `processPreserveDeliveryId`

```java
public int processPreserveDeliveryId(int delivery_id, DELIVERY_STATUS_ENUM delivery_status, Table ret_status_table) throws OException
```

Persists a Nomination object with specified delivery id and delivery status. This method should only be be used when a nomination obect is instantiated in a script and delivery id must be preserved vs. being assigned by Endur during object processing. For example, it is used by Scheduling Services to import nomination objects from another Endur instance. PREREQUISITES: Client code is responsible for creatin a valid nomination object. MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: Security Privelege 1000100 is required to execute this method.

**Parameters**
- delivery_id - A delivery id that will be assigned to specified nomination object
- delivery_status - A delivery status for specified nomination object
- ret_status_table - Contains a status code and a message that will be returned in this table. The table must be created prior to a function call.

**Returns:** OLF_RETURN_SUCCEED (1) if successful, otherwise OLF error code.

**Throws**
- OException - Method can throw OException if database transaction fails.

**AvsFunction:** NOM_ProcessPreserveDeliveryId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table statusTable, nomTable; int size, retval; statusTable = Table.tableNew("Status"); int deliveryIds[] = {38481, 38482, 40008}; nomTable = getNomTable(deliveryIds); size = nomTable.getNumRows(); if (size > 0){ for (int i = 0; i < deliveryIds.length; i++){ int ind = i + 1; if (ind <= size ){ Nomination nomExisting = nomTable.getNom("nom_ptr", ind); retval = nomExisting.processPreserveDeliveryId(deliveryIds[i], com.olf.openjvs.enums.DELIVERY_STATUS_ENUM.DELIVERY_STATUS_VALIDATED, statusTable); } else { createNom().processPreserveDeliveryId(deliveryIds[i], com.olf.openjvs.enums.DELIVERY_STATUS_ENUM.DELIVERY_STATUS_VALIDATED, statusTable); } statusTable.viewTable(); } } statusTable.destroy(); if (Table.isTableValid(nomTable) == 1){ nomTable.destroy(); } } private Nomination createNom() throws OException { int side = 0; Nomination nom = Nomination.create(); nom.setField(NOMF_FIELD.NOMF_NOMINATION_PIPELINE_ID.toInt(), side, "", "pipeline_name pipeline_id 40001"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_SERVICE_PROVIDER_CONTRACT_ID.toInt(), side, "", "Bookout"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_RECEIPT_LOCATION_ID.toInt(), side, "", "location_name location_id 40015"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_LOCATION_ID.toInt(), side, "", "location_name location_id 40015"); nom.setField(NOMF_FIELD.NOMF_GLOBAL_GAS_DAY.toInt(), side, "", "18.04.2009 wSa"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_RECEIPT_QUANTITY.toInt(), side, "", "70"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_QUANTITY.toInt(), side, "", "70"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_START_DATE.toInt(), side, "", "18.04.2009 wSa"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_END_DATE.toInt(), side, "", "18.04.2009 wSa"); //nom.setField(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt(), side, "", "40000"); // update volume calc type in the first freight nom.setField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), side, "Volume Calc Type I", "15"); // update pay/rec in the first freight nom.setField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), side, "Pay/Rec I", "11"); return nom; } private Table getNomTable(int[] deliveryIds) throws OException { Table delivery_id_table = Table.tableNew("delivery_ids"); delivery_id_table.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); for (int i = 0; i < deliveryIds.length;++i){ int row = delivery_id_table.addRow(); delivery_id_table.setInt(1, row, deliveryIds[i]); } int query_id = Query.tableQueryInsert(delivery_id_table, 1); delivery_id_table.destroy(); Table nom_table = Nomination.retrieveByQid(query_id); return nom_table; } }

### `persist`

```java
public int persist( Table status_table) throws OException
```

This method will create persistent nomination(s) based on Back to Back, Point to Point, Transfer Out, Build and Draw nomination. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- status_table - Allocated Table for return value and status message.

**Returns:** Integer value of OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success. Other integer on failure.

**Throws**
- OException - Throws OException on error.

**AvsFunction:** NOM_Persist

**Example:** public void execute(IContainerContext context) throws OException { Table statusTable = Table.tableNew("Status"); try { Nomination nom = Nomination.retrieve(21016); nom.persist(statusTable); statusTable.viewTable(); } catch(OException e) { OConsole.oprint("Error: Can not persist the nomination.\n"); throw e; } finally { statusTable.destroy(); } }

### `unpersist`

```java
public int unpersist( Table status_table) throws OException
```

This method only applies to cMotion CPS persisted nominations. It will delete the selected nomination and every persisted nomination after it. The persisted nominations must have same Persistent ID and the volume type of nomination cannot be on or over first volume type that can have ticket. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- status_table - Allocated Table for return value and status message. Util.NULL_TABLE is allowed.

**Returns:** Integer value of OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success. Other integer on failure.

**Throws**
- OException - throws OException on error.

**AvsFunction:** NOM_Unpersist

**Example:** public void execute(IContainerContext context) throws OException { Table statusTable = Table.tableNew("Status"); try { Nomination nom = Nomination.retrieve(21017); nom.unpersist(statusTable); statusTable.viewTable(); } catch (OException e) { OConsole.oprint("Error: Can not unpersist the nomination.\n"); throw e; } finally { statusTable.destroy(); } }

### `splitNomWithOffset`

```java
public Nomination splitNomWithOffset(java.lang.String nom_group_name, int cycle, int offset, double current_qty, double split_qty) throws OException
```

Splits a single nomination into two nominations. The original nomination will be the same except for the new quantity the user passes into the function. The new nomination will have the quantity that the user defines, as well as the nom group and cycle ID that the user defines, and its movement date will be offset by the number of days the user specifies. This method only works with BPS (Batch Pipeline Scheduling) nominations. ASSOCIATED_GUI_PROCESS: This method provides the same functionality as the Split Nom menu option in the Nom Listing blotter. MINIMUM_SYSTEM_VERSION: V102

**Parameters**
- nom_group_name - The nom group of the new nomination (can be an existing or new nom group).
- cycle - The cycle ID of the new nomination.
- offset - The number of days to offset the movement date of the new nomination.
- current_qty - The new quantity for the original nomination.
- split_qty - The quantity for the new split nomination.

**Returns:** The new nomination on success, or NULL on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOM_SplitNomWithOffset

**Example:** package com.olf.Test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SplitNomMoveDateTest implements IScript { public void execute(IContainerContext context) throws OException { Nomination oldNom, newNom; int queryID, delivID, retval; Table statusTable, nomTable; statusTable = Table.tableNew(); nomTable = Table.tableNew(); nomTable.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); nomTable.addCol("nom_ptr", COL_TYPE_ENUM.COL_TRAN); nomTable.addCol("ownership", COL_TYPE_ENUM.COL_INT); nomTable.addNumRows(2); oldNom = Nomination.retrieve(21156); // current quantity & split quantity must add up to total quantity of original nom newNom = oldNom.splitNomWithOffset("AutoNom", 20003, 5, 35, 10); //set both new nom and old nom to nomTable to be processed nomTable.setInt(1, 1, 21156); nomTable.setNom(2, 1, oldNom); nomTable.setInt(3, 1, 0); nomTable.setInt(1, 2, 0); nomTable.setNom(2, 2, newNom); nomTable.setInt(3, 2, 0); retval = Nomination.processBatch(nomTable, statusTable, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_BATCH_UPDATE); statusTable.viewTable(); statusTable.destroy(); nomTable.destroy(); newNom.destroy(); oldNom.destroy(); } }

### `splitNomWithMoveDate`

```java
public Nomination splitNomWithMoveDate(java.lang.String nom_group_name, int cycle, int move_date, double current_qty, double split_qty) throws OException
```

Splits a single nomination into two nominations. The original nomination will be the same except for the new quantity the user passes into the function. The new nomination will have the quantity that the user defines, as well as the nom group and cycle ID that the user defines, and its movement date will be the new movement date which the user specifies. This method only works with BPS (Batch Pipeline Scheduling) nominations. ASSOCIATED_GUI_PROCESS: This method provides the same functionality as the Split Nom menu option in the Nom Listing blotter. MINIMUM_SYSTEM_VERSION: V102

**Parameters**
- nom_group_name - The nom group of the new nomination (can be an existing or new nom group).
- cycle - The cycle ID of the new nomination.
- move_date - The movement date of the new nomination.
- current_qty - The new quantity for the original nomination.
- split_qty - The quantity for the new split nomination.

**Returns:** The new nomination on success, or NULL on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOM_SplitNomWithMoveDate

**Example:** package com.olf.Test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SplitNomMoveDateTest implements IScript { public void execute(IContainerContext context) throws OException { Nomination oldNom, newNom; int queryID, delivID, retval; Table statusTable, nomTable; statusTable = Table.tableNew(); nomTable = Table.tableNew(); nomTable.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); nomTable.addCol("nom_ptr", COL_TYPE_ENUM.COL_TRAN); nomTable.addCol("ownership", COL_TYPE_ENUM.COL_INT); nomTable.addNumRows(2); oldNom = Nomination.retrieve(21156); // current quantity & split quantity must add up to total quantity of original nom newNom = oldNom.splitNomWithOffset("AutoNom", 20003, OCalendar.today(), 35, 10); //set both new nom and old nom to nomTable to be processed nomTable.setInt(1, 1, 21156); nomTable.setNom(2, 1, oldNom); nomTable.setInt(3, 1, 0); nomTable.setInt(1, 2, 0); nomTable.setNom(2, 2, newNom); nomTable.setInt(3, 2, 0); retval = Nomination.processBatch(nomTable, statusTable, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_BATCH_UPDATE); statusTable.viewTable(); statusTable.destroy(); nomTable.destroy(); newNom.destroy(); oldNom.destroy(); } }

### `recalculateTotalPLA`

```java
public int recalculateTotalPLA() throws OException
```

To recalculate Total PLA on the nomination. MINIMUM_SYSTEM_VERSION: V11

**Throws**
- OException

**AvsFunction:** NOM_RecalculateTotalPLA

**Example:** import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.Nomination; import com.olf.openjvs.OException; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int deliveryIds[] = {20988,20990}; Table nomTable = getNomTable(deliveryIds); Table statusTable = Table.tableNew(); for(int i = 1; i <= nomTable.getNumRows(); i++) { Nomination nom = nomTable.getNom("nom_ptr", i); nom.recalculateTotalPLA(); } Nomination.processBatch(nomTable, statusTable, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_BATCH_UPDATE); statusTable.destroy(); nomTable.destroy(); } private Table getNomTable(int[] deliveryIds) throws OException { Table delivery_id_table = Table.tableNew("delivery_ids"); delivery_id_table.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); for (int i = 0; i < deliveryIds.length; ++i) { int row = delivery_id_table.addRow(); delivery_id_table.setInt(1, row, deliveryIds[i]); } int query_id = Query.tableQueryInsert(delivery_id_table, 1); delivery_id_table.destroy(); Table nom_table = Nomination.retrieveByQid(query_id); return nom_table; } }

### `splitNonBPSNom`

```java
public int splitNonBPSNom(double current_qty, Table split_qtys, Table status_table, Table delivery_ids) throws OException
```

Splits a single nomination into multiple nominations. The original nomination will be the same except for the new quantity the user passes into the function. The new nominations will have the quantities that the user defines. This method does not work with BPS (Batch Pipeline Scheduling) nominations. ASSOCIATED_GUI_PROCESS: This method provides the same functionality as the Split Nom menu option in the Nom Listing blotter. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- current_qty - The new quantity for the original nomination.
- split_qtys - The quantities for the new split nominations.
- status_table - A newly allocated table that the method will populate with the status of the split operation
- delivery_ids - A newly allocated table that the method will populate with the delivery ids of the new nominations and also the original nomination if modified

**Returns:** OLF_RETURN_SUCCEED if succeed otherwise failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOM_SplitNonBPSNom

**Example:** public class SplitNonBPSNomTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Nomination Nom ; Table qtyTable, statusTable, delivery_ids; int retval; statusTable = Table.tableNew(); delivery_ids = Table.tableNew(); qtyTable = Table.tableNew(); qtyTable.addCol("split_nom_qty", COL_TYPE_ENUM.COL_DOUBLE); qtyTable.addNumRows(2); // set quantities for new noms qtyTable.setDouble(1, 1, 220); qtyTable.setDouble(1, 2, 240); Nom = Nomination.retrieve(21875); // delivery_ids table will store newly created delivery ids. retval = Nom.splitNonBPSNom(19000.000, qtyTable,statusTable,delivery_ids); statusTable.viewTable(); delivery_ids.viewTable(); qtyTable.destroy(); statusTable.destroy(); delivery_ids.destroy(); Nom.destroy(); } }

### `isFieldMenu`

```java
public int isFieldMenu( NOMF_FIELD field, int usage_flag) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function gets whether the specified nomf field is a menu type. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.
- usage_flag - Specify TREAT_DATES_AS_MENUS is set or not.

**Returns:** The method will return 1 if the field is a menu type otherwise 0.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_FieldIsMenu

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; if (nom.isFieldMenu(field, 0) == 1) OConsole.print("\nField " + field.toString() + " is a menu type."); else OConsole.print("\nField " + field.toString() + " is not a menu type."); nom.destroy(); } }

### `isFieldMenu`

```java
public int isFieldMenu( NOMF_FIELD field, int usage_flag, int side) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function gets whether the specified nomf field is a menu type. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.
- usage_flag - Specify TREAT_DATES_AS_MENUS is set or not.
- side - The side for the nomf field.

**Returns:** The method will return 1 if the field is a menu type otherwise 0.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_FieldIsMenu

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; if (nom.isFieldMenu(field, 0, 0) == 1) OConsole.print("\nField " + field.toString() + " is a menu type."); else OConsole.print("\nField " + field.toString() + " is not a menu type."); nom.destroy(); } }

### `isFieldMenu`

```java
public int isFieldMenu( NOMF_FIELD field, int usage_flag, int side, java.lang.String name) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function gets whether the specified nomf field is a menu type. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.
- usage_flag - Specify TREAT_DATES_AS_MENUS is set or not.
- side - The side for the nomf field.
- name - Nomf info field name.

**Returns:** The method will return 1 if the field is a menu type otherwise 0.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_FieldIsMenu

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; if (nom.isFieldMenu(field, 0, 0, "") == 1) OConsole.print("\nField " + field.toString() + " is a menu type."); else OConsole.print("\nField " + field.toString() + " is not a menu type."); nom.destroy(); } }

### `isFieldMenu`

```java
public int isFieldMenu( NOMF_FIELD field, int usage_flag, int side, java.lang.String name, int seq_num_2) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function gets whether the specified nomf field is a menu type. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.
- usage_flag - Specify TREAT_DATES_AS_MENUS is set or not.
- side - The side for the nomf field.
- name - Nomf info field name.
- seq_num_2 - Seq_num_2 of nomf field.

**Returns:** The method will return 1 if the field is a menu type otherwise 0.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_FieldIsMenu

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; if (nom.isFieldMenu(field, 0, 0, "", -1) == 1) OConsole.print("\nField " + field.toString() + " is a menu type."); else OConsole.print("\nField " + field.toString() + " is not a menu type."); nom.destroy(); } }

### `isFieldMenu`

```java
public int isFieldMenu( NOMF_FIELD field, int usage_flag, int side, java.lang.String name, int seq_num_2, int seq_num_3) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function gets whether the specified nomf field is a menu type. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.
- usage_flag - Specify TREAT_DATES_AS_MENUS is set or not.
- side - The side for the nomf field.
- name - Nomf info field name.
- seq_num_2 - Seq_num_2 of nomf field.
- seq_num_3 - Seq_num_3 of nomf field.

**Returns:** The method will return 1 if the field is a menu type otherwise 0.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_FieldIsMenu

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; if (nom.isFieldMenu(field, 0, 0, "", -1, -1) == 1) OConsole.print("\nField " + field.toString() + " is a menu type."); else OConsole.print("\nField " + field.toString() + " is not a menu type."); nom.destroy(); } }

### `isFieldMenu`

```java
public int isFieldMenu( NOMF_FIELD field, int usage_flag, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function gets whether the specified nomf field is a menu type. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.
- usage_flag - Specify TREAT_DATES_AS_MENUS is set or not.
- side - The side for the nomf field.
- name - Nomf info field name.
- seq_num_2 - Seq_num_2 of nomf field.
- seq_num_3 - Seq_num_3 of nomf field.
- seq_num_4 - Seq_num_4 of nomf field.

**Returns:** The method will return 1 if the field is a menu type otherwise 0.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_FieldIsMenu

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; if (nom.isFieldMenu(field, 0, 0, "", -1, -1, -1) == 1) OConsole.print("\nField " + field.toString() + " is a menu type."); else OConsole.print("\nField " + field.toString() + " is not a menu type."); nom.destroy(); } }

### `isFieldMenu`

```java
public int isFieldMenu( NOMF_FIELD field, int usage_flag, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function gets whether the specified nomf field is a menu type. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.
- usage_flag - Specify TREAT_DATES_AS_MENUS is set or not.
- side - The side for the nomf field.
- name - Nomf info field name.
- seq_num_2 - Seq_num_2 of nomf field.
- seq_num_3 - Seq_num_3 of nomf field.
- seq_num_4 - Seq_num_4 of nomf field.
- seq_num_5 - Seq_num_5 of nomf field.

**Returns:** The method will return 1 if the field is a menu type otherwise 0.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_FieldIsMenu

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; if (nom.isFieldMenu(field, 0, 0, "", -1, -1, -1, -1) == 1) OConsole.print("\nField " + field.toString() + " is a menu type."); else OConsole.print("\nField " + field.toString() + " is not a menu type."); nom.destroy(); } }

### `isFieldNotAppl`

```java
public int isFieldNotAppl( NOMF_FIELD field) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function gets whether the specified nomf field is invalid. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.

**Returns:** The method will return 1 if the field is not valid otherwise 0.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_FieldIsNotAppl

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_PRIMARY_RECEIPT_DEAL_DEAL_NUM; if (nom.isFieldNotAppl(field) == 1) OConsole.print("\nField " + field.toString() + " is not applicable."); else OConsole.print("\nField " + field.toString() + " is applicable."); nom.destroy(); } }

### `isFieldNotAppl`

```java
public int isFieldNotAppl( NOMF_FIELD field, int side) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function gets whether the specified nomf field is invalid. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.
- side - The side for the nomf field.

**Returns:** The method will return 1 if the field is not valid otherwise 0.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_FieldIsNotAppl

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_PRIMARY_RECEIPT_DEAL_DEAL_NUM; if (nom.isFieldNotAppl(field, 0) == 1) OConsole.print("\nField " + field.toString() + " is not applicable."); else OConsole.print("\nField " + field.toString() + " is applicable."); nom.destroy(); } }

### `isFieldNotAppl`

```java
public int isFieldNotAppl( NOMF_FIELD field, int side, java.lang.String name) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function gets whether the specified nomf field is invalid. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.
- side - The side for the nomf field.
- name - Nomf info field name.

**Returns:** The method will return 1 if the field is not valid otherwise 0.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_FieldIsNotAppl

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_PRIMARY_RECEIPT_DEAL_DEAL_NUM; if (nom.isFieldNotAppl(field, 0, "") == 1) OConsole.print("\nField " + field.toString() + " is not applicable."); else OConsole.print("\nField " + field.toString() + " is applicable."); nom.destroy(); } }

### `isFieldNotAppl`

```java
public int isFieldNotAppl( NOMF_FIELD field, int side, java.lang.String name, int seq_num_2) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function gets whether the specified nomf field is invalid. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.
- side - The side for the nomf field.
- name - Nomf info field name.
- seq_num_2 - Seq_num_2 of nomf field.

**Returns:** The method will return 1 if the field is not valid otherwise 0.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_FieldIsNotAppl

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_PRIMARY_RECEIPT_DEAL_DEAL_NUM; if (nom.isFieldNotAppl(field, 0, "", -1) == 1) OConsole.print("\nField " + field.toString() + " is not applicable."); else OConsole.print("\nField " + field.toString() + " is applicable."); nom.destroy(); } }

### `isFieldNotAppl`

```java
public int isFieldNotAppl( NOMF_FIELD field, int side, java.lang.String name, int seq_num_2, int seq_num_3) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function gets whether the specified nomf field is invalid. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.
- side - The side for the nomf field.
- name - Nomf info field name.
- seq_num_2 - Seq_num_2 of nomf field.
- seq_num_3 - Seq_num_3 of nomf field.

**Returns:** The method will return 1 if the field is not valid otherwise 0.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_FieldIsNotAppl

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_PRIMARY_RECEIPT_DEAL_DEAL_NUM; if (nom.isFieldNotAppl(field, 0, "", -1, -1) == 1) OConsole.print("\nField " + field.toString() + " is not applicable."); else OConsole.print("\nField " + field.toString() + " is applicable."); nom.destroy(); } }

### `isFieldNotAppl`

```java
public int isFieldNotAppl( NOMF_FIELD field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function gets whether the specified nomf field is invalid. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.
- side - The side for the nomf field.
- name - Nomf info field name.
- seq_num_2 - Seq_num_2 of nomf field.
- seq_num_3 - Seq_num_3 of nomf field.
- seq_num_4 - Seq_num_4 of nomf field.

**Returns:** The method will return 1 if the field is not valid otherwise 0.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_FieldIsNotAppl

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_PRIMARY_RECEIPT_DEAL_DEAL_NUM; if (nom.isFieldNotAppl(field, 0, "", -1, -1, -1) == 1) OConsole.print("\nField " + field.toString() + " is not applicable."); else OConsole.print("\nField " + field.toString() + " is applicable."); nom.destroy(); } }

### `isFieldNotAppl`

```java
public int isFieldNotAppl( NOMF_FIELD field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function gets whether the specified nomf field is invalid. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.
- side - The side for the nomf field.
- name - Nomf info field name.
- seq_num_2 - Seq_num_2 of nomf field.
- seq_num_3 - Seq_num_3 of nomf field.
- seq_num_4 - Seq_num_4 of nomf field.
- seq_num_5 - Seq_num_5 of nomf field.

**Returns:** The method will return 1 if the field is not valid otherwise 0.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_FieldIsNotAppl

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_PRIMARY_RECEIPT_DEAL_DEAL_NUM; if (nom.isFieldNotAppl(field, 0, "", -1, -1, -1, -1) == 1) OConsole.print("\nField " + field.toString() + " is not applicable."); else OConsole.print("\nField " + field.toString() + " is applicable."); nom.destroy(); } }

### `isFieldReadOnly`

```java
public int isFieldReadOnly( NOMF_FIELD field) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function gets whether the specified nomf field is readonly. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.

**Returns:** The method will return 1 if the field is read only otherwise 0.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_FieldIsReadOnly

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID; if (nom.isFieldReadOnly(field) == 1) OConsole.print("\nField " + field.toString() + " is read only."); else OConsole.print("\nField " + field.toString() + " is not read only."); nom.destroy(); } }

### `isFieldReadOnly`

```java
public int isFieldReadOnly( NOMF_FIELD field, int side) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function gets whether the specified nomf field is readonly. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.
- side - The side for the nomf field.

**Returns:** The method will return 1 if the field is read only otherwise 0.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_FieldIsReadOnly

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID; if (nom.isFieldReadOnly(field, 0) == 1) OConsole.print("\nField " + field.toString() + " is read only."); else OConsole.print("\nField " + field.toString() + " is not read only."); nom.destroy(); } }

### `isFieldReadOnly`

```java
public int isFieldReadOnly( NOMF_FIELD field, int side, java.lang.String name) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function gets whether the specified nomf field is readonly. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.
- side - The side for the nomf field.
- name - Nomf info field name.

**Returns:** The method will return 1 if the field is read only otherwise 0.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_FieldIsReadOnly

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID; if (nom.isFieldReadOnly(field, 0, "") == 1) OConsole.print("\nField " + field.toString() + " is read only."); else OConsole.print("\nField " + field.toString() + " is not read only."); nom.destroy(); } }

### `isFieldReadOnly`

```java
public int isFieldReadOnly( NOMF_FIELD field, int side, java.lang.String name, int seq_num_2) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function gets whether the specified nomf field is readonly. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.
- side - The side for the nomf field.
- name - Nomf info field name.
- seq_num_2 - Seq_num_2 of nomf field.

**Returns:** The method will return 1 if the field is read only otherwise 0.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_FieldIsReadOnly

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID; if (nom.isFieldReadOnly(field, 0, "", -1) == 1) OConsole.print("\nField " + field.toString() + " is read only."); else OConsole.print("\nField " + field.toString() + " is not read only."); nom.destroy(); } }

### `isFieldReadOnly`

```java
public int isFieldReadOnly( NOMF_FIELD field, int side, java.lang.String name, int seq_num_2, int seq_num_3) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function gets whether the specified nomf field is readonly. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.
- side - The side for the nomf field.
- name - Nomf info field name.
- seq_num_2 - Seq_num_2 of nomf field.
- seq_num_3 - Seq_num_3 of nomf field.

**Returns:** The method will return 1 if the field is read only otherwise 0.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_FieldIsReadOnly

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID; if (nom.isFieldReadOnly(field, 0, "", -1, -1) == 1) OConsole.print("\nField " + field.toString() + " is read only."); else OConsole.print("\nField " + field.toString() + " is not read only."); nom.destroy(); } }

### `isFieldReadOnly`

```java
public int isFieldReadOnly( NOMF_FIELD field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function gets whether the specified nomf field is readonly. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.
- side - The side for the nomf field.
- name - Nomf info field name.
- seq_num_2 - Seq_num_2 of nomf field.
- seq_num_3 - Seq_num_3 of nomf field.
- seq_num_4 - Seq_num_4 of nomf field.

**Returns:** The method will return 1 if the field is read only otherwise 0.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_FieldIsReadOnly

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID; if (nom.isFieldReadOnly(field, 0, "", -1, -1, -1) == 1) OConsole.print("\nField " + field.toString() + " is read only."); else OConsole.print("\nField " + field.toString() + " is not read only."); nom.destroy(); } }

### `isFieldReadOnly`

```java
public int isFieldReadOnly( NOMF_FIELD field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function gets whether the specified nomf field is readonly. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.
- side - The side for the nomf field.
- name - Nomf info field name.
- seq_num_2 - Seq_num_2 of nomf field.
- seq_num_3 - Seq_num_3 of nomf field.
- seq_num_4 - Seq_num_4 of nomf field.
- seq_num_5 - Seq_num_5 of nomf field.

**Returns:** The method will return 1 if the field is read only otherwise 0.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_FieldIsReadOnly

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID; if (nom.isFieldReadOnly(field, 0, "", -1, -1, -1, -1) == 1) OConsole.print("\nField " + field.toString() + " is read only."); else OConsole.print("\nField " + field.toString() + " is not read only."); nom.destroy(); } }

### `getValidationList`

```java
public Table getValidationList( NOMF_FIELD field) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function retrieves the list of applicable values for the specified nomf field. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.

**Returns:** Table with applicable values for the field else NULL.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_ValidationList

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; Table nomStatus = null; nomStatus = nom.getValidationList(field); nomStatus.viewTable(); nom.destroy(); nomStatus.destroy(); } }

### `getValidationList`

```java
public Table getValidationList( NOMF_FIELD field, int side) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function retrieves the list of applicable values for the specified nomf field. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.
- side - The side for the nomf field.

**Returns:** Table with applicable values for the field else NULL.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_ValidationList

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; Table nomStatus = null; nomStatus = nom.getValidationList(field, 0); nomStatus.viewTable(); nom.destroy(); nomStatus.destroy(); } }

### `getValidationList`

```java
public Table getValidationList( NOMF_FIELD field, int side, java.lang.String name) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function retrieves the list of applicable values for the specified nomf field. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.
- side - The side for the nomf field.
- name - Nomf info field name.

**Returns:** Table with applicable values for the field else NULL.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_ValidationList

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; Table nomStatus = null; nomStatus = nom.getValidationList(field, 0, ""); nomStatus.viewTable(); nom.destroy(); nomStatus.destroy(); } }

### `getValidationList`

```java
public Table getValidationList( NOMF_FIELD field, int side, java.lang.String name, int seq_num_2) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function retrieves the list of applicable values for the specified nomf field. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.
- side - The side for the nomf field.
- name - Nomf info field name.
- seq_num_2 - Seq_num_2 of nomf field.

**Returns:** Table with applicable values for the field else NULL.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_ValidationList

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; Table nomStatus = null; nomStatus = nom.getValidationList(field, 0, "", -1); nomStatus.viewTable(); nom.destroy(); nomStatus.destroy(); } }

### `getValidationList`

```java
public Table getValidationList( NOMF_FIELD field, int side, java.lang.String name, int seq_num_2, int seq_num_3) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function retrieves the list of applicable values for the specified nomf field. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.
- side - The side for the nomf field.
- name - Nomf info field name.
- seq_num_2 - Seq_num_2 of nomf field.
- seq_num_3 - Seq_num_3 of nomf field.

**Returns:** Table with applicable values for the field else NULL.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_ValidationList

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; Table nomStatus = null; nomStatus = nom.getValidationList(field, 0, "", -1, -1); nomStatus.viewTable(); nom.destroy(); nomStatus.destroy(); } }

### `getValidationList`

```java
public Table getValidationList( NOMF_FIELD field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function retrieves the list of applicable values for the specified nomf field. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.
- side - The side for the nomf field.
- name - Nomf info field name.
- seq_num_2 - Seq_num_2 of nomf field.
- seq_num_3 - Seq_num_3 of nomf field.
- seq_num_4 - Seq_num_4 of nomf field.

**Returns:** Table with applicable values for the field else NULL.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_ValidationList

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; Table nomStatus = null; nomStatus = nom.getValidationList(field, 0, "", -1, -1, -1); nomStatus.viewTable(); nom.destroy(); nomStatus.destroy(); } }

### `getValidationList`

```java
public Table getValidationList( NOMF_FIELD field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

For the given nomination pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function retrieves the list of applicable values for the specified nomf field. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- field - The nomf field to lookup.
- side - The side for the nomf field.
- name - Nomf info field name.
- seq_num_2 - Seq_num_2 of nomf field.
- seq_num_3 - Seq_num_3 of nomf field.
- seq_num_4 - Seq_num_4 of nomf field.
- seq_num_5 - Seq_num_5 of nomf field.

**Returns:** Table with applicable values for the field else NULL.

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_ValidationList

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; Table nomStatus = null; nomStatus = nom.getValidationList(field, 0, "", -1, -1, -1, -1); nomStatus.viewTable(); nom.destroy(); nomStatus.destroy(); } }

### `getNumDeals`

```java
public int getNumDeals(int receiptDelivery) throws OException
```

For the given nomination pointer and the indicated side, this function retrieves the number of deals on the specified side. Use 0 for receipt (0) or 1 for delivery) MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- receiptDelivery - Specify 0 for Receipt side or 1 for Delivery side of Nomination

**Returns:** Number of deals on either receipt side or delivery side of a Nomination in memory

**Throws**
- OException

**AvsFunction:** NOM_GetNumDeals

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomGetNumDeals implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; int deliveryId = 335556; nom = Nomination.retrieve(deliveryId); int numRecDeals = nom.getNumDeals(0); int numDelDeals = nom.getNumDeals(1); OConsole.oprint ("For delivery_id: " + deliveryId + ":\n"); OConsole.oprint ("The number of receipt deals is : " + numRecDeals + "\n"); OConsole.oprint ("The number of delivery deals is : " + numDelDeals + "\n"); nom.destroy(); } }

### `create`

```java
public static Nomination create() throws OException
```

Create a new nomination structure. This command creates a new instance of a Nomination structure in memory, similar to how a trade is captured as memory structure. Once created, all of the fields of a nomination can be set using the setField command. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** NOM_Create

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; nom = Nomination.create(); // ... // ... nom.destroy(); } }

### `retrieve`

```java
public static Nomination retrieve(int delivery_id) throws OException
```

Retrieves a nomination for a given delivery id. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- delivery_id - the delivery id that is retrieved.

**Throws**
- OException

**AvsFunction:** NOM_Retrieve

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table, status_table; int retval, delivery_id; delivery_id = 20138; status_table = Table.tableNew(); booking_table = NomCreate.createData(); NomCreate.addPurchaseRow(booking_table, 29613, 1, 40019, 37314, 29613, 35805, 8300, 150); NomCreate.addSaleRow(booking_table, 29613, 1, 40019, 37314, 29613, 35805, 8300, 150); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); retval = nom.processDescribe( booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_ADD_TO_OLD_PATH, status_table); status_table.viewTable(); retval = nom.process( booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_ADD_TO_OLD_PATH, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); NomCreate.Destroy(booking_table); } }

### `retrieveByQid`

```java
public static Table retrieveByQid(int qid) throws OException
```

No description documented.

**Parameters**
- qid -

**Throws**
- OException

**AvsFunction:** NOM_RetrieveByQid

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table nom_tbl, nom_rates; int qid, num_rows; nom_tbl = Table.tableNew(); // your table of delivery_id's. nom_tbl.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); nom_tbl.addNumRows(2); nom_tbl.setInt(1, 1, 3128); nom_tbl.setInt(1, 2, 8312); qid = Query.tableQueryInsert(nom_tbl, "delivery_id"); nom_tbl = Nomination.retrieveByQid(qid); num_rows = nom_tbl.getNumRows(); for (int k = 1; k <= num_rows; k++){ // Retrieve the nomination pointer int delivery_id = nom_tbl.getInt("delivery_id", k); nom = nom_tbl.getNom("nom_ptr", k); // Call function to return the Nomination Rates nom_rates = nom.getRates(); // Done with nom_rates table. nom_rates.destroy(); } Query.clear(qid); nom_tbl.destroy(); } }

### `retrieveByQid`

```java
public static Table retrieveByQid(int qid, int load_nom_info) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qid -
- load_nom_info - whether or not to load nom_info in addition to the nom itself.

**Throws**
- OException

**AvsFunction:** NOM_RetrieveByQid

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table nom_tbl, nom_rates; int qid, num_rows; nom_tbl = Table.tableNew(); // your table of delivery_id's. nom_tbl.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); nom_tbl.addNumRows(2); nom_tbl.setInt(1, 1, 3128); nom_tbl.setInt(1, 2, 8312); qid = Query.tableQueryInsert(nom_tbl, "delivery_id"); nom_tbl = Nomination.retrieveByQid(qid, 1); num_rows = nom_tbl.getNumRows(); for (int k = 1; k <= num_rows; k++){ // Retrieve the nomination pointer int delivery_id = nom_tbl.getInt("delivery_id", k); nom = nom_tbl.getNom("nom_ptr", k); // Call function to return the Nomination Rates nom_rates = nom.getRates(); // Done with nom_rates table. nom_rates.destroy(); } Query.clear(qid); nom_tbl.destroy(); } }

### `getTran`

```java
public static Transaction getTran(int index) throws OException
```

This function is typically used in Operation Service Nomination pre-process script that needs to modify a transaction before it is booked. Returns a pointer to the memory location of the specified transaction. GUI: Trading Manager > Blotters > Gas Scheduling > Nom Creation MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index - The index of the transaction pointer needed.

**Throws**
- OException

**AvsFunction:** NOM_GetTran

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Nomination nom; int num_deals, date, side; String quantity_string; double quantity; nom = Nomination.retrieve(1); num_deals = Nomination.getNumTrans(); for (int deal_index = 1; deal_index <= num_deals; deal_index++){ tran = Nomination.getTran(deal_index); quantity = 100.0; quantity_string = Str.doubleToStr(quantity); date = nom.getFieldInt(TRANF_FIELD.TRANF_START_DATE.toInt()); side = 1; tran.setField(TRANF_FIELD.TRANF_COMM_DAILY_VOLUME.toInt(), side, "", quantity_string, VOLUME_TYPE.VOLUME_TYPE_UNSCHEDULED.toInt(), date); } } }

### `getNumTrans`

```java
public static int getNumTrans() throws OException
```

Returns the number of transactions associated with during the scheduling operation - this function is typically used in Operation Service Nomination pre-process script that needs to modify a transaction before it is booked. GUI: Trading Manager > Blotters > Gas Scheduling > Nom Creation MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** NOM_GetNumTrans

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int num_deals, date, side; String quantity_string; double quantity; nom = Nomination.getNom(1); num_deals = Nomination.getNumTrans(); for (int deal_index = 1; deal_index <= num_deals; deal_index++){ tran = Nomination.getTran(deal_index); quantity = 100.0; quantity_string = Str.doubleToStr(quantity); date = nom.getFieldInt(TRANF_FIELD.TRANF_START_DATE.toInt()); side = 1; tran.setField(TRANF_FIELD.TRANF_COMM_DAILY_VOLUME.toInt(), side, "", quantity_string, VOLUME_TYPE.VOLUME_TYPE_UNSCHEDULED.toInt(), date); } } }

### `getNom`

```java
public static Nomination getNom(int index) throws OException
```

This function is typically used in Operation Service Nomination pre-process script. Returns a pointer to the memory location of the specified nomination. GUI: Trading Manager > Blotters > Gas Scheduling > Nom Creation MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index - The index of the nomination needed.

**Throws**
- OException

**AvsFunction:** NOM_GetNom

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_noms, pipeline, idx_group; Nomination nom; num_noms = Nomination.getNumNoms(); if (num_noms < 1){ Util.exitSucceed(); } nom = Nomination.getNom(1); pipeline = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_PIPELINE_ID.toInt()); idx_group = Pipeline.getIndexGroup(pipeline); } }

### `getNumNoms`

```java
public static int getNumNoms() throws OException
```

Returns the number of nominations associated with during the scheduling operation - this function is typically used in Operation Service Nomination pre-process script that needs to examine the nominations. GUI: Trading Manager > Blotters > Gas Scheduling > Nom Creation MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** NOM_GetNumNoms

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_noms, pipeline, idx_group; Nomination nom; num_noms = Nomination.getNumNoms(); if (num_noms < 1){ Util.exitSucceed(); } nom = Nomination.getNom(1); pipeline = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_PIPELINE_ID.toInt()); idx_group = Pipeline.getIndexGroup(pipeline); } }

### `processBatch`

```java
public static int processBatch( Table nom_table, Table status_table, NOM_PROCESS_ACTION_ENUM nom_process_action) throws OException
```

This method will commit changes to a given set of nominations to the DB MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- nom_table - Listing table of modified nominations. Should be created by Nomination.retrieveByQid, and setField's should be performed on the nominations in the table.
- status_table - Allocated Table for return value and status message. Util.NULL_TABLE is allowed.
- nom_process_action - action to take on the nomination (use bundled enumerations)

**Returns:** Integer value of OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success. Other integer on failure.

**Throws**
- OException - Throws OException on error.

**AvsFunction:** NOM_ProcessBatch

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int deliveryIds[] = {20988,20990}; Table nomTable = getNomTable(deliveryIds); Table statusTable = Table.tableNew("Status"); String s = "to Estimated"; for (int row = 1; row <= nomTable.getNumRows(); ++row){ Nomination nom = nomTable.getNom( "nom_ptr", row); int retval = nom.setField(NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS.toInt(), 0, "", s); if (retval == 0){ throw new OException("nom.setField failed!"); } } Nomination.processBatch(nomTable, statusTable, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_BATCH_UPDATE); statusTable.viewTable(); statusTable.destroy(); nomTable.destroy(); } private Table getNomTable(int[] deliveryIds) throws OException { Table delivery_id_table = Table.tableNew("delivery_ids"); delivery_id_table.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); for (int i = 0; i < deliveryIds.length; ++i){ int row = delivery_id_table.addRow(); delivery_id_table.setInt(1, row, deliveryIds[i]); } int query_id = Query.tableQueryInsert(delivery_id_table, 1); delivery_id_table.destroy(); Table nom_table = Nomination.retrieveByQid(query_id); return nom_table; } }

### `copyNomsInNomGroupWithMoveDate`

```java
public static Table copyNomsInNomGroupWithMoveDate(int nom_group_id, java.lang.String nom_group_name, int cycle, int move_date) throws OException
```

This function will copy every nominations within the given nom group and return a table containing all the copied nominations. If a movement date is given, it will set the movement date of all the copied nomination with the given movement date. This method is only available for BPS(batch pipeline scheduling) nominations. ASSOCIATED_GUI_PROCESS: This method provide the same functionality as the copy nom group menu in nom listing blotter MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- nom_group_id - source nom group id to copy from
- nom_group_name - dest nom group name to copy to. Can be existing or new nom group name
- cycle - cycle id of the new/existing nom group
- move_date - sets the movement date of the copied nom in julian date. This will only apply to the copied nom if the value is greater than zero

**Returns:** The method will return a table of copied nominations on sucess or NULL on failure

**Throws**
- OException - This method will throw OException when any error occurs during copy

**AvsFunction:** SCRIPT_NOM_CopyNomsInNomGroupWithMoveDate

**Example:** package com.olf.Test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CopyNomGroupTest implements IScript { public void execute(IContainerContext context) throws OException { String sql = "select * from nom_group where active_flag = 1 AND nom_group_cycle_id > 0"; Table nomGroups = Table.tableNew(); try { DBaseTable.execISql(nomGroups, sql); } catch(OException e) { OConsole.oprint("SQL execution has failed. "+ e.getMessage()+ "\n SQL executed: "+ sql); Util.exitFail();//fatal error, exit right here } if(nomGroups.getNumRows() > 0) { Table statusTable = Table.tableNew(); Table nomTable = Util.NULL_TABLE; int nomGroupID = nomGroups.getInt("nom_group_id", 1); int cycleID = nomGroups.getInt("nom_group_cycle_id", 1); try { nomTable = Nomination.copyNomsInNomGroupWithMoveDate(nomGroupID, "NewNomGroupName"+DBUserTable.getUniqueId(), cycleID, -1); //-1 for no movement date int numRows = nomTable.getNumRows(); OConsole.oprint(numRows+" noms will be copied"); Nomination.processBatch(nomTable, statusTable, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_BATCH_UPDATE); } catch(OException e) { OConsole.oprint("Copy nom group has failed. "+ e.getMessage()); if(Table.isTableValid(statusTable) == 1 && statusTable.getNumRows() > 0) { statusTable.viewTable(); } } nomTable.destroy(); statusTable.destroy(); } else { OConsole.oprint("No eligible nom group found"); } nomGroups.destroy(); } }

### `copyNomsInNomGroupWithOffset`

```java
public static Table copyNomsInNomGroupWithOffset(int nom_group_id, java.lang.String nom_group_name, int cycle, int offset) throws OException
```

This function will copy every nominations within the given nom group and return a table containing all the copied nominations. If an offset is given, it will offset the movement date of each nom by the given value. This method is only available for BPS(batch pipeline scheduling) nominations. ASSOCIATED_GUI_PROCESS: This method provide the same functionality as the copy nom group menu in nom listing blotter MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- nom_group_id - source nom group id to copy from
- nom_group_name - dest nom group name to copy to. Can be existing or new nom group name
- cycle - cycle id of the new/existing nom group
- offset - sets the offset date of the copied nom in julian date. This will only apply to the copied nom if the value is greater than zero

**Returns:** The method will return a table of copied nominations on sucess or NULL on failure

**Throws**
- OException - This method will throw OException when any error occurs during copy

**AvsFunction:** SCRIPT_NOM_CopyNomsInNomGroupWithOffset

**Example:** package com.olf.Test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CopyNomGroupTest implements IScript { public void execute(IContainerContext context) throws OException { String sql = "select * from nom_group where active_flag = 1 AND nom_group_cycle_id > 0"; Table nomGroups = Table.tableNew(); try { DBaseTable.execISql(nomGroups, sql); } catch(OException e) { OConsole.oprint("SQL execution has failed. "+ e.getMessage()+ "\n SQL executed: "+ sql); Util.exitFail();//fatal error, exit right here } if(nomGroups.getNumRows() > 0) { Table statusTable = Table.tableNew(); Table nomTable = Util.NULL_TABLE; int nomGroupID = nomGroups.getInt("nom_group_id", 1); int cycleID = nomGroups.getInt("nom_group_cycle_id", 1); try { nomTable = Nomination.copyNomsInNomGroupWithOffset(nomGroupID, "NewNomGroupName"+DBUserTable.getUniqueId(), cycleID, -1); //-1 for no offset int numRows = nomTable.getNumRows(); OConsole.oprint(numRows+" noms will be copied"); Nomination.processBatch(nomTable, statusTable, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_BATCH_UPDATE); } catch(OException e) { OConsole.oprint("Copy nom group has failed. "+ e.getMessage()); if(Table.isTableValid(statusTable) == 1 && statusTable.getNumRows() > 0) { statusTable.viewTable(); } } nomTable.destroy(); statusTable.destroy(); } else { OConsole.oprint("No eligible nom group found"); } nomGroups.destroy(); } }

### `nomDestroy`

```java
public static void nomDestroy( Nomination nom)
```

This method will free up the native memory of the nomination object. It will be called by dispose. Therefore this method should not be called directly. MINIMUM_SYSTEM_VERSION: V16_1

**Parameters**
- nom - Nomination that will be freed up

**AvsFunction:** SCRIPT_NOM_Destroy

**Example:** Should not be called directly

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; nom = Nomination.create(); // ... // ... nom.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination src_nom, dst_nom; src_nom = Nomination.create(); // ... // ... dst_nom = src_nom.duplicate(); // ... // ... src_nom.destroy(); dst_nom.destroy(); } }
```

```java
// Created Nomination(s) Sample import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table bookingTable, statusTable; //this section will book a new nom using NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE Nomination nomination = Nomination.create(); bookingTable = NomCreate.createData(); statusTable = Table.tableNew(); String pipeName = "gasPipe1"; int receiptDealNum = 22306; int deliveryDealNum = 22200; Transaction receiptTransaction = Transaction.retrieve(receiptDealNum); Transaction deliveryTransaction = Transaction.retrieve(deliveryDealNum); String nomDate = "15-mar-2019"; String contractName = "pipe1"; nomination.setField(NOMF_FIELD.NOMF_NOMINATION_PIPELINE_ID.toInt(), 0, "", pipeName); nomination.setField(NOMF_FIELD.NOMF_NOMINATION_START_DATE.toInt(), 0, "", nomDate); nomination.setField(NOMF_FIELD.NOMF_NOMINATION_END_DATE.toInt(), 0, "", nomDate); nomination.setField(NOMF_FIELD.NOMF_GLOBAL_GAS_DAY.toInt(), 0, "", nomDate); nomination.setField(NOMF_FIELD.NOMF_NOMINATION_SERVICE_PROVIDER_CONTRACT_ID.toInt(), 0, "", contractName); NomCreate.addPurchaseRow(bookingTable, receiptTransaction.getInsFromTran().getDealNum(), 1, receiptTransaction.getFieldInt(TRANF_FIELD.TRANF_LOCATION.toInt(), 1), receiptTransaction.getTranNum(), 0, 10000.00, 100.00, receiptTransaction.getExternalLentity()); NomCreate.addSaleRow(bookingTable, deliveryTransaction.getInsFromTran().getDealNum(), 1, deliveryTransaction.getFieldInt(TRANF_FIELD.TRANF_LOCATION.toInt(), 1), deliveryTransaction.getTranNum(), 0, 10000.00, 0.00); nomination.process(bookingTable, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_TEMPLATE, statusTable); Table bookedNomTable = bookingTable.getTable("booked_nom_table", 1); int numRows = bookedNomTable.getNumRows(); OConsole.oprint(numRows + " Nominations were booked\n"); for (int row = 1; row <= numRows; row++) { int deliveryID = bookedNomTable.getInt("delivery_id", row); double fuel = bookedNomTable.getDouble("fuel", row); OConsole.oprint("[Nomination " + row + "] Delivery ID: " + deliveryID + ", Fuel: " + fuel + "\n"); } statusTable.setTableTitle("after create from template"); statusTable.viewTable(); //this section will book a copy of the nom we just booked using int deliveryID = bookedNomTable.getInt("delivery_id", 1); Nomination bookedNom = Nomination.retrieve (deliveryID); bookedNom.process(Util.NULL_TABLE, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_CREATE_FROM_EXISTING, statusTable); statusTable.setTableTitle("after copy"); statusTable.viewTable(); //this section will delete the copy bookedNom.process(Util.NULL_TABLE, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_DELETE, statusTable); statusTable.setTableTitle("after delete"); statusTable.viewTable(); NomCreate.Destroy(bookingTable); statusTable.destroy(); receiptTransaction.destroy(); deliveryTransaction.destroy(); bookedNom.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table booking_table, status_table; int retval, delivery_id; delivery_id = 20138; status_table = Table.tableNew(); booking_table = NomCreate.createData(); NomCreate.addPurchaseRow(booking_table, 29613, 1, 40019, 37314, 29613, 35805, 8300, 150); NomCreate.addSaleRow(booking_table, 29613, 1, 40019, 37314, 29613, 35805, 8300, 150); booking_table.viewTable(); nom = Nomination.retrieve(delivery_id); retval = nom.processDescribe( booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_ADD_TO_OLD_PATH, status_table); status_table.viewTable(); retval = nom.process( booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_ADD_TO_OLD_PATH, status_table); status_table.viewTable(); OConsole.oprint ("Process Retval: " + retval + "\n"); NomCreate.Destroy(booking_table); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination src_nom, dst_nom; src_nom = Nomination.create(); dst_nom = Nomination.create(); // ... // ... src_nom.copyToNom(dst_nom); // ... // ... src_nom.destroy(); dst_nom.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table rates; nom = Nomination.getNom(1); rates = nom.getRates(); rates.viewTable(); nom.destroy(); rates.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table rates, argt, noms, rate_detail, returnt; int qid, noms_row_count, noms_delivery_id_col, noms_nom_ptr_col, noms_row, rate_detail_delivery_id_col, delivery_id; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); rates = argt.getTable("rates", 1); qid = Query.tableQueryInsert(rates, "delivery_id"); noms = Nomination.retrieveByQid(qid); noms_row_count = noms.getNumRows(); noms_delivery_id_col = noms.getColNum("delivery_id"); noms_nom_ptr_col = noms.getColNum("nom_ptr"); noms_row = -1; rate_detail = Util.NULL_TABLE; rate_detail_delivery_id_col = 0; for (noms_row = 1; noms_row <= noms_row_count; ++noms_row){ delivery_id = noms.getInt(noms_delivery_id_col, noms_row); Nomination nom = noms.getNom(noms_nom_ptr_col, noms_row); if (rate_detail == Util.NULL_TABLE){ rate_detail = nom.getRates(); if (rate_detail == Util.NULL_TABLE){ continue; } rate_detail.insertCol("delivery_id", 1, COL_TYPE_ENUM.COL_INT); rate_detail_delivery_id_col = 1; rate_detail.setColValInt(rate_detail_delivery_id_col, delivery_id); rate_detail.copyTableToTable(returnt); } else { int ret = nom.getRatesWitTable(rate_detail); if (ret != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ continue; } rate_detail.setColValInt(rate_detail_delivery_id_col, delivery_id); rate_detail.copyRowAddAll(returnt); } } if (noms != Util.NULL_TABLE){ noms.destroy(); } if (rate_detail != Util.NULL_TABLE){ rate_detail.destroy(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { // This example must be run as a post-process operations service script triggered by a nomination booking public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int side, seq, new_seq; String str; Table argt = Util.NULL_TABLE; nom = Nomination.getNom(1); tran = argt.getTran("tran", 1); side = argt.getInt("side", 1); seq = argt.getInt("seq", 1); // update volume calc type in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Volume Calc Type I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // update pay/rec in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Pay/Rec I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // the number of freight must be synchronized with prenom script new_seq = seq; str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party II"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party II", "Freight Rate II", "Volume Calc Type II", "Pay/Rec II"); } str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party III"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party III", "Freight Rate III", "Volume Calc Type III", "Pay/Rec III"); } Util.exitSucceed(); } int add_freight(Nomination nom, Transaction tran, int side, int model_seq, int seq, String party_name, String rate_name, String vct_name, String pay_rec_name) throws OException{ int ret, delivery_id; String str; delivery_id = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()); ret = tran.groupAdd(TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), side, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), model_seq, delivery_id, 0, -1); if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()!=ret) return ret; // Set counter party str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, party_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_COUNTERPARTY.toInt(), side, "", str, seq); // Set Fee(Rate) str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, rate_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE.toInt(), side, "", str, seq); // Set volume calc type str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, vct_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // Set Pay/Rec str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, pay_rec_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // Toggle Volume filed ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "Actual", seq); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "BAV", seq); return ret; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { // This example must be run as a post-process operations service script triggered by a nomination booking public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int side, seq, new_seq; String str; Table argt = Util.NULL_TABLE; nom = Nomination.getNom(1); tran = argt.getTran("tran", 1); side = argt.getInt("side", 1); seq = argt.getInt("seq", 1); // update volume calc type in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Volume Calc Type I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // update pay/rec in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Pay/Rec I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // the number of freight must be synchronized with prenom script new_seq = seq; str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party II"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party II", "Freight Rate II", "Volume Calc Type II", "Pay/Rec II"); } str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party III"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party III", "Freight Rate III", "Volume Calc Type III", "Pay/Rec III"); } Util.exitSucceed(); } int add_freight(Nomination nom, Transaction tran, int side, int model_seq, int seq, String party_name, String rate_name, String vct_name, String pay_rec_name) throws OException{ int ret, delivery_id; String str; delivery_id = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()); ret = tran.groupAdd(TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), side, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt()); if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()!=ret) return ret; // Set counter party str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, party_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_COUNTERPARTY.toInt(), side, "", str, seq); // Set Fee(Rate) str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, rate_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE.toInt(), side, "", str, seq); // Set volume calc type str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, vct_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // Set Pay/Rec str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, pay_rec_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // Toggle Volume filed ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "Actual", seq); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "BAV", seq); return ret; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { private static final double TOLERANCE = 0; public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; double qty, max_qty; int field = 0, trigger_start_date, trigger_end_date, tran_num; int seq_num2 = -1, seq_num3 = -1, seq_num4 = -1, seq_num5 = -1; String err_str; nom = Nomination.getNom(1); tran_num = 8312; tran = Transaction.retrieve(tran_num); qty = nom.getFieldDouble(field); trigger_start_date = nom.getFieldInt(field); trigger_end_date = nom.getFieldInt(field); max_qty = tran.getCommodityTotalDailyVolume(1, // all sides trigger_start_date, trigger_end_date, VOLUME_TYPE.VOLUME_TYPE_TRADING.toInt()); max_qty = max_qty + max_qty * TOLERANCE; tran.getCommodityTotalTriggeredVolume(0, trigger_start_date, trigger_end_date, TRIGGER_TYPE.TRIGGER_TYPE_BASIS.toInt(), 0, 0); if ((qty > 0) && (qty > max_qty)){ err_str = "Trigger Volume too large at trigger " + Str.intToStr(seq_num2) + " -- exceeds " + Str.doubleToStr(TOLERANCE * 100, 2) + "%% overtriggering tolerance\n"; TradeMaint.tmaintFlogError(err_str); OConsole.oprint("\n"); OConsole.oprint(err_str); } nom.destroy(); tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { private static final double TOLERANCE = 0; public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; double qty, max_qty; int field = 0, trigger_start_date, trigger_end_date, tran_num; int seq_num2 = -1, seq_num3 = -1, seq_num4 = -1, seq_num5 = -1; String err_str; nom = Nomination.getNom(1); tran_num = 8312; tran = Transaction.retrieve(tran_num); qty = nom.getFieldDouble(field, -1); trigger_start_date = nom.getFieldInt(field, -1); trigger_end_date = nom.getFieldInt(field, -1); max_qty = tran.getCommodityTotalDailyVolume(1, // all sides trigger_start_date, trigger_end_date, VOLUME_TYPE.VOLUME_TYPE_TRADING.toInt()); max_qty = max_qty + max_qty * TOLERANCE; tran.getCommodityTotalTriggeredVolume(0, trigger_start_date, trigger_end_date, TRIGGER_TYPE.TRIGGER_TYPE_BASIS.toInt(), 0, 0); if ((qty > 0) && (qty > max_qty)){ err_str = "Trigger Volume too large at trigger " + Str.intToStr(seq_num2) + " -- exceeds " + Str.doubleToStr(TOLERANCE * 100, 2) + "%% overtriggering tolerance\n"; TradeMaint.tmaintFlogError(err_str); OConsole.oprint("\n"); OConsole.oprint(err_str); } nom.destroy(); tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { private static final double TOLERANCE = 0; public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; double qty, max_qty; int field = 0, trigger_start_date, trigger_end_date, tran_num; int seq_num2 = -1, seq_num3 = -1, seq_num4 = -1, seq_num5 = -1; String err_str; nom = Nomination.getNom(1); tran_num = 8312; tran = Transaction.retrieve(tran_num); qty = nom.getFieldDouble(field, -1, ""); trigger_start_date = nom.getFieldInt(field, -1, ""); trigger_end_date = nom.getFieldInt(field, -1, ""); max_qty = tran.getCommodityTotalDailyVolume(1, // all sides trigger_start_date, trigger_end_date, VOLUME_TYPE.VOLUME_TYPE_TRADING.toInt()); max_qty = max_qty + max_qty * TOLERANCE; tran.getCommodityTotalTriggeredVolume(0, trigger_start_date, trigger_end_date, TRIGGER_TYPE.TRIGGER_TYPE_BASIS.toInt(), 0, 0); if ((qty > 0) && (qty > max_qty)){ err_str = "Trigger Volume too large at trigger " + Str.intToStr(seq_num2) + " -- exceeds " + Str.doubleToStr(TOLERANCE * 100, 2) + "%% overtriggering tolerance\n"; TradeMaint.tmaintFlogError(err_str); OConsole.oprint("\n"); OConsole.oprint(err_str); } nom.destroy(); tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { private static final double TOLERANCE = 0; public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; double qty, max_qty; int field = 0, trigger_start_date, trigger_end_date, tran_num; int seq_num2 = -1, seq_num3 = -1, seq_num4 = -1, seq_num5 = -1; String err_str; nom = Nomination.getNom(1); tran_num = 8312; tran = Transaction.retrieve(tran_num); qty = nom.getFieldDouble(field, -1, "", seq_num2); trigger_start_date = nom.getFieldInt(field, -1, "", seq_num2); trigger_end_date = nom.getFieldInt(field, -1, "", seq_num2); max_qty = tran.getCommodityTotalDailyVolume(1, // all sides trigger_start_date, trigger_end_date, VOLUME_TYPE.VOLUME_TYPE_TRADING.toInt()); max_qty = max_qty + max_qty * TOLERANCE; tran.getCommodityTotalTriggeredVolume(0, trigger_start_date, trigger_end_date, TRIGGER_TYPE.TRIGGER_TYPE_BASIS.toInt(), 0, 0); if ((qty > 0) && (qty > max_qty)){ err_str = "Trigger Volume too large at trigger " + Str.intToStr(seq_num2) + " -- exceeds " + Str.doubleToStr(TOLERANCE * 100, 2) + "%% overtriggering tolerance\n"; TradeMaint.tmaintFlogError(err_str); OConsole.oprint("\n"); OConsole.oprint(err_str); } nom.destroy(); tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { private static final double TOLERANCE = 0; public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; double qty, max_qty; int field = 0, trigger_start_date, trigger_end_date, tran_num; int seq_num2 = -1, seq_num3 = -1, seq_num4 = -1, seq_num5 = -1; String err_str; nom = Nomination.getNom(1); tran_num = 8312; tran = Transaction.retrieve(tran_num); qty = nom.getFieldDouble(field, -1, "", seq_num2, seq_num3); trigger_start_date = nom.getFieldInt(field, -1, "", seq_num2, seq_num3); trigger_end_date = nom.getFieldInt(field, -1, "", seq_num2, seq_num3); max_qty = tran.getCommodityTotalDailyVolume(1, // all sides trigger_start_date, trigger_end_date, VOLUME_TYPE.VOLUME_TYPE_TRADING.toInt()); max_qty = max_qty + max_qty * TOLERANCE; tran.getCommodityTotalTriggeredVolume(0, trigger_start_date, trigger_end_date, TRIGGER_TYPE.TRIGGER_TYPE_BASIS.toInt(), 0, 0); if ((qty > 0) && (qty > max_qty)){ err_str = "Trigger Volume too large at trigger " + Str.intToStr(seq_num2) + " -- exceeds " + Str.doubleToStr(TOLERANCE * 100, 2) + "%% overtriggering tolerance\n"; TradeMaint.tmaintFlogError(err_str); OConsole.oprint("\n"); OConsole.oprint(err_str); } nom.destroy(); tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { private static final double TOLERANCE = 0; public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; double qty, max_qty; int field = 0, trigger_start_date, trigger_end_date, tran_num; int seq_num2 = -1, seq_num3 = -1, seq_num4 = -1, seq_num5 = -1; String err_str; nom = Nomination.getNom(1); tran_num = 8312; tran = Transaction.retrieve(tran_num); qty = nom.getFieldDouble(field, -1, "", seq_num2, seq_num3, seq_num4); trigger_start_date = nom.getFieldInt(field, -1, "", seq_num2, seq_num3, seq_num4); trigger_end_date = nom.getFieldInt(field, -1, "", seq_num2, seq_num3, seq_num4); max_qty = tran.getCommodityTotalDailyVolume(1, // all sides trigger_start_date, trigger_end_date, VOLUME_TYPE.VOLUME_TYPE_TRADING.toInt()); max_qty = max_qty + max_qty * TOLERANCE; tran.getCommodityTotalTriggeredVolume(0, trigger_start_date, trigger_end_date, TRIGGER_TYPE.TRIGGER_TYPE_BASIS.toInt(), 0, 0); if ((qty > 0) && (qty > max_qty)){ err_str = "Trigger Volume too large at trigger " + Str.intToStr(seq_num2) + " -- exceeds " + Str.doubleToStr(TOLERANCE * 100, 2) + "%% overtriggering tolerance\n"; TradeMaint.tmaintFlogError(err_str); OConsole.oprint("\n"); OConsole.oprint(err_str); } nom.destroy(); tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { private static final double TOLERANCE = 0; public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; double qty, max_qty; int field = 0, trigger_start_date, trigger_end_date, tran_num; int seq_num2 = -1, seq_num3 = -1, seq_num4 = -1, seq_num5 = -1; String err_str; nom = Nomination.getNom(1); tran_num = 8312; tran = Transaction.retrieve(tran_num); qty = nom.getFieldDouble(field, -1, "", seq_num2, seq_num3, seq_num4, seq_num5); trigger_start_date = nom.getFieldInt(field, -1, "", seq_num2, seq_num3, seq_num4, seq_num5); trigger_end_date = nom.getFieldInt(field, -1, "", seq_num2, seq_num3, seq_num4, seq_num5); max_qty = tran.getCommodityTotalDailyVolume(1, // all sides trigger_start_date, trigger_end_date, VOLUME_TYPE.VOLUME_TYPE_TRADING.toInt()); max_qty = max_qty + max_qty * TOLERANCE; tran.getCommodityTotalTriggeredVolume(0, trigger_start_date, trigger_end_date, TRIGGER_TYPE.TRIGGER_TYPE_BASIS.toInt(), 0, 0); if ((qty > 0) && (qty > max_qty)){ err_str = "Trigger Volume too large at trigger " + Str.intToStr(seq_num2) + " -- exceeds " + Str.doubleToStr(TOLERANCE * 100, 2) + "%% overtriggering tolerance\n"; TradeMaint.tmaintFlogError(err_str); OConsole.oprint("\n"); OConsole.oprint(err_str); } nom.destroy(); tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, booking_table, purchase, sale, status_table, pathing_table; int k, retval, delivery_id, start_date, end_date, purchase_deal, purchase_tran, rec_loc, transport_deal, pool_loc, external_lentity; String detailed_status; Nomination nom; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); delivery_id = 19000; start_date = 37394; // May 20th 2002 end_date = 37394; // May 20th 2002 purchase_deal = 32301; purchase_tran = 32301; rec_loc = 41685; transport_deal = 32304; pool_loc = 40490; // Midcontinent Pool external_lentity = 20724; status_table = Table.tableNew(); OConsole.oprint("Begin Auto Nomination Creation Script\n"); //Initialize Nomination and Set Critical Nom Attributes //--------------------------------------------------------------------------- nom = Nomination.create(); // Start with the Page Controls nom.setField(NOMF_FIELD.NOMF_NOMINATION_PIPELINE_ID.toInt(), 0, "", "NGPL"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_INTERNAL_LEGAL_ENTITY.toInt(), 0, "", "BRG HOLDINGS LP_LE"); nom.setField(NOMF_FIELD.NOMF_GLOBAL_GAS_DAY.toInt(), 0, "", "12-Feb-2004"); // Select the transport contract nom.setField(NOMF_FIELD.NOMF_NOMINATION_SERVICE_PROVIDER_CONTRACT_ID.toInt(), 0, "","jr0423"); // Set other nomination attributes nom.setField(NOMF_FIELD.NOMF_NOMINATION_END_DATE.toInt(), 0, "", "12-Feb-2004"); // Create Initial Data for Purchase to Pool Nomination booking_table = NomCreate.createData(); NomCreate.addPurchaseRow(booking_table, purchase_deal, 1, rec_loc, purchase_tran, 102, 312.8, 8.312, 0); pathing_table = nom.getCurrentPath(BUY_SELL_ENUM.BUY.toInt(), rec_loc, external_lentity); for (int row = 2; row <=pathing_table.getNumRows(); row++){ pathing_table.delRow(row); } NomCreate.attachPathingTable(booking_table, pathing_table); // Process the Nomination retval = nom.processDescribe( booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_ADD_TO_OLD_PATH, status_table); detailed_status = status_table.getString( 2, 1); OConsole.oprint ("Status Message: " + retval + " " + detailed_status + "\n"); retval = nom.process( booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_APPROVED, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_ADJUST_CURRENT_PATH, status_table); detailed_status = status_table.getString( 2, 1); OConsole.oprint ("Status Message: " + retval + " " + detailed_status + "\n"); // Clean up the data created NomCreate.Destroy(booking_table); status_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, booking_table, purchase, sale, status_table, pathing_table; int k, retval, delivery_id, start_date, end_date, purchase_deal, purchase_tran, rec_loc, transport_deal, pool_loc, external_lentity; String detailed_status; Nomination nom; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); delivery_id = 19000; start_date = 37394; // May 20th 2002 end_date = 37394; // May 20th 2002 purchase_deal = 32301; purchase_tran = 32301; rec_loc = 41685; transport_deal = 32304; pool_loc = 40490; // Midcontinent Pool external_lentity = 20724; status_table = Table.tableNew(); OConsole.oprint("Begin Auto Nomination Creation Script\n"); //Initialize Nomination and Set Critical Nom Attributes //--------------------------------------------------------------------------- nom = Nomination.create(); // Start with the Page Controls nom.setField(NOMF_FIELD.NOMF_NOMINATION_PIPELINE_ID.toInt(), 0, "", "NGPL"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_INTERNAL_LEGAL_ENTITY.toInt(), 0, "", "BRG HOLDINGS LP_LE"); nom.setField(NOMF_FIELD.NOMF_GLOBAL_GAS_DAY.toInt(), 0, "", "12-Feb-2004"); // Select the transport contract nom.setField(NOMF_FIELD.NOMF_NOMINATION_SERVICE_PROVIDER_CONTRACT_ID.toInt(), 0, "","jr0423"); // Set other nomination attributes nom.setField(NOMF_FIELD.NOMF_NOMINATION_END_DATE.toInt(), 0, "", "12-Feb-2004"); // Create Initial Data for Purchase to Pool Nomination booking_table = NomCreate.createData(); NomCreate.addPurchaseRow(booking_table, purchase_deal, 1, rec_loc, purchase_tran, 102, 312.8, 8.312, 0); pathing_table = nom.getCurrentPathForDecrease(BUY_SELL_ENUM.BUY.toInt(), rec_loc, external_lentity, purchase_deal); for (int row = 2; row <=pathing_table.getNumRows(); row++){ pathing_table.delRow(row); } NomCreate.attachPathingTable(booking_table, pathing_table); // Process the Nomination retval = nom.processDescribe( booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_ADD_TO_OLD_PATH, status_table); detailed_status = status_table.getString( 2, 1); OConsole.oprint ("Status Message: " + retval + " " + detailed_status + "\n"); retval = nom.process( booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_APPROVED, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_ADJUST_CURRENT_PATH, status_table); detailed_status = status_table.getString( 2, 1); OConsole.oprint ("Status Message: " + retval + " " + detailed_status + "\n"); // Clean up the data created NomCreate.Destroy(booking_table); status_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, booking_table, purchase, sale, status_table, pathing_table; int k, retval, delivery_id, start_date, end_date, purchase_deal, purchase_tran, rec_loc, transport_deal, pool_loc, external_lentity; String detailed_status; Nomination nom; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); delivery_id = 19000; start_date = 37394; // May 20th 2002 end_date = 37394; // May 20th 2002 purchase_deal = 32301; purchase_tran = 32301; rec_loc = 41685; transport_deal = 32304; pool_loc = 40490; // Midcontinent Pool external_lentity = 20724; status_table = Table.tableNew(); OConsole.oprint("Begin Auto Nomination Creation Script\n"); //Initialize Nomination and Set Critical Nom Attributes //--------------------------------------------------------------------------- nom = Nomination.create(); // Start with the Page Controls nom.setField(NOMF_FIELD.NOMF_NOMINATION_PIPELINE_ID.toInt(), 0, "", "NGPL"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_INTERNAL_LEGAL_ENTITY.toInt(), 0, "", "BRG HOLDINGS LP_LE"); nom.setField(NOMF_FIELD.NOMF_GLOBAL_GAS_DAY.toInt(), 0, "", "12-Feb-2004"); // Select the transport contract nom.setField(NOMF_FIELD.NOMF_NOMINATION_SERVICE_PROVIDER_CONTRACT_ID.toInt(), 0, "","jr0423"); // Set other nomination attributes nom.setField(NOMF_FIELD.NOMF_NOMINATION_END_DATE.toInt(), 0, "", "12-Feb-2004"); // Create Initial Data for Purchase to Pool Nomination booking_table = NomCreate.createData(); NomCreate.addPurchaseRow(booking_table, purchase_deal, 1, rec_loc, purchase_tran, 102, 312.8, 8.312, 0); pathing_table = nom.getOldPath(BUY_SELL_ENUM.BUY.toInt(), rec_loc, external_lentity); for (int row = 2; row <= pathing_table.getNumRows(); row++){ pathing_table.delRow(row); } NomCreate.attachPathingTable(booking_table, pathing_table); // Process the Nomination retval = nom.processDescribe(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_NEW, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_ADD_TO_OLD_PATH, status_table); detailed_status = status_table.getString( 2, 1); OConsole.oprint("Status Message: " + retval + " " + detailed_status + "\n"); retval = nom.process(booking_table, DELIVERY_STATUS_ENUM.DELIVERY_STATUS_APPROVED, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_ADJUST_CURRENT_PATH, status_table); detailed_status = status_table.getString( 2, 1); OConsole.oprint("Status Message: " + retval + " " + detailed_status + "\n"); // Clean up the data created NomCreate.Destroy(booking_table); status_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom1, nom2; nom1 = Nomination.getNom(1); nom2 = Nomination.create(); nom1.copyToNom(nom2); nom2.addNom(); nom1.destroy(); nom2.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SaveNomInfoSampleScript implements IScript { public void execute(IContainerContext context) throws OException { // any valid delivery_id int delivery_id = 12345; Nomination nom = Nomination.retrieve(delivery_id); if( nom != null ) { // Note: Nomination info fields are custom fields defined via using // This example assumes the following nom.info fields are defined: // 1) "Nom Info 1" of type String, // 2) "Nom Info 2" of type Integer, // 3) "Nom Info 3" of type Date/Time. nom.setField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Nom Info 1", "ABCD"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Nom Info 2", "1234"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Nom Info 3", "01-Jan-2010"); // bypass_opservices = 0 (FALSE). Default value is 1 (TRUE) int retval = nom.saveNomInfo(); OConsole.oprint ("Process Retval: " + retval + "\n"); nom.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SaveNomInfoSampleScript implements IScript { public void execute(IContainerContext context) throws OException { // any valid delivery_id int delivery_id = 12345; Nomination nom = Nomination.retrieve(delivery_id); if( nom != null ) { // Note: Nomination info fields are custom fields defined via using // This example assumes the following nom.info fields are defined: // 1) "Nom Info 1" of type String, // 2) "Nom Info 2" of type Integer, // 3) "Nom Info 3" of type Date/Time. nom.setField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Nom Info 1", "ABCD"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Nom Info 2", "1234"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Nom Info 3", "01-Jan-2010"); // bypass_opservices = 0 (FALSE). Default value is 1 (TRUE) int retval = nom.saveNomInfo(0); OConsole.oprint ("Process Retval: " + retval + "\n"); nom.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table statusTable, nomTable; int size, retval; statusTable = Table.tableNew("Status"); int deliveryIds[] = {38481, 38482, 40008}; nomTable = getNomTable(deliveryIds); size = nomTable.getNumRows(); if (size > 0){ for (int i = 0; i < deliveryIds.length; i++){ int ind = i + 1; if (ind <= size ){ Nomination nomExisting = nomTable.getNom("nom_ptr", ind); retval = nomExisting.processPreserveDeliveryId(deliveryIds[i], com.olf.openjvs.enums.DELIVERY_STATUS_ENUM.DELIVERY_STATUS_VALIDATED, statusTable); } else { createNom().processPreserveDeliveryId(deliveryIds[i], com.olf.openjvs.enums.DELIVERY_STATUS_ENUM.DELIVERY_STATUS_VALIDATED, statusTable); } statusTable.viewTable(); } } statusTable.destroy(); if (Table.isTableValid(nomTable) == 1){ nomTable.destroy(); } } private Nomination createNom() throws OException { int side = 0; Nomination nom = Nomination.create(); nom.setField(NOMF_FIELD.NOMF_NOMINATION_PIPELINE_ID.toInt(), side, "", "pipeline_name pipeline_id 40001"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_SERVICE_PROVIDER_CONTRACT_ID.toInt(), side, "", "Bookout"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_RECEIPT_LOCATION_ID.toInt(), side, "", "location_name location_id 40015"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_LOCATION_ID.toInt(), side, "", "location_name location_id 40015"); nom.setField(NOMF_FIELD.NOMF_GLOBAL_GAS_DAY.toInt(), side, "", "18.04.2009 wSa"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_RECEIPT_QUANTITY.toInt(), side, "", "70"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_QUANTITY.toInt(), side, "", "70"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_START_DATE.toInt(), side, "", "18.04.2009 wSa"); nom.setField(NOMF_FIELD.NOMF_NOMINATION_END_DATE.toInt(), side, "", "18.04.2009 wSa"); //nom.setField(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt(), side, "", "40000"); // update volume calc type in the first freight nom.setField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), side, "Volume Calc Type I", "15"); // update pay/rec in the first freight nom.setField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), side, "Pay/Rec I", "11"); return nom; } private Table getNomTable(int[] deliveryIds) throws OException { Table delivery_id_table = Table.tableNew("delivery_ids"); delivery_id_table.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); for (int i = 0; i < deliveryIds.length;++i){ int row = delivery_id_table.addRow(); delivery_id_table.setInt(1, row, deliveryIds[i]); } int query_id = Query.tableQueryInsert(delivery_id_table, 1); delivery_id_table.destroy(); Table nom_table = Nomination.retrieveByQid(query_id); return nom_table; } }
```

```java
public void execute(IContainerContext context) throws OException { Table statusTable = Table.tableNew("Status"); try { Nomination nom = Nomination.retrieve(21016); nom.persist(statusTable); statusTable.viewTable(); } catch(OException e) { OConsole.oprint("Error: Can not persist the nomination.\n"); throw e; } finally { statusTable.destroy(); } }
```

```java
public void execute(IContainerContext context) throws OException { Table statusTable = Table.tableNew("Status"); try { Nomination nom = Nomination.retrieve(21017); nom.unpersist(statusTable); statusTable.viewTable(); } catch (OException e) { OConsole.oprint("Error: Can not unpersist the nomination.\n"); throw e; } finally { statusTable.destroy(); } }
```

```java
package com.olf.Test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SplitNomMoveDateTest implements IScript { public void execute(IContainerContext context) throws OException { Nomination oldNom, newNom; int queryID, delivID, retval; Table statusTable, nomTable; statusTable = Table.tableNew(); nomTable = Table.tableNew(); nomTable.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); nomTable.addCol("nom_ptr", COL_TYPE_ENUM.COL_TRAN); nomTable.addCol("ownership", COL_TYPE_ENUM.COL_INT); nomTable.addNumRows(2); oldNom = Nomination.retrieve(21156); // current quantity & split quantity must add up to total quantity of original nom newNom = oldNom.splitNomWithOffset("AutoNom", 20003, 5, 35, 10); //set both new nom and old nom to nomTable to be processed nomTable.setInt(1, 1, 21156); nomTable.setNom(2, 1, oldNom); nomTable.setInt(3, 1, 0); nomTable.setInt(1, 2, 0); nomTable.setNom(2, 2, newNom); nomTable.setInt(3, 2, 0); retval = Nomination.processBatch(nomTable, statusTable, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_BATCH_UPDATE); statusTable.viewTable(); statusTable.destroy(); nomTable.destroy(); newNom.destroy(); oldNom.destroy(); } }
```

```java
package com.olf.Test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SplitNomMoveDateTest implements IScript { public void execute(IContainerContext context) throws OException { Nomination oldNom, newNom; int queryID, delivID, retval; Table statusTable, nomTable; statusTable = Table.tableNew(); nomTable = Table.tableNew(); nomTable.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); nomTable.addCol("nom_ptr", COL_TYPE_ENUM.COL_TRAN); nomTable.addCol("ownership", COL_TYPE_ENUM.COL_INT); nomTable.addNumRows(2); oldNom = Nomination.retrieve(21156); // current quantity & split quantity must add up to total quantity of original nom newNom = oldNom.splitNomWithOffset("AutoNom", 20003, OCalendar.today(), 35, 10); //set both new nom and old nom to nomTable to be processed nomTable.setInt(1, 1, 21156); nomTable.setNom(2, 1, oldNom); nomTable.setInt(3, 1, 0); nomTable.setInt(1, 2, 0); nomTable.setNom(2, 2, newNom); nomTable.setInt(3, 2, 0); retval = Nomination.processBatch(nomTable, statusTable, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_BATCH_UPDATE); statusTable.viewTable(); statusTable.destroy(); nomTable.destroy(); newNom.destroy(); oldNom.destroy(); } }
```

```java
import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.Nomination; import com.olf.openjvs.OException; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int deliveryIds[] = {20988,20990}; Table nomTable = getNomTable(deliveryIds); Table statusTable = Table.tableNew(); for(int i = 1; i <= nomTable.getNumRows(); i++) { Nomination nom = nomTable.getNom("nom_ptr", i); nom.recalculateTotalPLA(); } Nomination.processBatch(nomTable, statusTable, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_BATCH_UPDATE); statusTable.destroy(); nomTable.destroy(); } private Table getNomTable(int[] deliveryIds) throws OException { Table delivery_id_table = Table.tableNew("delivery_ids"); delivery_id_table.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); for (int i = 0; i < deliveryIds.length; ++i) { int row = delivery_id_table.addRow(); delivery_id_table.setInt(1, row, deliveryIds[i]); } int query_id = Query.tableQueryInsert(delivery_id_table, 1); delivery_id_table.destroy(); Table nom_table = Nomination.retrieveByQid(query_id); return nom_table; } }
```

```java
public class SplitNonBPSNomTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Nomination Nom ; Table qtyTable, statusTable, delivery_ids; int retval; statusTable = Table.tableNew(); delivery_ids = Table.tableNew(); qtyTable = Table.tableNew(); qtyTable.addCol("split_nom_qty", COL_TYPE_ENUM.COL_DOUBLE); qtyTable.addNumRows(2); // set quantities for new noms qtyTable.setDouble(1, 1, 220); qtyTable.setDouble(1, 2, 240); Nom = Nomination.retrieve(21875); // delivery_ids table will store newly created delivery ids. retval = Nom.splitNonBPSNom(19000.000, qtyTable,statusTable,delivery_ids); statusTable.viewTable(); delivery_ids.viewTable(); qtyTable.destroy(); statusTable.destroy(); delivery_ids.destroy(); Nom.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; if (nom.isFieldMenu(field, 0) == 1) OConsole.print("\nField " + field.toString() + " is a menu type."); else OConsole.print("\nField " + field.toString() + " is not a menu type."); nom.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; if (nom.isFieldMenu(field, 0, 0) == 1) OConsole.print("\nField " + field.toString() + " is a menu type."); else OConsole.print("\nField " + field.toString() + " is not a menu type."); nom.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; if (nom.isFieldMenu(field, 0, 0, "") == 1) OConsole.print("\nField " + field.toString() + " is a menu type."); else OConsole.print("\nField " + field.toString() + " is not a menu type."); nom.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; if (nom.isFieldMenu(field, 0, 0, "", -1) == 1) OConsole.print("\nField " + field.toString() + " is a menu type."); else OConsole.print("\nField " + field.toString() + " is not a menu type."); nom.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; if (nom.isFieldMenu(field, 0, 0, "", -1, -1) == 1) OConsole.print("\nField " + field.toString() + " is a menu type."); else OConsole.print("\nField " + field.toString() + " is not a menu type."); nom.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; if (nom.isFieldMenu(field, 0, 0, "", -1, -1, -1) == 1) OConsole.print("\nField " + field.toString() + " is a menu type."); else OConsole.print("\nField " + field.toString() + " is not a menu type."); nom.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; if (nom.isFieldMenu(field, 0, 0, "", -1, -1, -1, -1) == 1) OConsole.print("\nField " + field.toString() + " is a menu type."); else OConsole.print("\nField " + field.toString() + " is not a menu type."); nom.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_PRIMARY_RECEIPT_DEAL_DEAL_NUM; if (nom.isFieldNotAppl(field) == 1) OConsole.print("\nField " + field.toString() + " is not applicable."); else OConsole.print("\nField " + field.toString() + " is applicable."); nom.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_PRIMARY_RECEIPT_DEAL_DEAL_NUM; if (nom.isFieldNotAppl(field, 0) == 1) OConsole.print("\nField " + field.toString() + " is not applicable."); else OConsole.print("\nField " + field.toString() + " is applicable."); nom.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_PRIMARY_RECEIPT_DEAL_DEAL_NUM; if (nom.isFieldNotAppl(field, 0, "") == 1) OConsole.print("\nField " + field.toString() + " is not applicable."); else OConsole.print("\nField " + field.toString() + " is applicable."); nom.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_PRIMARY_RECEIPT_DEAL_DEAL_NUM; if (nom.isFieldNotAppl(field, 0, "", -1) == 1) OConsole.print("\nField " + field.toString() + " is not applicable."); else OConsole.print("\nField " + field.toString() + " is applicable."); nom.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_PRIMARY_RECEIPT_DEAL_DEAL_NUM; if (nom.isFieldNotAppl(field, 0, "", -1, -1) == 1) OConsole.print("\nField " + field.toString() + " is not applicable."); else OConsole.print("\nField " + field.toString() + " is applicable."); nom.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_PRIMARY_RECEIPT_DEAL_DEAL_NUM; if (nom.isFieldNotAppl(field, 0, "", -1, -1, -1) == 1) OConsole.print("\nField " + field.toString() + " is not applicable."); else OConsole.print("\nField " + field.toString() + " is applicable."); nom.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_PRIMARY_RECEIPT_DEAL_DEAL_NUM; if (nom.isFieldNotAppl(field, 0, "", -1, -1, -1, -1) == 1) OConsole.print("\nField " + field.toString() + " is not applicable."); else OConsole.print("\nField " + field.toString() + " is applicable."); nom.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID; if (nom.isFieldReadOnly(field) == 1) OConsole.print("\nField " + field.toString() + " is read only."); else OConsole.print("\nField " + field.toString() + " is not read only."); nom.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID; if (nom.isFieldReadOnly(field, 0) == 1) OConsole.print("\nField " + field.toString() + " is read only."); else OConsole.print("\nField " + field.toString() + " is not read only."); nom.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID; if (nom.isFieldReadOnly(field, 0, "") == 1) OConsole.print("\nField " + field.toString() + " is read only."); else OConsole.print("\nField " + field.toString() + " is not read only."); nom.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID; if (nom.isFieldReadOnly(field, 0, "", -1) == 1) OConsole.print("\nField " + field.toString() + " is read only."); else OConsole.print("\nField " + field.toString() + " is not read only."); nom.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID; if (nom.isFieldReadOnly(field, 0, "", -1, -1) == 1) OConsole.print("\nField " + field.toString() + " is read only."); else OConsole.print("\nField " + field.toString() + " is not read only."); nom.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID; if (nom.isFieldReadOnly(field, 0, "", -1, -1, -1) == 1) OConsole.print("\nField " + field.toString() + " is read only."); else OConsole.print("\nField " + field.toString() + " is not read only."); nom.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID; if (nom.isFieldReadOnly(field, 0, "", -1, -1, -1, -1) == 1) OConsole.print("\nField " + field.toString() + " is read only."); else OConsole.print("\nField " + field.toString() + " is not read only."); nom.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; Table nomStatus = null; nomStatus = nom.getValidationList(field); nomStatus.viewTable(); nom.destroy(); nomStatus.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; Table nomStatus = null; nomStatus = nom.getValidationList(field, 0); nomStatus.viewTable(); nom.destroy(); nomStatus.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; Table nomStatus = null; nomStatus = nom.getValidationList(field, 0, ""); nomStatus.viewTable(); nom.destroy(); nomStatus.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; Table nomStatus = null; nomStatus = nom.getValidationList(field, 0, "", -1); nomStatus.viewTable(); nom.destroy(); nomStatus.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; Table nomStatus = null; nomStatus = nom.getValidationList(field, 0, "", -1, -1); nomStatus.viewTable(); nom.destroy(); nomStatus.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; Table nomStatus = null; nomStatus = nom.getValidationList(field, 0, "", -1, -1, -1); nomStatus.viewTable(); nom.destroy(); nomStatus.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomCheck implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom = Nomination.retrieve(27601); NOMF_FIELD field = NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS; Table nomStatus = null; nomStatus = nom.getValidationList(field, 0, "", -1, -1, -1, -1); nomStatus.viewTable(); nom.destroy(); nomStatus.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomGetNumDeals implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; int deliveryId = 335556; nom = Nomination.retrieve(deliveryId); int numRecDeals = nom.getNumDeals(0); int numDelDeals = nom.getNumDeals(1); OConsole.oprint ("For delivery_id: " + deliveryId + ":\n"); OConsole.oprint ("The number of receipt deals is : " + numRecDeals + "\n"); OConsole.oprint ("The number of delivery deals is : " + numDelDeals + "\n"); nom.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table nom_tbl, nom_rates; int qid, num_rows; nom_tbl = Table.tableNew(); // your table of delivery_id's. nom_tbl.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); nom_tbl.addNumRows(2); nom_tbl.setInt(1, 1, 3128); nom_tbl.setInt(1, 2, 8312); qid = Query.tableQueryInsert(nom_tbl, "delivery_id"); nom_tbl = Nomination.retrieveByQid(qid); num_rows = nom_tbl.getNumRows(); for (int k = 1; k <= num_rows; k++){ // Retrieve the nomination pointer int delivery_id = nom_tbl.getInt("delivery_id", k); nom = nom_tbl.getNom("nom_ptr", k); // Call function to return the Nomination Rates nom_rates = nom.getRates(); // Done with nom_rates table. nom_rates.destroy(); } Query.clear(qid); nom_tbl.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table nom_tbl, nom_rates; int qid, num_rows; nom_tbl = Table.tableNew(); // your table of delivery_id's. nom_tbl.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); nom_tbl.addNumRows(2); nom_tbl.setInt(1, 1, 3128); nom_tbl.setInt(1, 2, 8312); qid = Query.tableQueryInsert(nom_tbl, "delivery_id"); nom_tbl = Nomination.retrieveByQid(qid, 1); num_rows = nom_tbl.getNumRows(); for (int k = 1; k <= num_rows; k++){ // Retrieve the nomination pointer int delivery_id = nom_tbl.getInt("delivery_id", k); nom = nom_tbl.getNom("nom_ptr", k); // Call function to return the Nomination Rates nom_rates = nom.getRates(); // Done with nom_rates table. nom_rates.destroy(); } Query.clear(qid); nom_tbl.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Nomination nom; int num_deals, date, side; String quantity_string; double quantity; nom = Nomination.retrieve(1); num_deals = Nomination.getNumTrans(); for (int deal_index = 1; deal_index <= num_deals; deal_index++){ tran = Nomination.getTran(deal_index); quantity = 100.0; quantity_string = Str.doubleToStr(quantity); date = nom.getFieldInt(TRANF_FIELD.TRANF_START_DATE.toInt()); side = 1; tran.setField(TRANF_FIELD.TRANF_COMM_DAILY_VOLUME.toInt(), side, "", quantity_string, VOLUME_TYPE.VOLUME_TYPE_UNSCHEDULED.toInt(), date); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int num_deals, date, side; String quantity_string; double quantity; nom = Nomination.getNom(1); num_deals = Nomination.getNumTrans(); for (int deal_index = 1; deal_index <= num_deals; deal_index++){ tran = Nomination.getTran(deal_index); quantity = 100.0; quantity_string = Str.doubleToStr(quantity); date = nom.getFieldInt(TRANF_FIELD.TRANF_START_DATE.toInt()); side = 1; tran.setField(TRANF_FIELD.TRANF_COMM_DAILY_VOLUME.toInt(), side, "", quantity_string, VOLUME_TYPE.VOLUME_TYPE_UNSCHEDULED.toInt(), date); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_noms, pipeline, idx_group; Nomination nom; num_noms = Nomination.getNumNoms(); if (num_noms < 1){ Util.exitSucceed(); } nom = Nomination.getNom(1); pipeline = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_PIPELINE_ID.toInt()); idx_group = Pipeline.getIndexGroup(pipeline); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int deliveryIds[] = {20988,20990}; Table nomTable = getNomTable(deliveryIds); Table statusTable = Table.tableNew("Status"); String s = "to Estimated"; for (int row = 1; row <= nomTable.getNumRows(); ++row){ Nomination nom = nomTable.getNom( "nom_ptr", row); int retval = nom.setField(NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS.toInt(), 0, "", s); if (retval == 0){ throw new OException("nom.setField failed!"); } } Nomination.processBatch(nomTable, statusTable, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_BATCH_UPDATE); statusTable.viewTable(); statusTable.destroy(); nomTable.destroy(); } private Table getNomTable(int[] deliveryIds) throws OException { Table delivery_id_table = Table.tableNew("delivery_ids"); delivery_id_table.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); for (int i = 0; i < deliveryIds.length; ++i){ int row = delivery_id_table.addRow(); delivery_id_table.setInt(1, row, deliveryIds[i]); } int query_id = Query.tableQueryInsert(delivery_id_table, 1); delivery_id_table.destroy(); Table nom_table = Nomination.retrieveByQid(query_id); return nom_table; } }
```

```java
package com.olf.Test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CopyNomGroupTest implements IScript { public void execute(IContainerContext context) throws OException { String sql = "select * from nom_group where active_flag = 1 AND nom_group_cycle_id > 0"; Table nomGroups = Table.tableNew(); try { DBaseTable.execISql(nomGroups, sql); } catch(OException e) { OConsole.oprint("SQL execution has failed. "+ e.getMessage()+ "\n SQL executed: "+ sql); Util.exitFail();//fatal error, exit right here } if(nomGroups.getNumRows() > 0) { Table statusTable = Table.tableNew(); Table nomTable = Util.NULL_TABLE; int nomGroupID = nomGroups.getInt("nom_group_id", 1); int cycleID = nomGroups.getInt("nom_group_cycle_id", 1); try { nomTable = Nomination.copyNomsInNomGroupWithMoveDate(nomGroupID, "NewNomGroupName"+DBUserTable.getUniqueId(), cycleID, -1); //-1 for no movement date int numRows = nomTable.getNumRows(); OConsole.oprint(numRows+" noms will be copied"); Nomination.processBatch(nomTable, statusTable, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_BATCH_UPDATE); } catch(OException e) { OConsole.oprint("Copy nom group has failed. "+ e.getMessage()); if(Table.isTableValid(statusTable) == 1 && statusTable.getNumRows() > 0) { statusTable.viewTable(); } } nomTable.destroy(); statusTable.destroy(); } else { OConsole.oprint("No eligible nom group found"); } nomGroups.destroy(); } }
```

```java
package com.olf.Test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CopyNomGroupTest implements IScript { public void execute(IContainerContext context) throws OException { String sql = "select * from nom_group where active_flag = 1 AND nom_group_cycle_id > 0"; Table nomGroups = Table.tableNew(); try { DBaseTable.execISql(nomGroups, sql); } catch(OException e) { OConsole.oprint("SQL execution has failed. "+ e.getMessage()+ "\n SQL executed: "+ sql); Util.exitFail();//fatal error, exit right here } if(nomGroups.getNumRows() > 0) { Table statusTable = Table.tableNew(); Table nomTable = Util.NULL_TABLE; int nomGroupID = nomGroups.getInt("nom_group_id", 1); int cycleID = nomGroups.getInt("nom_group_cycle_id", 1); try { nomTable = Nomination.copyNomsInNomGroupWithOffset(nomGroupID, "NewNomGroupName"+DBUserTable.getUniqueId(), cycleID, -1); //-1 for no offset int numRows = nomTable.getNumRows(); OConsole.oprint(numRows+" noms will be copied"); Nomination.processBatch(nomTable, statusTable, NOM_PROCESS_ACTION_ENUM.NOM_PROCESS_ACTION_BATCH_UPDATE); } catch(OException e) { OConsole.oprint("Copy nom group has failed. "+ e.getMessage()); if(Table.isTableValid(statusTable) == 1 && statusTable.getNumRows() > 0) { statusTable.viewTable(); } } nomTable.destroy(); statusTable.destroy(); } else { OConsole.oprint("No eligible nom group found"); } nomGroups.destroy(); } }
```

```java
Should not be called directly
```

## Provenance

Embedded pages: `Nomination.html`, `Nomination_1.html`
