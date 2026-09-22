# RefBase

**Package:** `com.olf.openjvs.fnd`  
**Kind:** class  
**Declaration:** `public class RefBase extends java.lang.Object`

This class provides functionality for dealing with reference data such as parties, portfolios and personnel.

## Constructors

### `RefBase`

```java
public RefBase()
```

No description documented.

## Methods

### `amITpm`

```java
public static int amITpm() throws OException
```

Indicates if a TPM Workflow is in progress. Returning a 1 if it is or 0 otherwise. Prerequisites: TPM Service must be running. Security: Requires security priv 54005 GUI Function: Services Manager / Business Process Management / Running / Advance MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** Returns 1 if running in the context of a TPM workflow; 0 otherwise.

**Throws**
- OException

**AvsFunction:** REF_AmITpm

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); if(RefBase.amITpm() != 0){ OConsole.oprint("I am in TPM"); } } }

### `importPartyTable`

```java
public static Table importPartyTable( Table table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -

**Throws**
- OException

**AvsFunction:** REF_ImportPartyTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew("Party Argt"); //Keys table.addCol("party_name", COL_TYPE_ENUM.COL_STRING); table.addCol("group_name", COL_TYPE_ENUM.COL_STRING); table.addCol("int_ext", COL_TYPE_ENUM.COL_INT); table.addCol("party_class", COL_TYPE_ENUM.COL_INT); table.addCol("party_id", COL_TYPE_ENUM.COL_INT); table.addCol("party_status", COL_TYPE_ENUM.COL_INT); table.addCol("addr1",COL_TYPE_ENUM.COL_STRING); table.addCol("addr2", COL_TYPE_ENUM.COL_STRING); table.addCol("city", COL_TYPE_ENUM.COL_STRING); table.addCol("state_id", COL_TYPE_ENUM.COL_INT); table.addCol("country", COL_TYPE_ENUM.COL_INT); table.addCol("mail_code", COL_TYPE_ENUM.COL_STRING); table.addCol("phone",COL_TYPE_ENUM.COL_STRING); table.addCol("fax",COL_TYPE_ENUM.COL_STRING); table.addCol("int_ref1", COL_TYPE_ENUM.COL_STRING); table.addCol("int_ref2", COL_TYPE_ENUM.COL_STRING); table.addCol("int_ref3", COL_TYPE_ENUM.COL_STRING); table.addCol("group_id", COL_TYPE_ENUM.COL_INT); // loading data table.addRow(); //Keys table.setString(1, 1, "OLF_FX"); table.setString(2, 1, "OLF CORP."); table.setInt(3, 1, 0); //Internal table.setInt(4, 1, 1); //Business Unit table.setInt(5, 1, 20033); table.setInt(6, 1, 3); table.setString(7, 1, "party addr in Illinois 1"); table.setString(8, 1, "party addr in Illinois 2"); table.setString(9, 1, "party city"); table.setInt(10, 1, 20002); table.setInt(11, 1, 2); table.setString(12, 1, "60010"); table.setString(13, 1, "847-234-5678"); table.setString(14, 1, "847-234-1234"); table.setString(15, 1, "Fixed Income Division"); table.setString(16,1, "Team A"); table.setString(17,1, "Fixed Income Internal Reference"); table.setInt(18, 1, 20036); // running the script RefBase.importPartyTable(table); table.viewTable(); table.destroy(); } } // Example for new table format: import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Example to import new parties and new party groups Table intable, table, party_func, error_table; int retval; intable = Table.tableNew("New Parties"); intable.addCol("party_name", COL_TYPE_ENUM.COL_STRING); intable.addCol("party_class", COL_TYPE_ENUM.COL_INT); intable.addNumRows(2); intable.setInt("party_class", 1, 0); //new legal entity intable.setInt("party_class", 2, 1); //new business unit table = Table.tableNew("Party table used later for import"); retval = RefBase.exportParties(intable, table); // this will create table with certain structure for you to import later if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nREF_ExportParties() has failed !")); } table.setString("short_name", 1, "PG ON JUNE01 - LE"); table.setString("short_name", 2, "PG ON JUNE01 - BU"); table.setInt("int_ext", 1, 1); // 1 = external table.setInt("int_ext", 2, 1); table.setString("group_name", 1, "PG ON JUNE01"); table.setString("group_name", 2, "PG ON JUNE01"); table.setString("def_bunit_name", 1, "PG ON JUNE01 - BU"); //link the LE to BU table.setInt("def_bunit_flag", 1, 1); table.setString("def_legal_name", 2, "PG ON JUNE01 - LE"); //link the BU to LE table.setInt("def_legal_flag", 2, 1); party_func = table.getTable("party_function", 2); party_func.addRow(); party_func.setInt("function_type", 1, 1); error_table = RefBase.importPartyTable(table, 1); // complete_flag = 1 and it is unused error_table.destroy(); } }

### `importPartyTable`

```java
public static Table importPartyTable( Table table, int complete_flag) throws OException
```

Accepts a table containing the details for a party or parties and saves the party data to the database party table. The format of the file can be retrieved by executing the export functions. Security: 1220 - Authorize Pending Organization; 2390 - Create New Pending Organization; 2391 - Same User Authorize Pending Org; 2392 - Amend Existing Organization; 2393 - Authorize Amendment Pending Org; 2394 - Same User Auth Amend Pending Org; 2395 - Un-authorize Organization; 2396 - Reactivate Organization; 2397 - Cancel Organization Amendment; 2398 - Amend Inactive Organization; MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to a table in memory. Each row has the details relating to a party to be imported. To create new party, the table must have the following columns: party_name (COL_TYPE_ENUM.COL_STRING), group_name (COL_TYPE_ENUM.COL_STRING), int_ext(COL_TYPE_ENUM.COL_INT), and party_class (COL_TYPE_ENUM.COL_INT). To update existing party, the table must have the column party_name, the column to be updated and sometimes party_id col is needed if the party has amendment version in the system. complete_flag (not used in V81r1 and above) - pre-initialized to FALSE Set to FALSE - pre-initialized state Set to TRUE - import the extra party information Table table { party_id COL_TYPE_ENUM.COL_INT // COL =1 int_ext COL_TYPE_ENUM.COL_INT // COL =2 party_class COL_TYPE_ENUM.COL_INT // COL =3 party_status COL_TYPE_ENUM.COL_INT // COL =4 short_name COL_TYPE_ENUM.COL_STRING // COL =5 long_name COL_TYPE_ENUM.COL_STRING // COL =6 inputter_id COL_TYPE_ENUM.COL_INT // COL =7 not required authoriser_id COL_TYPE_ENUM.COL_INT // COL =8 not required last_update COL_TYPE_ENUM.COL_DATE_TIME // COL =9 not required party_version COL_TYPE_ENUM.COL_INT // COL =10 not required default_portfolio_id COL_TYPE_ENUM.COL_INT // COL =11 agency_activities COL_TYPE_ENUM.COL_INT // COL =12 linked_party_id COL_TYPE_ENUM.COL_INT // COL =13 parent_id COL_TYPE_ENUM.COL_INT // COL =14 parent_name COL_TYPE_ENUM.COL_STRING // COL =15 not required group_id COL_TYPE_ENUM.COL_INT // COL =16 group_name COL_TYPE_ENUM.COL_STRING // COL =17 not required legal_entity COL_TYPE_ENUM.COL_TABLE // COL =18 required by LE only business_unit COL_TYPE_ENUM.COL_TABLE // COL =19 required by BU only party_address COL_TYPE_ENUM.COL_TABLE // COL =20 party_delivery_code COL_TYPE_ENUM.COL_TABLE // COL =21 party_info COL_TYPE_ENUM.COL_TABLE // COL =22 party_credit_rating COL_TYPE_ENUM.COL_TABLE // COL =23 applied by LE only party_credit_event COL_TYPE_ENUM.COL_TABLE // COL =24 applied by LE only party_function COL_TYPE_ENUM.COL_TABLE // COL =25 applied by BU only party_broker_info COL_TYPE_ENUM.COL_TABLE // COL =26 applied by BU only } // The following are nine sub-tables: Table legal_entity { cntry_business COL_TYPE_ENUM.COL_INT cntry_incorp COL_TYPE_ENUM.COL_INT capital_adequacy COL_TYPE_ENUM.COL_INT quarterly_class COL_TYPE_ENUM.COL_INT internal_class COL_TYPE_ENUM.COL_INT sic_code COL_TYPE_ENUM.COL_INT cis_code COL_TYPE_ENUM.COL_STRING party_rating COL_TYPE_ENUM.COL_INT addr1 COL_TYPE_ENUM.COL_STRING addr2 COL_TYPE_ENUM.COL_STRING city COL_TYPE_ENUM.COL_STRING state_id COL_TYPE_ENUM.COL_INT country COL_TYPE_ENUM.COL_INT mail_code COL_TYPE_ENUM.COL_STRING phone COL_TYPE_ENUM.COL_STRING fax COL_TYPE_ENUM.COL_STRING description COL_TYPE_ENUM.COL_STRING int_ref1 COL_TYPE_ENUM.COL_STRING int_ref2 COL_TYPE_ENUM.COL_STRING int_ref3 COL_TYPE_ENUM.COL_STRING settle_netting_flag COL_TYPE_ENUM.COL_INT closeout_netting_flag COL_TYPE_ENUM.COL_INT credit_enhancement_flag COL_TYPE_ENUM.COL_INT risk_interval COL_TYPE_ENUM.COL_STRING credit_contact_id COL_TYPE_ENUM.COL_INT party_version COL_TYPE_ENUM.COL_INT duns COL_TYPE_ENUM.COL_STRING doc_required_flag COL_TYPE_ENUM.COL_INT red_code COL_TYPE_ENUM.COL_STRING } Table business_unit { addr1 COL_TYPE_ENUM.COL_STRING addr2 COL_TYPE_ENUM.COL_STRING city COL_TYPE_ENUM.COL_STRING state_id COL_TYPE_ENUM.COL_INT country COL_TYPE_ENUM.COL_INT mail_code COL_TYPE_ENUM.COL_STRING phone COL_TYPE_ENUM.COL_STRING fax COL_TYPE_ENUM.COL_STRING description COL_TYPE_ENUM.COL_STRING int_ref1 COL_TYPE_ENUM.COL_STRING int_ref2 COL_TYPE_ENUM.COL_STRING int_ref3 COL_TYPE_ENUM.COL_STRING party_version COL_TYPE_ENUM.COL_INT bic_code COL_TYPE_ENUM.COL_STRING holiday_id COL_TYPE_ENUM.COL_INT } Table party_address { default_flag COL_TYPE_ENUM.COL_INT party_address_id COL_TYPE_ENUM.COL_INT address_type COL_TYPE_ENUM.COL_INT addr1 COL_TYPE_ENUM.COL_STRING addr2 COL_TYPE_ENUM.COL_STRING city COL_TYPE_ENUM.COL_STRING state_id COL_TYPE_ENUM.COL_INT country COL_TYPE_ENUM.COL_INT mail_code COL_TYPE_ENUM.COL_STRING phone COL_TYPE_ENUM.COL_STRING fax COL_TYPE_ENUM.COL_STRING description COL_TYPE_ENUM.COL_STRING contact_id COL_TYPE_ENUM.COL_INT effective_date COL_TYPE_ENUM.COL_DATE_TIME party_address_id COL_TYPE_ENUM.COL_INT } Table party_delivery_code { delivery_type COL_TYPE_ENUM.COL_INT code COL_TYPE_ENUM.COL_STRING additional_code COL_TYPE_ENUM.COL_STRING } Table party_info { type_id COL_TYPE_ENUM.COL_INT value COL_TYPE_ENUM.COL_STRING xml_value COL_TYPE_ENUM.COL_CLOB } Table party_credit_rating { credit_source_id int rating_id int, } Table party_credit_event { credit_event_id COL_TYPE_ENUM.COL_INT credit_event_date COL_TYPE_ENUM.COL_DATE_TIME credit_event_type_id COL_TYPE_ENUM.COL_INT ref_ins_num COL_TYPE_ENUM.COL_INT credit_event_notes COL_TYPE_ENUM.COL_STRING credit_notice_date COL_TYPE_ENUM.COL_DATE_TIME } Table party_function { function_type COL_TYPE_ENUM.COL_INT } Table party_broker_info { party_broker_info_id COL_TYPE_ENUM.COL_INT prov_type COL_TYPE_ENUM.COL_INT exchange_party_id COL_TYPE_ENUM.COL_INT ins_type COL_TYPE_ENUM.COL_INT rate COL_TYPE_ENUM.COL_DOUBLE prov_unit COL_TYPE_ENUM.COL_INT currency COL_TYPE_ENUM.COL_INT pay_freq COL_TYPE_ENUM.COL_INT rate_default COL_TYPE_ENUM.COL_INT description COL_TYPE_ENUM.COL_STRING min_fee COL_TYPE_ENUM.COL_DOUBLE max_fee COL_TYPE_ENUM.COL_DOUBLE idx_group COL_TYPE_ENUM.COL_INT idx_subgroup COL_TYPE_ENUM.COL_INT applies_to COL_TYPE_ENUM.COL_INT fee_start_date COL_TYPE_ENUM.COL_DATE_TIME fee_end_date COL_TYPE_ENUM.COL_DATE_TIME }
- complete_flag -

**Returns:** On success NULL, on failure, an error table containing a message that describes the cause of the failure. The error table has the format: tran_num (COL_TYPE_ENUM.COL_INT), error_msg (COL_TYPE_ENUM.COL_STRING).

**Throws**
- OException

**AvsFunction:** REF_ImportPartyTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew("Party Argt"); //Keys table.addCol("party_name", COL_TYPE_ENUM.COL_STRING); table.addCol("group_name", COL_TYPE_ENUM.COL_STRING); table.addCol("int_ext", COL_TYPE_ENUM.COL_INT); table.addCol("party_class", COL_TYPE_ENUM.COL_INT); table.addCol("party_id", COL_TYPE_ENUM.COL_INT); table.addCol("party_status", COL_TYPE_ENUM.COL_INT); table.addCol("addr1",COL_TYPE_ENUM.COL_STRING); table.addCol("addr2", COL_TYPE_ENUM.COL_STRING); table.addCol("city", COL_TYPE_ENUM.COL_STRING); table.addCol("state_id", COL_TYPE_ENUM.COL_INT); table.addCol("country", COL_TYPE_ENUM.COL_INT); table.addCol("mail_code", COL_TYPE_ENUM.COL_STRING); table.addCol("phone",COL_TYPE_ENUM.COL_STRING); table.addCol("fax",COL_TYPE_ENUM.COL_STRING); table.addCol("int_ref1", COL_TYPE_ENUM.COL_STRING); table.addCol("int_ref2", COL_TYPE_ENUM.COL_STRING); table.addCol("int_ref3", COL_TYPE_ENUM.COL_STRING); table.addCol("group_id", COL_TYPE_ENUM.COL_INT); // loading data table.addRow(); //Keys table.setString(1, 1, "OLF_FX"); table.setString(2, 1, "OLF CORP."); table.setInt(3, 1, 0); //Internal table.setInt(4, 1, 1); //Business Unit table.setInt(5, 1, 20033); table.setInt(6, 1, 3); table.setString(7, 1, "party addr in Illinois 1"); table.setString(8, 1, "party addr in Illinois 2"); table.setString(9, 1, "party city"); table.setInt(10, 1, 20002); table.setInt(11, 1, 2); table.setString(12, 1, "60010"); table.setString(13, 1, "847-234-5678"); table.setString(14, 1, "847-234-1234"); table.setString(15, 1, "Fixed Income Division"); table.setString(16,1, "Team A"); table.setString(17,1, "Fixed Income Internal Reference"); table.setInt(18, 1, 20036); // running the script RefBase.importPartyTable(table); table.viewTable(); table.destroy(); } } // Example for new table format: import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Example to import new parties and new party groups Table intable, table, party_func, error_table; int retval; intable = Table.tableNew("New Parties"); intable.addCol("party_name", COL_TYPE_ENUM.COL_STRING); intable.addCol("party_class", COL_TYPE_ENUM.COL_INT); intable.addNumRows(2); intable.setInt("party_class", 1, 0); //new legal entity intable.setInt("party_class", 2, 1); //new business unit table = Table.tableNew("Party table used later for import"); retval = RefBase.exportParties(intable, table); // this will create table with certain structure for you to import later if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nREF_ExportParties() has failed !")); } table.setString("short_name", 1, "PG ON JUNE01 - LE"); table.setString("short_name", 2, "PG ON JUNE01 - BU"); table.setInt("int_ext", 1, 1); // 1 = external table.setInt("int_ext", 2, 1); table.setString("group_name", 1, "PG ON JUNE01"); table.setString("group_name", 2, "PG ON JUNE01"); table.setString("def_bunit_name", 1, "PG ON JUNE01 - BU"); //link the LE to BU table.setInt("def_bunit_flag", 1, 1); table.setString("def_legal_name", 2, "PG ON JUNE01 - LE"); //link the BU to LE table.setInt("def_legal_flag", 2, 1); party_func = table.getTable("party_function", 2); party_func.addRow(); party_func.setInt("function_type", 1, 1); error_table = RefBase.importPartyTable(table, 1); // complete_flag=1 and it is unused error_table.destroy(); } }

### `exportPartyTable`

```java
public static int exportPartyTable( Table intable, Table outtable) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- intable -
- outtable -

**Throws**
- OException

**AvsFunction:** REF_ExportPartyTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table rtnTbl, partyTbl; partyTbl = Table.tableNew(""); partyTbl.addCol("party_name", COL_TYPE_ENUM.COL_STRING); partyTbl.addCol("party_id", COL_TYPE_ENUM.COL_INT); partyTbl.addCol("party_class", COL_TYPE_ENUM.COL_INT); partyTbl.addCol("party_type", COL_TYPE_ENUM.COL_INT); partyTbl.addRow(); partyTbl.setString(1, 1, "OLF-LE"); partyTbl.setInt(2, 1, 20001); partyTbl.setInt(3, 1, 0); partyTbl.setInt(4, 1, 0); rtnTbl = Table.tableNew("Rtn Party Tbl"); rtnTbl.addCol("party_id", COL_TYPE_ENUM.COL_INT); rtnTbl.addCol("note", COL_TYPE_ENUM.COL_TABLE); rtnTbl.addCol("agreement", COL_TYPE_ENUM.COL_TABLE); retval = RefBase.exportPartyTable(partyTbl, rtnTbl); rtnTbl.viewTable(); partyTbl.destroy(); rtnTbl.destroy(); } }

### `exportPartyTable`

```java
public static int exportPartyTable( Table intable, Table outtable, int complete_flag) throws OException
```

Populates a table in memory with data from the database party table for the parties listed in the given input table. Columns defined in the output table specify the party data to be retrieved. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- intable - A pointer to a table containing a list of parties to be exported. The table should have one column, party_name(COL_TYPE_ENUM.COL_STRING).
- outtable - A pointer to the table that is to receive party data from the database. The table should be structured by the user with columns from the database party table for the party data that is desired.
- complete_flag - pre-initialized to FALSE (added in V6.0R2 and above) Set to FALSE - same as before the mod Set to TRUE - extract the extra party information

**Returns:** Always returns one (1).

**Throws**
- OException

**AvsFunction:** REF_ExportPartyTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table rtnTbl, partyTbl; partyTbl = Table.tableNew(""); partyTbl.addCol("party_name", COL_TYPE_ENUM.COL_STRING); partyTbl.addCol("party_id", COL_TYPE_ENUM.COL_INT); partyTbl.addCol("party_class", COL_TYPE_ENUM.COL_INT); partyTbl.addCol("party_type", COL_TYPE_ENUM.COL_INT); partyTbl.addRow(); partyTbl.setString(1, 1, "OLF-LE"); partyTbl.setInt(2, 1, 20001); partyTbl.setInt(3, 1, 0); partyTbl.setInt(4, 1, 0); rtnTbl = Table.tableNew("Rtn Party Tbl"); rtnTbl.addCol("party_id", COL_TYPE_ENUM.COL_INT); rtnTbl.addCol("note", COL_TYPE_ENUM.COL_TABLE); rtnTbl.addCol("agreement", COL_TYPE_ENUM.COL_TABLE); retval = RefBase.exportPartyTable(partyTbl, rtnTbl, 1); rtnTbl.viewTable(); partyTbl.destroy(); rtnTbl.destroy(); } }

### `exportPartyTableAll`

```java
public static int exportPartyTableAll( Table intable, Table outtable) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- intable -
- outtable -

**Throws**
- OException

**AvsFunction:** REF_ExportPartyTableAll

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table rtnTbl, partyTbl; partyTbl = Table.tableNew(""); partyTbl.addCol("party_name", COL_TYPE_ENUM.COL_STRING); partyTbl.addCol("party_id", COL_TYPE_ENUM.COL_INT); partyTbl.addCol("party_class", COL_TYPE_ENUM.COL_INT); partyTbl.addCol("party_type", COL_TYPE_ENUM.COL_INT); partyTbl.addRow(); partyTbl.setString(1, 1, "OLF-LE"); partyTbl.setInt(2, 1, 20001); partyTbl.setInt(3, 1, 0); partyTbl.setInt(4, 1, 0); rtnTbl = Table.tableNew("Rtn Party Tbl"); rtnTbl.addCol("party_id", COL_TYPE_ENUM.COL_INT); rtnTbl.addCol("note", COL_TYPE_ENUM.COL_TABLE); rtnTbl.addCol("agreement", COL_TYPE_ENUM.COL_TABLE); retval = RefBase.exportPartyTableAll(partyTbl, rtnTbl); rtnTbl.viewTable(); partyTbl.destroy(); rtnTbl.destroy(); } }

### `exportPartyTableAll`

```java
public static int exportPartyTableAll( Table intable, Table outtable, int complete_flag) throws OException
```

Populates a table in memory with data from the database party table for the parties listed in the given input table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- intable - A pointer to a table containing a list of parties to be exported. The table should have one column, party_name(COL_TYPE_ENUM.COL_STRING).
- outtable - A pointer to the table that is to receive party data from the database.
- complete_flag - pre-initialized to FALSE (added in V6.0R2) Set to FALSE - same as before the mod Set to TRUE - extract the extra party information

**Returns:** Always returns one (1).

**Throws**
- OException

**AvsFunction:** REF_ExportPartyTableAll

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table rtnTbl, partyTbl; partyTbl = Table.tableNew(""); partyTbl.addCol("party_name", COL_TYPE_ENUM.COL_STRING); partyTbl.addCol("party_id", COL_TYPE_ENUM.COL_INT); partyTbl.addCol("party_class", COL_TYPE_ENUM.COL_INT); partyTbl.addCol("party_type", COL_TYPE_ENUM.COL_INT); partyTbl.addRow(); partyTbl.setString(1, 1, "OLF-LE"); partyTbl.setInt(2, 1, 20001); partyTbl.setInt(3, 1, 0); partyTbl.setInt(4, 1, 0); rtnTbl = Table.tableNew("Rtn Party Tbl"); rtnTbl.addCol("party_id", COL_TYPE_ENUM.COL_INT); rtnTbl.addCol("note", COL_TYPE_ENUM.COL_TABLE); rtnTbl.addCol("agreement", COL_TYPE_ENUM.COL_TABLE); retval = RefBase.exportPartyTableAll(partyTbl, rtnTbl, 1); rtnTbl.viewTable(); partyTbl.destroy(); rtnTbl.destroy(); } }

### `exportParties`

```java
public static int exportParties( Table intable, Table outtable) throws OException
```

Populate a table (outtable) in memory with party data from database tables. It populates party data for the parties listed in the intable. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- intable - A pointer to a table containing a list of parties to be exported. The table should have column, party_name(COL_TYPE_ENUM.COL_STRING). The intable has the following format: { party_name COL_TYPE_ENUM.COL_STRING; // required field for any party party_class COL_TYPE_ENUM.COL_INT; // required field for the new party party_id COL_TYPE_ENUM.COL_INT; // in case party amendment has same name }
- outtable - A pointer to a table containing party data exported. Output: Table outtable in the memory. The column names and data types of outtable and its sub-tables are as the following. Table outtable { party_id COL_TYPE_ENUM.COL_INT // COL =1 int_ext COL_TYPE_ENUM.COL_INT // COL =2 party_class COL_TYPE_ENUM.COL_INT// COL =3 party_status COL_TYPE_ENUM.COL_INT // COL =4 short_name COL_TYPE_ENUM.COL_STRING // COL =5 long_name COL_TYPE_ENUM.COL_STRING // COL =6 inputter_id COL_TYPE_ENUM.COL_INT // COL =7 authoriser_id COL_TYPE_ENUM.COL_INT // COL =8 last_update COL_TYPE_ENUM.COL_DATE_TIME// COL =9 party_version COL_TYPE_ENUM.COL_INT // COL =10 default_portfolio_id COL_TYPE_ENUM.COL_INT // COL =11 agency_activities COL_TYPE_ENUM.COL_INT // COL =12 linked_party_id COL_TYPE_ENUM.COL_INT // COL =13 parent_id COL_TYPE_ENUM.COL_INT // COL =14 parent_name COL_TYPE_ENUM.COL_STRING // COL =15 group_id COL_TYPE_ENUM.COL_INT // COL =16 group_name COL_TYPE_ENUM.COL_STRING // COL =17 legal_entity COL_TYPE_ENUM.COL_TABLE // COL =18 populated by LE only business_unit COL_TYPE_ENUM.COL_TABLE // COL =19 populated by BU only party_address COL_TYPE_ENUM.COL_TABLE // COL =20 party_delivery_code COL_TYPE_ENUM.COL_TABLE // COL =21 party_info COL_TYPE_ENUM.COL_TABLE // COL =22 party_credit_rating COL_TYPE_ENUM.COL_TABLE * COL =23 populated by LE only party_credit_event COL_TYPE_ENUM.COL_TABLE// COL =24 populated by LE only party_function COL_TYPE_ENUM.COL_TABLE // COL =25 populated by BU only party_broker_info COL_TYPE_ENUM.COL_TABLE // COL =26 populated by BU only def_legal_name COL_TYPE_ENUM.COL_STRING// linked legal entity for business unit def_legal_flag COL_TYPE_ENUM.COL_INT // 1=Default, 0=Not default def_bunit_name COL_TYPE_ENUM.COL_STRING // linked business unit for legal entity def_bunit_flag COL_TYPE_ENUM.COL_INT // 1=Default, 0=Not default group_description COL_TYPE_ENUM.COL_STRING //Party group description } // Following are nine sub-tables: Table legal_entity { cntry_business COL_TYPE_ENUM.COL_INT cntry_incorp COL_TYPE_ENUM.COL_INT capital_adequacy COL_TYPE_ENUM.COL_INT quarterly_class COL_TYPE_ENUM.COL_INT internal_class COL_TYPE_ENUM.COL_INT sic_code COL_TYPE_ENUM.COL_INT cis_code COL_TYPE_ENUM.COL_STRING party_rating COL_TYPE_ENUM.COL_INT addr1 COL_TYPE_ENUM.COL_STRING addr2 COL_TYPE_ENUM.COL_STRING city COL_TYPE_ENUM.COL_STRING state_id COL_TYPE_ENUM.COL_INT country COL_TYPE_ENUM.COL_INT mail_code COL_TYPE_ENUM.COL_STRING phone COL_TYPE_ENUM.COL_STRING fax COL_TYPE_ENUM.COL_STRING description COL_TYPE_ENUM.COL_STRING int_ref1 COL_TYPE_ENUM.COL_STRING int_ref2 COL_TYPE_ENUM.COL_STRING int_ref3 COL_TYPE_ENUM.COL_STRING settle_netting_flag COL_TYPE_ENUM.COL_INT closeout_netting_flag COL_TYPE_ENUM.COL_INT credit_enhancement_flag COL_TYPE_ENUM.COL_INT risk_interval COL_TYPE_ENUM.COL_STRING credit_contact_id COL_TYPE_ENUM.COL_INT party_version COL_TYPE_ENUM.COL_INT duns COL_TYPE_ENUM.COL_STRING doc_required_flag COL_TYPE_ENUM.COL_INT red_code COL_TYPE_ENUM.COL_STRING } Table business_unit { addr1 COL_TYPE_ENUM.COL_STRING addr2 COL_TYPE_ENUM.COL_STRING city COL_TYPE_ENUM.COL_STRING state_id COL_TYPE_ENUM.COL_INT country COL_TYPE_ENUM.COL_INT mail_code COL_TYPE_ENUM.COL_STRING phone COL_TYPE_ENUM.COL_STRING fax COL_TYPE_ENUM.COL_STRING description COL_TYPE_ENUM.COL_STRING int_ref1 COL_TYPE_ENUM.COL_STRING int_ref2 COL_TYPE_ENUM.COL_STRING int_ref3 COL_TYPE_ENUM.COL_STRING party_version COL_TYPE_ENUM.COL_INT bic_code COL_TYPE_ENUM.COL_STRING holiday_id COL_TYPE_ENUM.COL_INT } Table party_address { default_flag COL_TYPE_ENUM.COL_INT party_address_id COL_TYPE_ENUM.COL_INT address_type COL_TYPE_ENUM.COL_INT addr1 COL_TYPE_ENUM.COL_STRING addr2 COL_TYPE_ENUM.COL_STRING city COL_TYPE_ENUM.COL_STRING state_id COL_TYPE_ENUM.COL_INT country COL_TYPE_ENUM.COL_INT mail_code COL_TYPE_ENUM.COL_STRING phone COL_TYPE_ENUM.COL_STRING fax COL_TYPE_ENUM.COL_STRING description COL_TYPE_ENUM.COL_STRING contact_id COL_TYPE_ENUM.COL_INT effective_date COL_TYPE_ENUM.COL_DATE_TIME party_address_id COL_TYPE_ENUM.COL_INT } Table party_delivery_code { delivery_type COL_TYPE_ENUM.COL_INT code COL_TYPE_ENUM.COL_STRING additional_code COL_TYPE_ENUM.COL_STRING } Table party_info { type_id COL_TYPE_ENUM.COL_INT value COL_TYPE_ENUM.COL_STRING xml_value COL_TYPE_ENUM.COL_CLOB } Table party_credit_rating { credit_source_id int rating_id int, } Table party_credit_event { credit_event_id COL_TYPE_ENUM.COL_INT credit_event_date COL_TYPE_ENUM.COL_DATE_TIME credit_event_type_id COL_TYPE_ENUM.COL_INT ref_ins_num COL_TYPE_ENUM.COL_INT credit_event_notes COL_TYPE_ENUM.COL_STRING credit_notice_date COL_TYPE_ENUM.COL_DATE_TIME } Table party_function { function_type COL_TYPE_ENUM.COL_INT } Table party_broker_info { party_broker_info_id COL_TYPE_ENUM.COL_INT prov_type COL_TYPE_ENUM.COL_INT exchange_party_id COL_TYPE_ENUM.COL_INT ins_type COL_TYPE_ENUM.COL_INT rate COL_TYPE_ENUM.COL_DOUBLE prov_unit COL_TYPE_ENUM.COL_INT currency COL_TYPE_ENUM.COL_INT pay_freq COL_TYPE_ENUM.COL_INT rate_default COL_TYPE_ENUM.COL_INT description COL_TYPE_ENUM.COL_STRING min_fee COL_TYPE_ENUM.COL_DOUBLE max_fee COL_TYPE_ENUM.COL_DOUBLE idx_group COL_TYPE_ENUM.COL_INT idx_subgroup COL_TYPE_ENUM.COL_INT applies_to COL_TYPE_ENUM.COL_INT fee_start_date COL_TYPE_ENUM.COL_DATE_TIME fee_end_date COL_TYPE_ENUM.COL_DATE_TIME }

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException

**AvsFunction:** REF_ExportParties

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table intable, outtable; int retval; intable = Table.tableNew("Parties to export"); intable.addCol("party_name", COL_TYPE_ENUM.COL_STRING); intable.addCol("party_class", COL_TYPE_ENUM.COL_INT); intable.addNumRows(3); intable.setString( "party_name", 1, "AEP-BU"); //existing party intable.setInt("party_class", 2, 0); //new legal entity intable.setInt("party_class", 3, 1); //new business unit outtable = Table.tableNew("Three parties exported"); retval = RefBase.exportParties(intable, outtable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nREF_ExportParties() has failed !" )); } outtable.viewTable(); intable.destroy(); outtable.destroy(); } }

### `importPartyAgreementTable`

```java
public static Table importPartyAgreementTable( Table table) throws OException
```

Accepts a table containing the details for Party Agreement(s) and saves the party agreement data into Party Agreement database tables. This function may be used to add new Party Agreements or update existing ones. The format of the argument table can be retrieved by executing the export functions exportPartyAgreementTable () and exportPartyAgreementTableAll (). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to a Table in memory. Each row contains details for a Party Agreement that is to be added or updated. The table and its sub-tables must have the following column names and data types: party_agreement_id, COL_TYPE_ENUM.COL_INT agreement_id, COL_TYPE_ENUM.COL_INT int_party_id, COL_TYPE_ENUM.COL_INT ext_party_id, COL_TYPE_ENUM.COL_INT doc_status, COL_TYPE_ENUM.COL_INT doc_status_date, COL_TYPE_ENUM.COL_DATE_TIME cov_start_date, COL_TYPE_ENUM.COL_DATE_TIME cov_end_date, COL_TYPE_ENUM.COL_DATE_TIME description, COL_TYPE_ENUM.COL_STRING int_ref, COL_TYPE_ENUM.COL_STRING ext_ref, COL_TYPE_ENUM.COL_STRING rounding, COL_TYPE_ENUM.COL_INT netting_flag, COL_TYPE_ENUM.COL_INT billing_cycle, COL_TYPE_ENUM.COL_INT user_id, COL_TYPE_ENUM.COL_INT last_update, COL_TYPE_ENUM.COL_DATE_TIME version_number, COL_TYPE_ENUM.COL_INT pymt_date_offset, COL_TYPE_ENUM.COL_STRING party_agreement_type_id, COL_TYPE_ENUM.COL_INT initial_term_end_date, COL_TYPE_ENUM.COL_DATE_TIME evergreen_type_id, COL_TYPE_ENUM.COL_INT evergreen_comment, COL_TYPE_ENUM.COL_STRING revision_comment, COL_TYPE_ENUM.COL_STRING amend_flag, COL_TYPE_ENUM.COL_INT collateral_agreement, COL_TYPE_ENUM.COL_INT haircut_method, COL_TYPE_ENUM.COL_INT haircut_calculator_flag, COL_TYPE_ENUM.COL_INT master_netting_agreement, COL_TYPE_ENUM.COL_INT party_agreement_name, COL_TYPE_ENUM.COL_STRING contract_sign_date, COL_TYPE_ENUM.COL_DATE_TIME // available in V70 & up payment_convention, COL_TYPE_ENUM.COL_INT // available in V80 & up party_agreement_assignment, COL_TYPE_ENUM.COL_TABLE doc_info, COL_TYPE_ENUM.COL_TABLE party_agreement_comm, COL_TYPE_ENUM.COL_TABLE party_agreement_haircut, COL_TYPE_ENUM.COL_TABLE party_agreement_to_language, COL_TYPE_ENUM.COL_TABLE party_agreement_collateral, COL_TYPE_ENUM.COL_TABLE party_agreement_stl_criteria, COL_TYPE_ENUM.COL_TABLE // The following are sub-tables Table party_agreement_assignment: party_id, COL_TYPE_ENUM.COL_INT internal_external_flag, COL_TYPE_ENUM.COL_INT Table doc_info: type_id, COL_TYPE_ENUM.COL_INT value, COL_TYPE_ENUM.COL_STRING Table party_agreement_comm: communication_type, COL_TYPE_ENUM.COL_INT party_id, COL_TYPE_ENUM.COL_INT party_delivery_code, COL_TYPE_ENUM.COL_STRING notification_id, COL_TYPE_ENUM.COL_INT description, COL_TYPE_ENUM.COL_STRING party_address_id, COL_TYPE_ENUM.COL_INT address_type, COL_TYPE_ENUM.COL_INT // optional contact_id, COL_TYPE_ENUM.COL_INT // optional Table party_agreement_haircut: currency_id, COL_TYPE_ENUM.COL_INT instrument_type, COL_TYPE_ENUM.COL_INT max_maturity, COL_TYPE_ENUM.COL_STRING haircut, COL_TYPE_ENUM.COL_DOUBLE tolerance,COL_TYPE_ENUM.COL_DOUBLE coll_instrument_type, COL_TYPE_ENUM.COL_INT // avail in V70 & up coll_max_maturity, COL_TYPE_ENUM.COL_STRING // avail in V70 & up Table party_agreement_to_language: language_title, COL_TYPE_ENUM.COL_STRING // optional effective_start_date, COL_TYPE_ENUM.COL_DATE_TIME effective_end_date, COL_TYPE_ENUM.COL_DATE_TIME shared_flag, COL_TYPE_ENUM.COL_INT // optional language_category_id, COL_TYPE_ENUM.COL_INT // optional language_id, COL_TYPE_ENUM.COL_INT Table party_agreement_collateral: valuation_currency, COL_TYPE_ENUM.COL_INT collateral_threshold, COL_TYPE_ENUM.COL_DOUBLE collateral_threshold_type, COL_TYPE_ENUM.COL_INT rounding_amount, COL_TYPE_ENUM.COL_DOUBLE rounding_rule, COL_TYPE_ENUM.COL_INT min_delivery_amount, COL_TYPE_ENUM.COL_DOUBLE valuation_date_sequence, COL_TYPE_ENUM.COL_STRING valuation_time, COL_TYPE_ENUM.COL_DATE_TIME internal_collateral_agent, COL_TYPE_ENUM.COL_INT external_collateral_agent, COL_TYPE_ENUM.COL_INT rights_to_reuse_flag, COL_TYPE_ENUM.COL_INT substitution_rights_flag, COL_TYPE_ENUM.COL_INT Table party_agreement_stl_criteria: stldoc_criteria_id, COL_TYPE_ENUM.COL_INT Table party_agreement_lifecycle life_cycle_id, COL_TYPE_ENUM.COL_INT party_agreement_id, COL_TYPE_ENUM.COL_INT personnel_id, COL_TYPE_ENUM.COL_INT int_party_id, COL_TYPE_ENUM.COL_INT int_ext, COL_TYPE_ENUM.COL_INT party_id, COL_TYPE_ENUM.COL_INT sent_personnel_id, COL_TYPE_ENUM.COL_INT date_sent, COL_TYPE_ENUM.COL_DATE_TIME date_received, COL_TYPE_ENUM.COL_DATE_TIME life_cycle_comment, COL_TYPE_ENUM.COL_STRING

**Returns:** NULL on success. On failure, an error table is returned containing message that describes the cause of the failure. The error table has the following format: party_agreement_id, COL_TYPE_ENUM.COL_INT; // COL = 1 error_message, COL_TYPE_ENUM.COL_STRING; // COL = 2

**Throws**
- OException

**AvsFunction:** REF_ImportPartyAgreementTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table, intable, rtn_table; Table life_cycle_table; // Step 1: Export Party Agrements Id#20005 into "table" intable = Table.tableNew("intable"); intable.addCol("party_agreement_id", COL_TYPE_ENUM.COL_INT); intable.addNumRows(1); intable.setInt(1, 1, 20005); table = Table.tableNew("table"); RefBase.exportPartyAgreementTable(intable, table); // Step 2: Create a new Party Agreement by zero out the PA Id table.setInt("party_agreement_id",1,0);//zeroing out PA Id will create new one // Step 3: Create a sub-table party_agreement_lifecycle life_cycle_table = Table.tableNew("party_agreement_lifecycle"); life_cycle_table.addCol("life_cycle_id", COL_TYPE_ENUM.COL_INT); life_cycle_table.addCol("party_agreement_id", COL_TYPE_ENUM.COL_INT); life_cycle_table.addCol("personnel_id", COL_TYPE_ENUM.COL_INT); life_cycle_table.addCol("int_party_id", COL_TYPE_ENUM.COL_INT); life_cycle_table.addCol("int_ext", COL_TYPE_ENUM.COL_INT); life_cycle_table.addCol("party_id", COL_TYPE_ENUM.COL_INT); life_cycle_table.addCol("sent_personnel_id", COL_TYPE_ENUM.COL_INT); life_cycle_table.addCol("date_sent", COL_TYPE_ENUM.COL_DATE_TIME); life_cycle_table.addCol("date_received", COL_TYPE_ENUM.COL_DATE_TIME); life_cycle_table.addCol("life_cycle_comment", COL_TYPE_ENUM.COL_STRING); life_cycle_table.addNumRows(1); life_cycle_table.setInt("life_cycle_id", 1, 0); life_cycle_table.setInt("personnel_id", 1, 1); // administrator life_cycle_table.setInt("int_party_id", 1, 20413); // internal legal entity (party_id) life_cycle_table.setInt("int_ext", 1, 1); // external party sent to life_cycle_table.setInt("party_id", 1, 20415); // party legal entity life_cycle_table.setInt("sent_personnel_id", 1, 20058); // party contact name ODateTime dt = ODateTime.strToDateTime("01-Feb-2016 12:00:00 AM"); life_cycle_table.setDateTime("date_sent", 1, dt); // Sent date life_cycle_table.setDateTime("date_received", 1, dt); // Received date life_cycle_table.setString("life_cycle_comment", 1, "Contract terminated under BPCNA on 10-12-2012"); table.addCol("party_agreement_lifecycle", COL_TYPE_ENUM.COL_TABLE); // add sub-table column to party agreement table table.setTable("party_agreement_lifecycle", 1, life_cycle_table); // set life_cycle_table as sub-table rtn_table = RefBase.importPartyAgreementTable(table); //save new party agreement along with life cycle data intable.viewTable(); table.viewTable(); rtn_table.viewTable(); } }

### `exportPartyAgreementTable`

```java
public static int exportPartyAgreementTable( Table intable, Table outtable) throws OException
```

Populate a table (outtable) in memory with Party Agreement data from database tables. This function populates Party Agreements, with ids listed in intable. This function is an analog of exportPartyTableAll . If the System Wide Configuration Variable AB_MULTIPLE_SETTLEMENT_DATA is set to TRUE then the format of the out table will be changes. The settlement data will be in its own sub table and not on the main table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- intable - this table has two columns, "party_agreement_id" and version_number, and each row should have a party_agreement_id of interest. The intable has the following format: party_agreement_id (COL_TYPE_ENUM.COL_INT) and version_number(COL_TYPE_ENUM.COL_INT). If there is no version_number column or value equals zero, then the function will export the party agreement with the latest or current version.
- outtable - A pointer to the table that is to receive party agreement data from the database. The table may be structured by the user with columns from the database party_agreement table for the party agreement data that is desired. However, this is unnecessary, since exportPartyAgreementTableAll will populate it with every column in the party_agreement table. party agreement life cycle data has been retrieved also as sub-table party_agreement_lifecycle and columns as following life_cycle_id, COL_TYPE_ENUM.COL_INT party_agreement_id, COL_TYPE_ENUM.COL_INT personnel_id, COL_TYPE_ENUM.COL_INT int_party_id, COL_TYPE_ENUM.COL_INT int_ext, COL_TYPE_ENUM.COL_INT party_id, COL_TYPE_ENUM.COL_INT sent_personnel_id, COL_TYPE_ENUM.COL_INT date_sent, COL_TYPE_ENUM.COL_DATE_TIME date_received, COL_TYPE_ENUM.COL_DATE_TIME life_cycle_comment, COL_TYPE_ENUM.COL_STRING user_id, COL_TYPE_ENUM.COL_INT last_update, COL_TYPE_ENUM.COL_DATE_TIME version_number, COL_TYPE_ENUM.COL_INT

**Returns:** TRUE if successful.

**Throws**
- OException

**AvsFunction:** REF_ExportPartyAgreementTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table intable, outtable, life_cycle_table; intable = Table.tableNew("intable"); outtable = Table.tableNew("outtable"); // loading data to input table intable.addCol("party_agreement_id", COL_TYPE_ENUM.COL_INT); intable.addCol("version_number", COL_TYPE_ENUM.COL_INT); intable.addNumRows(2); intable.setInt(1, 1, 20001); intable.setInt(1, 2, 20005); intable.setInt(2, 2, 3); // running the script RefBase.exportPartyAgreementTable(intable, outtable); intable.viewTable(); outtable.viewTable(); life_cycle_table=outtable.getTable("party_agreement_lifecycle", 1); life_cycle_table.viewTable(); // cleanup intable.destroy(); outtable.destroy(); } }

### `exportPartyAgreementTableAll`

```java
public static int exportPartyAgreementTableAll( Table intable, Table outtable) throws OException
```

Populate a table (outtable) in memory with Party Agreement data from database tables. This function populates all Party Agreements from the database. This function complements exportPartyAgreementTable , and is an analog of exportPartyTableAll . If the System Wide Configuration Variable AB_MULTIPLE_SETTLEMENT_DATA is set to TRUE then the format of the out table will be changes. The settlement data will be in its own sub table and not on the main table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- intable - This function ignores intable to export all the latest party agreements in the system.
- outtable - A pointer to the table that is to receive party agreement data from the database. The table may be structured by the user with columns from the database party_agreement table for the party agreement data that is desired. However, this is unnecessary, since exportPartyAgreementTableAll will populate it with every column in the party_agreement table.

**Returns:** TRUE if successful.

**Throws**
- OException

**AvsFunction:** REF_ExportPartyAgreementTableAll

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table intable, outtable; intable = Table.tableNew("intable"); outtable = Table.tableNew("outtable"); // loading data to input table intable.addCol("party_agreement_id", COL_TYPE_ENUM.COL_INT); intable.addCol("version_number", COL_TYPE_ENUM.COL_INT); intable.addNumRows(2); intable.setInt(1, 1, 920001); intable.setInt(1, 2, 20041); intable.setInt(2, 2, 3); // running the script RefBase.exportPartyAgreementTableAll(intable, outtable); intable.viewTable(); outtable.viewTable(); // cleanup intable.destroy(); outtable.destroy(); } }

### `pipelineIdToRegionId`

```java
public static int pipelineIdToRegionId(int pipeline_id) throws OException
```

Returns the region id for the region associated with the specified pipeline. Pipeline ID's can be obtained in Admin Manager > Energy Delivery > Pipelines tab. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pipeline_id - The id of the pipeline for which the associated region is to be returned.

**Returns:** The region id of the associated region on success, or zero(0) on error.

**Throws**
- OException

**AvsFunction:** REF_PipelineIdToRegionId

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This example returns the Region ID associated with a Pipeline ID. int reg_ID; reg_ID = RefBase.pipelineIdToRegionId(40001); OConsole.oprint(reg_ID); } }

### `savePartyNote`

```java
public static int savePartyNote( Table party_note_record) throws OException
```

Adds or update a note of an existing party. The party_id column in the argument table should be <= 0 if the note is new otherwise it should contain an existing valid note_id to be updated. The note will be added to the database table "party_notes". GUI: In the REF_MANAGER click on a party, in the detail screen that appears select NOTES and then press the button New or Edit for adding or updating. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- party_note_record - A table with the following structure with 1 row of data: int note_id, int party_id, int note_type, string title, string text, int business_date. The party_id should be set to an existing one. The note_type should correspond to an existing type from the database table "party_note_types".

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** REF_SavePartyNote

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table party_note_record; int ret_val; party_note_record = Table.tableNew(); party_note_record.addCols("I(note_id),I(party_id),I(note_type),S(title),S(text),I(business_date)"); party_note_record.addRow(); party_note_record.setInt("note_id", 1,0); // should be <= 0 for a new note or equal to an existing note_id to be updated. party_note_record.setInt("party_id", 1, 20001); // The ID of an existing party party_note_record.setInt("note_type", 1, 2); // a valid ID from the Table PARTY_NOTE_TYPES party_note_record.setString("title", 1, "my_note"); party_note_record.setString("text", 1, "This is just a test"); party_note_record.setInt("business_date", 1, OCalendar.today()); ret_val = RefBase.savePartyNote(party_note_record); if (ret_val != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\n\tFailed to save the note\n"); } } }

### `deletePartyNote`

```java
public static int deletePartyNote(int party_note_id) throws OException
```

Deletes the party_note associated with the party_note_id argument. GUI: In the REF_MANAGER click on a party node, in the organization detail screen select NOTES and then push the button DELETE. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- party_note_id - the ID of an existing party note in the table "party_notes"

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** REF_DeletePartyNote

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, party_note_id; party_note_id = 20002; //Retrieve from party_note table retval = RefBase.deletePartyNote(party_note_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nUnsuccessful in attempt to delete party note"); } else { OConsole.oprint("\nSuccessfully deleted party note"); } } }

### `copyPersonnel`

```java
public static int copyPersonnel(java.lang.String from_personnel, java.lang.String to_personnel) throws OException
```

This function copies all information for a user specified by the from_personnel and creates a new user, to_personnel, with the exact same settings. If a licensed user is being copied, it is required that the new user be manually created in the database. Otherwise, the new user will not be able to log into the system. Please note that a System Administrator must assign a password for this new user before the user can log into the system. Security: Security privilege SAVE_PERSONNEL_CHANGES is required to create a new member of the personnel table. GUI: When viewing an existing user in the Personnel editor, the end-user has the ability to copy this existing entry to a new user. Specifically the menu item, Copy, clears the existing name and version. The only difference in what can be done from the screen and this new OpenJVS function is that the screen allows the end-user to select the password. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- from_personnel - This is the name of an existing user to copy.
- to_personnel - This is the name of the new user that will be created from the existing user.

**Returns:** On success it returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED. On failure it returns an appropriate error code.

**Throws**
- OException

**AvsFunction:** REF_CopyPersonnel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = RefBase.copyPersonnel("trader1", "trader1_test"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo (retval, "\nREF_CopyPersonnel() failed.")); Util.exitFail(); }else{ OConsole.oprint ("\nREF_CopyPersonnel() succeeded."); Util.exitSucceed(); } } }

### `savePersonnel`

```java
public static int savePersonnel( Table personnel) throws OException
```

Adds one or more personnel records to the database or updates them if they already exist. If a value in the "id_number" column is <= 0 then a new record will be added and the value in this column will be set to the id_number assigned by the system, if on the other hand the id_number is positive the existing record with that id_number will be updated. For a Licensed User, the user type cannot be changed by script. The following columns need to be added to save optional information on the Personnel record. The column needs to be created as a COL_TYPE_ENUM.COL_INT and the value set to one for the information to be saved. save_name_address_flag - Save named and address information save_license_type_flag - Save license type information save_priority_user_flag - Save priority information save_personnel_info_flag - Save Personnel info save_personnel_functional_group_flag - Save Functional group information save_trading_locations_flag - Save trading location information save_users_to_groups_flag - Save security group information save_secured_index_flag - Save information on secured indexes save_broadcast_channels_flag - Save information on the users broadcast channels. Security: 1230 is required plus the following privileges: 1231 for changing the name and address, a must if a new record 1232 for changing the personnel info 1240 for changing the status of a personnel GUI: REF_MANAGER-->in View Menu select Personnel Maintenance-->In the Personnel Listing section select edit or new MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- personnel - A table with the following structure: int id_number string name string title string first_name string last_name string phone string fax int personnel_type //form the personnel type table int status //from personnel_status table string employee_id string email string addr1 string addr2 string city int state_id //From the states table int country //From the country table string mail_code int tsv_group_id int dpd_group_id //From the dpd_group table int save_name_address_flag //must be set to 1 if new record int save_personnel_info_flag //if set to 1 the sub_table //personnel_info needs to be filled //with the desired info Table personnel_info //needed if save_personnel_info_flag=1 The personnel_info table should have the following structure: int type_id string info_value

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** REF_SavePersonnel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table personnel, personnel_info, intable, table; int row, retval; personnel = Table.tableNew("Personnel"); personnel.addCols("I(id_number),S(name),S(short_alias_name),S(title),S(first_name),S(last_name), " + " S(phone),S(fax),I(personnel_type),I(status),S(employee_id)," + " S(email),S(addr1),S(addr2),S(city),I(state_id),I(country), " + " S(mail_code),I(tsv_group_id),I(dpd_group_id), " + " I(save_name_address_flag),I(save_personnel_info_flag)"); personnel_info = Table.tableNew("personnel_info"); //needed if save_personnel_info = 1 personnel_info.addCols("I(type_id),S(info_value)"); personnel_info.addRowsWithValues("12,(This is a personnel info test)"); personnel.addCol("personnel_info", COL_TYPE_ENUM.COL_TABLE); personnel.addRow(); personnel.setInt("id_number", 1, -1); personnel.setString("name", 1, "test_personnel"); personnel.setString("short_alias_name", 1, "test_alias"); personnel.setString("title", 1, "test_ceo"); personnel.setString("first_name", 1, "test_first_name"); personnel.setString("last_name", 1, "test_last_name"); personnel.setString("phone", 1, "516-999-9999"); personnel.setString("fax", 1, ""); personnel.setInt("personnel_type", 1, 0); personnel.setInt("status", 1, 1); personnel.setString("employee_id", 1, "213"); personnel.setString("email", 1, ""); personnel.setString("addr1", 1, "333 oliv"); personnel.setString("addr2", 1, ""); personnel.setString("city", 1, "New York"); personnel.setInt("state_id", 1, 20005);//NY personnel.setInt("country", 1, 2); //USA personnel.setString("mail_code", 1, "111111"); personnel.setInt("tsv_group_id", 1, 2); personnel.setInt("dpd_group_id", 1, 0); intable = Table.tableNew("Personnels"); intable.addCol("name", COL_TYPE_ENUM.COL_STRING); intable.addNumRows(2); intable.setString(1, 1, "trader1"); intable.setString(1, 2, "trader2"); personnel = Table.tableNew("Personnel"); retval = RefBase.retrievePersonnelTable(intable, personnel); personnel.addCol("save_name_address_flag", COL_TYPE_ENUM.COL_INT); personnel.addCol("save_personnel_info_flag", COL_TYPE_ENUM.COL_INT); personnel.addCol("save_users_to_groups_flag", COL_TYPE_ENUM.COL_INT); personnel.addCol("save_personnel_functional_group_flag", COL_TYPE_ENUM.COL_INT); personnel.addCol("save_trading_locations_flag", COL_TYPE_ENUM.COL_INT); personnel.setColValInt("save_name_address_flag", 1); personnel.setColValInt("save_personnel_info_flag", 1); personnel.setColValInt("save_users_to_groups_flag", 1); table = personnel.getTable("users_to_groups", 1); //for trader1 row = table.addRow(); table.setInt(1, row, 20001); row = table.addRow(); table.setInt(1, row, 20007); table = personnel.getTable("users_to_groups", 2); //for trader2 row=table.addRow(); table.setInt(1, row, 20001); row=table.addRow(); table.setInt(1, row, 20007); personnel.viewTable(); retval = RefBase.savePersonnel(personnel); if (retval!= OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nREF_SavePersonnel() has failed !")); } } }

### `updatePersonnelStatus`

```java
public static int updatePersonnelStatus(java.lang.String personnel_name, int status) throws OException
```

This function updates the status of an existing Personnel to any status available in the PERSONNEL_STATUS_TYPE enumeration. Security: Security privilege, UPDATE_PERSONNEL_INFO, is required to change the status of an existing user. GUI: When viewing an existing user in the Personnel editor, the end-user has the ability to change the status of that user. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- personnel_name - This is the name of an existing user whose status will be updated.
- status - int , This field can be set to any status available in the PERSONNEL_STATUS_TYPE enumeration.

**Returns:** On success it returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED. On failure it returns an appropriate error code.

**Throws**
- OException

**AvsFunction:** REF_UpdatePersonnelStatus

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); if ((retval = RefBase.updatePersonnelStatus("trader3", PERSONNEL_STATUS_TYPE.PERSONNEL_AUTHORIZED_STATUS.toInt())) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nRef.updatePersonnelStatus() failed.")); Util.exitFail(); } else { OConsole.oprint("\nRef.updatePersonnelStatus() succeeded."); Util.exitSucceed(); } } }

### `changePartyDefaultAddress`

```java
public static int changePartyDefaultAddress(int party_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- party_id -

**Throws**
- OException

**AvsFunction:** REF_ChangePartyDefaultAddress

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int rc; current_date = OCalendar.strToDate("05/22/2002"); rc = RefBase.changePartyDefaultAddress(20116); if (rc == 0){ OConsole.oprint("Unable to Change Party Address"); } } }

### `changePartyDefaultAddress`

```java
public static int changePartyDefaultAddress(int party_id, int current_date) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- party_id -
- current_date -

**Throws**
- OException

**AvsFunction:** REF_ChangePartyDefaultAddress

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int current_date, rc; current_date = OCalendar.strToDate("05/22/2002"); rc = RefBase.changePartyDefaultAddress(20116, current_date); if (rc == 0){ OConsole.oprint("Unable to Change Party Address"); } } }

### `changePartyDefaultAddress`

```java
public static int changePartyDefaultAddress(int party_id, int current_date, int address_type) throws OException
```

This function will change the default party address based upon effective dates and address types. The function takes in a party id and an optional date and optional address type. When called, the function updates the party address and saves all party data to a new version. The script function requires the security object UPDATE_ORGANIZATION_DATA (1210). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- party_id - Unique Identifier for business Unit or Legal Entity (required).
- current_date - Julian date used as for comparison with the effective dates of the party address (optional). When not set the function assumes the current date to be the system date.
- address_type - The Address Type on the party address (optional). When set the function compares by address type.

**Returns:** The script function returns an integer, indicating TRUE or FALSE. If no party address fits the criteria the function returns FALSE.

**Throws**
- OException

**AvsFunction:** REF_ChangePartyDefaultAddress

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int current_date, rc, addressType = 0; current_date = OCalendar.strToDate("05/22/2002"); rc = RefBase.changePartyDefaultAddress(20116, current_date, addressType); if (rc == 0){ OConsole.oprint("Unable to Change Party Address"); } } }

### `retrievePersonnel`

```java
public static Table retrievePersonnel(int personnel_id) throws OException
```

Populates a table (return table) in memory with personnel data from database tables. If personnel_id=0 passed, then returned table will contain all fields of personnel data. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- personnel_id - It is the existing personnel id.

**Returns:** A table contains all the personnel data on success, NULL on failure.

**Throws**
- OException

**AvsFunction:** REF_RetrievePersonnel

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table personnel_table; personnel_table = RefBase.retrievePersonnel(20001); personnel_table.viewTable(); personnel_table.destroy(); } }

### `retrievePersonnelTable`

```java
public static int retrievePersonnelTable( Table intable, Table outtable) throws OException
```

Populates a table (return table) in memory with all personnel data which names specified in the intable from database tables. Security: Security 1234 (View Personnel Editor) is required to retrieve and view the personnel data. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- intable - A pointer to a memory Table, which contains all personnel names to be retrieved for. Table intable { name COL_TYPE_ENUM.COL_STRING // COL =1 }
- outtable -

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException

**AvsFunction:** REF_RetrievePersonnelTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table intable, outtable; int retval; intable = Table.tableNew("Personnels"); intable.addCol("name", COL_TYPE_ENUM.COL_STRING); intable.addNumRows(3); intable.setString(1, 1, "trader1"); intable.setString(1, 2, "trader2"); intable.setString(1, 3, "administrator"); outtable = Table.tableNew("personnel_table"); retval = RefBase.retrievePersonnelTable(intable, outtable); if (retval!= OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nREF_RetrievePersonnelTable() has failed !")); } outtable.viewTable(); intable.destroy(); outtable.destroy(); } }

### `retrieveAccount`

```java
public static Table retrieveAccount(int account_id) throws OException
```

The function is used to retrieve the account information by its unique id. The table returned will have one row and the following format. More fields may be added over time so it is best to view the table returned for confirmation. account_id COL_TYPE_ENUM.COL_INT account_type COL_TYPE_ENUM.COL_INT, account_name COL_TYPE_ENUM.COL_STRING, account_number COL_TYPE_ENUM.COL_STRING, holder_id COL_TYPE_ENUM.COL_INT, user_id COL_TYPE_ENUM.COL_INT, last_update COL_TYPE_ENUM.COL_DATE_TIME, description COL_TYPE_ENUM.COL_STRING, account_status COL_TYPE_ENUM.COL_INT, account_class COL_TYPE_ENUM.COL_INT, on_bal_sheet_flag COL_TYPE_ENUM.COL_INT, allow_multi_units COL_TYPE_ENUM.COL_INT, link_account_id COL_TYPE_ENUM.COL_INT, portfolio_id COL_TYPE_ENUM.COL_INT, clearing_flag COL_TYPE_ENUM.COL_INT, account_legal_name COL_TYPE_ENUM.COL_STRING, account_country COL_TYPE_ENUM.COL_INT, treasury_manager COL_TYPE_ENUM.COL_INT, business_unit_owner COL_TYPE_ENUM.COL_INT, date_opened COL_TYPE_ENUM.COL_DATE_TIME, date_closed COL_TYPE_ENUM.COL_DATE_TIME, general_ledger_account COL_TYPE_ENUM.COL_STRING, base_currency COL_TYPE_ENUM.COL_INT, sweep_enabled_flag COL_TYPE_ENUM.COL_INT, nostro_memo_flag COL_TYPE_ENUM.COL_INT, plink_account_id COL_TYPE_ENUM.COL_INT, account_iban COL_TYPE_ENUM.COL_STRING, bal_reporting_type_id COL_TYPE_ENUM.COL_INT, bal_reconcile_flag COL_TYPE_ENUM.COL_INT, auto_balance_flag COL_TYPE_ENUM.COL_INT, last_stmt_end_date COL_TYPE_ENUM.COL_DATE_TIME, next_stmt_end_date_seq COL_TYPE_ENUM.COL_INT, stmt_holiday COL_TYPE_ENUM.COL_INT, stmt_date_adjust_method COL_TYPE_ENUM.COL_INT, stmt_format COL_TYPE_ENUM.COL_INT, sel_currency COL_TYPE_ENUM.COL_TABLE, sel_delivery_type COL_TYPE_ENUM.COL_TABLE account_info COL_TYPE_ENUM.COL_TABLE account_target_balances COL_TYPE_ENUM.COL_TABLE account_services COL_TYPE_ENUM.COL_TABLE account_signatory COL_TYPE_ENUM.COL_TABLE account_group_member COL_TYPE_ENUM.COL_TABLE MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- account_id - The unique id of the account.

**Returns:** The function returns a table on success, which contains all information of the account. It returns NULL on failure.

**Throws**
- OException - This method throws an OException on any error.

**AvsFunction:** REF_RetrieveAccount

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table account_table; account_table = Ref.retrieveAccount(Ref.getValue(SHM_USR_TABLES_ENUM.ACCOUNT_TABLE, "NOVA-55555")); account_table.viewTable(); account_table.destroy(); return; } }

### `addNewAccount`

```java
public static int addNewAccount( Table intable) throws OException
```

The function creates and saves a new account. The method takes a table with a single row and the following format. Other columns may be added over time. See the output of Ref.retrieveAccount for confirmation of the table format. account_id COL_TYPE_ENUM.COL_INT account_type COL_TYPE_ENUM.COL_INT, account_name COL_TYPE_ENUM.COL_STRING, account_number COL_TYPE_ENUM.COL_STRING, holder_id COL_TYPE_ENUM.COL_INT, user_id COL_TYPE_ENUM.COL_INT, last_update COL_TYPE_ENUM.COL_DATE_TIME, description COL_TYPE_ENUM.COL_STRING, account_status COL_TYPE_ENUM.COL_INT, account_class COL_TYPE_ENUM.COL_INT, on_bal_sheet_flag COL_TYPE_ENUM.COL_INT, allow_multi_units COL_TYPE_ENUM.COL_INT, link_account_id COL_TYPE_ENUM.COL_INT, portfolio_id COL_TYPE_ENUM.COL_INT, clearing_flag COL_TYPE_ENUM.COL_INT, account_legal_name COL_TYPE_ENUM.COL_STRING, account_country COL_TYPE_ENUM.COL_INT, treasury_manager COL_TYPE_ENUM.COL_INT, business_unit_owner COL_TYPE_ENUM.COL_INT, date_opened COL_TYPE_ENUM.COL_DATE_TIME, date_closed COL_TYPE_ENUM.COL_DATE_TIME, general_ledger_account COL_TYPE_ENUM.COL_STRING, base_currency COL_TYPE_ENUM.COL_INT, sweep_enabled_flag COL_TYPE_ENUM.COL_INT, nostro_memo_flag COL_TYPE_ENUM.COL_INT, plink_account_id COL_TYPE_ENUM.COL_INT, account_iban COL_TYPE_ENUM.COL_STRING, bal_reporting_type_id COL_TYPE_ENUM.COL_INT, bal_reconcile_flag COL_TYPE_ENUM.COL_INT, auto_balance_flag COL_TYPE_ENUM.COL_INT, last_stmt_end_date COL_TYPE_ENUM.COL_DATE_TIME, next_stmt_end_date_seq COL_TYPE_ENUM.COL_INT, stmt_holiday COL_TYPE_ENUM.COL_INT, stmt_date_adjust_method COL_TYPE_ENUM.COL_INT, stmt_format COL_TYPE_ENUM.COL_INT, sel_currency COL_TYPE_ENUM.COL_TABLE, sel_delivery_type COL_TYPE_ENUM.COL_TABLE account_info COL_TYPE_ENUM.COL_TABLE account_target_balances COL_TYPE_ENUM.COL_TABLE account_services COL_TYPE_ENUM.COL_TABLE account_signatory COL_TYPE_ENUM.COL_TABLE account_group_member COL_TYPE_ENUM.COL_TABLE ASSOCIATED_GUI_PROCESS: This is the same as creating a new account from the Account editor in the Refrence Explorer. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- intable - A table containing the account information. See the method description for more details.

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException - This method throws an OException on a failure.

**AvsFunction:** REF_AddNewAccount

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table acct; acct = Ref.retrieveAccount(Ref.getValue(SHM_USR_TABLES_ENUM.ACCOUNT_TABLE, "NOVA-55555")); acct.setInt("account_id", 1, 0); // clear the account id acct.setString("account_name",1,"Copy of NOVA-55555"); Ref.addNewAccount(acct); acct.destroy(); return; } }

### `updateAccount`

```java
public static int updateAccount( Table intable) throws OException
```

The function updates information for an existing account. The input table supports the following columns. It is recommended to use the output of the retrieveAccount method as the input for this method. The user can change fields as needed. account_id COL_TYPE_ENUM.COL_INT account_type COL_TYPE_ENUM.COL_INT, account_name COL_TYPE_ENUM.COL_STRING, account_number COL_TYPE_ENUM.COL_STRING, holder_id COL_TYPE_ENUM.COL_INT, description COL_TYPE_ENUM.COL_STRING, account_status COL_TYPE_ENUM.COL_INT, account_class COL_TYPE_ENUM.COL_INT, on_bal_sheet_flag COL_TYPE_ENUM.COL_INT, allow_multi_units COL_TYPE_ENUM.COL_INT, link_account_id COL_TYPE_ENUM.COL_INT, portfolio_id COL_TYPE_ENUM.COL_INT, clearing_flag COL_TYPE_ENUM.COL_INT, account_legal_name COL_TYPE_ENUM.COL_STRING, account_country COL_TYPE_ENUM.COL_INT, treasury_manager COL_TYPE_ENUM.COL_INT, business_unit_owner COL_TYPE_ENUM.COL_INT, date_opened COL_TYPE_ENUM.COL_DATE_TIME, date_closed COL_TYPE_ENUM.COL_DATE_TIME, general_ledger_account COL_TYPE_ENUM.COL_STRING, base_currency COL_TYPE_ENUM.COL_INT, sweep_enabled_flag COL_TYPE_ENUM.COL_INT, nostro_memo_flag COL_TYPE_ENUM.COL_INT, plink_account_id COL_TYPE_ENUM.COL_INT, account_iban COL_TYPE_ENUM.COL_STRING, bal_reporting_type_id COL_TYPE_ENUM.COL_INT, bal_reconcile_flag COL_TYPE_ENUM.COL_INT, auto_balance_flag COL_TYPE_ENUM.COL_INT, last_stmt_end_date COL_TYPE_ENUM.COL_DATE_TIME, next_stmt_end_date_seq COL_TYPE_ENUM.COL_INT, stmt_holiday COL_TYPE_ENUM.COL_INT, stmt_date_adjust_method COL_TYPE_ENUM.COL_INT, stmt_format COL_TYPE_ENUM.COL_INT, sel_currency COL_TYPE_ENUM.COL_TABLE, sel_delivery_type COL_TYPE_ENUM.COL_TABLE account_info COL_TYPE_ENUM.COL_TABLE account_target_balances COL_TYPE_ENUM.COL_TABLE account_services COL_TYPE_ENUM.COL_TABLE account_signatory COL_TYPE_ENUM.COL_TABLE account_group_member COL_TYPE_ENUM.COL_TABLE ASSOCIATED_GUI_PROCESS: This is the same as using the Account Editor in the Reference Manager. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- intable - A table with a single row populated with the necessary fields to update an account. See method description for more details on this table.

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException - This method throws an OException on any error.

**AvsFunction:** REF_UpdateAccount

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table acct; acct = Ref.retrieveAccount(Ref.getValue(SHM_USR_TABLES_ENUM.ACCOUNT_TABLE, "NOVA-55555")); acct.setString("description", 1, "To test update account OpenJvs func"); Ref.updateAccount(acct); acct.destroy(); } }

### `linkAccountToParty`

```java
public static int linkAccountToParty(int account_id, int party_id) throws OException
```

This function links an ACCOUNT to a PARTY. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- account_id - the account id
- party_id - the business unit id

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** REF_LinkAccountToParty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing account_id=20075, existing party_id=20076 retval = RefBase.linkAccountToParty(20075, 20076); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nTest has failed !")); } } }

### `unLinkAccountFromParty`

```java
public static int unLinkAccountFromParty(int account_id, int party_id) throws OException
```

This function unlinks an ACCOUNT from a PARTY. The function string dbRetrieveErrorInfo (int retval, string app_msg) can be utilized to retrieve a string from the database connection containing error information. This function should be called when anything other than OLF_RETURN_CODE.OLF_RETURN_SUCCEED is returned from a database operation. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- account_id - the account id
- party_id - the business unit id

**Returns:** In V7.0 and above, the standard function return codes are OLF_RETURN_CODE.OLF_RETURN_SUCCEED and OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE. If a database failure message can be returned, use OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR and OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR. Prior to V7.0 systems using Sybase may return these enumerations: DB_RETURN_CODE.SYB_RETURN_SUCCEED DB_RETURN_CODE.SYB_RETURN_APP_FAILURE SYB_RETURN_DB_FATAL SYB_RETURN_DB_RETRYABLE

**Throws**
- OException

**AvsFunction:** REF_UnLinkAccountFromParty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing account_id = 20075, existing party_id = 20076 retval = RefBase.unLinkAccountFromParty(20075, 20076); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nTest has failed !")); } } }

### `retrieveSettleInstruction`

```java
public static Table retrieveSettleInstruction(int settle_id) throws OException
```

The function retrieves all SETTLE INSTRUCTION information by ID. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- settle_id - Only one argument settle_id (integer) is passed to the function.

**Returns:** The function returns a table on success, which contains all information of the settlement instruction. It returns NULL on failure.

**Throws**
- OException

**AvsFunction:** REF_RetrieveSettleInstruction

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table settle; settle = RefBase.retrieveSettleInstruction(20079); // settle_id=20079 settle.viewTable(); settle.destroy(); } }

### `addNewSettleInstruction`

```java
public static int addNewSettleInstruction( Table intable) throws OException
```

The function creates and saves a new SETTLEMENT INSTRUCTION. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- intable - One argument intable (Table) is passed to the function. It has one row with following columns : ( settle_id COL_TYPE_ENUM.COL_INT, // settle_id=0 settle_status COL_TYPE_ENUM.COL_INT, settle_name COL_TYPE_ENUM.COL_STRING, party_id COL_TYPE_ENUM.COL_INT, instruct_method COL_TYPE_ENUM.COL_INT, payment_method COL_TYPE_ENUM.COL_INT, account_id COL_TYPE_ENUM.COL_INT, description COL_TYPE_ENUM.COL_STRING, start_date COL_TYPE_ENUM.COL_DATE_TIME, end_date COL_TYPE_ENUM.COL_DATE_TIME, ssi_flag COL_TYPE_ENUM.COL_INT, euro_conv_flag COL_TYPE_ENUM.COL_INT, intra_deal_flag COL_TYPE_ENUM.COL_INT, dvp_flag COL_TYPE_ENUM.COL_INT, settle_currency COL_TYPE_ENUM.COL_TABLE, settle_delivery_type COL_TYPE_ENUM.COL_TABLE, settlement_ins_group COL_TYPE_ENUM.COL_TABLE, settle_instruction_thirdparty COL_TYPE_ENUM.COL_TABLE, settle_instruction_linetext COL_TYPE_ENUM.COL_TABLE, stl_ins COL_TYPE_ENUM.COL_TABLE, stl_default_settle COL_TYPE_ENUM.COL_TABLE ) Sub-table "settle_currency" contains selected currencies, with column "currency_id", Sub-table "settle_delivery_type" contains selected delivery types, with column "delivery_type", Sub-table "settlement_ins_group" contains selected instrument groups, with column "ins_group_id", Sub-table "settle_instruction_thirdparty" has following columns : ( thirdparty_type COL_TYPE_ENUM.COL_INT, id COL_TYPE_ENUM.COL_INT, name COL_TYPE_ENUM.COL_STRING, account_num COL_TYPE_ENUM.COL_STRING, delivery_code COL_TYPE_ENUM.COL_STRING, fi_flag COL_TYPE_ENUM.COL_INT ); Sub-table "settle_instruction_linetext" has following columns : ( line_num COL_TYPE_ENUM.COL_INT, line_text COL_TYPE_ENUM.COL_STRING ); Sub-table "stl_ins" contains selected instruments, with column "ins_type", Sub-table "stl_default_settle" has columns "party_id" and "ins_type".

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** REF_AddNewSettleInstruction

**Example:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_SUCCEED OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE OLF_RETURN_DB_FATAL OLF_RETURN_DB_RETRYABLE

### `updateSettleInstruction`

```java
public static int updateSettleInstruction( Table intable) throws OException
```

The function updates information for existing SETTLEMENT INSTRUCTION. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- intable - One argument intable (Table) is passed to the function. It has one row with following columns : ( settle_id COL_TYPE_ENUM.COL_INT, // settle_id must be existing settle_status COL_TYPE_ENUM.COL_INT, settle_name COL_TYPE_ENUM.COL_STRING, party_id COL_TYPE_ENUM.COL_INT, instruct_method COL_TYPE_ENUM.COL_INT, payment_method COL_TYPE_ENUM.COL_INT, account_id COL_TYPE_ENUM.COL_INT, description COL_TYPE_ENUM.COL_STRING, start_date COL_TYPE_ENUM.COL_DATE_TIME, end_date COL_TYPE_ENUM.COL_DATE_TIME, ssi_flag COL_TYPE_ENUM.COL_INT, euro_conv_flag COL_TYPE_ENUM.COL_INT, intra_deal_flag COL_TYPE_ENUM.COL_INT, dvp_flag COL_TYPE_ENUM.COL_INT, settle_currency COL_TYPE_ENUM.COL_TABLE, settle_delivery_type COL_TYPE_ENUM.COL_TABLE, settlement_ins_group COL_TYPE_ENUM.COL_TABLE, settle_instruction_thirdparty COL_TYPE_ENUM.COL_TABLE, settle_instruction_linetext COL_TYPE_ENUM.COL_TABLE, stl_ins COL_TYPE_ENUM.COL_TABLE, stl_default_settle COL_TYPE_ENUM.COL_TABLE ) Sub-table "settle_currency" contains selected currencies, with column "currency_id", Sub-table "settle_delivery_type" contains selected delivery types, with column "delivery_type", Sub-table "settlement_ins_group" contains selected instrument groups, with column "ins_group_id", Sub-table "settle_instruction_thirdparty" has following columns : ( thirdparty_type COL_TYPE_ENUM.COL_INT, id COL_TYPE_ENUM.COL_INT, name COL_TYPE_ENUM.COL_STRING, account_num COL_TYPE_ENUM.COL_STRING, delivery_code COL_TYPE_ENUM.COL_STRING, fi_flag COL_TYPE_ENUM.COL_INT ); Sub-table "settle_instruction_linetext" has following columns : ( line_num COL_TYPE_ENUM.COL_INT, line_text COL_TYPE_ENUM.COL_STRING ); Sub-table "stl_ins" contains selected instruments, with column "ins_type", Sub-table "stl_default_settle" has columns "party_id" and "ins_type".

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** REF_UpdateSettleInstruction

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table settle = null; int retval = 0; int settleId = 20308; // the template settle instruction int currentStatus = 0; try { // retrieve the existing settle instruction settle = RefBase.retrieveSettleInstruction(settleId); // get the current status of the Settle Instruction currentStatus = settle.getInt("settle_status", 1); // Set a new settle name and clear the settle ID and status settle.setString("settle_name", 1, "New SI"); settle.setInt("settle_id", 1, 0); settle.setInt("settle_status", 1, REF_DATA_STATUS_TYPE.REF_DATA_PENDING_STATUS.toInt()); // If the loaded Settle Instruction is a template, link to the template settle ID if (currentStatus == REF_DATA_STATUS_TYPE.REF_DATA_TEMPLATE.toInt()) { settle.setInt("template_id", 1, settleId); settle.setString("settle_name", 1, "New SI From Template"); } // save the new Settle Instruction retval = RefBase.updateSettleInstruction(settle); // throw an exeption if the save fails but did not throw an exception if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ throw new OException(DBUserTable.dbRetrieveErrorInfo(retval, "Settle Instruction update failed !")); } } catch (OException oex) { OConsole.oprint("Unable to update SI " + settleId + ": " + oex.getMessage()); } finally { if (settle != null) { settle.destroy(); } } } } }

### `linkSettleInstructionToParty`

```java
public static int linkSettleInstructionToParty(int settle_id, int party_id) throws OException
```

The function links a SETTLEMENT INSTRUCTION to a PARTY. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- settle_id - the settlement instruction id
- party_id - the business unit

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** REF_LinkSettleInstructionToParty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // settle_id = 20082, party_id = 20094 retval = RefBase.linkSettleInstructionToParty(20082, 20094); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.tolnt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nTest has failed!")); } } }

### `unLinkSettleInstructionFromParty`

```java
public static int unLinkSettleInstructionFromParty(int settle_id, int party_id) throws OException
```

Unlinks a Settlement Instruction from a Party. The function string dbRetrieveErrorInfo (int retval, string app_msg) can be utilized to retrieve a string from the database connection containing error information. This function should be called when anything other than OLF_RETURN_CODE.OLF_RETURN_SUCCEED is returned from a database operation. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- settle_id - the settlement instruction id
- party_id - the business unit id

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED upon success. OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE, OLF_RETURN_DB_FATAL, OLF_RETURN_DB_RETRYABLE upon error.

**Throws**
- OException

**AvsFunction:** REF_UnLinkSettleInstructionFromParty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing settle_id = 20075, existing party_id = 20076 retval = RefBase.unLinkSettleInstructionFromParty(20075, 20076); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nTest has failed !")); } } }

### `retrieveParty`

```java
public static Table retrieveParty(int party_id) throws OException
```

Populate a table (return table) in memory with Party data from database tables. It retrieves existing Party data or initializes new party data depending on the party id passed to the function. The second parameter party_class will be ignored if the party is existing (party_id >0). Only used when new party (party_id=0), 0=Legal Entity, 1=Business Unit. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- party_id - For existing party party_id > 0, for new party party_id = 0.

**Returns:** Table contains all the party data on success, NULL on failure.

**Throws**
- OException

**AvsFunction:** REF_RetrieveParty

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table party; party = RefBase.retrieveParty(20175); party.viewTable(); party.destroy(); } }

### `createParty`

```java
public static Table createParty(int party_class) throws OException
```

Populate a table (return table) in memory with initializing party data. None MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- party_class - 0 or 1; 0=Legal Entity, 1=Business Unit.

**Returns:** The table and its sub-tables must have the following column names and data types: main table { party_id COL_TYPE_ENUM.COL_INT // COL =1 int_ext COL_TYPE_ENUM.COL_INT // COL =2 party_class COL_TYPE_ENUM.COL_INT // COL =3 party_status COL_TYPE_ENUM.COL_INT// COL =4 short_name COL_TYPE_ENUM.COL_STRING // COL =5 long_name COL_TYPE_ENUM.COL_STRING // COL =6 inputter_id COL_TYPE_ENUM.COL_INT // COL =7 not required authoriser_id COL_TYPE_ENUM.COL_INT // COL =8 not required last_update COL_TYPE_ENUM.COL_DATE_TIME // COL =9 not required party_version COL_TYPE_ENUM.COL_INT // COL =10 not required default_portfolio_id COL_TYPE_ENUM.COL_INT // COL =11 agency_activities COL_TYPE_ENUM.COL_INT // COL =12 linked_party_id COL_TYPE_ENUM.COL_INT // COL =13 parent_id COL_TYPE_ENUM.COL_INT // COL =14 parent_name COL_TYPE_ENUM.COL_STRING // COL =15 not required group_id C OL_INT // COL =16 group_name COL_TYPE_ENUM.COL_STRING// COL =17 not required legal_entity COL_TYPE_ENUM.COL_TABLE // COL =18 required by LE only business_unit COL_TA BLE // COL =19 required by BU only party_address COL_TYPE_ENUM.COL_TABLE // COL =20 party_delivery_code COL_TYPE_ENUM.COL_TABLE// COL =21 party_info COL_TYPE_ENUM.COL_TABLE // COL =22 party_credit_rating COL_TYPE_ENUM.COL_TABLE // COL =23 applied by LE only party_credit_event COL_TYPE_ENUM.COL_TABLE // COL =24 applied by LE only party_function COL_TYPE_ENUM.COL_TABLE // COL =25 applied by BU only party_broker_info COL_TYPE_ENUM.COL_TABLE // COL =26 applied by BU only } // The following are nine sub-tables: Table legal_entity { cntry_business COL_TYPE_ENUM.COL_INT cntry_incorp COL_TYPE_ENUM.COL_INT capital_adequacy COL_TYPE_ENUM.COL_INT quarterly_class COL_TYPE_ENUM.COL_INT internal_class COL_TYPE_ENUM.COL_INT sic_code COL_TYPE_ENUM.COL_INT cis_code COL_TYPE_ENUM.COL_STRING party_rating COL_TYPE_ENUM.COL_INT addr1 COL_TYPE_ENUM.COL_STRING addr2 COL_TYPE_ENUM.COL_STRING city COL_TYPE_ENUM.COL_STRING state_id COL_TYPE_ENUM.COL_INT country COL_TYPE_ENUM.COL_INT mail_code COL_TYPE_ENUM.COL_STRING phone COL_TYPE_ENUM.COL_STRING fax COL_TYPE_ENUM.COL_STRING description COL_TYPE_ENUM.COL_STRING int_ref1 COL_TYPE_ENUM.COL_STRING int_ref2 COL_TYPE_ENUM.COL_STRING int_ref3 COL_TYPE_ENUM.COL_STRING settle_netting_flag COL_TYPE_ENUM.COL_INT closeout_netting_flag COL_TYPE_ENUM.COL_INT credit_enhancement_flag COL_TYPE_ENUM.COL_INT risk_interval COL_TYPE_ENUM.COL_STRING credit_contact_id COL_TYPE_ENUM.COL_INT party_version COL_TYPE_ENUM.COL_INT duns COL_TYPE_ENUM.COL_STRING doc_required_flag COL_TYPE_ENUM.COL_INT red_code COL_TYPE_ENUM.COL_STRING } Table business_unit { addr1 COL_TYPE_ENUM.COL_STRING addr2 COL_TYPE_ENUM.COL_STRING city COL_TYPE_ENUM.COL_STRING state_id COL_TYPE_ENUM.COL_INT country COL_TYPE_ENUM.COL_INT mail_code COL_TYPE_ENUM.COL_STRING phone COL_TYPE_ENUM.COL_STRING fax COL_TYPE_ENUM.COL_STRING description COL_TYPE_ENUM.COL_STRING int_ref1 COL_TYPE_ENUM.COL_STRING int_ref2 COL_TYPE_ENUM.COL_STRING int_ref3 COL_TYPE_ENUM.COL_STRING party_version COL_TYPE_ENUM.COL_INT bic_code COL_TYPE_ENUM.COL_STRING holiday_id COL_TYPE_ENUM.COL_INT } Table party_address { default_flag COL_TYPE_ENUM.COL_INT party_address_id COL_TYPE_ENUM.COL_INT address_type COL_TYPE_ENUM.COL_INT addr1 COL_TYPE_ENUM.COL_STRING addr2 COL_TYPE_ENUM.COL_STRING city COL_TYPE_ENUM.COL_STRING state_id COL_TYPE_ENUM.COL_INT country COL_TYPE_ENUM.COL_INT mail_code COL_TYPE_ENUM.COL_STRING phone COL_TYPE_ENUM.COL_STRING fax COL_TYPE_ENUM.COL_STRING description COL_TYPE_ENUM.COL_STRING contact_id COL_TYPE_ENUM.COL_INT effective_date COL_TYPE_ENUM.COL_DATE_TIME party_address_id COL_TYPE_ENUM.COL_INT } Table party_delivery_code { delivery_type COL_TYPE_ENUM.COL_INT code COL_TYPE_ENUM.COL_STRING additional_code COL_TYPE_ENUM.COL_STRING } Table party_info { type_id COL_TYPE_ENUM.COL_INT value COL_TYPE_ENUM.COL_STRING xml_value COL_TYPE_ENUM.COL_CLOB } Table party_credit_rating { credit_source_id int rating_id int, } Table party_credit_event { credit_event_id COL_TYPE_ENUM.COL_INT credit_event_date COL_TYPE_ENUM.COL_DATE_TIME credit_event_type_id COL_TYPE_ENUM.COL_INT ref_ins_num COL_TYPE_ENUM.COL_INT credit_event_notes COL_TYPE_ENUM.COL_STRING credit_notice_date COL_TYPE_ENUM.COL_DATE_TIME } Table party_function { function_type COL_TYPE_ENUM.COL_INT } Table party_broker_info { party_broker_info_id COL_TYPE_ENUM.COL_INT prov_type COL_TYPE_ENUM.COL_INT exchange_party_id COL_TYPE_ENUM.COL_INT ins_type COL_TYPE_ENUM.COL_INT rate COL_TYPE_ENUM.COL_DOUBLE prov_unit COL_TYPE_ENUM.COL_INT currency COL_TYPE_ENUM.COL_INT pay_freq COL_TYPE_ENUM.COL_INT rate_default COL_TYPE_ENUM.COL_INT description COL_TYPE_ENUM.COL_STRING min_fee COL_TYPE_ENUM.COL_DOUBLE max_fee COL_TYPE_ENUM.COL_DOUBLE idx_group COL_TYPE_ENUM.COL_INT idx_subgroup COL_TYPE_ENUM.COL_INT applies_to COL_TYPE_ENUM.COL_INT fee_start_date COL_TYPE_ENUM.COL_DATE_TIME fee_end_date COL_TYPE_ENUM.COL_DATE_TIME }

**Throws**
- OException

**AvsFunction:** REF_CreateParty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table newBunit; int retval; newBunit = RefBase.createParty(1); // business unit's party class is 1 newBunit.setString("short_name", 1, "NEW BU FROM OpenJvs"); newBunit.setInt("group_id", 1, 20030); newBunit.setInt("int_ext", 1, 1); //1 = Ext, & party group 20030 is external retval = RefBase.addNewParty( newBunit ); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nAdd New Party has failed !" ) ); newBunit.viewTable(); newBunit.destroy(); } }

### `addNewParty`

```java
public static int addNewParty( Table intable) throws OException
```

The function saves a new PARTY into database. The format of the argument table and its sub-tables can be retrieved by executing the OpenJVS script function createParty Security: Security 2390 (Create New Pending Organization) is required to add "Auth Pending" party. Both securities 2390 and 2391 (Same User Authorize Pending Org) are required to add "Authorized" party. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- intable - A pointer to a Table in memory. It has one row and contains detail information for the PARTY that is to be added to the system. The table and its sub-tables must have the following column names and data types: Table intable { party_id COL_TYPE_ENUM.COL_INT // COL =1 int_ext COL_TYPE_ENUM.COL_INT // COL =2 party_class COL_TYPE_ENUM.COL_INT // COL =3 party_status COL_TYPE_ENUM.COL_INT// COL =4 short_name COL_TYPE_ENUM.COL_STRING // COL =5 long_name COL_TYPE_ENUM.COL_STRING // COL =6 inputter_id COL_TYPE_ENUM.COL_INT // COL =7 not required authoriser_id COL_TYPE_ENUM.COL_INT // COL =8 not required last_update COL_TYPE_ENUM.COL_DATE_TIME // COL =9 not required party_version COL_TYPE_ENUM.COL_INT // COL =10 not required default_portfolio_id COL_TYPE_ENUM.COL_INT // COL =11 agency_activities COL_TYPE_ENUM.COL_INT // COL =12 linked_party_id COL_TYPE_ENUM.COL_INT // COL =13 parent_id COL_TYPE_ENUM.COL_INT // COL =14 parent_name COL_TYPE_ENUM.COL_STRING // COL =15 not required group_id C OL_INT // COL =16 group_name COL_TYPE_ENUM.COL_STRING// COL =17 not required legal_entity COL_TYPE_ENUM.COL_TABLE // COL =18 required by LE only business_unit COL_TA BLE // COL =19 required by BU only party_address COL_TYPE_ENUM.COL_TABLE // COL =20 party_delivery_code COL_TYPE_ENUM.COL_TABLE// COL =21 party_info COL_TYPE_ENUM.COL_TABLE // COL =22 party_credit_rating COL_TYPE_ENUM.COL_TABLE // COL =23 applied by LE only party_credit_event COL_TYPE_ENUM.COL_TABLE // COL =24 applied by LE only party_function COL_TYPE_ENUM.COL_TABLE // COL =25 applied by BU only party_broker_info COL_TYPE_ENUM.COL_TABLE // COL =26 applied by BU only } // The following are nine sub-tables: Table legal_entity { cntry_business COL_TYPE_ENUM.COL_INT cntry_incorp COL_TYPE_ENUM.COL_INT capital_adequacy COL_TYPE_ENUM.COL_INT quarterly_class COL_TYPE_ENUM.COL_INT internal_class COL_TYPE_ENUM.COL_INT sic_code COL_TYPE_ENUM.COL_INT cis_code COL_TYPE_ENUM.COL_STRING party_rating COL_TYPE_ENUM.COL_INT addr1 COL_TYPE_ENUM.COL_STRING addr2 COL_TYPE_ENUM.COL_STRING city COL_TYPE_ENUM.COL_STRING state_id COL_TYPE_ENUM.COL_INT country COL_TYPE_ENUM.COL_INT mail_code COL_TYPE_ENUM.COL_STRING phone COL_TYPE_ENUM.COL_STRING fax COL_TYPE_ENUM.COL_STRING description COL_TYPE_ENUM.COL_STRING int_ref1 COL_TYPE_ENUM.COL_STRING int_ref2 COL_TYPE_ENUM.COL_STRING int_ref3 COL_TYPE_ENUM.COL_STRING settle_netting_flag COL_TYPE_ENUM.COL_INT closeout_netting_flag COL_TYPE_ENUM.COL_INT credit_enhancement_flag COL_TYPE_ENUM.COL_INT risk_interval COL_TYPE_ENUM.COL_STRING credit_contact_id COL_TYPE_ENUM.COL_INT party_version COL_TYPE_ENUM.COL_INT duns COL_TYPE_ENUM.COL_STRING doc_required_flag COL_TYPE_ENUM.COL_INT red_code COL_TYPE_ENUM.COL_STRING } Table business_unit { addr1 COL_TYPE_ENUM.COL_STRING addr2 COL_TYPE_ENUM.COL_STRING city COL_TYPE_ENUM.COL_STRING state_id COL_TYPE_ENUM.COL_INT country COL_TYPE_ENUM.COL_INT mail_code COL_TYPE_ENUM.COL_STRING phone COL_TYPE_ENUM.COL_STRING fax COL_TYPE_ENUM.COL_STRING description COL_TYPE_ENUM.COL_STRING int_ref1 COL_TYPE_ENUM.COL_STRING int_ref2 COL_TYPE_ENUM.COL_STRING int_ref3 COL_TYPE_ENUM.COL_STRING party_version COL_TYPE_ENUM.COL_INT bic_code COL_TYPE_ENUM.COL_STRING holiday_id COL_TYPE_ENUM.COL_INT } Table party_address { default_flag COL_TYPE_ENUM.COL_INT party_address_id COL_TYPE_ENUM.COL_INT address_type COL_TYPE_ENUM.COL_INT addr1 COL_TYPE_ENUM.COL_STRING addr2 COL_TYPE_ENUM.COL_STRING city COL_TYPE_ENUM.COL_STRING state_id COL_TYPE_ENUM.COL_INT country COL_TYPE_ENUM.COL_INT mail_code COL_TYPE_ENUM.COL_STRING phone COL_TYPE_ENUM.COL_STRING fax COL_TYPE_ENUM.COL_STRING description COL_TYPE_ENUM.COL_STRING contact_id COL_TYPE_ENUM.COL_INT effective_date COL_TYPE_ENUM.COL_DATE_TIME party_address_id COL_TYPE_ENUM.COL_INT } Table party_delivery_code { delivery_type COL_TYPE_ENUM.COL_INT code COL_TYPE_ENUM.COL_STRING additional_code COL_TYPE_ENUM.COL_STRING } Table party_info { type_id COL_TYPE_ENUM.COL_INT value COL_TYPE_ENUM.COL_STRING xml_value COL_TYPE_ENUM.COL_CLOB } Table party_credit_rating { credit_source_id int rating_id int, } Table party_credit_event { credit_event_id COL_TYPE_ENUM.COL_INT credit_event_date COL_TYPE_ENUM.COL_DATE_TIME credit_event_type_id COL_TYPE_ENUM.COL_INT ref_ins_num COL_TYPE_ENUM.COL_INT credit_event_notes COL_TYPE_ENUM.COL_STRING credit_notice_date COL_TYPE_ENUM.COL_DATE_TIME } Table party_function { function_type COL_TYPE_ENUM.COL_INT } Table party_broker_info { party_broker_info_id COL_TYPE_ENUM.COL_INT prov_type COL_TYPE_ENUM.COL_INT exchange_party_id COL_TYPE_ENUM.COL_INT ins_type COL_TYPE_ENUM.COL_INT rate COL_TYPE_ENUM.COL_DOUBLE prov_unit COL_TYPE_ENUM.COL_INT currency COL_TYPE_ENUM.COL_INT pay_freq COL_TYPE_ENUM.COL_INT rate_default COL_TYPE_ENUM.COL_INT description COL_TYPE_ENUM.COL_STRING min_fee COL_TYPE_ENUM.COL_DOUBLE max_fee COL_TYPE_ENUM.COL_DOUBLE idx_group COL_TYPE_ENUM.COL_INT idx_subgroup COL_TYPE_ENUM.COL_INT applies_to COL_TYPE_ENUM.COL_INT fee_start_date COL_TYPE_ENUM.COL_DATE_TIME fee_end_date COL_TYPE_ENUM.COL_DATE_TIME }

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException

**AvsFunction:** REF_AddNewParty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table newBunit; int retval; newBunit = RefBase.createParty(1); // business unit's party class is 1 newBunit.setString("short_name", 1, "NEW BU FROM OpenJvs"); newBunit.setInt("group_id", 1, 20030); newBunit.setInt("int_ext", 1, 1); //1 = Ext, & party group 20030 is external retval = RefBase.addNewParty( newBunit ); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nAdd New Party has failed !" ) ); newBunit.viewTable(); newBunit.destroy(); } }

### `updateParty`

```java
public static int updateParty( Table intable) throws OException
```

The function updates information for an existing party or created a new party. The format of the argument table and its sub-tables can be retrieved by executing the OpenJVS script function retrieveParty ; The following columns can be added to the table for processing. The columns depend on the party class. For legal entities it is the following set of possibilities party_relationship - COL_TYPE_ENUM.COL_TABLE - linking one or more business units to the legal entity. The sub-table has the following format action - COL_TYPE_ENUM.COL_STRING - ADD, MODIFY or DELETE Default - COL_TYPE_ENUM.COL_INT - 1 = Default business unit for the legal entity party_id - COL_TYPE_ENUM.COL_INT - The unique id of the business unit to link * party_personnel - COL_TYPE_ENUM.COL_TABLE - Link a user to the legal entity action - COL_TYPE_ENUM.COL_STRING - ADD or DELETE id_number - COL_TYPE_ENUM.COL_INT - The unique id of the user to link/unlink * party_notes - COL_TYPE_ENUM.COL_TABLE - Add some text to the party party_note_id - COL_TYPE_ENUM.COL_INT - unique id of the party note party_note_type - COL_TYPE_ENUM.COL_INT - the note type note_title - COL_TYPE_ENUM.COL_STRING - The title for this note. note_text - COL_TYPE_ENUM.COL_STRING - The actual text of the note for this party business_date - COL_TYPE_ENUM.COL_DATE_TIME - The julian date that applies to this note. * party_security_group - COL_TYPE_ENUM.COL_TABLE - update security group information security_group_id - COL_TYPE_ENUM.COL_INT - The security group to update. read_access - COL_TYPE_ENUM.COL_INT - The new value for the read security original_read_access - COL_TYOE_ENUM.COL_INT - The original value for the read security write_access - COL_TYPE_ENUM.COL_INT - The new value for the write security original_write_access - COL_TYOE_ENUM.COL_INT - The original value for the write security NOTE: Party Security Values read_access and write_access correspond directly with check boxes "View Only Access To Party" and ?Execute Trades Using Party? in Reference Explorer. Examples of setting valid read and write access values for a given security group id: - To set Execute Access (?View Only Access To Party?=true, ?Execute Trades Using Party?=true), set value read_access = 2 (keep checkmark) and write_access = 2 (add checkmark). - To set View Only Access (?View Only Access To Party?=true, ?Execute Trades Using Party?=false), set value read_access = 2 (add checkmark) and write_access = 0 (remove checkmark). - To remove Access (?View Only Access To Party?=false, ?Execute Trades Using Party?=false), set value read_access = -1 (remove checkmark) and write access = -1 (remove checkmark). For business units * party_relationship - COL_TYPE_ENUM.COL_TABLE - linking one or more business units to the legal entity. The sub-table has the following format action - COL_TYPE_ENUM.COL_STRING - ADD, MODIFY or DELETE Default - COL_TYPE_ENUM.COL_INT - 1 = Default business unit for the legal entity party_id - COL_TYPE_ENUM.COL_INT - The unique id of the business unit to link * party_personnel - COL_TYPE_ENUM.COL_TABLE - Link a user to thelegal entity action - COL_TYPE_ENUM.COL_STRING - ADD or DELETE id_number - COL_TYPE_ENUM.COL_INT - The unique id of the user to link/unlink * party_notes - COL_TYPE_ENUM.COL_TABLE - Add some text to the party party_note_id - COL_TYPE_ENUM.COL_INT - unique id of the party note party_note_type - COL_TYPE_ENUM.COL_INT - the note type note_title - COL_TYPE_ENUM.COL_STRING - The title for this note. note_text - COL_TYPE_ENUM.COL_STRING - The actual text of the note for this party business_date - COL_TYPE_ENUM.COL_DATE_TIME - The julian date that applies to this note. * party_security_group - COL_TYPE_ENUM.COL_TABLE - update security group information security_group_id - COL_TYPE_ENUM.COL_INT - The security group to update. read_access - COL_TYPE_ENUM.COL_INT - The new value for the read security original_read_access - COL_TYOE_ENUM.COL_INT - The original value for the read security write_access - COL_TYPE_ENUM.COL_INT - The new value for the write security original_write_access - COL_TYOE_ENUM.COL_INT - The original value for the write security NOTE: Party Security Values read_access and write_access correspond directly with check boxes "View Only Access To Party" and ?Execute Trades Using Party? in Reference Explorer. Examples of setting valid read and write access values for a given security group id: - To set Execute Access (?View Only Access To Party?=true, ?Execute Trades Using Party?=true), set value read_access = 2 (keep checkmark) and write_access = 2 (add checkmark). - To set View Only Access (?View Only Access To Party?=true, ?Execute Trades Using Party?=false), set value read_access = 2 (add checkmark) and write_access = 0 (remove checkmark). - To remove Access (?View Only Access To Party?=false, ?Execute Trades Using Party?=false), set value read_access = -1 (remove checkmark) and write access = -1 (remove checkmark). * party_settle - COL_TYPE_ENUM.COL_TABLE - Insert settlement instructions action - COL_TYPE_ENUM.COL_STRING - ADD or DELETE settle_id - COL_TYPE_ENUM.COL_INT - The unique id of the settlement instruction to add to the business unit. * party_portfolio - COL_TYPE_ENUM.COL_TABLE - Add/Delete a portfolio to a business unit action - COL_TYPE_ENUM.COL_STRING - ADD or DELETE id_number - COL_TYPE_ENUM.COL_INT - The unique id ofthe portfolio to assign to/remove from the business unit * party_account - COL_TYPE_ENUM.COL_TABLE - Add/Delete and account to a business unit. action - COL_TYPE_ENUM.COL_STRING - ADD or DELETE account_id - COL_TYPE_ENUM.COL_INT - The unique id of the account to assign to/remove from the business unit. * stl_party_conf_type - COL_TYPE_ENUM.COL_TABLE - Event Documents for the business unit action - COL_TYPE_ENUM.COL_STRING - ADD, MODIFY or DELETE default_flag - COL_TYPE_ENUM.COL_INT - 1 = Default for the business unit id_number - COL_TYPE_ENUM.COL_INT - The unique id of the event document to update on the business unit. ASSOCIATED_GUI_PROCESS: This is the same as using the Organizational Detail window in the Reference Manager or Reference Explorer to change party information. MINIMUM_SYSTEM_VERSION: V12 SECURITY: Security: 1220 - Authorize Pending Organization; 2390 - Create New Pending Organization; 2391 - Same User Authorize Pending Org; 2392 - Amend Existing Organization; 2393 - Authorize Amendment Pending Org; 2394 - Same User Auth Amend Pending Org; 2395 - Un-authorize Organization; 2396 - Reactivate Organization; 2397 - Cancel Organization Amendment; 2398 - Amend Inactive Organization;

**Parameters**
- intable - A pointer to a Table in memory. It has one row and contains detail information for the PARTY that is to be added to the system. The table and its sub-tables must have the following column names and data types: Table intable { party_id COL_TYPE_ENUM.COL_INT // COL =1 int_ext COL_TYPE_ENUM.COL_INT // COL =2 party_class COL_TYPE_ENUM.COL_INT // COL =3 party_status COL_TYPE_ENUM.COL_INT// COL =4 short_name COL_TYPE_ENUM.COL_STRING // COL =5 long_name COL_TYPE_ENUM.COL_STRING // COL =6 inputter_id COL_TYPE_ENUM.COL_INT // COL =7 not required authoriser_id COL_TYPE_ENUM.COL_INT // COL =8 not required last_update COL_TYPE_ENUM.COL_DATE_TIME // COL =9 not required party_version COL_TYPE_ENUM.COL_INT // COL =10 not required default_portfolio_id COL_TYPE_ENUM.COL_INT // COL =11 agency_activities COL_TYPE_ENUM.COL_INT // COL =12 linked_party_id COL_TYPE_ENUM.COL_INT // COL =13 parent_id COL_TYPE_ENUM.COL_INT // COL =14 parent_name COL_TYPE_ENUM.COL_STRING // COL =15 not required group_id C OL_INT // COL =16 group_name COL_TYPE_ENUM.COL_STRING// COL =17 not required legal_entity COL_TYPE_ENUM.COL_TABLE // COL =18 required by LE only business_unit COL_TA BLE // COL =19 required by BU only party_address COL_TYPE_ENUM.COL_TABLE // COL =20 party_delivery_code COL_TYPE_ENUM.COL_TABLE// COL =21 party_info COL_TYPE_ENUM.COL_TABLE // COL =22 party_credit_rating COL_TYPE_ENUM.COL_TABLE // COL =23 applied by LE only party_credit_event COL_TYPE_ENUM.COL_TABLE // COL =24 applied by LE only party_function COL_TYPE_ENUM.COL_TABLE // COL =25 applied by BU only party_broker_info COL_TYPE_ENUM.COL_TABLE // COL =26 applied by BU only } // The following are nine sub-tables: Table legal_entity { cntry_business COL_TYPE_ENUM.COL_INT cntry_incorp COL_TYPE_ENUM.COL_INT capital_adequacy COL_TYPE_ENUM.COL_INT quarterly_class COL_TYPE_ENUM.COL_INT internal_class COL_TYPE_ENUM.COL_INT sic_code COL_TYPE_ENUM.COL_INT cis_code COL_TYPE_ENUM.COL_STRING party_rating COL_TYPE_ENUM.COL_INT addr1 COL_TYPE_ENUM.COL_STRING addr2 COL_TYPE_ENUM.COL_STRING city COL_TYPE_ENUM.COL_STRING state_id COL_TYPE_ENUM.COL_INT country COL_TYPE_ENUM.COL_INT mail_code COL_TYPE_ENUM.COL_STRING phone COL_TYPE_ENUM.COL_STRING fax COL_TYPE_ENUM.COL_STRING description COL_TYPE_ENUM.COL_STRING int_ref1 COL_TYPE_ENUM.COL_STRING int_ref2 COL_TYPE_ENUM.COL_STRING int_ref3 COL_TYPE_ENUM.COL_STRING settle_netting_flag COL_TYPE_ENUM.COL_INT closeout_netting_flag COL_TYPE_ENUM.COL_INT credit_enhancement_flag COL_TYPE_ENUM.COL_INT risk_interval COL_TYPE_ENUM.COL_STRING credit_contact_id COL_TYPE_ENUM.COL_INT party_version COL_TYPE_ENUM.COL_INT duns COL_TYPE_ENUM.COL_STRING doc_required_flag COL_TYPE_ENUM.COL_INT red_code COL_TYPE_ENUM.COL_STRING } Table business_unit { addr1 COL_TYPE_ENUM.COL_STRING addr2 COL_TYPE_ENUM.COL_STRING city COL_TYPE_ENUM.COL_STRING state_id COL_TYPE_ENUM.COL_INT country COL_TYPE_ENUM.COL_INT mail_code COL_TYPE_ENUM.COL_STRING phone COL_TYPE_ENUM.COL_STRING fax COL_TYPE_ENUM.COL_STRING description COL_TYPE_ENUM.COL_STRING int_ref1 COL_TYPE_ENUM.COL_STRING int_ref2 COL_TYPE_ENUM.COL_STRING int_ref3 COL_TYPE_ENUM.COL_STRING party_version COL_TYPE_ENUM.COL_INT bic_code COL_TYPE_ENUM.COL_STRING holiday_id COL_TYPE_ENUM.COL_INT } Table party_address { default_flag COL_TYPE_ENUM.COL_INT party_address_id COL_TYPE_ENUM.COL_INT address_type COL_TYPE_ENUM.COL_INT addr1 COL_TYPE_ENUM.COL_STRING addr2 COL_TYPE_ENUM.COL_STRING city COL_TYPE_ENUM.COL_STRING state_id COL_TYPE_ENUM.COL_INT country COL_TYPE_ENUM.COL_INT mail_code COL_TYPE_ENUM.COL_STRING phone COL_TYPE_ENUM.COL_STRING fax COL_TYPE_ENUM.COL_STRING description COL_TYPE_ENUM.COL_STRING contact_id COL_TYPE_ENUM.COL_INT effective_date COL_TYPE_ENUM.COL_DATE_TIME party_address_id COL_TYPE_ENUM.COL_INT } Table party_delivery_code { delivery_type COL_TYPE_ENUM.COL_INT code COL_TYPE_ENUM.COL_STRING additional_code COL_TYPE_ENUM.COL_STRING } Table party_info { type_id COL_TYPE_ENUM.COL_INT value COL_TYPE_ENUM.COL_STRING xml_value COL_TYPE_ENUM.COL_CLOB } Table party_credit_rating { credit_source_id int rating_id int, } Table party_credit_event { credit_event_id COL_TYPE_ENUM.COL_INT credit_event_date COL_TYPE_ENUM.COL_DATE_TIME credit_event_type_id COL_TYPE_ENUM.COL_INT ref_ins_num COL_TYPE_ENUM.COL_INT credit_event_notes COL_TYPE_ENUM.COL_STRING credit_notice_date COL_TYPE_ENUM.COL_DATE_TIME } Table party_function { function_type COL_TYPE_ENUM.COL_INT } Table party_broker_info { party_broker_info_id COL_TYPE_ENUM.COL_INT prov_type COL_TYPE_ENUM.COL_INT exchange_party_id COL_TYPE_ENUM.COL_INT ins_type COL_TYPE_ENUM.COL_INT rate COL_TYPE_ENUM.COL_DOUBLE prov_unit COL_TYPE_ENUM.COL_INT currency COL_TYPE_ENUM.COL_INT pay_freq COL_TYPE_ENUM.COL_INT rate_default COL_TYPE_ENUM.COL_INT description COL_TYPE_ENUM.COL_STRING min_fee COL_TYPE_ENUM.COL_DOUBLE max_fee COL_TYPE_ENUM.COL_DOUBLE idx_group COL_TYPE_ENUM.COL_INT idx_subgroup COL_TYPE_ENUM.COL_INT applies_to COL_TYPE_ENUM.COL_INT fee_start_date COL_TYPE_ENUM.COL_DATE_TIME fee_end_date COL_TYPE_ENUM.COL_DATE_TIME }

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException

**AvsFunction:** REF_UpdateParty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table party, party_info, bunit; int retval, row; party = Ref.retrieveParty(20175); // party id# 20175 is business unit bunit = party.getTable("business_unit", 1); bunit.setString("description", 1, "Testing OpenJvs func RefBase.updateParty()"); party_info = party.getTable("party_info", 1); row = party_info.addRow(); party_info.setInt(1, row, 20041); party_info.setString(2, row, "trader1"); row = party_info.unsortedFindInt(1, 20038); if (row > 0){ party_info.setClob(3, row, "I am testing Clob party info from OpenJvs"); } retval = Ref.updateParty(party); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "\nREF_UpdateParty has failed !")); } party.destroy(); } }

### `moveParty`

```java
public static int moveParty(int party_id, int to_parent_id, int to_group_id) throws OException
```

Move a party under different parent party in the same party group or move a party to the different party group. None MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- party_id - It is the existing party and it will be moved.
- to_parent_id - It is the new parent party. If it is zero, then there is no parent party.
- to_group_id - It is the party group. It is either new or current one.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure

**Throws**
- OException

**AvsFunction:** REF_MoveParty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = RefBase.moveParty(20385, 20154, 20014); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "\nREF_MoveParty() has failed !")); } } }

### `moveLegalEntityAndLinkedBUs`

```java
public static int moveLegalEntityAndLinkedBUs(java.lang.String legal_entity, java.lang.String to_party_group) throws OException
```

Move a Legal Entity along with linked Business Units to new party group. Legal Entity and Party Group have to be both internal or both external. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- legal_entity - It is the short name of existing legal entity.
- to_party_group - It is the name of party group in which LE will be moved in.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException

**AvsFunction:** REF_MoveLegalEntityAndLinkedBUs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = RefBase.moveLegalEntityAndLinkedBUs("TEST LE", "XYZ Party Group"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "\nREF_ MoveLegalEntityAndLinkedBUs() has failed !")); } } }

### `newPortfolioTable`

```java
public static Table newPortfolioTable() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** REF_NewPortfolioTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table portfolio; portfolio = RefBase.newPortfolioTable(); portfolio.viewTable(); portfolio.destroy(); } }

### `retrievePortfolio`

```java
public static Table retrievePortfolio(int portfolio_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- portfolio_id -

**Throws**
- OException

**AvsFunction:** REF_RetrievePortfolio

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table portfolio; int portfolio_id; portfolio_id = 80008; portfolio = RefBase.retrievePortfolio(portfolio_id); portfolio.viewTable(); portfolio.destroy(); } }

### `createPortfolio`

```java
public static int createPortfolio( Table intable) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- intable -

**Throws**
- OException

**AvsFunction:** REF_CreatePortfolio

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table newPfolio; int retval; newPfolio = RefBase.newPortfolioTable(); newPfolio.setString("name", 1, "New pfolio from OpenJVS"); newPfolio.setInt("restricted", 1, 1); retval = RefBase.createPortfolio(newPfolio); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ SQLHandle ssql = DBMaint.ssqlNew(); OConsole.oprint (DBMaint.retrieveErrorInfo(ssql, retval, "\nAdd New Portfolio has failed !" ) ); } newPfolio.viewTable(); newPfolio.destroy(); } }

### `updatePortfolio`

```java
public static int updatePortfolio( Table intable) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- intable -

**Throws**
- OException

**AvsFunction:** REF_UpdatePortfolio

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table portfolio, work_tbl; int retval; portfolio = RefBase.retrievePortfolio(20043); portfolio.setString("long_name", 1, "The portfolio to test update from OpenJVS"); work_tbl = portfolio.getTable("index_selected", 1); work_tbl.addNumRows(2); work_tbl.setInt(1, 1, 1020019); work_tbl.setInt(1, 2, 1020021); retval = RefBase.updatePortfolio(portfolio); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ SQLHandle ssql = DBMaint.ssqlNew(); OConsole.oprint(DBMaint.retrieveErrorInfo(ssql, retval, "\nUpdate Portfolio has failed !")); } portfolio.viewTable(); portfolio.destroy(); } }

### `linkPortfolioToParty`

```java
public static int linkPortfolioToParty(int portfolio_id, int party_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- portfolio_id -
- party_id -

**Throws**
- OException

**AvsFunction:** REF_LinkPortfolioToParty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = RefBase.linkPortfolioToParty(20043, 20156); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ SQLHandle ssql = DBMaint.ssqlNew(); OConsole.oprint(DBMaint.retrieveErrorInfo(ssql, retval, "\nLinking Portfolio to Party has failed !" )); } } }

### `unlinkPortfolioFromParty`

```java
public static int unlinkPortfolioFromParty(int portfolio_id, int party_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- portfolio_id -
- party_id -

**Throws**
- OException

**AvsFunction:** REF_UnlinkPortfolioFromParty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing portfolio_id=20064, existing party_id=20068 retval = RefBase.unlinkPortfolioFromParty(20064, 20068); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nUnlink Portfolio From Party has failed!")); } } }

### `linkPortfolioToPortfolioGroup`

```java
public static int linkPortfolioToPortfolioGroup(int portfolio_id, int portfolio_group_id) throws OException
```

No description documented.

**Throws**
- OException

### `unlinkPortfolioFromPortfolioGroup`

```java
public static int unlinkPortfolioFromPortfolioGroup(int portfolio_id, int portfolio_group_id) throws OException
```

No description documented.

**Throws**
- OException

### `getLicenseData`

```java
public static Table getLicenseData() throws OException
```

This function retrieves the system licensing information and returns this information in a table containing 4 other tables: General Data, License Limit Data, Feature Data, and License Types. GUI: System Monitor Screen -> System tab -> Licensing tab. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** Freeable Table on Success. 0 on Failure. Table returned contains 4 sub-tables: 1) General Data Table - contains two columns: General Data (name) and Value (value). 2) License Limit Table - contains three columns: Limit Type (limit_type_str), License Type (license_type_str), and User Limit (count). 3) Feature Data Table - contains two columns: Feature Name (name)and Feature Expire Date (feature_expire_date). 4) License Types- contains the following two columns: license_type and license_type_name. It's a list of all available license types on the system. Note: Columns specified above as: Column Title (Column Name)

**Throws**
- OException

**AvsFunction:** REF_GetLicenseData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = RefBase.getLicenseData(); table.viewTable(); table.destroy(); } }

### `importEXPORTRunDefinition`

```java
public static int importEXPORTRunDefinition(java.lang.String definition_name) throws OException
```

This function allows a user to import and export data, such as Party, Personnel, and Transactions, using a standard data format for CSV and XML. The saved Definition_name, specified by the user, determines whether data is exported from Endur/Findur or imported to Endur/Findur. It also determines the source or destination file and the format of the data. The user can override various attributes of a given Definition by passing them as parameters. This function is used whenever data needs to be exported from Endur/Findur, or imported to Endur/Findur, using the OpenLink standard format for CSV and XML data. This function does not manipulate any of the parameter arguments. ASSOCIATED_GUI_PROCESS: GUI: This functionality exists via the Standard Import/Export GUI, which is located in the Operations Manager. It also exists on the Associations GUI which can be found from the various screens that allow exporting and importing of data. MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security privilege 38000 is required to run this function.

**Parameters**
- definition_name - The name of the Standard Import/Export Definition to execute.

**Returns:** This method returns 1 on success or 0 on a failure

**Throws**
- OException - This method throws an OException when there is an error.

**AvsFunction:** IMPORT_EXPORT_RunDefinitionWithFileAndParams

**Example:** package com.customer; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { String definitionName, fileName; // Export the following defintion. Note: this doesn't // do anything unless the definition is configured properly definitionName = "STD_EXPORT Currency"; Ref.importEXPORTRunDefinition(definitionName); fileName = Ref.importExportGetDefinitionFileName(definitionName); Ask.ok("Currencies exported to file " + fileName); return; } }

### `importEXPORTRunDefinition`

```java
public static int importEXPORTRunDefinition(java.lang.String definition_name, java.lang.String file_name) throws OException
```

This function allows a user to import and export data, such as Party, Personnel, and Transactions, using a standard data format for CSV and XML. The saved Definition_name, specified by the user, determines whether data is exported from Endur/Findur or imported to Endur/Findur. It also determines the source or destination file and the format of the data. The user can override various attributes of a given Definition by passing them as parameters. This function is used whenever data needs to be exported from Endur/Findur, or imported to Endur/Findur, using the OpenLink standard format for CSV and XML data. This function does not manipulate any of the parameter arguments. ASSOCIATED_GUI_PROCESS: GUI: This functionality exists via the Standard Import/Export GUI, which is located in the Operations Manager. It also exists on the Associations GUI which can be found from the various screens that allow exporting and importing of data. MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security privilege 38000 is required to run this function.

**Parameters**
- definition_name - The name of the Standard Import/Export definition to execute.
- file_name - The name of the file to import from or export to.

**Returns:** This method returns 1 on success or 0 on a failure

**Throws**
- OException - This method throws an OException when there is an error.

**AvsFunction:** IMPORT_EXPORT_RunDefinitionWithFileAndParams

**Example:** package com.customer; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { String definitionName, fileName; // Export the following defintion. Note: this doesn't // do anything unless the definition is configured properly definitionName = "STD_EXPORT Currency"; fileName = Ref.importExportGetDefinitionFileName(definitionName); Ref.importEXPORTRunDefinition(definitionName, fileName); Ask.ok("Currencies exported to file " + fileName); return; } }

### `importEXPORTRunDefinition`

```java
public static int importEXPORTRunDefinition(java.lang.String definition_name, java.lang.String file_name, Table params_table) throws OException
```

This function allows a user to import and export data, such as Party, Personnel, and Transactions, using a standard data format for CSV and XML. The saved Definition_name, specified by the user, determines whether data is exported from Endur/Findur or imported to Endur/Findur. It also determines the source or destination file and the format of the data. The user can override various attributes of a given Definition by passing them as parameters. This function is used whenever data needs to be exported from Endur/Findur, or imported to Endur/Findur, using the OpenLink standard format for CSV and XML data. This function does not manipulate any of the parameter arguments. ASSOCIATED_GUI_PROCESS: GUI: This functionality exists via the Standard Import/Export GUI, which is located in the Operations Manager. It also exists on the Associations GUI which can be found from the various screens that allow exporting and importing of data. MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security privilege 38000 is required to run this function.

**Parameters**
- definition_name - The name of the Standard Import/Export definition to execute.
- file_name - The name of the file to import from or export to.
- params_table - The table containing the import/export parameters.

**Returns:** This method returns 1 on success or 0 on a failure

**Throws**
- OException - This method throws an OException when there is an error.

**AvsFunction:** IMPORT_EXPORT_RunDefinitionWithFileAndParams

**Example:** package com.customer; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int adapterId, impExp; String definitionName, fileName; Table paramsTable; // The name of the file to export the data to fileName = "C:\\temp\\STD_Export_Currencies.xml"; // The adapter id is the numeric representation of the type_name column // in the dtb_definition table. This is the type of data that is // being imported or exported definitionName = "STD_EXPORT Currency"; adapterId = Ref.importExportGetDefinitionDataType(definitionName); impExp = Ref.importExportGetDefinitionMode(definitionName); // get the parameters and set the currencies to be exported // The parameter names can be found by viewing the paramsTable // or by loading the definition in the standard import/export window paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterId, impExp, paramsTable); Ref.importExportSetParamsTableColVal(paramsTable, "Currency Name", "USD+GBP"); // Run the export definition Ref.importEXPORTRunDefinition(definitionName, fileName, paramsTable); // clean up the params table paramsTable.destroy(); return; } }

### `importEXPORTRunDefinition`

```java
public static int importEXPORTRunDefinition(java.lang.String definition_name, java.lang.String file_name, Table params_table, java.lang.String format_adapter) throws OException
```

This function allows a user to import and export data, such as Party, Personnel, and Transactions, using a standard data format for CSV and XML. The saved Definition_name, specified by the user, determines whether data is exported from Endur/Findur or imported to Endur/Findur. It also determines the source or destination file and the format of the data. The user can override various attributes of a given Definition by passing them as parameters. This function is used whenever data needs to be exported from Endur/Findur, or imported to Endur/Findur, using the OpenLink standard format for CSV and XML data. This function does not manipulate any of the parameter arguments. To fully understand the usage of this function, users should be familiar with the Standard Import/Export Screen, found in the Operations Manager. Prerequisites: The user must have Standard Import/Export Definitions defined. ASSOCIATED_GUI_PROCESS: GUI: This functionality exists via the Standard Import/Export GUI, which is located in the Operations Manager. It also exists on the Associations GUI which can be found from the various screens that allow exporting and importing of data. MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security privilege 38000 is required to run this function.

**Parameters**
- definition_name - This is the name of the Standard Import/Export Definition to run. Through our Standard Import/Export User Interface, users have the ability to define a Definition. A Definition contains key information, such as: -the data that is to be gathered for export, or processed for an import. Examples are Party, Personnel, and Transaction. -the format of the data that is exported or imported, such as CSV and XML. -whether data is to be exported or imported. -the file that is written to or read from. -the OpenJVS processing script that allow user customization of the data. This parameter must contain the name of an existing Standard Import/Export Definition.
- file_name - This is the complete path of the file name to which the exported data will be written to, or the imported data will be read from.
- params_table - Contents of this table allow users to override the parameters of a given Standard Transport Definition before running it. Importing or exporting data, such as Party, Personnel, and Transaction, each requires certain parameters in order to process correctly. It is these parameter values in a Definition that users can override by specifying the new values in the parameter table. The following illustrates the columns of this table and provides an example: param_name param_value ---------- ----------- Party Name OLF-BU param_name This is the name of the parameter that the user wishes to modify param_value This is the new value for the specified parameter that the user wishes to set.
- format_adapter - This is the name of the Data Format Adapter, which specifies the format of the transported data. Valid values are either "CSV" or "XML".

**Returns:** This method returns 1 on success or 0 on a failure

**Throws**
- OException - This method throws an OException when there is an error.

**AvsFunction:** IMPORT_EXPORT_RunDefinitionWithFileAndParams

**Example:** package com.customer; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int adapterId, impExp; String definitionName, fileName; Table paramsTable; // The name of the file to export the data to fileName = "C:\\temp\\STD_Export_Currencies.csv"; // The adapter id is the numeric representation of the type_name column // in the dtb_definition table. This is the type of data that is // being imported or exported definitionName = "STD_EXPORT Currency"; adapterId = Ref.importExportGetDefinitionDataType(definitionName); impExp = Ref.importExportGetDefinitionMode(definitionName); // get the parameters and set the currencies to be exported // The parameter names can be found by viewing the paramsTable // or by loading the definition in the standard import/export window paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterId, impExp, paramsTable); Ref.importExportSetParamsTableColVal(paramsTable, "Currency Name", "USD+GBP+DEM"); // Run the export definition Ref.importEXPORTRunDefinition(definitionName, fileName, paramsTable, "CSV"); // clean up the params table paramsTable.destroy(); return; } }

### `savePartyAgreementDocument`

```java
public static int savePartyAgreementDocument(int party_agreement_id, java.lang.String agreement_doc_filename, int store_in_database) throws OException
```

This function will associate a document with a Party Agreement. If store_in_database is FALSE, then the filename is stored as a link (it points to the file). If it is TRUE, then the document is stored in the database. The document can be viewed from the GUI. This functionality is available on the Party Agreement maintenance screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- party_agreement_id - The Party Agreement to link the document to.
- agreement_doc_filename - The complete path and filename of the document.
- store_in_database - Specifies whether the document should just be linked or should be loaded into the database.

**Returns:** Returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, and any OLF failure code on failure as appropriate.

**Throws**
- OException

**AvsFunction:** REF_SavePartyAgreementDocument

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RefBase.savePartyAgreementDocument(20001, "C:\\Temp\\Party_Agreement_For_OLF.doc", 1); } }

### `userDATAWORKSHEETGetColKey`

```java
@Deprecated public static int userDATAWORKSHEETGetColKey(java.lang.String data_column_name, Table properties_table) throws OException
```

Deprecated.

**Parameters**
- data_column_name - data_column_name-Name of a column in the data table to determine if it is a key
- properties_table - properties_table-Table containing attribute information about the columns in the data table.

**Returns:** Returns 1 if the column is a key. Returns 0 if the column is not a key or it is not present in the data table.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetColKey

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETGetColReadOnly`

```java
@Deprecated public static int userDATAWORKSHEETGetColReadOnly(java.lang.String data_column_name, Table properties_table) throws OException
```

Deprecated.

**Parameters**
- data_column_name - Name of a column in the data table to determine if it is read only
- properties_table - Table containing attribute information about the columns in the data table.

**Returns:** Returns 1 if the column is read only. Returns 0 if the column is not read only or it is not present in the data table.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetColReadOnly

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETGetData`

```java
@Deprecated public static Table userDATAWORKSHEETGetData() throws OException
```

Deprecated.

**Returns:** Extracts The data table from the argt table that is passed to the "save" script

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetData

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETGetDefinitionName`

```java
@Deprecated public static java.lang.String userDATAWORKSHEETGetDefinitionName() throws OException
```

Deprecated.

**Returns:** On success it returns the name of the User Data Worksheet Definition associated with this Retrieve Script. On failure it returns NULL.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetDefinitionName

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETGetUserTableName`

```java
@Deprecated public static java.lang.String userDATAWORKSHEETGetUserTableName(java.lang.String user_data_definition_name) throws OException
```

Deprecated.

**Parameters**
- user_data_definition_name - This is the name of a User Data Worksheet Definition.

**Returns:** On success it returns a STRING containing the name of the User Table associated with the User Data Worksheet Definition, which has been created by the User Data Worksheet Definition Wizard. On failure it returns NULL.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetUserTableName

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETFillProperties`

```java
@Deprecated public static int userDATAWORKSHEETFillProperties(java.lang.String user_data_definition_name, java.lang.String user_table_name, Table properties_table) throws OException
```

Deprecated.

**Parameters**
- user_data_definition_name - This is the name of a User Data Worksheet Definition created by the User Data Worksheet Definition Wizard.
- user_table_name - This is the name of the User Table associated with the User Data Worksheet Definition
- properties_table - Table , This is the table filled by the function. This table will specify the read only columns and the key columns if any, of the User Table.

**Returns:** On success it returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED. On failure it returns OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_FillProperties

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETGetAuxiliaryData`

```java
@Deprecated public static Table userDATAWORKSHEETGetAuxiliaryData() throws OException
```

Deprecated.

**Returns:** On success it returns a table. On failure it returns NULL.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetAuxiliaryData

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETGetCallbackAction`

```java
@Deprecated public static int userDATAWORKSHEETGetCallbackAction() throws OException
```

Deprecated.

**Returns:** On success it returns the action which is one of the following. ENUM_UDW_ACTION.UDW_INIT_ACTION = 1 ENUM_UDW_ACTION.UDW_EDIT_ACTION = 2 ENUM_UDW_ACTION.UDW_SAVE_ACTION = 3 On failure it returns ENUM_UDW_ACTION.UDW_ACTION_NONE = 0.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetCallbackAction

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETGetCallbackCol`

```java
@Deprecated public static int userDATAWORKSHEETGetCallbackCol() throws OException
```

Deprecated.

**Returns:** On success it returns the number of a column in the data table. On failure it returns 0.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetCallbackCol

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETGetCallbackEvent`

```java
@Deprecated public static int userDATAWORKSHEETGetCallbackEvent() throws OException
```

Deprecated.

**Returns:** On success it returns the event. This is one of the following. ENUM_UDW_EVENT.UDW_ADD_ROW_EVENT = 1 ENUM_UDW_EVENT.UDW_CLICK_EVENT = 2 ENUM_UDW_EVENT.UDW_COMBO_BOX_EVENT = 3 ENUM_UDW_EVENT.UDW_CUSTOM_BUTTON_EVENT = 4 ENUM_UDW_EVENT.UDW_DBLCLICK_EVENT = 5 ENUM_UDW_EVENT.UDW_DISPLAY_PICKLIST_EVENT = 6 ENUM_UDW_EVENT.UDW_FKEY_EVENT = 7 ENUM_UDW_EVENT.UDW_RV_MESSAGE_EVENT = 8 ENUM_UDW_EVENT.UDW_TED_EVENT = 9 ENUM_UDW_EVENT.UDW_TIMER_EVENT = 10 ENUM_UDW_EVENT.UDW_TREEVIEW_POSTPROCESS_EVENT = 11 ENUM_UDW_EVENT.UDW_VALUE_CHANGED_EVENT = 12 On failure it returns ENUM_UDW_EVENT.UDW_EVENT_NONE = 0.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetCallbackEvent

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETGetCallbackRow`

```java
@Deprecated public static int userDATAWORKSHEETGetCallbackRow() throws OException
```

Deprecated.

**Returns:** On success it returns the number of a row in the data table. On failure it returns 0.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetCallbackRow

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETGetLayoutInstanceId`

```java
@Deprecated public static int userDATAWORKSHEETGetLayoutInstanceId() throws OException
```

Deprecated.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetLayoutInstanceId

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETGetProperties`

```java
@Deprecated public static Table userDATAWORKSHEETGetProperties() throws OException
```

Deprecated.

**Returns:** Returns the properties table previously constructed by the function userDATAWORKSHEETInitProperties ().

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetProperties

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETInitGlobalProperties`

```java
@Deprecated public static Table userDATAWORKSHEETInitGlobalProperties() throws OException
```

Deprecated.

**Returns:** A table with columns but no rows. This table is meant to be filled in by the script with attribute information concerning the User Data Worksheet Definition, which information is not specific to columns in the data table.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_InitGlobalProperties

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETInitProperties`

```java
@Deprecated public static Table userDATAWORKSHEETInitProperties() throws OException
```

Deprecated.

**Returns:** Returns an empty properties table.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_InitProperties

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETRemoveStateColumns`

```java
@Deprecated public static int userDATAWORKSHEETRemoveStateColumns( Table table) throws OException
```

Deprecated.

**Parameters**
- table - table containing the additional state columns.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_RemoveStateColumns

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETSaveUserTable`

```java
@Deprecated public static int userDATAWORKSHEETSaveUserTable( Table data_table, Table properties_table) throws OException
```

Deprecated.

**Parameters**
- data_table - Table of data.
- properties_table - Table containing attribute information about the columns in the data table.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SaveUserTable

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETSetAreaForExtraButtons`

```java
@Deprecated public static int userDATAWORKSHEETSetAreaForExtraButtons( Table global_properties_table, int lbox_y_origin_increment) throws OException
```

Deprecated.

**Parameters**
- global_properties_table - Table containing attribute information which is not related to columns in the data table.
- lbox_y_origin_increment -

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetAreaForExtraButtons

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETSetColFormattedString`

```java
@Deprecated public static int userDATAWORKSHEETSetColFormattedString(java.lang.String data_column_name, Table data_table, Table properties_table, int ref_id) throws OException
```

Deprecated.

**Parameters**
- data_column_name - Name of an integer column in the data table to be formatted with a reference id.
- data_table - This is the table for which the column will be formatted according to the passed in reference id.
- properties_table - This is the table which holds properties for individual columns of the data table. It must be created by the function userDATAWORKSHEETInitProperties ().
- ref_id - This must be a valid REF_ID.

**Returns:** On success it returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED. On failure it returns OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetColFormattedString

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETSetColKey`

```java
@Deprecated public static int userDATAWORKSHEETSetColKey(java.lang.String data_column_name, Table data_table, Table properties_table) throws OException
```

Deprecated.

**Parameters**
- data_column_name - This is the name of a column in the data table to set as a key column
- data_table - Table of data containing the specified column to be set as a key
- properties_table - Table containing attribute information about the columns in the data table.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetColKey

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETSetColReadOnly`

```java
@Deprecated public static int userDATAWORKSHEETSetColReadOnly(java.lang.String data_column_name, Table data_table, Table properties_table) throws OException
```

Deprecated.

**Parameters**
- data_column_name - This is the name of a column in the data table to set as a read only column
- data_table - Table of data containing the specified column to be set as a read only column
- properties_table - Table containing attribute information about the columns in the data table.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetColReadOnly

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETSetDataAndProperties`

```java
@Deprecated public static int userDATAWORKSHEETSetDataAndProperties( Table data_table, Table properties_table) throws OException
```

Deprecated.

**Parameters**
- data_table - Table of data.
- properties_table - Table containing attribute information about the columns in the data table.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetDataAndProperties

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETSetDisableAddRow`

```java
@Deprecated public static int userDATAWORKSHEETSetDisableAddRow( Table global_properties_table) throws OException
```

Deprecated.

**Parameters**
- global_properties_table - Table containing attribute information which is not related to columns in the data table.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetDisableAddRow

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETSetDisableDelRow`

```java
@Deprecated public static int userDATAWORKSHEETSetDisableDelRow( Table global_properties_table) throws OException
```

Deprecated.

**Parameters**
- global_properties_table - Table containing attribute information which is not related to columns in the data table.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetDisableDelRow

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETSetDisableReload`

```java
@Deprecated public static int userDATAWORKSHEETSetDisableReload( Table global_properties_table) throws OException
```

Deprecated.

**Parameters**
- global_properties_table - Table containing attribute information which is not related to columns in the data table.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetDisableReload

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETSetDisableSave`

```java
@Deprecated public static int userDATAWORKSHEETSetDisableSave( Table global_properties_table) throws OException
```

Deprecated.

**Parameters**
- global_properties_table - Table containing attribute information which is not related to columns in the data table.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetDisableSave

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETSetPicklistValues`

```java
@Deprecated public static int userDATAWORKSHEETSetPicklistValues( Table edit_script_table) throws OException
```

Deprecated.

**Parameters**
- edit_script_table - A table of picklist values created by the Edit script.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetPicklistValues

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETSetRowInserted`

```java
@Deprecated public static int userDATAWORKSHEETSetRowInserted( Table table, int row) throws OException
```

Deprecated.

**Parameters**
- table - Table , The data table.
- row - int , the number of the new row just added to the table.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetRowInserted

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETSetRowUpdated`

```java
@Deprecated public static int userDATAWORKSHEETSetRowUpdated( Table table, int row) throws OException
```

Deprecated.

**Parameters**
- table - Table , The data table.
- row - int , the number of the row that has been updated.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetRowUpdated

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETSetWindowTitle`

```java
@Deprecated public static int userDATAWORKSHEETSetWindowTitle( Table global_properties_table, java.lang.String window_title) throws OException
```

Deprecated.

**Parameters**
- global_properties_table - Table , Table containing attribute information which is not related to columns in the data table.
- window_title - string * , The Screen Title.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetWindowTitle

**Example:** Deprecated function see description for details

### `createPartyAgreementTable`

```java
public static Table createPartyAgreementTable() throws OException
```

This function returns a table setup for importing party agreements. Fill the data for the party agreement in this table then use it with importPartyAgreementTable . Table Structure // main table party_agreement_id COL_TYPE_ENUM.COL_INT agreement_id COL_TYPE_ENUM.COL_INT int_party_id COL_TYPE_ENUM.COL_INT ext_party_id COL_TYPE_ENUM.COL_INT doc_status COL_TYPE_ENUM.COL_INT doc_status_date COL_TYPE_ENUM.COL_DATE_TIME cov_start_date COL_TYPE_ENUM.COL_DATE_TIME cov_end_date COL_TYPE_ENUM.COL_DATE_TIME description COL_TYPE_ENUM.COL_STRING int_ref COL_TYPE_ENUM.COL_STRING ext_ref COL_TYPE_ENUM.COL_STRING user_id COL_TYPE_ENUM.COL_INT last_update COL_TYPE_ENUM.COL_DATE_TIME version_number COL_TYPE_ENUM.COL_INT party_agreement_type_id COL_TYPE_ENUM.COL_INT initial_term_end_date COL_TYPE_ENUM.COL_DATE_TIME evergreen_type_id COL_TYPE_ENUM.COL_INT evergreen_comment COL_TYPE_ENUM.COL_STRING revision_comment COL_TYPE_ENUM.COL_STRING amend_flag COL_TYPE_ENUM.COL_INT collateral_agreement COL_TYPE_ENUM.COL_INT haircut_method COL_TYPE_ENUM.COL_INT haircut_calculator_flag COL_TYPE_ENUM.COL_INT party_agreement_name COL_TYPE_ENUM.COL_STRING contract_sign_date COL_TYPE_ENUM.COL_DATE_TIME agreement_doc_filename COL_TYPE_ENUM.COL_STRING agreement_doc_nodeid COL_TYPE_ENUM.COL_INT guarantor_id COL_TYPE_ENUM.COL_INT guarantor_legal_entity COL_TYPE_ENUM.COL_INT linked_party_agreement_id COL_TYPE_ENUM.COL_INT contract_draft_date COL_TYPE_ENUM.COL_DATE_TIME party_agreement_assignment COL_TYPE_ENUM.COL_TABLE doc_info COL_TYPE_ENUM.COL_TABLE party_agreement_comm COL_TYPE_ENUM.COL_TABLE party_agreement_haircut COL_TYPE_ENUM.COL_TABLE party_agreement_to_language COL_TYPE_ENUM.COL_TABLE party_agreement_collateral COL_TYPE_ENUM.COL_TABLE party_agreement_stl_criteria COL_TYPE_ENUM.COL_TABLE party_agreement_acreage_dedication COL_TYPE_ENUM.COL_TABLE party_agreement_parties COL_TYPE_ENUM.COL_TABLE party_agreement_doc_loc COL_TYPE_ENUM.COL_TABLE pa_wellhead_agreement COL_TYPE_ENUM.COL_TABLE pa_location_agreement COL_TYPE_ENUM.COL_TABLE party_agreement_ngl_kopt COL_TYPE_ENUM.COL_TABLE party_agreement_comp_analysis COL_TYPE_ENUM.COL_TABLE party_agreement_to_pa COL_TYPE_ENUM.COL_TABLE party_agreement_doc_files COL_TYPE_ENUM.COL_TABLE party_agreement_settlement_data COL_TYPE_ENUM.COL_TABLE // sub tables // party_agreement_assignment party_id COL_TYPE_ENUM.COL_INT internal_external_flag COL_TYPE_ENUM.COL_INT // doc_info type_id COL_TYPE_ENUM.COL_INT value COL_TYPE_ENUM.COL_STRING // party_agreement_comm communication_type COL_TYPE_ENUM.COL_INT party_id party_delivery_code COL_TYPE_ENUM.COL_STRING notification_id COL_TYPE_ENUM.COL_INT description COL_TYPE_ENUM.COL_STRING party_address_id COL_TYPE_ENUM.COL_INT address_type COL_TYPE_ENUM.COL_INT contact_id COL_TYPE_ENUM.COL_INT // party_agreement_haircut currency_id COL_TYPE_ENUM.COL_INT instrument_type COL_TYPE_ENUM.COL_INT max_maturity COL_TYPE_ENUM.COL_STRING haircut COL_TYPE_ENUM.COL_DOUBLE tolerance COL_TYPE_ENUM.COL_DOUBLE coll_instrument_type COL_TYPE_ENUM.COL_INT coll_max_maturity COL_TYPE_ENUM.COL_STRING // party_agreement_to_language language_title COL_TYPE_ENUM.COL_STRING effective_start_date COL_TYPE_ENUM.COL_DATE_TIME effective_end_date COL_TYPE_ENUM.COL_DATE_TIME shared_flag COL_TYPE_ENUM.COL_INT language_category_id COL_TYPE_ENUM.COL_INT language_id COL_TYPE_ENUM.COL_INT // party_agreement_collateral party_agreement_id COL_TYPE_ENUM.COL_INT valuation_currency COL_TYPE_ENUM.COL_INT collateral_threshold COL_TYPE_ENUM.COL_DOUBLE collateral_threshold_type COL_TYPE_ENUM.COL_INT rounding_amount COL_TYPE_ENUM.COL_DOUBLE rounding_rule COL_TYPE_ENUM.COL_INT min_delivery_amount COL_TYPE_ENUM.COL_DOUBLE valuation_date_sequence COL_TYPE_ENUM.COL_STRING valuation_time COL_TYPE_ENUM.COL_DATE_TIME internal_collateral_agent COL_TYPE_ENUM.COL_INT external_collateral_agent COL_TYPE_ENUM.COL_INT rights_to_reuse_flag COL_TYPE_ENUM.COL_INT substitution_rights_flag COL_TYPE_ENUM.COL_INT int_ext COL_TYPE_ENUM.COL_INT // party_agreement_acreage_dedication dedication_id COL_TYPE_ENUM.COL_INT party_agreement_id COL_TYPE_ENUM.COL_INT state_id COL_TYPE_ENUM.COL_INT county_id COL_TYPE_ENUM.COL_INT survey_desc COL_TYPE_ENUM.COL_STRING township_id COL_TYPE_ENUM.COL_INT range_id COL_TYPE_ENUM.COL_INT section_desc COL_TYPE_ENUM.COL_STRING qtr_section_desc COL_TYPE_ENUM.COL_STRING wellbore_exists COL_TYPE_ENUM.COL_INT dedicate_limits COL_TYPE_ENUM.COL_STRING acquisition_id COL_TYPE_ENUM.COL_INT lease_desc COL_TYPE_ENUM.COL_STRING version_number COL_TYPE_ENUM.COL_INT user_id COL_TYPE_ENUM.COL_INT last_update COL_TYPE_ENUM.COL_DATE_TIME // party_agreement_parties party_id COL_TYPE_ENUM.COL_INT internal_external COL_TYPE_ENUM.COL_INT // party_agreement_doc_loc party_agreement_id COL_TYPE_ENUM.COL_INT doc_party_id COL_TYPE_ENUM.COL_INT doc_party_address_id COL_TYPE_ENUM.COL_INT doc_file_comment COL_TYPE_ENUM.COL_STRING // pa_wellhead_agreement pa_wellhead_agreement_id COL_TYPE_ENUM.COL_INT party_agreement_id COL_TYPE_ENUM.COL_INT wellhead_id COL_TYPE_ENUM.COL_INT start_date COL_TYPE_ENUM.COL_DATE_TIME end_date COL_TYPE_ENUM.COL_DATE_TIME // pa_location_agreement pa_location_agreement_id COL_TYPE_ENUM.COL_INT party_agreement_id COL_TYPE_ENUM.COL_INT location_id COL_TYPE_ENUM.COL_INT start_date COL_TYPE_ENUM.COL_DATE_TIME end_date COL_TYPE_ENUM.COL_DATE_TIME // party_agreement_ngl_kopt pa_ngl_kopt_id COL_TYPE_ENUM.COL_INT process_option_name COL_TYPE_ENUM.COL_STRING party_agreement_id COL_TYPE_ENUM.COL_INT option_priority COL_TYPE_ENUM.COL_INT producer_percent COL_TYPE_ENUM.COL_DOUBLE processor_percent COL_TYPE_ENUM.COL_DOUBLE rate_schedule_id COL_TYPE_ENUM.COL_INT pipeline_id COL_TYPE_ENUM.COL_INT effective_date COL_TYPE_ENUM.COL_DATE_TIME user_id COL_TYPE_ENUM.COL_INT last_update COL_TYPE_ENUM.COL_DATE_TIME version_number COL_TYPE_ENUM.COL_INT // party_agreement_comp_analysis pa_comp_analysis_id COL_TYPE_ENUM.COL_INT pa_ngl_kopt_id COL_TYPE_ENUM.COL_INT idx_subgroup_id COL_TYPE_ENUM.COL_INT recovery_estimate COL_TYPE_ENUM.COL_DOUBLE value_per COL_TYPE_ENUM.COL_DOUBLE value_per_uom COL_TYPE_ENUM.COL_INT heat_per COL_TYPE_ENUM.COL_DOUBLE heat_per_uom COL_TYPE_ENUM.COL_INT tik_rights COL_TYPE_ENUM.COL_INT mktg_charge COL_TYPE_ENUM.COL_DOUBLE mktg_charge_uom COL_TYPE_ENUM.COL_INT mktg_currency COL_TYPE_ENUM.COL_INT user_id COL_TYPE_ENUM.COL_INT last_update COL_TYPE_ENUM.COL_DATE_TIME version_number COL_TYPE_ENUM.COL_INT party_agreement_id COL_TYPE_ENUM.COL_INT // party_agreement_to_pa party_agreement_to_pa_id COL_TYPE_ENUM.COL_INT party_agreement_id COL_TYPE_ENUM.COL_INT linked_party_agreement_id COL_TYPE_ENUM.COL_INT start_date COL_TYPE_ENUM.COL_DATE_TIME end_date COL_TYPE_ENUM.COL_DATE_TIME // party_agreement_doc_files agreement_doc_filename COL_TYPE_ENUM.COL_STRING agreement_doc_nodeid COL_TYPE_ENUM.COL_INT doc_file_comment COL_TYPE_ENUM.COL_STRING // party_agreement_settlement_data party_agreement_id COL_TYPE_ENUM.COL_INT netting_flag COL_TYPE_ENUM.COL_INT master_netting_agreement COL_TYPE_ENUM.COL_INT pymt_date_offset COL_TYPE_ENUM.COL_STRING accounting_date_offset COL_TYPE_ENUM.COL_STRING billing_cycle COL_TYPE_ENUM.COL_STRING paymnet_convention COL_TYPE_ENUM.COL_INT trigger_rights COL_TYPE_ENUM.COL_INT int_ext COL_TYPE_ENUM.COL_INT MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** A formated table to be filled with party agreement data. This table is freeable.

**Throws**
- OException

**AvsFunction:** REF_CreatePartyAgreementTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table, rtn_table; table = RefBase.createPartyAgreementTable(); // populate party agreement data rtn_table = RefBase.importPartyAgreementTable(table); table.viewTable(); rtn_table.viewTable(); } }

### `loadPartyNameFromDb`

```java
public static void loadPartyNameFromDb( Table table, int int_col_num, int str_col_num) throws OException
```

Takes a list of party ids given in dest_table and returns the short name associated with each. The number of the column containing the list of party IDs. The number of the column to receive the party short names. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table containing the list of party ids for which the short name of each will be retrieved. The table must have at least two (2) columns, one to hold the list of party ids(COL_TYPE_ENUM.COL_INT), and one to hold the returned short names (COL_TYPE_ENUM.COL_STRING).
- int_col_num -
- str_col_num -

**Throws**
- OException

**AvsFunction:** TABLE_LoadPartyNameFromDb

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, today, my_user_id, contact_len, start_row, end_row, len_total, bunit_len, ins_type_col, last_ins_type, num_trades, int_col_num = 0, str_col_num = 0; String tod_str, my_user_name, what_str, from_str, where_str, internal_contact, internal_bunit, upper_contact, lower_contact, upper_bunit, lower_bunit, info_str, last_ins_type_str; Table ab_tran; today = OCalendar.today(); tod_str = OCalendar.formatDateInt(today); my_user_name = RefBase.getUserName(); my_user_id = RefBase.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, my_user_name); // Get tran_num, internal contract and internal bunit what_str = "tran_num, internal_contact, internal_bunit, ins_type"; from_str = "ab_tran"; where_str = "tran_status = 3 and trade_flag = 1"; DBase.fixSqlStr(where_str); ab_tran = Table.tableNew(); DBaseTable.loadFromDbWithSQL(ab_tran, what_str, from_str, where_str); ab_tran.setColFormatAsRef("ins_type", SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE); // Add Some Extra columns ab_tran.addCols("S(contact_name), S(contact_name_upper), S(contact_name_lower), I(contact_len)"); ab_tran.addCols("S(bunit_name), S(bunit_name_upper), S(bunit_name_lower), I(bunit_len)"); // Get the party and contact names RefBase.loadPartyNameFromDb(ab_tran, int_col_num, str_col_num); RefBase.loadTraderNameFromDb(ab_tran, "internal_contact", "contact_name"); num_rows = ab_tran.getNumRows(); for (int x = 1; x <= num_rows; x++){ internal_contact = ab_tran.getString("contact_name",x); internal_bunit = ab_tran.getString("bunit_name",x); if (Str.isNotEmpty(internal_contact) != 0){ upper_contact = Str.toUpper(internal_contact); lower_contact = Str.toLower(internal_contact); contact_len = Str.len(internal_contact); ab_tran.setString("contact_name_upper",x,upper_contact); ab_tran.setString("contact_name_lower",x,lower_contact); ab_tran.setInt("contact_len",x, contact_len); } if(Str.isNotEmpty(internal_bunit) != 0){ upper_bunit = Str.toUpper(internal_bunit); lower_bunit = Str.toLower(internal_bunit); bunit_len = Str.len(internal_bunit); ab_tran.setString("bunit_name_upper",x,upper_bunit); ab_tran.setString("bunit_name_lower",x,lower_bunit); ab_tran.setInt("bunit_len",x, bunit_len); } } // Sort By ab_tran.sortCol("contact_name"); start_row = ab_tran.findString("contact_name", my_user_name, SEARCH_ENUM.FIRST_IN_GROUP); end_row = ab_tran.findString("contact_name", my_user_name, SEARCH_ENUM.LAST_IN_GROUP); if (start_row < 0){ info_str = my_user_name + " who has an id of " + Str.intToStr(my_user_id) + " hasn't booked any deals as of " + tod_str; OConsole.oprint(info_str); } else { len_total = 0; for (int x = start_row; x <= end_row; x++){ bunit_len = ab_tran.getInt("bunit_len", x); len_total += bunit_len; } num_trades = (end_row - start_row) + 1; info_str = my_user_name + " who has an id of " + Str.intToStr(my_user_id) + " has booked " + Str.intToStr(num_trades) + "\n" + " trades as of " + tod_str + " with a total length of names of " + Str.intToStr(len_total) + "\n"; OConsole.oprint(info_str); } // Sort based on the instrument type name and the tran_num ab_tran.groupFormatted("ins_type, tran_num"); num_rows = ab_tran.getNumRows(); ins_type_col = ab_tran.getColNum( "ins_type"); last_ins_type = ab_tran.getInt( ins_type_col, num_rows); last_ins_type_str = Table.formatRefInt(last_ins_type, SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE); if ((Str.isNull(last_ins_type_str) == 1) || (Str.isEmpty(last_ins_type_str) == 1)){ info_str = "The Last Instrument Type Name is Unknown"; } else { info_str = "The Last Instrument Type Name is " + last_ins_type_str + "\n"; } OConsole.oprint(info_str); ab_tran.viewTable(); ab_tran.destroy(); Util.exitSucceed(); } }

### `loadPartyNameFromDb`

```java
public static void loadPartyNameFromDb( Table table, java.lang.String int_col_name, java.lang.String str_col_name) throws OException
```

Takes a list of party ids given in dest_table and returns the short name associated with each. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table containing the list of party ids for which the short name of each will be retrieved. The table must have at least two (2) columns, one to hold the list of party ids(COL_TYPE_ENUM.COL_INT), and one to hold the returned short names (COL_TYPE_ENUM.COL_STRING).
- int_col_name - The name of the column containing the list of party IDs.
- str_col_name - The name of the column to receive the returned party short names.

**Throws**
- OException

**AvsFunction:** TABLE_LoadPartyNameFromDbN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, today, my_user_id, contact_len, start_row, end_row, len_total, bunit_len, ins_type_col, last_ins_type, num_trades; String tod_str, my_user_name, what_str, from_str, where_str, internal_contact, internal_bunit, upper_contact, lower_contact, upper_bunit, lower_bunit, info_str, last_ins_type_str; Table ab_tran; today = OCalendar.today(); tod_str = OCalendar.formatDateInt(today); my_user_name = RefBase.getUserName(); my_user_id = RefBase.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, my_user_name); // Get tran_num, internal contract and internal bunit what_str = "tran_num, internal_contact, internal_bunit, ins_type"; from_str = "ab_tran"; where_str = "tran_status = 3 and trade_flag = 1"; DBase.fixSqlStr(where_str); ab_tran = Table.tableNew(); DBaseTable.loadFromDbWithSQL(ab_tran, what_str, from_str, where_str); ab_tran.setColFormatAsRef("ins_type", SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE); // Add Some Extra columns ab_tran.addCols("S(contact_name), S(contact_name_upper), S(contact_name_lower), I(contact_len)"); ab_tran.addCols("S(bunit_name), S(bunit_name_upper), S(bunit_name_lower), I(bunit_len)"); // Get the party and contact names RefBase.loadPartyNameFromDb(ab_tran, "internal_bunit", "bunit_name"); RefBase.loadTraderNameFromDb(ab_tran, "internal_contact", "contact_name"); num_rows = ab_tran.getNumRows(); for (int x = 1; x <= num_rows; x++){ internal_contact = ab_tran.getString("contact_name",x); internal_bunit = ab_tran.getString("bunit_name",x); if (Str.isNotEmpty(internal_contact) != 0){ upper_contact = Str.toUpper(internal_contact); lower_contact = Str.toLower(internal_contact); contact_len = Str.len(internal_contact); ab_tran.setString("contact_name_upper",x,upper_contact); ab_tran.setString("contact_name_lower",x,lower_contact); ab_tran.setInt("contact_len",x, contact_len); } if(Str.isNotEmpty(internal_bunit) != 0){ upper_bunit = Str.toUpper(internal_bunit); lower_bunit = Str.toLower(internal_bunit); bunit_len = Str.len(internal_bunit); ab_tran.setString("bunit_name_upper",x,upper_bunit); ab_tran.setString("bunit_name_lower",x,lower_bunit); ab_tran.setInt("bunit_len",x, bunit_len); } } // Sort By ab_tran.sortCol("contact_name"); start_row = ab_tran.findString("contact_name", my_user_name, SEARCH_ENUM.FIRST_IN_GROUP); end_row = ab_tran.findString("contact_name", my_user_name, SEARCH_ENUM.LAST_IN_GROUP); if (start_row < 0){ info_str = my_user_name + " who has an id of " + Str.intToStr(my_user_id) + " hasn't booked any deals as of " + tod_str; OConsole.oprint(info_str); } else { len_total = 0; for (int x = start_row; x <= end_row; x++){ bunit_len = ab_tran.getInt("bunit_len", x); len_total += bunit_len; } num_trades = (end_row - start_row) + 1; info_str = my_user_name + " who has an id of " + Str.intToStr(my_user_id) + " has booked " + Str.intToStr(num_trades) + "\n" + " trades as of " + tod_str + " with a total length of names of " + Str.intToStr(len_total) + "\n"; OConsole.oprint(info_str); } // Sort based on the instrument type name and the tran_num ab_tran.groupFormatted("ins_type, tran_num"); num_rows = ab_tran.getNumRows(); ins_type_col = ab_tran.getColNum( "ins_type"); last_ins_type = ab_tran.getInt( ins_type_col, num_rows); last_ins_type_str = Table.formatRefInt(last_ins_type, SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE); if ((Str.isNull(last_ins_type_str) == 1) || (Str.isEmpty(last_ins_type_str) == 1)){ info_str = "The Last Instrument Type Name is Unknown"; } else { info_str = "The Last Instrument Type Name is " + last_ins_type_str + "\n"; } OConsole.oprint(info_str); ab_tran.viewTable(); ab_tran.destroy(); Util.exitSucceed(); } }

### `loadTraderNameFromDb`

```java
public static void loadTraderNameFromDb( Table table, int int_col_num, int str_col_num) throws OException
```

Takes a list of personnel id numbers given in dest_table and returns the name id associated with each. This function is for OpenLink internal use. Customers should not use it. This function relates to system Upgrades and are not supported for customers writing their own scripts. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table containing the list of personnel id numbers for which the name associated with each will be returned. The table must have at least two (2) columns, one to hold the list of personnel id numbers (COL_TYPE_ENUM.COL_INT), and one to hold the returned names(COL_TYPE_ENUM.COL_STRING).
- int_col_num - The id number of the column containing the list of personnel id numbers.
- str_col_num - The name id of the column to receive the returned personnel names.

**Throws**
- OException

**AvsFunction:** TABLE_LoadTraderNameFromDb

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, today, my_user_id, contact_len, start_row, end_row, len_total, bunit_len, ins_type_col, last_ins_type, num_trades, int_col_num = 0, str_col_num = 0; String tod_str, my_user_name, what_str, from_str, where_str, internal_contact, internal_bunit, upper_contact, lower_contact, upper_bunit, lower_bunit, info_str, last_ins_type_str; Table ab_tran; today = OCalendar.today(); tod_str = OCalendar.formatDateInt(today); my_user_name = RefBase.getUserName(); my_user_id = RefBase.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, my_user_name); // Get tran_num, internal contract and internal bunit what_str = "tran_num, internal_contact, internal_bunit, ins_type"; from_str = "ab_tran"; where_str = "tran_status = 3 and trade_flag = 1"; DBase.fixSqlStr(where_str); ab_tran = Table.tableNew(); DBaseTable.loadFromDbWithSQL(ab_tran, what_str, from_str, where_str); ab_tran.setColFormatAsRef("ins_type", SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE); // Add Some Extra columns ab_tran.addCols("S(contact_name), S(contact_name_upper), S(contact_name_lower), I(contact_len)"); ab_tran.addCols("S(bunit_name), S(bunit_name_upper), S(bunit_name_lower), I(bunit_len)"); // Get the party and contact names RefBase.loadPartyNameFromDb(ab_tran, "internal_bunit", "bunit_name"); RefBase.loadTraderNameFromDb(ab_tran, int_col_num, str_col_num); num_rows = ab_tran.getNumRows(); for (int x = 1; x <= num_rows; x++){ internal_contact = ab_tran.getString("contact_name",x); internal_bunit = ab_tran.getString("bunit_name",x); if (Str.isNotEmpty(internal_contact) != 0){ upper_contact = Str.toUpper(internal_contact); lower_contact = Str.toLower(internal_contact); contact_len = Str.len(internal_contact); ab_tran.setString("contact_name_upper",x,upper_contact); ab_tran.setString("contact_name_lower",x,lower_contact); ab_tran.setInt("contact_len",x, contact_len); } if(Str.isNotEmpty(internal_bunit) != 0){ upper_bunit = Str.toUpper(internal_bunit); lower_bunit = Str.toLower(internal_bunit); bunit_len = Str.len(internal_bunit); ab_tran.setString("bunit_name_upper",x,upper_bunit); ab_tran.setString("bunit_name_lower",x,lower_bunit); ab_tran.setInt("bunit_len",x, bunit_len); } } // Sort By ab_tran.sortCol("contact_name"); start_row = ab_tran.findString("contact_name", my_user_name, SEARCH_ENUM.FIRST_IN_GROUP); end_row = ab_tran.findString("contact_name", my_user_name, SEARCH_ENUM.LAST_IN_GROUP); if (start_row < 0){ info_str = my_user_name + " who has an id of " + Str.intToStr(my_user_id) + " hasn't booked any deals as of " + tod_str; OConsole.oprint(info_str); } else { len_total = 0; for (int x = start_row; x <= end_row; x++){ bunit_len = ab_tran.getInt("bunit_len", x); len_total += bunit_len; } num_trades = (end_row - start_row) + 1; info_str = my_user_name + " who has an id of " + Str.intToStr(my_user_id) + " has booked " + Str.intToStr(num_trades) + "\n" + " trades as of " + tod_str + " with a total length of names of " + Str.intToStr(len_total) + "\n"; OConsole.oprint(info_str); } // Sort based on the instrument type name and the tran_num ab_tran.groupFormatted("ins_type, tran_num"); num_rows = ab_tran.getNumRows(); ins_type_col = ab_tran.getColNum( "ins_type"); last_ins_type = ab_tran.getInt( ins_type_col, num_rows); last_ins_type_str = Table.formatRefInt(last_ins_type, SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE); if ((Str.isNull(last_ins_type_str) == 1) || (Str.isEmpty(last_ins_type_str) == 1)){ info_str = "The Last Instrument Type Name is Unknown"; } else { info_str = "The Last Instrument Type Name is " + last_ins_type_str + "\n"; } OConsole.oprint(info_str); ab_tran.viewTable(); ab_tran.destroy(); Util.exitSucceed(); } }

### `loadTraderNameFromDb`

```java
public static void loadTraderNameFromDb( Table table, java.lang.String int_col_name, java.lang.String str_col_name) throws OException
```

Takes a list of personnel id numbers given in dest_table and returns the name associated with each. This function is for OpenLink internal use. Customers should not use it. This function relates to system Upgrades and are not supported for customers writing their own scripts. The table containing the list of personnel id numbers for which the name associated with each will be returned. The table must have at least two (2) columns, one to hold the list of personnel id numbers (COL_TYPE_ENUM.COL_INT), and one to hold the returned names(COL_TYPE_ENUM.COL_STRING). The name of the column containing the list of personnel id numbers. The name of the column to receive the returned personnel names. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- int_col_name -
- str_col_name -

**Throws**
- OException

**AvsFunction:** TABLE_LoadTraderNameFromDbN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, today, my_user_id, contact_len, start_row, end_row, len_total, bunit_len, ins_type_col, last_ins_type, num_trades; String tod_str, my_user_name, what_str, from_str, where_str, internal_contact, internal_bunit, upper_contact, lower_contact, upper_bunit, lower_bunit, info_str, last_ins_type_str; Table ab_tran; today = OCalendar.today(); tod_str = OCalendar.formatDateInt(today); my_user_name = RefBase.getUserName(); my_user_id = RefBase.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, my_user_name); // Get tran_num, internal contract and internal bunit what_str = "tran_num, internal_contact, internal_bunit, ins_type"; from_str = "ab_tran"; where_str = "tran_status = 3 and trade_flag = 1"; DBase.fixSqlStr(where_str); ab_tran = Table.tableNew(); DBaseTable.loadFromDbWithSQL(ab_tran, what_str, from_str, where_str); ab_tran.setColFormatAsRef("ins_type", SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE); // Add Some Extra columns ab_tran.addCols("S(contact_name), S(contact_name_upper), S(contact_name_lower), I(contact_len)"); ab_tran.addCols("S(bunit_name), S(bunit_name_upper), S(bunit_name_lower), I(bunit_len)"); // Get the party and contact names RefBase.loadPartyNameFromDb(ab_tran, "internal_bunit", "bunit_name"); RefBase.loadTraderNameFromDb(ab_tran, "internal_contact", "contact_name"); num_rows = ab_tran.getNumRows(); for (int x = 1; x <= num_rows; x++){ internal_contact = ab_tran.getString("contact_name",x); internal_bunit = ab_tran.getString("bunit_name",x); if (Str.isNotEmpty(internal_contact) != 0){ upper_contact = Str.toUpper(internal_contact); lower_contact = Str.toLower(internal_contact); contact_len = Str.len(internal_contact); ab_tran.setString("contact_name_upper",x,upper_contact); ab_tran.setString("contact_name_lower",x,lower_contact); ab_tran.setInt("contact_len",x, contact_len); } if(Str.isNotEmpty(internal_bunit) != 0){ upper_bunit = Str.toUpper(internal_bunit); lower_bunit = Str.toLower(internal_bunit); bunit_len = Str.len(internal_bunit); ab_tran.setString("bunit_name_upper",x,upper_bunit); ab_tran.setString("bunit_name_lower",x,lower_bunit); ab_tran.setInt("bunit_len",x, bunit_len); } } // Sort By ab_tran.sortCol("contact_name"); start_row = ab_tran.findString("contact_name", my_user_name, SEARCH_ENUM.FIRST_IN_GROUP); end_row = ab_tran.findString("contact_name", my_user_name, SEARCH_ENUM.LAST_IN_GROUP); if (start_row < 0){ info_str = my_user_name + " who has an id of " + Str.intToStr(my_user_id) + " hasn't booked any deals as of " + tod_str; OConsole.oprint(info_str); } else { len_total = 0; for (int x = start_row; x <= end_row; x++){ bunit_len = ab_tran.getInt("bunit_len", x); len_total += bunit_len; } num_trades = (end_row - start_row) + 1; info_str = my_user_name + " who has an id of " + Str.intToStr(my_user_id) + " has booked " + Str.intToStr(num_trades) + "\n" + " trades as of " + tod_str + " with a total length of names of " + Str.intToStr(len_total) + "\n"; OConsole.oprint(info_str); } // Sort based on the instrument type name and the tran_num ab_tran.groupFormatted("ins_type, tran_num"); num_rows = ab_tran.getNumRows(); ins_type_col = ab_tran.getColNum( "ins_type"); last_ins_type = ab_tran.getInt( ins_type_col, num_rows); last_ins_type_str = Table.formatRefInt(last_ins_type, SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE); if ((Str.isNull(last_ins_type_str) == 1) || (Str.isEmpty(last_ins_type_str) == 1)){ info_str = "The Last Instrument Type Name is Unknown"; } else { info_str = "The Last Instrument Type Name is " + last_ins_type_str + "\n"; } OConsole.oprint(info_str); ab_tran.viewTable(); ab_tran.destroy(); Util.exitSucceed(); } }

### `getPartyLongName`

```java
public static java.lang.String getPartyLongName(int party_id) throws OException
```

This function returns the long name for a given party. The most efficient way to retrieve party information. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- party_id - integer for party id.

**Returns:** Returns long name (string) for party.

**Throws**
- OException

**AvsFunction:** SCRIPT_party_long_name

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int party_id; party_id = 20001; OConsole.oprint("Party (" + party_id + ") is " + RefBase.getPartyLongName(20001)); } }

### `getDefaultLentityForBunit`

```java
public static int getDefaultLentityForBunit(int bunit) throws OException
```

This function returns the default legal entity id for a given business unit. The default legal entity for a business unit can be found in the legal entity panel of the business unit screen in the Reference Manager. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- bunit - the business unit id

**Returns:** On success, the default legal entity id is returned. On failure (no default legal entity assigned), 0 is returned.

**Throws**
- OException

**AvsFunction:** SCRIPT_get_default_lentity_for_bunit

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int bunit; bunit = 20001; OConsole.oprint("The default legal entity for business unit (" + bunit + ") is " + RefBase.getDefaultLentityForBunit(bunit)); } }

### `settleINSTRetrieveAll`

```java
public static int settleINSTRetrieveAll( Table table, int tran_num) throws OException
```

Retrieves existing settlement instructions MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - an empty table to be filled
- tran_num - transaction number

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** SETTLE_INST_RetrieveAll

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblSettle; tblSettle = Table.tableNew(); RefBase.settleINSTRetrieveAll(tblSettle, 22131); //enter a valid transaction number here tblSettle.viewTable(); tblSettle.destroy(); } }

### `settleINSTRetrievePossibleForDelivery`

```java
public static int settleINSTRetrievePossibleForDelivery( Table target_table, Table arg_table, int row) throws OException
```

Gets possible settlement instructions. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- target_table - an empty table to be filled
- arg_table - parameter table that was filled bySETTLE_INST_RetrieveAll()
- row - row number in the arg_table

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** SETTLE_INST_RetrievePossibleForDelivery

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblSettl; Table tblDeliv; int intRetVal; tblSettl = Table.tableNew(); tblDeliv = Table.tableNew(); intRetVal = RefBase.settleINSTRetrieveAll(tblSettl, 28715); OConsole.oprint("\nSETTLE_Retrieve " + intRetVal); intRetVal = RefBase.settleINSTRetrievePossibleForDelivery(tblDeliv, tblSettl, 2); tblDeliv.viewTable(); tblSettl.destroy(); tblDeliv.destroy(); } }

### `settleINSTSave`

```java
public static int settleINSTSave( Table table, int tran_num) throws OException
```

This method saves the transaction level settlement instructions for a deal. This does not handle event level settlement instructions, those are handled by settleINSTSaveEventSettle MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- tran_num -

**Throws**
- OException

**AvsFunction:** SETTLE_INST_Save

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblSettle; tblSettle = Table.tableNew(); RefBase.settleINSTRetrieveAll(tblSettle, 22131); //enter a valid transaction number here RefBase.settleINSTSave(tblSettle, 22131); tblSettle.viewTable(); tblSettle.destroy(); } }

### `settleINSTSave`

```java
public static int settleINSTSave( Table table, int tran_num, int enable_warnings_as_errors) throws OException
```

This method saves the transaction level settlement instructions for a deal. This does not handle event level settlement instructions, those are handled by settleINSTSaveEventSettle MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - the table that has been filled bySETTLE_INST_RetrieveAll()
- tran_num - transaction number
- enable_warnings_as_errors - either 0 or 1--If set to 1, then all warnings encountered will be treated as an error condition. Otherwise, warnings will be ignored.

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** SETTLE_INST_Save

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblSettle; tblSettle = Table.tableNew(); RefBase.settleINSTRetrieveAll(tblSettle, 22131); //enter a valid transaction number here RefBase.settleINSTSave(tblSettle, 22131, 1); tblSettle.viewTable(); tblSettle.destroy(); } }

### `getValue`

```java
public static int getValue( SHM_USR_TABLES_ENUM table_id, java.lang.String name) throws OException
```

Returns the integer for name in the shared memory table specified by table_id. See alias_table_enumerations. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table_id - the alias table enumeration
- name - the string to find the integer representation

**Returns:** On success the integer id value for the name string. Zero (enum = FALSE) on error. And minus one (enum = NOT_FOUND) if the string is not found.

**Throws**
- OException

**AvsFunction:** REF_GetValue

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, my_user_id, num_rows, contact_len, bunit_len, start_row, end_row, num_trades, len_total, ins_type_col, last_ins_type; String tod_str, my_user_name, what_str, from_str, where_str, internal_contact, internal_bunit, upper_contact, lower_contact, upper_bunit, lower_bunit, info_str, last_ins_type_str; Table ab_tran; today = OCalendar.today(); tod_str = OCalendar.formatDateInt(today); my_user_name = RefBase.getUserName(); my_user_id = RefBase.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, my_user_name); // Get tran_num, internal contract and internal bunit what_str = "tran_num, internal_contact, internal_bunit, ins_type"; from_str = "ab_tran"; where_str = "tran_status = 3 and trade_flag = 1"; DBase.fixSqlStr(where_str); ab_tran = Table.tableNew(); DBaseTable.loadFromDbWithSQL(ab_tran, what_str, from_str, where_str); ab_tran.setColFormatAsRef("ins_type", SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE); // Add Some Extra Columns ab_tran.addCols("S(contact_name), S(contact_name_upper), S(contact_name_lower), I(contact_len)"); ab_tran.addCols("S(bunit_name), S(bunit_name_upper), S(bunit_name_lower), I(bunit_len)"); // Get the party and contact names RefBase.loadPartyNameFromDb(ab_tran, "internal_bunit", "bunit_name"); RefBase.loadTraderNameFromDb(ab_tran, "internal_contact", "contact_name"); num_rows = ab_tran.getNumRows(); for (int x = 1; x <= num_rows; x++){ internal_contact = ab_tran.getString("contact_name",x); internal_bunit = ab_tran.getString("bunit_name",x); if(Str.isNotEmpty(internal_contact) != 0){ upper_contact = Str.toUpper(internal_contact); lower_contact = Str.toLower(internal_contact); contact_len = Str.len(internal_contact); ab_tran.setString("contact_name_upper",x,upper_contact); ab_tran.setString("contact_name_lower",x,lower_contact); ab_tran.setInt("contact_len",x, contact_len); } if(Str.isNotEmpty(internal_bunit) != 0){ upper_bunit = Str.toUpper(internal_bunit); lower_bunit = Str.toLower(internal_bunit); bunit_len = Str.len(internal_bunit); ab_tran.setString("bunit_name_upper",x,upper_bunit); ab_tran.setString("bunit_name_lower",x,lower_bunit); ab_tran.setInt("bunit_len",x, bunit_len); } } // Sort By ab_tran.sortCol("contact_name"); start_row = ab_tran.findString("contact_name", my_user_name, SEARCH_ENUM.FIRST_IN_GROUP); end_row = ab_tran.findString("contact_name", my_user_name, SEARCH_ENUM.LAST_IN_GROUP); if (start_row < 0){ info_str = my_user_name + " who has an id of " + Str.intToStr(my_user_id) + " hasn't booked any deals as of " + tod_str; OConsole.oprint(info_str); }else{ len_total = 0; for (int x = start_row; x <= end_row; x++){ bunit_len = ab_tran.getInt("bunit_len",x); len_total += bunit_len; } num_trades = (end_row - start_row) + 1; info_str = my_user_name + " who has an id of " + Str.intToStr(my_user_id) + " has booked " + Str.intToStr(num_trades) + "\n" + " trades as of " + tod_str + " with a total length of names of " + Str.intToStr(len_total) + "\n"; OConsole.oprint(info_str); } // Sort based on the instrument type name and the tran_num ab_tran.groupFormatted("ins_type, tran_num"); num_rows = ab_tran.getNumRows(); ins_type_col = ab_tran.getColNum("ins_type"); last_ins_type = ab_tran.getInt(ins_type_col, num_rows); last_ins_type_str = Table.formatRefInt(last_ins_type, SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE); if ((Str.isNull(last_ins_type_str) == 1) || (Str.isEmpty(last_ins_type_str) == 1)){ info_str = "The Last Instrument Type Name is Unknown"; } else { info_str = "The Last Instrument Type Name is " + last_ins_type_str + "\n"; } OConsole.oprint(info_str); ab_tran.viewTable(); ab_tran.destroy(); Util.exitSucceed(); } }

### `getName`

```java
public static java.lang.String getName( SHM_USR_TABLES_ENUM table_id, int id) throws OException
```

This method returns a potentially truncated Short Name that is limited to 32 character (for historical reasons), if you require access to the full Short Name then please use the alternative method Ref.getShortName Please also note that this method is scheduled for deprecation in future releases so it is strongly recommended that it not be used. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table_id -
- id -

**Throws**
- OException

**AvsFunction:** REF_GetName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String party_name; int party_id; party_id = RefBase.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "CHASE - BU"); party_name = RefBase.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, party_id); OConsole.oprint("\nParty ID: " + party_id); OConsole.oprint("\nParty Name: " + party_name); } }

### `getLocalCurrency`

```java
public static int getLocalCurrency() throws OException
```

Returns the integer value of local currency in shared memory. See the CURRENCY_ENUM for the string representation. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** The integer value of local currency in shared memory or NOT_FOUND on error.

**Throws**
- OException

**AvsFunction:** REF_GetLocalCurrency

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int localCurr; localCurr = RefBase.getLocalCurrency(); OConsole.oprint(localCurr); } }

### `getCurrencyInfo`

```java
public static Table getCurrencyInfo() throws OException
```

This function is used to retrieve basic information about each currency in the system from shared memory. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** A table containing the following information: COL_NAME: COL_TYPE: DESCRIPTION: -------------- ---- --------- ----------------- name COL_TYPE_ENUM.COL_STRING name of the currency id_number COL_TYPE_ENUM.COL_INT id of the currency default_index COL_TYPE_ENUM.COL_INT the id of the default index for that currency spot_index COL_TYPE_ENUM.COL_INT the id of the spot index for that currency convention COL_TYPE_ENUM.COL_INT the convention for quoting that currency holiday_id COL_TYPE_ENUM.COL_INT the default holiday schedule for that currency. Round COL_TYPE_ENUM.COL_INT the default number of decimal places to round for that ccy. round_type COL_TYPE_ENUM.COL_INT the default round type for that currency euro COL_TYPE_ENUM.COL_INT the flag to determine if this is the Euro Currency euroconversion COL_TYPE_ENUM.COL_DOUBLE the conversion rate to the euro currency currency_zone COL_TYPE_ENUM.COL_INT the zone of the currency. euro_scenario_flag COL_TYPE_ENUM.COL_INT the flag to determine if currency gets converted to euro. advance_release_days COL_TYPE_ENUM.COL_INT the advance release days for the currency.

**Throws**
- OException

**AvsFunction:** get_currency_info

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table ccy_info; ccy_info = RefBase.getCurrencyInfo(); ccy_info.viewTable(); ccy_info.destroy(); } }

### `loadRefList`

```java
public static Table loadRefList( SHM_USR_TABLES_ENUM table_id) throws OException
```

Loads the contents of a database reference table into memory and returns a pointer to a table that contains a pointer to that table. See master_alias_table enumerations. Note: This function does not work with the SHM_USR_TABLES_ENUM.VOLATILITY_TABLE enumeration (use listAllVolShadows instead). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table_id - The enumeration for the database reference table that is to be copied into memory. See alias_table_enumerations for valid choices.

**Returns:** A pointer to a table with one column of type COL_TYPE_ENUM.COL_TABLE and one row. The cell contains a pointer to the table in memory that is a copy of the specified database reference table.

**Throws**
- OException

**AvsFunction:** SCRIPT_TABLE_LoadRefList

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int all_pfolios = 0, qid; String select, from, where; Table argt = Util.NULL_TABLE, tran_info, output = Util.NULL_TABLE, pfolio_list, pfolio; // get saved query id if (all_pfolios == 0){ qid = argt.getInt("QueryId", 1); // get ab_tran info select = "deal_num=ab.deal_tracking_num, internal_bunit, external_bunit, " + "pfolio=internal_portfolio, start_date, maturity_date, trade_date," + "reference, internal_contact,toolset,ins_sub_type"; from = "ab_tran ab, query_result"; where = "ab.tran_num = query_result.query_result and query_result.unique_id = " + qid; tran_info = Table.tableNew(); DBaseTable.loadFromDbWithSQL(tran_info, select, from, where); tran_info.setColFormatAsRef("internal_bunit", SHM_USR_TABLES_ENUM.PARTY_TABLE); tran_info.setColFormatAsRef("pfolio", SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); tran_info.setColFormatAsRef("internal_contact", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE); tran_info.setColFormatAsRef("external_bunit", SHM_USR_TABLES_ENUM.PARTY_TABLE); tran_info.setColFormatAsRef("toolset", SHM_USR_TABLES_ENUM.TOOLSETS_TABLE); tran_info.setColFormatAsRef("ins_sub_type", SHM_USR_TABLES_ENUM.INS_SUB_TYPE_TABLE); tran_info.setColFormatAsDate("start_date"); tran_info.setColFormatAsDate("trade_date"); tran_info.setColFormatAsDate("maturity_date"); output.select(tran_info, "*", "deal_num GT 0"); pfolio_list = Table.tableNew(); pfolio_list.addCol("pfolio", COL_TYPE_ENUM.COL_INT); pfolio_list.select(tran_info, "DISTINCT, pfolio", "pfolio GT 0"); tran_info.destroy(); } else { pfolio = RefBase.loadRefList(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); pfolio_list = Table.tableNew(); pfolio_list.select( pfolio, "id(pfolio),name", "id GT 0"); pfolio.destroy(); } } }

### `getModuleName`

```java
public static java.lang.String getModuleName() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** REF_GetModuleName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String moduleName; moduleName = RefBase.getModuleName(); OConsole.oprint(moduleName); } }

### `getModuleId`

```java
public static int getModuleId() throws OException
```

Returns the registered module ID number. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** The registered module ID.

**Throws**
- OException

**AvsFunction:** REF_GetModuleId

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int moduleID; moduleID = RefBase.getModuleId(); OConsole.oprint(moduleID); } }

### `getProcessId`

```java
public static int getProcessId() throws OException
```

Returns the screng's Windows-generated Process ID. The screng's Process ID (or PID) can be found on the "Processes" tab of the Windows Task Manager. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** The Windows-generated process ID.

**Throws**
- OException

**AvsFunction:** REF_GetProcessId

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int proc_id; proc_id = RefBase.getProcessId(); OConsole.oprint(proc_id); } }

### `getVersion`

```java
public static Table getVersion() throws OException
```

Returns the version number of the software. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** The version information of Open Link Financial, Inc.software in the form of a table with 3 columns and 1 row. -- column 1-- column 2-- column 3 row 1| major_version | minor_version | code_revision

**Throws**
- OException

**AvsFunction:** REF_GetVersion

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table version; version = RefBase.getVersion(); OConsole.oprint("\n" + version.getInt(1, 1) + "." + version.getInt(2, 1) + "." + version.getInt(3, 1) + "\n" ); OConsole.oprint("\nmajor-" + version.getInt("major_version", 1)); OConsole.oprint("\nminor-" + version.getInt("minor_version", 1)); OConsole.oprint("\nversion-" + version.getInt("code_revision", 1)); version.destroy(); } }

### `amIConnex`

```java
public static int amIConnex() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** REF_AmIConnex

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int return_status; return_status = RefBase.amIConnex(); if (return_status > 0){ OConsole.oprint("\nI am being run in Connex. Status = " + Str.intToStr(return_status) ); } else { OConsole.oprint("\nI am NOT being run in Connex."); } } }

### `amIScreng`

```java
public static int amIScreng() throws OException
```

Identifies the script engine. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** Zero (0) if false and a number greater than zero to represent the ID of the script engine being returned.

**Throws**
- OException

**AvsFunction:** REF_AmIScreng

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int return_status; return_status = RefBase.amIScreng(); if (return_status > 0){ OConsole.oprint("\nI am being run by the Script Engine. Status = " + Str.intToStr(return_status) ); } else { OConsole.oprint("\nI am NOT being run by the Script Engine."); } } }

### `getUserId`

```java
public static int getUserId() throws OException
```

Returns the ID number of the current user. None MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** Returns the current users ID, there is no error return.

**Throws**
- OException

**AvsFunction:** REF_GetUserId

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int user_id; user_id = RefBase.getUserId(); } }

### `getInfo`

```java
public static Table getInfo() throws OException
```

This function returns script execution context information. 1. script_run_id and task_log_id will be zero if script logging is not enabled for the script. Note the script logging is always enabled for workflow script and credit/risk/rtpe batch script executions. 2. If the script is executing a credit, risk, or rtpe batch, the submitter_definition will contain the exposure or rtpe definition id. 3. If the script is running as part of a workflow, the submitter_definition contains the job_run_id and the submitter_data contains the workflow_run_id (from the job_history) table. 4. submitter_type=1 for credit/risk/rtpe batch runs, submitter_type=2 for credit/risk/rtpe incremental runs, otherwise submitter_type=0. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** Return: A single row table is returned containg the following data columns: script_name, script_id, script_run_id, task_name, task_id, task_log_id, submitter_user_id, submitter_module_id, submitter_definition, submitter_data, submitter_type, module_name, module_id, user_id, pid, olf_process_id, session_sequence, (In V8.0R1 and above) database, server, hostname, version information - table containing major_version, minor_version, code_revision

**Throws**
- OException

**AvsFunction:** REF_GetInfo

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table scriptInfo; scriptInfo = RefBase.getInfo(); scriptInfo.viewTable(); scriptInfo.destroy(); } }

### `loadFromRef`

```java
public static int loadFromRef( Table table, SHM_USR_TABLES_ENUM ref_id) throws OException
```

Takes data from the database reference table indicated by table_id and loads the id and short_name into dest_table. See alias_table_enumerations. This function does not work with the SHM_USR_TABLES_ENUM.INDEX_TABLE and SHM_USR_TABLES_ENUM.VOLATILITY_TABLE enumerations. For access to those reference tables, use loadRefList instead. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table to receive the data from the specified database reference table. The dest_table will be returned with two(2) columns, id and name.
- ref_id - The alias table enumeration for the database reference table of interest. See alias_table_enumerations for valid choices.

**Returns:** One (1) on success, or NOT_FOUND on error.

**Throws**
- OException

**AvsFunction:** TABLE_LoadFromRef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, num_pfolios, pfolio_id, irr_start, irr_end, index_id, num_rows_report, three_m_point, gpt_id; String pfolio_name, file_name, index_name, gpt_name, info_str; Table pfolio_list, report, full_report, sim_results, gen_results, irr_results; Double three_m_rate; today = OCalendar.today(); pfolio_list = Table.tableNew(); RefBase.loadFromRef(pfolio_list, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); report = Table.tableNew(); report.addCols("I(gpt_id), S(gpt_name), I(gpt_date), F(index_rate), F(three_m_rate)," + " F(offset), S(index_name), S(pfolio_name)"); report.setColFormatAsDate("gpt_date"); full_report = report.cloneTable(); num_pfolios = pfolio_list.getNumRows(); for(int x = 1; x <= num_pfolios; x++) { pfolio_id = pfolio_list.getInt(1,x); pfolio_name = pfolio_list.getString(2,x); sim_results = SimResult.tableLoadSrun(pfolio_id, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today); if (Table.isTableValid(sim_results) == 0){ OConsole.oprint("Portfolio " + pfolio_name + " does not have EOD results saved!\n"); continue; } gen_results = SimResult.getGenResults(sim_results,1); irr_start = gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.INDEX_EFF_RATE_RESULT.toInt(), SEARCH_ENUM.FIRST_IN_GROUP); irr_end = gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.INDEX_EFF_RATE_RESULT.toInt(), SEARCH_ENUM.LAST_IN_GROUP); if (irr_start <= 0){ continue; } for (int y = irr_start; y <= irr_end; y++){ index_id = gen_results.getInt(RESULT_GEN_COL_ENUM.GEN_DISC_IDX.toInt(), y); index_name = Table.formatRefInt(index_id, SHM_USR_TABLES_ENUM.INDEX_TABLE); irr_results = gen_results.getTable(RESULT_GEN_COL_ENUM.GEN_RESULT_TABLE.toInt(), y); report.fillClear(); report.fillSetSourceTable(irr_results); report.fillAddMatchInt(0, "id", MATCH_CMP_ENUM.MATCH_GE); report.fillAddData("gpt_id", "id"); report.fillAddData("gpt_name", "label"); report.fillAddData("index_rate", "result"); report.fill(); Index.tableColConvertGptNameToJd(report, index_id, "gpt_name", "gpt_date"); num_rows_report = report.getNumRows(); three_m_point = 0; for (int z = 1; z <= num_rows_report; z++){ gpt_name = Str.pureString(report.getString("gpt_name", z)); if (Str.iEqual(gpt_name, "3m") == 1){ three_m_point = z; break; } if (Str.containsSubString(gpt_name, "3m") == 1){ three_m_point = z; break; } } if (three_m_point > 0){ gpt_id = report.getInt("gpt_id", three_m_point); three_m_rate = report.getDouble("index_rate", three_m_point); info_str = "Three 3m point is Gpt. Id " + Str.intToStr(gpt_id) + " with a Rate of " + Str.doubleToStr(three_m_rate) + " for Index " + index_name + "\n"; OConsole.oprint(info_str); } else { three_m_rate = 0.0; info_str = "No 3m point for Index " + index_name + "\n"; OConsole.oprint(info_str); } report.setColValString( "index_name", index_name); report.setColValString( "pfolio_name", pfolio_name); report.setColValDouble( "three_m_rate", three_m_rate); report.mathSubCol( "three_m_rate", "index_rate", "offset"); file_name = "index_eff_rates." + index_name + "." + pfolio_name + ".txt"; report.hideTitles(); report.hideTitleBreaks(); report.colAllHide(); report.colShow( 2); report.colShow( 6); report.commaSep(); report.printTableToFile(file_name); report.copyRowAddAll(full_report); report.clearRows(); } sim_results.destroy(); } file_name = "all_data.txt"; full_report.printTableDumpToFile(file_name); full_report.destroy(); pfolio_list.destroy(); report.destroy(); Util.exitSucceed(); } }

### `getUserName`

```java
public static java.lang.String getUserName() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** REF_GetUserName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, my_user_id, num_rows, contact_len, bunit_len, start_row, end_row, num_trades, len_total, ins_type_col, last_ins_type; String tod_str, my_user_name, what_str, from_str, where_str, internal_contact, internal_bunit, upper_contact, lower_contact, upper_bunit, lower_bunit, info_str, last_ins_type_str; Table ab_tran; today = OCalendar.today(); tod_str = OCalendar.formatDateInt(today); my_user_name = RefBase.getUserName(); my_user_id = RefBase.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, my_user_name); // Get tran_num, internal contract and internal bunit what_str = "tran_num, internal_contact, internal_bunit, ins_type"; from_str = "ab_tran"; where_str = "tran_status = 3 and trade_flag = 1"; DBase.fixSqlStr(where_str); ab_tran = Table.tableNew(); DBaseTable.loadFromDbWithSQL(ab_tran, what_str, from_str, where_str); ab_tran.setColFormatAsRef("ins_type", SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE); // Add Some Extra Columns ab_tran.addCols("S(contact_name), S(contact_name_upper), S(contact_name_lower), I(contact_len)"); ab_tran.addCols("S(bunit_name), S(bunit_name_upper), S(bunit_name_lower), I(bunit_len)"); // Get the party and contact names RefBase.loadPartyNameFromDb(ab_tran, "internal_bunit", "bunit_name"); RefBase.loadTraderNameFromDb(ab_tran, "internal_contact", "contact_name"); num_rows = ab_tran.getNumRows(); for (int x = 1; x <= num_rows; x++){ internal_contact = ab_tran.getString("contact_name",x); internal_bunit = ab_tran.getString("bunit_name",x); if(Str.isNotEmpty(internal_contact) != 0){ upper_contact = Str.toUpper(internal_contact); lower_contact = Str.toLower(internal_contact); contact_len = Str.len(internal_contact); ab_tran.setString("contact_name_upper",x,upper_contact); ab_tran.setString("contact_name_lower",x,lower_contact); ab_tran.setInt("contact_len",x, contact_len); } if(Str.isNotEmpty(internal_bunit) != 0){ upper_bunit = Str.toUpper(internal_bunit); lower_bunit = Str.toLower(internal_bunit); bunit_len = Str.len(internal_bunit); ab_tran.setString("bunit_name_upper",x,upper_bunit); ab_tran.setString("bunit_name_lower",x,lower_bunit); ab_tran.setInt("bunit_len",x, bunit_len); } } // Sort By ab_tran.sortCol("contact_name"); start_row = ab_tran.findString("contact_name", my_user_name, SEARCH_ENUM.FIRST_IN_GROUP); end_row = ab_tran.findString("contact_name", my_user_name, SEARCH_ENUM.LAST_IN_GROUP); if (start_row < 0){ info_str = my_user_name + " who has an id of " + Str.intToStr(my_user_id) + " hasn't booked any deals as of " + tod_str; OConsole.oprint(info_str); }else{ len_total = 0; for (int x = start_row; x <= end_row; x++){ bunit_len = ab_tran.getInt("bunit_len",x); len_total += bunit_len; } num_trades = (end_row - start_row) + 1; info_str = my_user_name + " who has an id of " + Str.intToStr(my_user_id) + " has booked " + Str.intToStr(num_trades) + "\n" + " trades as of " + tod_str + " with a total length of names of " + Str.intToStr(len_total) + "\n"; OConsole.oprint(info_str); } // Sort based on the instrument type name and the tran_num ab_tran.groupFormatted("ins_type, tran_num"); num_rows = ab_tran.getNumRows(); ins_type_col = ab_tran.getColNum("ins_type"); last_ins_type = ab_tran.getInt(ins_type_col, num_rows); last_ins_type_str = Table.formatRefInt(last_ins_type, SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE); if ((Str.isNull(last_ins_type_str) == 1) || (Str.isEmpty(last_ins_type_str) == 1)){ info_str = "The Last Instrument Type Name is Unknown"; } else { info_str = "The Last Instrument Type Name is " + last_ins_type_str + "\n"; } OConsole.oprint(info_str); ab_tran.viewTable(); ab_tran.destroy(); Util.exitSucceed(); } }

### `userDATAWORKSHEETRunGenericAction`

```java
@Deprecated public static int userDATAWORKSHEETRunGenericAction( Table data_table, Table table) throws OException
```

Deprecated.

**Parameters**
- data_table - table of data
- table - Table of data to be added to the args of the action

**Returns:** On success it returns OLF_RETURN_SUCCEED. On failure it returns OLF_RETURN_APP_FAILURE.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_RunGenericAction

**Example:** Deprecated function see description for details

### `importExportGetParamsTableColVal`

```java
public static java.lang.String importExportGetParamsTableColVal( Table params_tbl, java.lang.String col_name) throws OException
```

This function allows a user to retrieve the specified parameter table column value. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- params_tbl - the parameter table to retrieve column value
- col_name - the specified column name string

**Returns:** This method returns a string value on success or null on a failure

**Throws**
- OException - This method throws an OException on failure.

**AvsFunction:** IMPORT_EXPORT_GetParamsTableColVal

**Example:** package com.customer; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int adapterId, impExp; String definitionName, fileName, paramValue; Table paramsTable; // The name of the file to export the data to fileName = "C:\\temp\\STD_Export_Currencies.xml"; // The adapter id is the numeric representation of the type_name column // in the dtb_definition table. This is the type of data that is // being imported or exported definitionName = "STD_EXPORT Currency"; adapterId = Ref.importExportGetDefinitionDataType(definitionName); impExp = Ref.importExportGetDefinitionMode(definitionName); // get the parameters and set the currencies to be exported // The parameter names can be found by viewing the paramsTable // or by loading the definition in the standard import/export window paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterId, impExp, paramsTable); paramValue = Ref.importExportGetParamsTableColVal(paramsTable, "Currency Name"); if ((paramValue == null) || (paramValue.length() <= 0)) Ref.importExportSetParamsTableColVal(paramsTable, "Currency Name", "USD+GBP"); // Run the export definition Ref.importEXPORTRunDefinition(definitionName, fileName, paramsTable); // clean up the params table paramsTable.destroy(); return; } }

### `importExportSetParamsTableColVal`

```java
public static int importExportSetParamsTableColVal( Table params_tbl, java.lang.String col_name, java.lang.String col_value) throws OException
```

This function allows a user to modify the specified parameter table parameters. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- params_tbl - the parameter table to modify
- col_name - the column name string
- col_value - the column value string

**Returns:** The method returns one on success or -1 on a failure.

**Throws**
- OException - This method throws an OException on error.

**AvsFunction:** IMPORT_EXPORT_SetParamsTableColVal

**Example:** package com.customer; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int adapterId, impExp; String definitionName, fileName; Table paramsTable; // The name of the file to export the data to fileName = "C:\\temp\\STD_Export_Currencies.xml"; // The adapter id is the numeric representation of the type_name column // in the dtb_definition table. This is the type of data that is // being imported or exported definitionName = "STD_EXPORT Currency"; adapterId = Ref.importExportGetDefinitionDataType(definitionName); impExp = Ref.importExportGetDefinitionMode(definitionName); // get the parameters and set the currencies to be exported // The parameter names can be found by viewing the paramsTable // or by loading the definition in the standard import/export window paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterId, impExp, paramsTable); Ref.importExportSetParamsTableColVal(paramsTable, "Currency Name", "USD+GBP"); // Run the export definition Ref.importEXPORTRunDefinition(definitionName, fileName, paramsTable); // clean up the params table paramsTable.destroy(); return; } }

### `importExportGetDefinitionModeNameFromId`

```java
public static java.lang.String importExportGetDefinitionModeNameFromId(int def_mode) throws OException
```

This method returns the string representing the mode of the Standard Import/Export given its id. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- def_mode - The id of the Import/Export mode. Valid values are 1 for Export or 2 for Import.

**Returns:** This method returns 1 for Export, 2 for Import or -1 on error.

**Throws**
- OException - This method throws an OException on a failure.

**AvsFunction:** IMPORT_EXPORT_GetDefinitionModeNameFromId

**Example:** package com.customer; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int adapterId, impExp, defFormatId, defMode; String definitionName, fileName, adapterName, defFormatName, defModeName; Table paramsTable; // The adapter id is the numeric representation of the type_name column // in the dtb_definition table. This is the type of data that is // being imported or exported definitionName = "STD_EXPORT Currency"; adapterName = "Currency"; adapterId = Ref.importExportGetAdapterIdFromName(definitionName, adapterName); impExp = Ref.importExportGetDefinitionMode(definitionName); defMode = Ref.importExportGetDefinitionModeIdFromName("Import"); if (defMode != impExp) { defModeName = Ref.importExportGetDefinitionModeNameFromId(impExp); throw new OException("This in an import plugin but the specified defintion is " + defModeName); } fileName = Ref.importExportGetDefinitionFileName(definitionName); defFormatId = Ref.importExportGetDefinitionDataFormat(definitionName); defFormatName = Ref.importExportGetDefinitionFormatNameFromId(definitionName, defFormatId); if (defFormatName.equalsIgnoreCase("CSV")) throw new OException("The consumer of this data requires the data to be in XML format."); // get the parameters and set the currencies to be exported // The parameter names can be found by viewing the paramsTable // or by loading the definition in the standard import/export window paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterId, impExp, paramsTable); Ref.importExportSetParamsTableColVal(paramsTable, "Currency Name", "USD+GBP"); // Run the export definition Ref.importEXPORTRunDefinition(definitionName, fileName, paramsTable); Ask.ok("The data was exported to file: " + fileName); // clean up the params table paramsTable.destroy(); return; } }

### `importExportGetDefinitionModeIdFromName`

```java
public static int importExportGetDefinitionModeIdFromName(java.lang.String def_mode_name) throws OException
```

This function returns the unique id representing a valid import/export mode. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- def_mode_name - The Standard Import/Export mode. Valid values are Import and Export.

**Returns:** This method reutrns 1 if Export is specified, 2 if Import is specified and -1 on an error.

**Throws**
- OException - This method throws an OException on error.

**AvsFunction:** IMPORT_EXPORT_GetDefinitionModeIdFromName

**Example:** package com.customer; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int adapterId, impExp, defFormatId, defMode; String definitionName, fileName, adapterName, defFormatName, defModeName; Table paramsTable; // The adapter id is the numeric representation of the type_name column // in the dtb_definition table. This is the type of data that is // being imported or exported definitionName = "STD_EXPORT Currency"; adapterName = "Currency"; adapterId = Ref.importExportGetAdapterIdFromName(definitionName, adapterName); impExp = Ref.importExportGetDefinitionMode(definitionName); defMode = Ref.importExportGetDefinitionModeIdFromName("Import"); if (defMode != impExp) { defModeName = Ref.importExportGetDefinitionModeNameFromId(impExp); throw new OException("This in an import plugin but the specified defintion is " + defModeName); } fileName = Ref.importExportGetDefinitionFileName(definitionName); defFormatId = Ref.importExportGetDefinitionDataFormat(definitionName); defFormatName = Ref.importExportGetDefinitionFormatNameFromId(definitionName, defFormatId); if (defFormatName.equalsIgnoreCase("CSV")) throw new OException("The consumer of this data requires the data to be in XML format."); // get the parameters and set the currencies to be exported // The parameter names can be found by viewing the paramsTable // or by loading the definition in the standard import/export window paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterId, impExp, paramsTable); Ref.importExportSetParamsTableColVal(paramsTable, "Currency Name", "USD+GBP"); // Run the export definition Ref.importEXPORTRunDefinition(definitionName, fileName, paramsTable); Ask.ok("The data was exported to file: " + fileName); // clean up the params table paramsTable.destroy(); return; } }

### `importExportGetDefinitionFormatNameFromId`

```java
public static java.lang.String importExportGetDefinitionFormatNameFromId(java.lang.String definition_name, int def_format) throws OException
```

Returns the file format of the Standard Import/Export defintion. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- definition_name - The name of the Standard Import/Export definition.
- def_format - The file format type. 1 for CSV or 2 for XML.

**Returns:** This method returns either CSV or XML on success or null on a failure.

**Throws**
- OException - This method throws an OException on a failure.

**AvsFunction:** IMPORT_EXPORT_GetDefinitionFormatNameFromId

**Example:** package com.customer; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int adapterId, impExp, defFormatId; String definitionName, fileName, adapterName, defFormatName; Table paramsTable; // The adapter id is the numeric representation of the type_name column // in the dtb_definition table. This is the type of data that is // being imported or exported definitionName = "STD_EXPORT Currency"; adapterName = "Currency"; adapterId = Ref.importExportGetAdapterIdFromName(definitionName, adapterName); impExp = Ref.importExportGetDefinitionMode(definitionName); fileName = Ref.importExportGetDefinitionFileName(definitionName); defFormatId = Ref.importExportGetDefinitionDataFormat(definitionName); defFormatName = Ref.importExportGetDefinitionFormatNameFromId(definitionName, defFormatId); if (defFormatName.equalsIgnoreCase("CSV")) throw new OException("The consumer of this data requires the data to be in XML format."); // get the parameters and set the currencies to be exported // The parameter names can be found by viewing the paramsTable // or by loading the definition in the standard import/export window paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterId, impExp, paramsTable); Ref.importExportSetParamsTableColVal(paramsTable, "Currency Name", "USD+GBP"); // Run the export definition Ref.importEXPORTRunDefinition(definitionName, fileName, paramsTable); Ask.ok("The data was exported to file: " + fileName); // clean up the params table paramsTable.destroy(); return; } }

### `importExportGetDefinitionFormatIdFromName`

```java
public static int importExportGetDefinitionFormatIdFromName(java.lang.String definition_name, java.lang.String def_format_name) throws OException
```

This function returns the file format Id from the specified definition name. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- definition_name - The name of the Standard Import/Export definition.
- def_format_name - The file format type of the defintion. Valid values are CSV and XML.

**Returns:** This method returns 1 for CSV, 2 for XML and -1 on an error.

**Throws**
- OException - This method throws an OException on error.

**AvsFunction:** IMPORT_EXPORT_GetDefinitionFormatIdFromName

**Example:** package com.customer; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int adapterId, impExp, csvFormatId, defFormatId; String definitionName, fileName, adapterName; Table paramsTable; // The adapter id is the numeric representation of the type_name column // in the dtb_definition table. This is the type of data that is // being imported or exported definitionName = "STD_EXPORT Currency"; adapterName = "Currency"; adapterId = Ref.importExportGetAdapterIdFromName(definitionName, adapterName); impExp = Ref.importExportGetDefinitionMode(definitionName); fileName = Ref.importExportGetDefinitionFileName(definitionName); // check to make sure the definition is in XML format csvFormatId = Ref.importExportGetDefinitionFormatIdFromName(definitionName, "XML"); defFormatId = Ref.importExportGetDefinitionDataFormat(definitionName); if (csvFormatId != defFormatId) throw new OException("The consumer requires this data to be in XML format."); // get the parameters and set the currencies to be exported // The parameter names can be found by viewing the paramsTable // or by loading the definition in the standard import/export window paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterId, impExp, paramsTable); Ref.importExportSetParamsTableColVal(paramsTable, "Currency Name", "USD+GBP"); // Run the export definition Ref.importEXPORTRunDefinition(definitionName, fileName, paramsTable); Ask.ok("The data was exported to file: " + fileName); // clean up the params table paramsTable.destroy(); return; } }

### `importExportGetAdapterNameFromId`

```java
public static java.lang.String importExportGetAdapterNameFromId(java.lang.String definition_name, int adapter_id) throws OException
```

This function returns the adapter name from the specified definition name and adapter id. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- definition_name - The name of the Standard Import/Export Definition
- adapter_id - The unique id of the adapter. This can be found using importExportGetAdapterIdFromName

**Returns:** This method returns the adapter name on success and a -1 on failure.

**Throws**
- OException - This method throws an OException on error.

**AvsFunction:** IMPORT_EXPORT_GetAdapterNameFromId

**Example:** package com.customer; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int adapterId, impExp; String definitionName, fileName, adapterName, defAdapterName; Table paramsTable; // The name of the file to export the data to fileName = "C:\\temp\\STD_Export_Currencies.xml"; // The adapter id is the numeric representation of the type_name column // in the dtb_definition table. This is the type of data that is // being imported or exported definitionName = "STD_EXPORT Currency"; adapterName = "Currency"; adapterId = Ref.importExportGetAdapterIdFromName(definitionName, adapterName); defAdapterName = Ref.importExportGetAdapterNameFromId(definitionName, adapterId); if (!adapterName.equals(defAdapterName)) throw new OException("Adapter Name provided does not match the definition."); impExp = Ref.importExportGetDefinitionMode(definitionName); // get the parameters and set the currencies to be exported // The parameter names can be found by viewing the paramsTable // or by loading the definition in the standard import/export window paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterId, impExp, paramsTable); Ref.importExportSetParamsTableColVal(paramsTable, "Currency Name", "USD+GBP"); // Run the export definition Ref.importEXPORTRunDefinition(definitionName, fileName, paramsTable); // clean up the params table paramsTable.destroy(); return; } }

### `importExportGetAdapterIdFromName`

```java
public static int importExportGetAdapterIdFromName(java.lang.String definition_name, java.lang.String adapter_name) throws OException
```

This function returns the adapter Id from the specified definition name and adapter name. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- definition_name - The name of the Standard Import/Export definition.
- adapter_name - The name of the data type in the Standard Import/Export definition. This can be found on the Standard Import/Export definition window.

**Returns:** This method returns 1 on sucess and -1 on a failure.

**Throws**
- OException - This method throws an OException if the adapter name or definition name is invalid.

**AvsFunction:** IMPORT_EXPORT_GetAdapterIdFromName

**Example:** package com.customer; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int adapterId, impExp; String definitionName, fileName, adapterName; Table paramsTable; // The name of the file to export the data to fileName = "C:\\temp\\STD_Export_Currencies.xml"; // The adapter id is the numeric representation of the type_name column // in the dtb_definition table. This is the type of data that is // being imported or exported definitionName = "STD_EXPORT Currency"; adapterName = "Currency"; adapterId = Ref.importExportGetAdapterIdFromName(definitionName, adapterName); impExp = Ref.importExportGetDefinitionMode(definitionName); // get the parameters and set the currencies to be exported // The parameter names can be found by viewing the paramsTable // or by loading the definition in the standard import/export window paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterId, impExp, paramsTable); Ref.importExportSetParamsTableColVal(paramsTable, "Currency Name", "USD+GBP"); // Run the export definition Ref.importEXPORTRunDefinition(definitionName, fileName, paramsTable); // clean up the params table paramsTable.destroy(); return; } }

### `importExportGetDefinitionMode`

```java
public static int importExportGetDefinitionMode(java.lang.String definition_name) throws OException
```

This function returns the mode of the Standard Import/Export definition. The mode indicates if this is an import or an export. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- definition_name - The name of the Standard Import/Export Definition

**Returns:** The method returns 1 for an Export, 2 for an Import and 0 for none. On a failure, the method returns -1.

**Throws**
- OException - An OException is thrown if the definition name is invalid.

**AvsFunction:** IMPORT_EXPORT_GetDefinitionMode

**Example:** package com.customer; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int adapterId, impExp; String definitionName, fileName; Table paramsTable; // The name of the file to export the data to fileName = "C:\\temp\\STD_Export_Currencies.xml"; // The adapter id is the numeric representation of the type_name column // in the dtb_definition table. This is the type of data that is // being imported or exported definitionName = "STD_EXPORT Currency"; adapterId = Ref.importExportGetDefinitionDataType(definitionName); impExp = Ref.importExportGetDefinitionMode(definitionName); // get the parameters and set the currencies to be exported // The parameter names can be found by viewing the paramsTable // or by loading the definition in the standard import/export window paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterId, impExp, paramsTable); Ref.importExportSetParamsTableColVal(paramsTable, "Currency Name", "USD+GBP"); // Run the export definition Ref.importEXPORTRunDefinition(definitionName, fileName, paramsTable); // clean up the params table paramsTable.destroy(); return; } }

### `importExportGetDefinitionDataType`

```java
public static int importExportGetDefinitionDataType(java.lang.String definition_name) throws OException
```

This method returns the data type supported by the specified Standard Import/Export definition. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- definition_name - The name of the Standard Import/Export defintion.

**Returns:** The unique id of the data type or -1 on a failure.

**Throws**
- OException - An OException is thrown if the definition name is invalid.

**AvsFunction:** IMPORT_EXPORT_GetDefinitionDataType

**Example:** package com.customer; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int adapterId, impExp; String definitionName, fileName; Table paramsTable; // The name of the file to export the data to fileName = "C:\\temp\\STD_Export_Currencies.xml"; // The adapter id is the numeric representation of the type_name column // in the dtb_definition table. This is the type of data that is // being imported or exported definitionName = "STD_EXPORT Currency"; adapterId = Ref.importExportGetDefinitionDataType(definitionName); impExp = Ref.importExportGetDefinitionMode(definitionName); // get the parameters and set the currencies to be exported // The parameter names can be found by viewing the paramsTable // or by loading the definition in the standard import/export window paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterId, impExp, paramsTable); Ref.importExportSetParamsTableColVal(paramsTable, "Currency Name", "USD+GBP"); // Run the export definition Ref.importEXPORTRunDefinition(definitionName, fileName, paramsTable); // clean up the params table paramsTable.destroy(); return; } }

### `importExportGetDefinitionFileName`

```java
public static java.lang.String importExportGetDefinitionFileName(java.lang.String definition_name) throws OException
```

This function returns the full path and name of the file specified in the Standard Import/Export defintion. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- definition_name - The name of the Standard Import/Export definition.

**Returns:** The name of the file on success or a null on a failure.

**Throws**
- OException - An OException is thrown on error.

**AvsFunction:** IMPORT_EXPORT_GetDefinitionFileName

**Example:** package com.customer; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int adapterId, impExp; String definitionName, fileName, adapterName; Table paramsTable; // The adapter id is the numeric representation of the type_name column // in the dtb_definition table. This is the type of data that is // being imported or exported definitionName = "STD_EXPORT Currency"; adapterName = "Currency"; adapterId = Ref.importExportGetAdapterIdFromName(definitionName, adapterName); impExp = Ref.importExportGetDefinitionMode(definitionName); fileName = Ref.importExportGetDefinitionFileName(definitionName); // get the parameters and set the currencies to be exported // The parameter names can be found by viewing the paramsTable // or by loading the definition in the standard import/export window paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterId, impExp, paramsTable); Ref.importExportSetParamsTableColVal(paramsTable, "Currency Name", "USD+GBP"); // Run the export definition Ref.importEXPORTRunDefinition(definitionName, fileName, paramsTable); Ask.ok("The data was exported to file: " + fileName); // clean up the params table paramsTable.destroy(); return; } }

### `importExportGetDefinitionDataFormat`

```java
public static int importExportGetDefinitionDataFormat(java.lang.String definition_name) throws OException
```

This function returns the file format specified in the Standard Import/Export definition specified. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- definition_name - The name of the Standard Import/Export definition.

**Returns:** This method returns 1 for a CSV file, 2 for an XML file and -1 on error.

**Throws**
- OException - This methof throws an OException on error.

**AvsFunction:** IMPORT_EXPORT_GetDefinitionDataFormat

**Example:** package com.customer; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int adapterId, impExp, dataFormat; String definitionName, fileName, adapterName, fileExtension; Table paramsTable; // The adapter id is the numeric representation of the type_name column // in the dtb_definition table. This is the type of data that is // being imported or exported definitionName = "STD_EXPORT Currency"; adapterName = "Currency"; adapterId = Ref.importExportGetAdapterIdFromName(definitionName, adapterName); impExp = Ref.importExportGetDefinitionMode(definitionName); // give the proper extension to the file. dataFormat = Ref.importExportGetDefinitionDataFormat(definitionName); if (dataFormat == 1) fileExtension = ".csv"; else fileExtension = ".xml"; // The name of the file to export the data to fileName = "C:\\temp\\STD_Export_Currencies" + fileExtension; // get the parameters and set the currencies to be exported // The parameter names can be found by viewing the paramsTable // or by loading the definition in the standard import/export window paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterId, impExp, paramsTable); Ref.importExportSetParamsTableColVal(paramsTable, "Currency Name", "USD+GBP"); // Run the export definition Ref.importEXPORTRunDefinition(definitionName, fileName, paramsTable); // clean up the params table paramsTable.destroy(); return; } }

### `importExportGetParamsTable`

```java
public static int importExportGetParamsTable(int adapter_type, int import_or_export, Table params_tbl) throws OException
```

This method sets up the parameter table with the necessary information to properly use the Standard Import/Export definition. MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security privilege 38000 is required to run this function.

**Parameters**
- adapter_type - The unique id of the type of data being imported/exported. The importExportGetDefinitionDataType can be used to retrieve this value.
- import_or_export - Indicates of this is an import or an export. Export = 1 and Import = 2
- params_tbl - The table containing the paramters. The importExportGetParamsTable method can be used to create this table.

**Returns:** This method returns 1 on success and 0 on failure.

**Throws**
- OException - This method throws an OException on an error.

**AvsFunction:** IMPORT_EXPORT_GetParamsTable

**Example:** package com.customer; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int adapterId, impExp; String definitionName, fileName; Table paramsTable; // The name of the file to export the data to fileName = "C:\\temp\\STD_Export_Currencies.xml"; // The adapter id is the numeric representation of the type_name column // in the dtb_definition table. This is the type of data that is // being imported or exported definitionName = "STD_EXPORT Currency"; adapterId = Ref.importExportGetDefinitionDataType(definitionName); impExp = Ref.importExportGetDefinitionMode(definitionName); // get the parameters and set the currencies to be exported // The parameter names can be found by viewing the paramsTable // or by loading the definition in the standard import/export window paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterId, impExp, paramsTable); Ref.importExportSetParamsTableColVal(paramsTable, "Currency Name", "USD+GBP"); // Run the export definition Ref.importEXPORTRunDefinition(definitionName, fileName, paramsTable); // clean up the params table paramsTable.destroy(); return; } }

### `importExportGetImportTable`

```java
public static int importExportGetImportTable(int adapter_type, Table params_tbl, java.lang.String file_name, int data_format, Table imp_tbl) throws OException
```

This function allows the retrieval of the Import data table for the specified definition parameters as referenced by the file_name specified. This will allow a user to retrieve a table in memory for the given file and allow modifications before import. MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security privilege 38000 is required to run this function.

**Parameters**
- adapter_type - The type of data used to generate the import table.
- params_tbl - A table of parameters used to generate the import table. This normally comes from a method like Ref.importExportGetParamsTable.
- file_name - The name of the import file.
- data_format - The format of the import file (1 for CSV or 2 for XML)
- imp_tbl - A newly allocated table to hold the data from the file.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException - This method throws an OException on a failure.

**AvsFunction:** IMPORT_EXPORT_GetImportTable

**Example:** package com.customer; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { String definitionName, fileName, desc, ccyName; int adapterType, dataFormat, numRows, x; Table importTable, paramsTable; definitionName = "STD_IMPORT Currency"; adapterType = Ref.importExportGetDefinitionDataType(definitionName); dataFormat = Ref.importExportGetDefinitionDataFormat(definitionName); fileName = Ref.importExportGetDefinitionFileName(definitionName); // Imports don't usually have parameters but this will guarantee correct format paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterType, dataFormat, paramsTable); importTable = Table.tableNew(); Ref.importExportGetImportTable(adapterType, paramsTable, fileName, dataFormat, importTable); // modify the import table as needed and import the data into the system numRows = importTable.getNumRows(); for(x=1;x<=numRows;x++) { desc = importTable.getString("ccy:description", x); ccyName = importTable.getString("ccy:name", x); desc = "This is a super duper currency " + ccyName; importTable.setString("ccy:description", x, desc); } Ref.importExportRunDefinitionWithTable(definitionName, importTable); importTable.viewTable(); importTable.destroy(); paramsTable.destroy(); return; } }

### `importExportGetDefinitionImportTable`

```java
public static int importExportGetDefinitionImportTable(java.lang.String definition_name, Table imp_tbl) throws OException
```

This function allows the retrieval of the data table for the specified definition as referenced by its File Name saved on the definition. This allows a user to retrieve a table in memory for the given file and allow modifications prior to import. A valid but empty table will need to be provided. This function can only be utlized with definitions that import. ASSOCIATED_GUI_PROCESS: This is equivalent to hitting the preview button in the Standard Import/Export window. MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security privilege 38000 is required to run this function.

**Parameters**
- definition_name - The name of the Standard Import/Export definition.
- imp_tbl - A newly allocated table to hold the import data.

**Returns:** This method returns 1 on sucess or 0 on a failure.

**Throws**
- OException

**AvsFunction:** IMPORT_EXPORT_GetDefinitionImportTable

**Example:** package com.customer; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int x, numRows; Table importTable; String defName, desc, ccyName; // This method requires that a valid import file already exist. The best way to // create this file is export one using the Standard Import/Export methods or // directly from the Standard Import/Export window. defName = "STD_IMPORT Currency"; importTable = Table.tableNew(); Ref.importExportGetDefinitionImportTable(defName, importTable); // modify the import table as needed and import the data into the system numRows = importTable.getNumRows(); for(x=1;x<=numRows;x++) { desc = importTable.getString("ccy:description", x); ccyName = importTable.getString("ccy:name", x); desc = ccyName + " what an awesome currency!"; importTable.setString("ccy:description", x, desc); } Ref.importExportRunDefinitionWithTable(defName, importTable); importTable.viewTable(); importTable.destroy(); return; } }

### `importExportGetImportTableStructure`

```java
public static int importExportGetImportTableStructure(int adapter_type, Table import_params_tbl, Table imp_tbl) throws OException
```

This function allows the user to get the appropriate import table structure that the specified adapter utilizes. MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security privilege 38000 is required to run this function.

**Parameters**
- adapter_type - The type of data used to generate the import table.
- import_params_tbl - A table of parameters used to generate the import table. This normally comes from a method like Ref.importExportGetParamsTable.
- imp_tbl - A newly allocated table to hold the import structure.

**Returns:** This method returns 1 on success and a 0 on failure.

**Throws**
- OException - The method throws an OException on error.

**AvsFunction:** IMPORT_EXPORT_GetImportTableStructure

**Example:** package com.customer; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { String definitionName; int adapterType, dataFormat; Table importTable, paramsTable; definitionName = "STD_IMPORT Currency"; adapterType = Ref.importExportGetDefinitionDataType(definitionName); dataFormat = Ref.importExportGetDefinitionDataFormat(definitionName); // Imports don't usually have parameters but this will guarantee correct format paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterType, dataFormat, paramsTable); importTable = Table.tableNew(); Ref.importExportGetImportTableStructure(adapterType, paramsTable, importTable); importTable.setInt("idNumber", 1, -1); importTable.setString("name", 1, "MYCCY"); importTable.setString("description", 1, "My Test Currency"); importTable.setString("defaultIndex", 1, "LIBOR.USD"); importTable.setInt("userId", 1, Ref.getUserId()); importTable.setString("spotIndex", 1, "SPOT_FX"); importTable.setString("convention", 1, "Standard"); importTable.setInt("holidayId", 1, Ref.getValue(SHM_USR_TABLES_ENUM.HOL_ID_TABLE, "NYC")); importTable.setInt("round", 1, 2); Ref.importExportRunDefinitionWithTable(definitionName, importTable); importTable.viewTable(); importTable.destroy(); paramsTable.destroy(); return; } }

### `importExportRunWithTable`

```java
public static int importExportRunWithTable(int adapter_type, int import_or_export, int data_format, Table params_tbl, Table imp_exp_tbl) throws OException
```

This function allows a user to import and export data, such as Party, Personnel, and Transactions, using a table. The parameters, adapter_type, Import_or_export, data_format, params_tbl, and imp_exp_tbl determine whether data is exported from Endur/Findur and into the specified table, or imported to Endur/Findur from the specified table. This function is used whenever data needs to be exported from Endur/Findur, or imported to Endur/Findur. To fully understand the usage of this function, users should be familiar with the Standard Import/Export Screen, found in the Operations Manager. Prerequisites: The user must have Standard Import/Export Definitions defined. The user will have to know what mode (import or export) based on the individual parameters specified, and in the case of an import will have to provide an appropriate table with structure. In the case of an export, a valid but empty table will need to be provided. Security: Security privilege 38000 is required to run this function. @adapter_type - the adapter type of interest (e.g. transaction, party, account, ...) import_or_export - the mode of operation data_format - the data format type (xml or csv) params_tbl - the appropriate params table for the specified mode (import or export) imp_exp_tbl - the table that has structure for import or has been filled with structure by an export @TRUE - Success FALSE - Failure MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- adapter_type - The type of data to import. See Ref.importExportGetDefinitionDataType
- import_or_export - A flag to indicate if this is an import or an export. (1=Export, 2=Import)
- data_format - A flag to indicate the format of the data (1=CSV, 2=XML)
- params_tbl - A table of parameters for the import/export. See Ref.importExportGetParamsTable
- imp_exp_tbl - A table with the import/export data. See Ref.importExportGetImprtTable or Ref.importExportGetImportTableStructure.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException - This method throws an OException on a failure.

**AvsFunction:** IMPORT_EXPORT_RunWithTable

**Example:** package com.customer; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { String definitionName, fileName, desc, ccyName; int adapterType, dataFormat, numRows, x, impExp; Table importTable, paramsTable; definitionName = "STD_IMPORT Currency"; adapterType = Ref.importExportGetDefinitionDataType(definitionName); dataFormat = Ref.importExportGetDefinitionDataFormat(definitionName); fileName = Ref.importExportGetDefinitionFileName(definitionName); impExp = Ref.importExportGetDefinitionMode(definitionName); // Imports don't usually have parameters but this will guarantee correct format paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterType, dataFormat, paramsTable); importTable = Table.tableNew(); Ref.importExportGetImportTable(adapterType, paramsTable, fileName, dataFormat, importTable); // modify the import table as needed and import the data into the system numRows = importTable.getNumRows(); for(x=1;x<=numRows;x++) { desc = importTable.getString("ccy:description", x); ccyName = importTable.getString("ccy:name", x); desc = ccyName + " is a solid currency."; importTable.setString("ccy:description", x, desc); } Ref.importExportRunWithTable(adapterType, impExp, dataFormat, paramsTable, importTable); importTable.viewTable(); importTable.destroy(); paramsTable.destroy(); return; } }

### `importExportRunDefinitionWithTable`

```java
public static int importExportRunDefinitionWithTable(java.lang.String definition_name, Table imp_exp_tbl) throws OException
```

This function allows a user to import and export data, such as Party, Personnel, and Transactions, using a table. The saved Definition_name, specified by the user, determines whether data is exported from Endur/Findur and into the specified table, or imported to Endur/Findur from the specified table. This function is used whenever data needs to be exported from Endur/Findur, or imported to Endur/Findur. This function does not manipulate any of the parameter arguments. To fully understand the usage of this function, users should be familiar with the Standard Import/Export Screen, found in the Operations Manager. Prerequisites: The user must have Standard Import/Export Definitions defined. The user will have to know what mode (import or export) based on the definition name, and in the case of an import will have to provide an appropriate table with structure. In the case of an export, a valid but empty table will need to be provided. MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security: Security privilege 38000 is required to run this function.

**Parameters**
- definition_name - The name of the Standard Import/Export Definition
- imp_exp_tbl - The table containing the import data.

**Returns:** This method returns 1 on success or 0 on a failure

**Throws**
- OException - This method throws an OException on a failure.

**AvsFunction:** IMPORT_EXPORT_RunDefinitionWithTable

**Example:** package com.customer; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { String definitionName, fileName, desc, ccyName; int adapterType, dataFormat, numRows, x; Table importTable, paramsTable; definitionName = "STD_IMPORT Currency"; adapterType = Ref.importExportGetDefinitionDataType(definitionName); dataFormat = Ref.importExportGetDefinitionDataFormat(definitionName); fileName = Ref.importExportGetDefinitionFileName(definitionName); // Imports don't usually have parameters but this will guarantee correct format paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterType, dataFormat, paramsTable); importTable = Table.tableNew(); Ref.importExportGetImportTable(adapterType, paramsTable, fileName, dataFormat, importTable); // modify the import table as needed and import the data into the system numRows = importTable.getNumRows(); for(x=1;x<=numRows;x++) { desc = importTable.getString("ccy:description", x); ccyName = importTable.getString("ccy:name", x); desc = "This is a super duper currency " + ccyName; importTable.setString("ccy:description", x, desc); } Ref.importExportRunDefinitionWithTable(definitionName, importTable); importTable.viewTable(); importTable.destroy(); paramsTable.destroy(); return; } }

### `linkPersonnelToParties`

```java
public static int linkPersonnelToParties(int personnel_id, Table party_table) throws OException
```

This function will link a personnel to parties. ASSOCIATED_GUI_PROCESS: User can link personnel to parties on Personnel Editor and Personnel Maintenance screens in Reference Manager. MINIMUM_SYSTEM_VERSION: V90R1

**Parameters**
- personnel_id - The personnel will be linked to the parties
- party_table - The table must have "party_id" interger column and it contains parties to be linked to the personnel

**Returns:** It will return OLF_RETURN_SUCCEED on success and return OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - If personnel id passed to the function is not existing in the system. If the party table passed does not have party_id column.

**AvsFunction:** REF_LinkPersonnelToParties

**Example:** package jvs.scripts; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestDTS51035Link implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table returnt = context.getReturnTable(); int iRet; Table party_table = Table.tableNew("TestDTS51035"); iRet = DBaseTable.loadFromDbWithSQL(party_table, "party_id", "PARTY", "int_ext = 0"); iRet = RefBase.linkPersonnelToParties(20371, party_table); if (iRet != OLF_RETURN_CODE.OLF_RETURN_SUCCEED){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(iRet, "RefBase.linkPersonnelToParties FAILED!")); } } }

### `unlinkPersonnelFromParties`

```java
public static int unlinkPersonnelFromParties(int personnel_id, Table party_table) throws OException
```

Unlink personnel from parties ASSOCIATED_GUI_PROCESS: User can unlink personnel from parties on Personnel Editor and Personnel Maintenance screens in Reference Manager. MINIMUM_SYSTEM_VERSION: V90R1

**Parameters**
- personnel_id - The personnel which will be unlinked from parties
- party_table - A table must have party_id interger column and it contains parties will be unlinked from

**Returns:** It returns OLF_RETURN_SUCCEED on success and returns OLF_RETURN_APP_FAILURE on failure

**Throws**
- OException - If personnel id passed is not existing in the system and if the party_table passed doesn't have interger column party_id.

**AvsFunction:** REF_UnlinkPersonnelFromParties

**Example:** package jvs.scripts; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestDTS51035Unlink implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table returnt = context.getReturnTable(); int iRet; Table party_table = Table.tableNew("TestDTS51035"); iRet = DBaseTable.loadFromDbWithSQL(party_table, "party_id", "PARTY", "int_ext = 0"); iRet = REF_UnlinkPersonnelFromParties(20371, party_table); if (iRet != OLF_RETURN_CODE.OLF_RETURN_SUCCEED){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(iRet, "REF_UnlinkPersonnelFromParties FAILED!")); } } }

### `updateVerifiedObjectByLogId`

```java
public static int updateVerifiedObjectByLogId(int log_id) throws OException
```

Perform component verification given a unique_id from object_verification table ASSOCIATED_GUI_PROCESS: Component Verification screen of Admin Mgr MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- log_id - Unique Id of a component being verified

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, or OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if there is an error.

**Throws**
- OException - Throws OException on error

**AvsFunction:** REF_UpdateVerifiedObjectByLogId

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int logId = 20001; //unique_id from object_verification table OConsole.oprint("\nScript Start\n"); RefBase.updateVerifiedObjectByLogId(logId); OConsole.oprint("\nScript End\n"); } }

### `linkPersonnelToPortfolio`

```java
public static int linkPersonnelToPortfolio(int personnel_id, int portfolio_id, int portfolio_access_type) throws OException
```

This function links a PERSONNEL to a PORTFOLIO. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- personnel_id -
- portfolio_id -
- portfolio_access_type -

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_APP_FAILURE -12 OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** REF_LinkPersonnelToPortfolio

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing personnel_id=20064, existing portfolio_id=20068 try { retval = RefBase.linkPersonnelToPortfolio(20064, 20068, PORTFOLIO_ACCESS_TYPE.PORTFOLIO_ACCESS_TYPE_WRITE.toInt()); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nLink Personnel to Portfolio has failed!"); } } }

### `linkPortfolioToPersonnel`

```java
public static int linkPortfolioToPersonnel(int portfolio_id, int personnel_id, int portfolio_access_type) throws OException
```

This function links a PORTFOLIO to a PERSONNEL. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- portfolio_id -
- personnel_id -
- portfolio_access_type -

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_APP_FAILURE -12 OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** REF_LinkPortfolioToPersonnel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing portfolio_id=20068, existing personnel_id=20064 try { retval = RefBase.linkPortfolioToPersonnel(20068, 20064, PORTFOLIO_ACCESS_TYPE.PORTFOLIO_ACCESS_TYPE_WRITE.toInt()); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nLink Portfolio to Personnel has failed!"); } } }

### `linkPersonnelToParty`

```java
public static int linkPersonnelToParty(int personnel_id, int party_id) throws OException
```

This function links a PERSONNEL to a PARTY. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- personnel_id -
- party_id -

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_APP_FAILURE -12 OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** REF_LinkPersonnelToParty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing personnel_id=20064, existing party_id=20685 try { retval = RefBase.linkPersonnelToParty(20064, 20685); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nLink Personnel to Party has failed!"); } } }

### `linkPartyToPersonnel`

```java
public static int linkPartyToPersonnel(int party_id, int personnel_id) throws OException
```

This function links a PARTY to a PERSONNEL. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- party_id -
- personnel_id -

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_APP_FAILURE -12 OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** REF_LinkPartyToPersonnel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing party_id=20685, existing personnel_id=20064 try { retval = RefBase.linkPartyToPersonnel(20685, 20064); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nLink Party to Personnel as failed!"); } } }

### `linkPartyToPortfolio`

```java
public static int linkPartyToPortfolio(int party_id, int portfolio_id) throws OException
```

Link a BUSINESS UNIT to a PORTFOLIO. MINIMUM_SYSTEM_VERSION: V91R2 SECURITY: Security 558 (Access Org. Portfolios) is required to link a business unit to a portfolio..

**Parameters**
- party_id -
- portfolio_id -

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_APP_FAILURE -12 OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** REF_LinkPartyToPortfolio

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing party_id=20685, existing portfolio_id=20068 try { retval = RefBase.linkPartyToPortfolio(20685, 20068); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nLink Business Unit to Portfolio has failed!"); } } }

### `unlinkPersonnelFromPortfolio`

```java
public static int unlinkPersonnelFromPortfolio(int personnel_id, int portfolio_id) throws OException
```

This function unlinks a PERSONNEL from a PORTFOLIO. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- personnel_id -
- portfolio_id -

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_APP_FAILURE -12 OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** REF_UnlinkPersonnelFromPortfolio

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing personnel_id=20064, existing portfolio_id=20068 retval = RefBase.unlinkPersonnelFromPortfolio(20064, 20068); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nUnlink Personnel From Portfolio has failed!")); } } }

### `unlinkPortfolioFromPersonnel`

```java
public static int unlinkPortfolioFromPersonnel(int portfolio_id, int personnel_id) throws OException
```

This OpenJVS function will unlink a portfolio from a personnel. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- portfolio_id -
- personnel_id -

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_APP_FAILURE -12 OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** REF_UnlinkPortfolioFromPersonnel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing portfolio_id=20068, existing personnel_id=20064 retval = RefBase.unlinkPortfolioFromPersonnel(20068, 20064); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nUnlink Portfolio From Personnel has failed!")); } } }

### `unlinkPersonnelFromParty`

```java
public static int unlinkPersonnelFromParty(int personnel_id, int party_id) throws OException
```

This function unlinks a PERSONNEL from a PARTY. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- personnel_id -
- party_id -

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_APP_FAILURE -12 OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** REF_UnlinkPersonnelFromParty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing personnel_id=20064, existing party_id=20685 retval = RefBase.unlinkPersonnelFromParty(20064, 20685); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nUnlink Personnel from Party has failed!")); } } }

### `unlinkPartyFromPersonnel`

```java
public static int unlinkPartyFromPersonnel(int party_id, int personnel_id) throws OException
```

This function unlinks a PARTY from a PERSONNEL. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- party_id -
- personnel_id -

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_APP_FAILURE -12 OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** REF_UnlinkPartyFromPersonnel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing party_id=20685, existing personnel_id=20064 retval = RefBase.unlinkPartyFromPersonnel(20685, 20064); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nUnlink Party from Personnel has failed!")); } } }

### `unlinkPartyFromPortfolio`

```java
public static int unlinkPartyFromPortfolio(int party_id, int portfolio_id) throws OException
```

This function unlinks a BUSINESS UNIT from PORTFOLIO. MINIMUM_SYSTEM_VERSION: V91R2 SECURITY: Security 558 (Access Org. Portfolios) is required to unlink a business unit from a portfolio.

**Parameters**
- party_id -
- portfolio_id -

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_APP_FAILURE -12 OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** REF_UnlinkPartyFromPortfolio

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing party_id=20685, existing portfolio_id=20068 retval = RefBase.unlinkPartyFromPortfolio(20685, 20068); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nUnlink Business Unit from Portfolio has failed!")); } } }

### `retrievePersonnelSecurityGroups`

```java
public static Table retrievePersonnelSecurityGroups(int personnel_id) throws OException
```

Populates a table (return table) in memory with personnel security groups information from database. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- personnel_id -

**Returns:** A table contains the following two columns on success, throwing OException upon failure. TablePtr return_table { group_number COL_INT; name COL_STRING; }

**Throws**
- OException

**AvsFunction:** REF_RetrievePersonnelSecurityGroupsById

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pSecurityGroupsTable = Util.NULL_TABLE; // existing personnel_id = 20001 try { pSecurityGroupsTable = RefBase.retrievePersonnelSecurityGroups(20001); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nTEST has failed!"); } if (Table.isTableValid(pSecurityGroupsTable) == 1){ pSecurityGroupsTable.viewTable(); pSecurityGroupsTable.destroy(); } } }

### `retrievePersonnelSecurityGroups`

```java
public static Table retrievePersonnelSecurityGroups(java.lang.String name) throws OException
```

Populates a table (return table) in memory with personnel security groups information from database. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- name -

**Returns:** A table contains the following two columns on success, throwing OException upon failure. TablePtr return_table { group_number COL_INT; name COL_STRING; }

**Throws**
- OException

**AvsFunction:** REF_RetrievePersonnelSecurityGroupsByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pSecurityGroupsTable = Util.NULL_TABLE; // existing personnel name = trader1 try { pSecurityGroupsTable = RefBase.retrievePersonnelSecurityGroups("trader1"); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nTEST has failed!"); } if (Table.isTableValid(pSecurityGroupsTable) == 1){ pSecurityGroupsTable.viewTable(); pSecurityGroupsTable.destroy(); } } }

### `retrievePersonnelSecurityPrivileges`

```java
public static Table retrievePersonnelSecurityPrivileges(int personnel_id) throws OException
```

Populates a table (return table) in memory with personnel security privileges information from database. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- personnel_id -

**Returns:** A table contains the following one column on success, throwing OException upon failure. TablePtr return_table { object_id COL_INT; }

**Throws**
- OException

**AvsFunction:** REF_RetrievePersonnelSecurityPrivilegesById

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pSecurityPrivilegesTable = Util.NULL_TABLE; // existing personnel_id = 20001 try { pSecurityPrivilegesTable = RefBase.retrievePersonnelSecurityPrivileges(20001); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nTEST has failed!"); } if (Table.isTableValid(pSecurityPrivilegesTable) == 1){ pSecurityPrivilegesTable.viewTable(); pSecurityPrivilegesTable.destroy(); } } }

### `retrievePersonnelSecurityPrivileges`

```java
public static Table retrievePersonnelSecurityPrivileges(java.lang.String name) throws OException
```

Populates a table (return table) in memory with personnel security privileges information from database. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- name -

**Returns:** A table contains the following one column on success, throwing OException upon failure. TablePtr return_table { object_id COL_INT; }

**Throws**
- OException

**AvsFunction:** REF_RetrievePersonnelSecurityPrivilegesByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pSecurityPrivilegesTable = Util.NULL_TABLE; // existing personnel name = trader1 try { pSecurityPrivilegesTable = RefBase.retrievePersonnelSecurityPrivileges("trader1"); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nTEST has failed!"); } if (Table.isTableValid(pSecurityPrivilegesTable) == 1){ pSecurityPrivilegesTable.viewTable(); pSecurityPrivilegesTable.destroy(); } } }

### `retrievePersonnelPortfolios`

```java
public static Table retrievePersonnelPortfolios(int personnel_id) throws OException
```

Populates a table (return table) in memory with personnel portfolios information from database. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- personnel_id -

**Returns:** A table contains the following three columns on success, throwing OException upon failure. TablePtr return_table { portfolio_id COL_INT; access_type COL_INT; default_flag COL_INT; }

**Throws**
- OException

**AvsFunction:** REF_RetrievePersonnelPortfoliosById

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pPortfoliosTable = Util.NULL_TABLE; // existing personnel_id = 20001 try { pPortfoliosTable = RefBase.retrievePersonnelPortfolios(20001); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nTEST has failed!"); } if (Table.isTableValid(pPortfoliosTable) == 1){ pPortfoliosTable.viewTable(); pPortfoliosTable.destroy(); } } }

### `retrievePersonnelPortfolios`

```java
public static Table retrievePersonnelPortfolios(java.lang.String name) throws OException
```

Populates a table (return table) in memory with personnel portfolios information from database. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- name -

**Returns:** A table contains the following three columns on success, throwing OException upon failure. TablePtr return_table { portfolio_id COL_INT; access_type COL_INT; default_flag COL_INT; }

**Throws**
- OException

**AvsFunction:** REF_RetrievePersonnelPortfoliosByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pPortfoliosTable = Util.NULL_TABLE; // existing personnel name = trader1 try { pPortfoliosTable = RefBase.retrievePersonnelPortfolios("trader1"); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nTEST has failed!"); } if (Table.isTableValid(pPortfoliosTable) == 1){ pPortfoliosTable.viewTable(); pPortfoliosTable.destroy(); } } }

### `retrievePersonnelBU`

```java
public static Table retrievePersonnelBU(int personnel_id) throws OException
```

Populates a table (return table) in memory with personnel business units information from database. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- personnel_id -

**Returns:** A table contains the following four columns on success, throwing OException upon failure. TablePtr return_table { party_id COL_INT; short_name COL_STRING; long_name COL_STRING; default_flag COL_INT; }

**Throws**
- OException

**AvsFunction:** REF_RetrievePersonnelBUById

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pBUTable = Util.NULL_TABLE; // existing personnel_id = 20001 try { pBUTable = RefBase.retrievePersonnelBU(20001); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nTEST has failed!"); } if (Table.isTableValid(pBUTable) == 1){ pBUTable.viewTable(); pBUTable.destroy(); } } }

### `retrievePersonnelBU`

```java
public static Table retrievePersonnelBU(java.lang.String name) throws OException
```

Populates a table (return table) in memory with personnel business units information from database. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- name -

**Returns:** A table contains the following four columns on success, throwing OException upon failure. TablePtr return_table { party_id COL_INT; short_name COL_STRING; long_name COL_STRING; default_flag COL_INT; }

**Throws**
- OException

**AvsFunction:** REF_RetrievePersonnelBUByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pBUTable = Util.NULL_TABLE; // existing personnel name = trader1 try { pBUTable = RefBase.retrievePersonnelBU("trader1"); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nTEST has failed!"); } if (Table.isTableValid(pBUTable) == 1){ pBUTable.viewTable(); pBUTable.destroy(); } } }

### `retrievePersonnelLE`

```java
public static Table retrievePersonnelLE(int personnel_id) throws OException
```

Populates a table (return table) in memory with personnel legal entities information from database. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- personnel_id -

**Returns:** A table contains the following four columns on success, throwing OException upon failure. TablePtr return_table { party_id COL_INT; short_name COL_STRING; long_name COL_STRING; default_flag COL_INT; }

**Throws**
- OException

**AvsFunction:** REF_RetrievePersonnelLEById

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pLETable = Util.NULL_TABLE; // existing personnel_id = 20001 try { pLETable = RefBase.retrievePersonnelLE(20001); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nTEST has failed!"); } if (Table.isTableValid(pLETable) == 1){ pLETable.viewTable(); pLETable.destroy(); } } }

### `retrievePersonnelLE`

```java
public static Table retrievePersonnelLE(java.lang.String name) throws OException
```

Populates a table (return table) in memory with personnel legal entities information from database. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- name -

**Returns:** A table contains the following four columns on success, throwing OException upon failure. TablePtr return_table { party_id COL_INT; short_name COL_STRING; long_name COL_STRING; default_flag COL_INT; }

**Throws**
- OException

**AvsFunction:** REF_RetrievePersonnelLEByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pLETable = Util.NULL_TABLE; // existing personnel name = trader1 try { pLETable = RefBase.retrievePersonnelLE("trader1"); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nTEST has failed!"); } if (Table.isTableValid(pLETable) == 1){ pLETable.viewTable(); pLETable.destroy(); } } }

### `userDATAWORKSHEETSetAllTables`

```java
@Deprecated public static int userDATAWORKSHEETSetAllTables( Table data_table, Table properties_table, Table global_properties_table) throws OException
```

Deprecated.

**Parameters**
- data_table - Table of data.
- properties_table - Table containing attribute information about the columns in the data table.
- global_properties_table - Table containing attribute information which is not related to columns in the data table.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetAllTables

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETSetAllTables`

```java
@Deprecated public static int userDATAWORKSHEETSetAllTables( Table data_table, Table properties_table, Table global_properties_table, Table custom_menu_table) throws OException
```

Deprecated.

**Parameters**
- data_table - Table of data.
- properties_table - Table containing attribute information about the columns in the data table.
- global_properties_table - Table containing attribute information which is not related to columns in the data table.
- custom_menu_table - Table for custom menu.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetAllTables

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETSetRefreshDataTable`

```java
@Deprecated public static int userDATAWORKSHEETSetRefreshDataTable( Table refresh_data_table) throws OException
```

Deprecated.

**Parameters**
- refresh_data_table - Table of data.

**Throws**
- OException - Throws an OException in case of error.

**AvsFunction:** USER_DATA_WORKSHEET_SetRefreshDataTable

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETSetRefreshDataTable`

```java
@Deprecated public static int userDATAWORKSHEETSetRefreshDataTable( Table refresh_data_table, Table custom_menu_table) throws OException
```

Deprecated.

**Parameters**
- refresh_data_table - Table of data.
- custom_menu_table - Table for custom menu.

**Throws**
- OException - Throws an OException in case of error.

**AvsFunction:** USER_DATA_WORKSHEET_SetRefreshDataTable

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETSetRefreshDataTable`

```java
@Deprecated public static int userDATAWORKSHEETSetRefreshDataTable( Table refresh_data_table, Table custom_menu_table, Table refresh_properties) throws OException
```

Deprecated.

**Parameters**
- refresh_data_table - Table of data.
- custom_menu_table - Table for custom menu.
- refresh_properties - Table of properties about the data.

**Throws**
- OException - Throws an OException in case of error.

**AvsFunction:** USER_DATA_WORKSHEET_SetRefreshDataTable

**Example:** Deprecated function see description for details

### `getShortName`

```java
public static java.lang.String getShortName( SHM_USR_TABLES_ENUM table_id, int id) throws OException
```

Returns the name for the specified id in the shared memory table specified by table_id. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- table_id - the alias table enumeration, valid entries include (PARTY_TABLE, INSTRUMENTS_TABLE, PERSONNEL_TABLE,....)
- id - the id of entry

**Returns:** name associated with specified id or NULL_string on error

**Throws**
- OException

**AvsFunction:** REF_GetShortName

**Example:** import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.ODateTime; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class GetNameTestScript implements IScript { private final String scriptName = "GetNameTestScript"; @Override public void execute(IContainerContext context) throws OException { print("START"); int partyId = 20620; String partyName = Ref.getShortName(SHM_USR_TABLES_ENUM.PARTY_TABLE, partyId); print("\n\t\tParty ID = " + partyId + "\n\t\tParty Name = " + partyName + "\n\t\tLength = " + partyName.length()); print("END"); } private void print(String message) throws OException { OConsole.oprint("\n\n\n\t" + scriptName + " - " + ODateTime.getServerCurrentDateTime().toString() + " - " + message + "\n\n\n\n"); } }

### `isPartyValidForBroker`

```java
public static int isPartyValidForBroker(int party_id) throws OException
```

Identifies the specified party is a broker or not. If a party has one of the following four party function types then it is a broker: OTC_BROKING_PARTY EXECUTION_BROKING_PARTY CLEARING_BROKING_PARTY OTC_CLEARING_BROKING_PARTY MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- party_id - Unique identifier for business unit (required)

**Returns:** Returns a flag indicating if the specified party is broker (1) or not broker (0).

**Throws**
- OException

**AvsFunction:** REF_is_party_valid_for_broker

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int return_flag; return_flag = Ref.isPartyValidForBroker(20030); if (return_flag ==1){ OConsole.oprint("\nThe party id# 20030 is BROKER." ); } else { OConsole.oprint("\nThe party id# 20030 is not BROKER."); } } }

### `isPartyValidForPartyFunction`

```java
public static int isPartyValidForPartyFunction(int party_id, PARTY_FUNCTION_TYPE party_function_type) throws OException
```

Identifies the specified party has the specified party function type. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- party_id - Unique identifier for business unit (required)
- party_function_type - Unique identifier for party function type (required)

**Returns:** Returns a flag indicating if the specified party has the specified party function type, yes (1) or no (0).

**Throws**
- OException

**AvsFunction:** REF_is_party_valid_for_party_function

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int return_flag; return_flag = Ref.isPartyValidForPartyFunction(30030, PARTY_FUNCTION_TYPE.TRADING_PARTY); if (return_flag == 1){ OConsole.oprint("\nThe Party Id#20030 has function type Trading."); } else { OConsole.oprint("\nThe Party Id#20030 does not have function type Trading."); } } }

### `getFunctionTypesForParty`

```java
public static Table getFunctionTypesForParty(int party_id) throws OException
```

The function is used to retrieve party function types of the given party ID. The method does not manipulate any of its arguments. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- party_id - the party id

**Returns:** The function returns a table on success which contains all party function types of the party. It returns NULL on failure.

**Throws**
- OException

**AvsFunction:** REF_get_function_types_for_party

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { Table function_types_table; function_types_table = Ref.getFunctionTypesForParty(20002); // party_id=20002, it is business unit function_types_table.viewTable(); function_types.table.destroy(); }

### `deletePersonnel`

```java
public static int deletePersonnel(int personnel_id) throws OException
```

Deletes a user from the system database. If the operation succeeds, the function will also attempt to remove the user from the database server if it exists. Failure to delete the user from the database server is not considered an error but a warning will get logged. ASSOCIATED_GUI_PROCESS: From personnel maintenance screen in Reference Explorer, right click on a user and select 'delete' MINIMUM_SYSTEM_VERSION: V14 SECURITY: Security privilege 1236 (Delete Personnel) is required

**Parameters**
- personnel_id - the id of the user to delete

**Returns:** Throws OException on failure

**Throws**
- OException - The function throws OExption on error. there could be many reasons for this. For example : security error, user is linked to existing business units or portfolios. db errors.

**AvsFunction:** REF_DeletePersonnelById

**Example:** public class DeleteUserScript implements IScript { public void execute(IContainerContext context) throws OException { int personnelId = Ref.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, "trader5"); Ref.deletePersonnel(personnelId); } }

### `deletePersonnel`

```java
public static int deletePersonnel(java.lang.String personnel_name) throws OException
```

Deletes a user from the system database. If the operation succeeds, the function will also attempt to remove the user from the database server if it exists. Failure to delete the user from the database server is not considered an error but a warning will get logged. ASSOCIATED_GUI_PROCESS: From personnel maintenance screen in Reference Explorer, right click on a user and select 'delete' MINIMUM_SYSTEM_VERSION: V14 SECURITY: Security privilege 1236 (Delete Personnel) is required

**Parameters**
- personnel_name - the name of the user to delete which corresponds to the column 'name' in the personnel database table

**Returns:** Throws OException on failure

**Throws**
- OException - The function throws OExption on error. there could be many reasons for this. For example : security error, user is linked to existing business units or portfolios. db errors.

**AvsFunction:** REF_DeletePersonnelByName

**Example:** public class DeleteUserScript implements IScript { public void execute(IContainerContext context) throws OException { Ref.deletePersonnel("trader5"); OConsole.oprint("user trader5 deleted successfully"); } }

### `retrievePartyAgreementLifeCycle`

```java
public static Table retrievePartyAgreementLifeCycle(int party_agreement_id) throws OException
```

The function is used to retrieve party agreement life cycle information by party agreement id ASSOCIATED_GUI_PROCESS: The Life Cycle tab of the Party Agreement Editor screen MINIMUM_SYSTEM_VERSION: V14 SECURITY: Security Privivige 1693 (PA_ACCESS_LIFE_CYCLE) is required to run this method

**Parameters**
- party_agreement_id - party agreement id

**Returns:** The function returns a table on success, which contains all life cycle information of the party agreement. It returns NULL on failure

**Throws**
- OException

**AvsFunction:** REF_RetrievePartyAgreementLifeCycle

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table life_cycle_table, life_cycle_table2; int row, retval; life_cycle_table = RefBase.retrievePartyAgreementLifeCycle(20212); //20212 - party_agreement_id life_cycle_table.viewTable(); row = life_cycle_table.addRow(); life_cycle_table.setInt("life_cycle_id", row, 0); life_cycle_table.setInt("personnel_id", row, 1); // administrator life_cycle_table.setInt("int_party_id", row, 20413); // internal legal entity (party_id) life_cycle_table.setInt("int_ext", row, 1); // external party sent to life_cycle_table.setInt("party_id", row, 20415); // party legal entity life_cycle_table.setInt("sent_personnel_id", row, 20058); // party contact name ODateTime dt = ODateTime.strToDateTime("24-Feb-2016 12:00:00 AM"); life_cycle_table.setDateTime("date_sent", row, dt); // Sent date life_cycle_table.setDateTime("date_received", row, dt); // Received date life_cycle_table.setString("life_cycle_comment", row, "Contract terminated under BPCNA on 10-12-2012 - testing"); retval = RefBase.savePartyAgreementLifeCycle(20212, life_cycle_table); //add and save new life cycle entry if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "\nTest has failed !")); } life_cycle_table2 = RefBase.retrievePartyAgreementLifeCycle(20212); life_cycle_table2.viewTable(); life_cycle_table.destroy(); life_cycle_table2.destroy(); } }

### `savePartyAgreementLifeCycle`

```java
public static int savePartyAgreementLifeCycle(int party_agreement_id, Table intable) throws OException
```

This method allows the user to add or update or delete life cycle information for the existing party agreement ASSOCIATED_GUI_PROCESS: The Life Cycle tab of Party Agreement Editor screen MINIMUM_SYSTEM_VERSION: V14 SECURITY: Security Privilege 1693 (PA_ACCESS_LIFE_CYCLE) is required to run this method

**Parameters**
- party_agreement_id - the existing party agreement id
- intable - the table contains life cycle information Table party_agreement_lifecycle life_cycle_id, COL_TYPE_ENUM.COL_INT party_agreement_id, COL_TYPE_ENUM.COL_INT personnel_id, COL_TYPE_ENUM.COL_INT int_party_id, COL_TYPE_ENUM.COL_INT int_ext, COL_TYPE_ENUM.COL_INT party_id, COL_TYPE_ENUM.COL_INT sent_personnel_id, COL_TYPE_ENUM.COL_INT date_sent, COL_TYPE_ENUM.COL_DATE_TIME date_received, COL_TYPE_ENUM.COL_DATE_TIME life_cycle_comment, COL_TYPE_ENUM.COL_STRING

**Returns:** See glossary documentation for the following enumerations OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** REF_SavePartyAgreementLifeCycle

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table life_cycle_table; life_cycle_table = RefBase.retrievePartyAgreementLifeCycle(0); life_cycle_table.addRow(); life_cycle_table.setInt("life_cycle_id", 1, 0); life_cycle_table.setInt("personnel_id", 1, 1); // administrator life_cycle_table.setInt("int_party_id", 1, 20413); // internal legal entity (party_id) life_cycle_table.setInt("int_ext", 1, 1); // external party sent to life_cycle_table.setInt("party_id", 1, 20415); // party legal entity life_cycle_table.setInt("sent_personnel_id", 1, 20058); // party contact name ODateTime dt = ODateTime.strToDateTime("01-Feb-2016 12:00:00 AM"); life_cycle_table.setDateTime("date_sent", 1, dt); // Sent date life_cycle_table.setDateTime("date_received", 1, dt); // Received date life_cycle_table.setString("life_cycle_comment", 1, "Contract terminated under BPCNA on 10-12-2012"); retval = RefBase.savePartyAgreementLifeCycle(20212, life_cycle_table); //20212 - party_agreement_id if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "\nTest has failed !")); } life_cycle_table.destroy(); } }

### `importDefinedDateSequence`

```java
public static int importDefinedDateSequence(java.lang.String fileName) throws OException
```

This function allows a user to Import a Defined Date Sequences from a file. The Defined Date sequence will be added to the system it one with that name doesn't already exist. If the system already contains a Date Sequence with the name then the existing Date Sequence will be altered with the new data. ASSOCIATED_GUI_PROCESS: This performs the same process as the File-->Import Menu Item on the Defined Dates Maintenance screen. This screen is available from the Date Sequence Screen. MINIMUM_SYSTEM_VERSION: V16 SECURITY: Security Privilege 2900 is require to run the RefBase.importDefinedDateSequence() method

**Parameters**
- fileName - The name of the file to import from

**Returns:** Throws OException on failure.

**Throws**
- OException - This function throws OException on error. An exception will be thrown if there are an problems during the Date Sequence Import.

**AvsFunction:** REF_ImportDefinedDateSequence

**Example:** import com.olf.embedded.generic.AbstractGenericScript; import com.olf.openjvs.Ref; import com.olf.openrisk.table.ConstTable; import com.olf.openrisk.table.Table; import com.olf.embedded.application.ScriptCategory; import com.olf.embedded.application.Context; import com.olf.embedded.application.EnumScriptCategory; @ScriptCategory({ EnumScriptCategory.Generic }) public class dateSequenceImporter extends AbstractGenericScript { @Override public Table execute(Context context, ConstTable table) { try { Ref.importDefinedDateSequence("C:\\DateSequences\\testDateSequenceImport"); } catch(Exception e) { System.out.println(e.toString()); } return null; } }

### `saveAgreementHaircutOverrideScript`

```java
public static int saveAgreementHaircutOverrideScript(int party_agreement_id, int script_id) throws OException
```

This function saves the Haircut Override Script ID to party agreement table. MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- party_agreement_id - The party agreement id
- script_id - The Haircut Override Script ID

**Returns:** This function will return OLF_RETURN_SUCCEED on success. If failed, it will return OLF_RETURN_APP_FAILURE.

**Throws**
- OException

**AvsFunction:** REF_SaveAgreementHaircutOverrideScriptById

**Example:** package com.olf.collateralmanagement; import com.olf.openjvs.*; import com.olf.openjvs.fnd.RefBase; public class UpdateHaircutOverrideScript implements IScript { public void execute(IContainerContext context) throws OException { RefBase.saveAgreementHaircutOverrideScript(20039, 20648); RefBase.saveAgreementHaircutOverrideScript(20001, "TestSummary"); } }

### `saveAgreementHaircutOverrideScript`

```java
public static int saveAgreementHaircutOverrideScript(int party_agreement_id, java.lang.String haircut_override_script_name) throws OException
```

This function converts the Override Script Name to ID and then save this value to the party agreement table. This Script is to override the standard haircut schedule in the system. MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- party_agreement_id - The Party Agreement ID
- haircut_override_script_name - The Haircut OverrideScript name

**Returns:** The function returns OLF_RETURN_SUCCEED on success. It returns OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException

**AvsFunction:** REF_SaveAgreementHaircutOverrideScriptByName

**Example:** package com.olf.collateralmanagement; import com.olf.openjvs.*; import com.olf.openjvs.fnd.RefBase; public class UpdateHaircutOverrideScript implements IScript { public void execute(IContainerContext context) throws OException { RefBase.saveAgreementHaircutOverrideScript(20039, 20648); RefBase.saveAgreementHaircutOverrideScript(20001, "TestSummary"); } }

### `loadFromUserPickList`

```java
public static int loadFromUserPickList(java.lang.String picklist_name, Table picklist_choices) throws OException
```

Fetches the list of the available picklist choices for a configured User PickList for the given picklist name. The set of available choices from the User PickList will be returned in the provided (empty) table which will contain an id (integer) column and a label (string) column If a User PickList is configured without an appropriate Id column then an internal Id will be assigned by the system and based on its position in the list. This can cause issues if the User picklist is subsequently edited, so we strongly recommend that User PickLists are configured with an Id column. Please refer to the Picklist Configuration help for more information. MINIMUM_SYSTEM_VERSION: V22

**Parameters**
- picklist_name - Name of the user picklist
- picklist_choices - Input table to fill-in with choices of the user picklist

**Returns:** OLF_RETURN_SUCCESS on succes, OLF_RETURN_APP_FAILURE on failure

**Throws**
- OException - OException with appropriate message if there are any failures while loading the User PickList.

**AvsFunction:** retrieve_user_pick_list_choices_by_name

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table noYesTable = Table.tableNew(); RefBase.loadFromUserPickList("No_Yes", noYesTable); noYesTable.viewTable(); noYesTable.dispose(); } }

### `loadFromUserPickList`

```java
public static int loadFromUserPickList(int picklist_id, Table picklist_choices) throws OException
```

Fetches the list of the available picklist choices for a configured User PickList for the given picklist ID. The set of available choices from the User PickList will be returned in the provided (empty) table which will contain an id (integer) column and a label (string) column If a User PickList is configured without an appropriate Id column then an internal Id will be assigned by the system and based on its position in the list. This can cause issues if the User picklist is subsequently edited, so we strongly recommend that User PickLists are configured with an Id column. Please refer to the Picklist Configuration help for more information. PREREQUISITES: An empty table with no rows or columns must be provided as input to the API. MINIMUM_SYSTEM_VERSION: V22

**Parameters**
- picklist_id - Id of the user picklist
- picklist_choices - Input table to fill-in with choices of the user picklist

**Returns:** OLF_RETURN_SUCCEED on success, OLF_RETURN_APP_FAILURE on failure

**Throws**
- OException - OException with appropriate message if there are any failures while loading the User PickList.

**AvsFunction:** retrieve_user_pick_list_choices_by_id

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table noYesTable = Table.tableNew(); RefBase.loadFromUserPickList(20001, noYesTable); // change 20001 to the id of the intended picklist noYesTable.viewTable(); noYesTable.dispose(); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); if(RefBase.amITpm() != 0){ OConsole.oprint("I am in TPM"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew("Party Argt"); //Keys table.addCol("party_name", COL_TYPE_ENUM.COL_STRING); table.addCol("group_name", COL_TYPE_ENUM.COL_STRING); table.addCol("int_ext", COL_TYPE_ENUM.COL_INT); table.addCol("party_class", COL_TYPE_ENUM.COL_INT); table.addCol("party_id", COL_TYPE_ENUM.COL_INT); table.addCol("party_status", COL_TYPE_ENUM.COL_INT); table.addCol("addr1",COL_TYPE_ENUM.COL_STRING); table.addCol("addr2", COL_TYPE_ENUM.COL_STRING); table.addCol("city", COL_TYPE_ENUM.COL_STRING); table.addCol("state_id", COL_TYPE_ENUM.COL_INT); table.addCol("country", COL_TYPE_ENUM.COL_INT); table.addCol("mail_code", COL_TYPE_ENUM.COL_STRING); table.addCol("phone",COL_TYPE_ENUM.COL_STRING); table.addCol("fax",COL_TYPE_ENUM.COL_STRING); table.addCol("int_ref1", COL_TYPE_ENUM.COL_STRING); table.addCol("int_ref2", COL_TYPE_ENUM.COL_STRING); table.addCol("int_ref3", COL_TYPE_ENUM.COL_STRING); table.addCol("group_id", COL_TYPE_ENUM.COL_INT); // loading data table.addRow(); //Keys table.setString(1, 1, "OLF_FX"); table.setString(2, 1, "OLF CORP."); table.setInt(3, 1, 0); //Internal table.setInt(4, 1, 1); //Business Unit table.setInt(5, 1, 20033); table.setInt(6, 1, 3); table.setString(7, 1, "party addr in Illinois 1"); table.setString(8, 1, "party addr in Illinois 2"); table.setString(9, 1, "party city"); table.setInt(10, 1, 20002); table.setInt(11, 1, 2); table.setString(12, 1, "60010"); table.setString(13, 1, "847-234-5678"); table.setString(14, 1, "847-234-1234"); table.setString(15, 1, "Fixed Income Division"); table.setString(16,1, "Team A"); table.setString(17,1, "Fixed Income Internal Reference"); table.setInt(18, 1, 20036); // running the script RefBase.importPartyTable(table); table.viewTable(); table.destroy(); } } // Example for new table format: import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Example to import new parties and new party groups Table intable, table, party_func, error_table; int retval; intable = Table.tableNew("New Parties"); intable.addCol("party_name", COL_TYPE_ENUM.COL_STRING); intable.addCol("party_class", COL_TYPE_ENUM.COL_INT); intable.addNumRows(2); intable.setInt("party_class", 1, 0); //new legal entity intable.setInt("party_class", 2, 1); //new business unit table = Table.tableNew("Party table used later for import"); retval = RefBase.exportParties(intable, table); // this will create table with certain structure for you to import later if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nREF_ExportParties() has failed !")); } table.setString("short_name", 1, "PG ON JUNE01 - LE"); table.setString("short_name", 2, "PG ON JUNE01 - BU"); table.setInt("int_ext", 1, 1); // 1 = external table.setInt("int_ext", 2, 1); table.setString("group_name", 1, "PG ON JUNE01"); table.setString("group_name", 2, "PG ON JUNE01"); table.setString("def_bunit_name", 1, "PG ON JUNE01 - BU"); //link the LE to BU table.setInt("def_bunit_flag", 1, 1); table.setString("def_legal_name", 2, "PG ON JUNE01 - LE"); //link the BU to LE table.setInt("def_legal_flag", 2, 1); party_func = table.getTable("party_function", 2); party_func.addRow(); party_func.setInt("function_type", 1, 1); error_table = RefBase.importPartyTable(table, 1); // complete_flag = 1 and it is unused error_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Table.tableNew("Party Argt"); //Keys table.addCol("party_name", COL_TYPE_ENUM.COL_STRING); table.addCol("group_name", COL_TYPE_ENUM.COL_STRING); table.addCol("int_ext", COL_TYPE_ENUM.COL_INT); table.addCol("party_class", COL_TYPE_ENUM.COL_INT); table.addCol("party_id", COL_TYPE_ENUM.COL_INT); table.addCol("party_status", COL_TYPE_ENUM.COL_INT); table.addCol("addr1",COL_TYPE_ENUM.COL_STRING); table.addCol("addr2", COL_TYPE_ENUM.COL_STRING); table.addCol("city", COL_TYPE_ENUM.COL_STRING); table.addCol("state_id", COL_TYPE_ENUM.COL_INT); table.addCol("country", COL_TYPE_ENUM.COL_INT); table.addCol("mail_code", COL_TYPE_ENUM.COL_STRING); table.addCol("phone",COL_TYPE_ENUM.COL_STRING); table.addCol("fax",COL_TYPE_ENUM.COL_STRING); table.addCol("int_ref1", COL_TYPE_ENUM.COL_STRING); table.addCol("int_ref2", COL_TYPE_ENUM.COL_STRING); table.addCol("int_ref3", COL_TYPE_ENUM.COL_STRING); table.addCol("group_id", COL_TYPE_ENUM.COL_INT); // loading data table.addRow(); //Keys table.setString(1, 1, "OLF_FX"); table.setString(2, 1, "OLF CORP."); table.setInt(3, 1, 0); //Internal table.setInt(4, 1, 1); //Business Unit table.setInt(5, 1, 20033); table.setInt(6, 1, 3); table.setString(7, 1, "party addr in Illinois 1"); table.setString(8, 1, "party addr in Illinois 2"); table.setString(9, 1, "party city"); table.setInt(10, 1, 20002); table.setInt(11, 1, 2); table.setString(12, 1, "60010"); table.setString(13, 1, "847-234-5678"); table.setString(14, 1, "847-234-1234"); table.setString(15, 1, "Fixed Income Division"); table.setString(16,1, "Team A"); table.setString(17,1, "Fixed Income Internal Reference"); table.setInt(18, 1, 20036); // running the script RefBase.importPartyTable(table); table.viewTable(); table.destroy(); } } // Example for new table format: import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Example to import new parties and new party groups Table intable, table, party_func, error_table; int retval; intable = Table.tableNew("New Parties"); intable.addCol("party_name", COL_TYPE_ENUM.COL_STRING); intable.addCol("party_class", COL_TYPE_ENUM.COL_INT); intable.addNumRows(2); intable.setInt("party_class", 1, 0); //new legal entity intable.setInt("party_class", 2, 1); //new business unit table = Table.tableNew("Party table used later for import"); retval = RefBase.exportParties(intable, table); // this will create table with certain structure for you to import later if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nREF_ExportParties() has failed !")); } table.setString("short_name", 1, "PG ON JUNE01 - LE"); table.setString("short_name", 2, "PG ON JUNE01 - BU"); table.setInt("int_ext", 1, 1); // 1 = external table.setInt("int_ext", 2, 1); table.setString("group_name", 1, "PG ON JUNE01"); table.setString("group_name", 2, "PG ON JUNE01"); table.setString("def_bunit_name", 1, "PG ON JUNE01 - BU"); //link the LE to BU table.setInt("def_bunit_flag", 1, 1); table.setString("def_legal_name", 2, "PG ON JUNE01 - LE"); //link the BU to LE table.setInt("def_legal_flag", 2, 1); party_func = table.getTable("party_function", 2); party_func.addRow(); party_func.setInt("function_type", 1, 1); error_table = RefBase.importPartyTable(table, 1); // complete_flag=1 and it is unused error_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table rtnTbl, partyTbl; partyTbl = Table.tableNew(""); partyTbl.addCol("party_name", COL_TYPE_ENUM.COL_STRING); partyTbl.addCol("party_id", COL_TYPE_ENUM.COL_INT); partyTbl.addCol("party_class", COL_TYPE_ENUM.COL_INT); partyTbl.addCol("party_type", COL_TYPE_ENUM.COL_INT); partyTbl.addRow(); partyTbl.setString(1, 1, "OLF-LE"); partyTbl.setInt(2, 1, 20001); partyTbl.setInt(3, 1, 0); partyTbl.setInt(4, 1, 0); rtnTbl = Table.tableNew("Rtn Party Tbl"); rtnTbl.addCol("party_id", COL_TYPE_ENUM.COL_INT); rtnTbl.addCol("note", COL_TYPE_ENUM.COL_TABLE); rtnTbl.addCol("agreement", COL_TYPE_ENUM.COL_TABLE); retval = RefBase.exportPartyTable(partyTbl, rtnTbl); rtnTbl.viewTable(); partyTbl.destroy(); rtnTbl.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table rtnTbl, partyTbl; partyTbl = Table.tableNew(""); partyTbl.addCol("party_name", COL_TYPE_ENUM.COL_STRING); partyTbl.addCol("party_id", COL_TYPE_ENUM.COL_INT); partyTbl.addCol("party_class", COL_TYPE_ENUM.COL_INT); partyTbl.addCol("party_type", COL_TYPE_ENUM.COL_INT); partyTbl.addRow(); partyTbl.setString(1, 1, "OLF-LE"); partyTbl.setInt(2, 1, 20001); partyTbl.setInt(3, 1, 0); partyTbl.setInt(4, 1, 0); rtnTbl = Table.tableNew("Rtn Party Tbl"); rtnTbl.addCol("party_id", COL_TYPE_ENUM.COL_INT); rtnTbl.addCol("note", COL_TYPE_ENUM.COL_TABLE); rtnTbl.addCol("agreement", COL_TYPE_ENUM.COL_TABLE); retval = RefBase.exportPartyTable(partyTbl, rtnTbl, 1); rtnTbl.viewTable(); partyTbl.destroy(); rtnTbl.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table rtnTbl, partyTbl; partyTbl = Table.tableNew(""); partyTbl.addCol("party_name", COL_TYPE_ENUM.COL_STRING); partyTbl.addCol("party_id", COL_TYPE_ENUM.COL_INT); partyTbl.addCol("party_class", COL_TYPE_ENUM.COL_INT); partyTbl.addCol("party_type", COL_TYPE_ENUM.COL_INT); partyTbl.addRow(); partyTbl.setString(1, 1, "OLF-LE"); partyTbl.setInt(2, 1, 20001); partyTbl.setInt(3, 1, 0); partyTbl.setInt(4, 1, 0); rtnTbl = Table.tableNew("Rtn Party Tbl"); rtnTbl.addCol("party_id", COL_TYPE_ENUM.COL_INT); rtnTbl.addCol("note", COL_TYPE_ENUM.COL_TABLE); rtnTbl.addCol("agreement", COL_TYPE_ENUM.COL_TABLE); retval = RefBase.exportPartyTableAll(partyTbl, rtnTbl); rtnTbl.viewTable(); partyTbl.destroy(); rtnTbl.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table rtnTbl, partyTbl; partyTbl = Table.tableNew(""); partyTbl.addCol("party_name", COL_TYPE_ENUM.COL_STRING); partyTbl.addCol("party_id", COL_TYPE_ENUM.COL_INT); partyTbl.addCol("party_class", COL_TYPE_ENUM.COL_INT); partyTbl.addCol("party_type", COL_TYPE_ENUM.COL_INT); partyTbl.addRow(); partyTbl.setString(1, 1, "OLF-LE"); partyTbl.setInt(2, 1, 20001); partyTbl.setInt(3, 1, 0); partyTbl.setInt(4, 1, 0); rtnTbl = Table.tableNew("Rtn Party Tbl"); rtnTbl.addCol("party_id", COL_TYPE_ENUM.COL_INT); rtnTbl.addCol("note", COL_TYPE_ENUM.COL_TABLE); rtnTbl.addCol("agreement", COL_TYPE_ENUM.COL_TABLE); retval = RefBase.exportPartyTableAll(partyTbl, rtnTbl, 1); rtnTbl.viewTable(); partyTbl.destroy(); rtnTbl.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table intable, outtable; int retval; intable = Table.tableNew("Parties to export"); intable.addCol("party_name", COL_TYPE_ENUM.COL_STRING); intable.addCol("party_class", COL_TYPE_ENUM.COL_INT); intable.addNumRows(3); intable.setString( "party_name", 1, "AEP-BU"); //existing party intable.setInt("party_class", 2, 0); //new legal entity intable.setInt("party_class", 3, 1); //new business unit outtable = Table.tableNew("Three parties exported"); retval = RefBase.exportParties(intable, outtable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nREF_ExportParties() has failed !" )); } outtable.viewTable(); intable.destroy(); outtable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table, intable, rtn_table; Table life_cycle_table; // Step 1: Export Party Agrements Id#20005 into "table" intable = Table.tableNew("intable"); intable.addCol("party_agreement_id", COL_TYPE_ENUM.COL_INT); intable.addNumRows(1); intable.setInt(1, 1, 20005); table = Table.tableNew("table"); RefBase.exportPartyAgreementTable(intable, table); // Step 2: Create a new Party Agreement by zero out the PA Id table.setInt("party_agreement_id",1,0);//zeroing out PA Id will create new one // Step 3: Create a sub-table party_agreement_lifecycle life_cycle_table = Table.tableNew("party_agreement_lifecycle"); life_cycle_table.addCol("life_cycle_id", COL_TYPE_ENUM.COL_INT); life_cycle_table.addCol("party_agreement_id", COL_TYPE_ENUM.COL_INT); life_cycle_table.addCol("personnel_id", COL_TYPE_ENUM.COL_INT); life_cycle_table.addCol("int_party_id", COL_TYPE_ENUM.COL_INT); life_cycle_table.addCol("int_ext", COL_TYPE_ENUM.COL_INT); life_cycle_table.addCol("party_id", COL_TYPE_ENUM.COL_INT); life_cycle_table.addCol("sent_personnel_id", COL_TYPE_ENUM.COL_INT); life_cycle_table.addCol("date_sent", COL_TYPE_ENUM.COL_DATE_TIME); life_cycle_table.addCol("date_received", COL_TYPE_ENUM.COL_DATE_TIME); life_cycle_table.addCol("life_cycle_comment", COL_TYPE_ENUM.COL_STRING); life_cycle_table.addNumRows(1); life_cycle_table.setInt("life_cycle_id", 1, 0); life_cycle_table.setInt("personnel_id", 1, 1); // administrator life_cycle_table.setInt("int_party_id", 1, 20413); // internal legal entity (party_id) life_cycle_table.setInt("int_ext", 1, 1); // external party sent to life_cycle_table.setInt("party_id", 1, 20415); // party legal entity life_cycle_table.setInt("sent_personnel_id", 1, 20058); // party contact name ODateTime dt = ODateTime.strToDateTime("01-Feb-2016 12:00:00 AM"); life_cycle_table.setDateTime("date_sent", 1, dt); // Sent date life_cycle_table.setDateTime("date_received", 1, dt); // Received date life_cycle_table.setString("life_cycle_comment", 1, "Contract terminated under BPCNA on 10-12-2012"); table.addCol("party_agreement_lifecycle", COL_TYPE_ENUM.COL_TABLE); // add sub-table column to party agreement table table.setTable("party_agreement_lifecycle", 1, life_cycle_table); // set life_cycle_table as sub-table rtn_table = RefBase.importPartyAgreementTable(table); //save new party agreement along with life cycle data intable.viewTable(); table.viewTable(); rtn_table.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table intable, outtable, life_cycle_table; intable = Table.tableNew("intable"); outtable = Table.tableNew("outtable"); // loading data to input table intable.addCol("party_agreement_id", COL_TYPE_ENUM.COL_INT); intable.addCol("version_number", COL_TYPE_ENUM.COL_INT); intable.addNumRows(2); intable.setInt(1, 1, 20001); intable.setInt(1, 2, 20005); intable.setInt(2, 2, 3); // running the script RefBase.exportPartyAgreementTable(intable, outtable); intable.viewTable(); outtable.viewTable(); life_cycle_table=outtable.getTable("party_agreement_lifecycle", 1); life_cycle_table.viewTable(); // cleanup intable.destroy(); outtable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table intable, outtable; intable = Table.tableNew("intable"); outtable = Table.tableNew("outtable"); // loading data to input table intable.addCol("party_agreement_id", COL_TYPE_ENUM.COL_INT); intable.addCol("version_number", COL_TYPE_ENUM.COL_INT); intable.addNumRows(2); intable.setInt(1, 1, 920001); intable.setInt(1, 2, 20041); intable.setInt(2, 2, 3); // running the script RefBase.exportPartyAgreementTableAll(intable, outtable); intable.viewTable(); outtable.viewTable(); // cleanup intable.destroy(); outtable.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This example returns the Region ID associated with a Pipeline ID. int reg_ID; reg_ID = RefBase.pipelineIdToRegionId(40001); OConsole.oprint(reg_ID); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table party_note_record; int ret_val; party_note_record = Table.tableNew(); party_note_record.addCols("I(note_id),I(party_id),I(note_type),S(title),S(text),I(business_date)"); party_note_record.addRow(); party_note_record.setInt("note_id", 1,0); // should be <= 0 for a new note or equal to an existing note_id to be updated. party_note_record.setInt("party_id", 1, 20001); // The ID of an existing party party_note_record.setInt("note_type", 1, 2); // a valid ID from the Table PARTY_NOTE_TYPES party_note_record.setString("title", 1, "my_note"); party_note_record.setString("text", 1, "This is just a test"); party_note_record.setInt("business_date", 1, OCalendar.today()); ret_val = RefBase.savePartyNote(party_note_record); if (ret_val != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\n\tFailed to save the note\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, party_note_id; party_note_id = 20002; //Retrieve from party_note table retval = RefBase.deletePartyNote(party_note_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nUnsuccessful in attempt to delete party note"); } else { OConsole.oprint("\nSuccessfully deleted party note"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = RefBase.copyPersonnel("trader1", "trader1_test"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo (retval, "\nREF_CopyPersonnel() failed.")); Util.exitFail(); }else{ OConsole.oprint ("\nREF_CopyPersonnel() succeeded."); Util.exitSucceed(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table personnel, personnel_info, intable, table; int row, retval; personnel = Table.tableNew("Personnel"); personnel.addCols("I(id_number),S(name),S(short_alias_name),S(title),S(first_name),S(last_name), " + " S(phone),S(fax),I(personnel_type),I(status),S(employee_id)," + " S(email),S(addr1),S(addr2),S(city),I(state_id),I(country), " + " S(mail_code),I(tsv_group_id),I(dpd_group_id), " + " I(save_name_address_flag),I(save_personnel_info_flag)"); personnel_info = Table.tableNew("personnel_info"); //needed if save_personnel_info = 1 personnel_info.addCols("I(type_id),S(info_value)"); personnel_info.addRowsWithValues("12,(This is a personnel info test)"); personnel.addCol("personnel_info", COL_TYPE_ENUM.COL_TABLE); personnel.addRow(); personnel.setInt("id_number", 1, -1); personnel.setString("name", 1, "test_personnel"); personnel.setString("short_alias_name", 1, "test_alias"); personnel.setString("title", 1, "test_ceo"); personnel.setString("first_name", 1, "test_first_name"); personnel.setString("last_name", 1, "test_last_name"); personnel.setString("phone", 1, "516-999-9999"); personnel.setString("fax", 1, ""); personnel.setInt("personnel_type", 1, 0); personnel.setInt("status", 1, 1); personnel.setString("employee_id", 1, "213"); personnel.setString("email", 1, ""); personnel.setString("addr1", 1, "333 oliv"); personnel.setString("addr2", 1, ""); personnel.setString("city", 1, "New York"); personnel.setInt("state_id", 1, 20005);//NY personnel.setInt("country", 1, 2); //USA personnel.setString("mail_code", 1, "111111"); personnel.setInt("tsv_group_id", 1, 2); personnel.setInt("dpd_group_id", 1, 0); intable = Table.tableNew("Personnels"); intable.addCol("name", COL_TYPE_ENUM.COL_STRING); intable.addNumRows(2); intable.setString(1, 1, "trader1"); intable.setString(1, 2, "trader2"); personnel = Table.tableNew("Personnel"); retval = RefBase.retrievePersonnelTable(intable, personnel); personnel.addCol("save_name_address_flag", COL_TYPE_ENUM.COL_INT); personnel.addCol("save_personnel_info_flag", COL_TYPE_ENUM.COL_INT); personnel.addCol("save_users_to_groups_flag", COL_TYPE_ENUM.COL_INT); personnel.addCol("save_personnel_functional_group_flag", COL_TYPE_ENUM.COL_INT); personnel.addCol("save_trading_locations_flag", COL_TYPE_ENUM.COL_INT); personnel.setColValInt("save_name_address_flag", 1); personnel.setColValInt("save_personnel_info_flag", 1); personnel.setColValInt("save_users_to_groups_flag", 1); table = personnel.getTable("users_to_groups", 1); //for trader1 row = table.addRow(); table.setInt(1, row, 20001); row = table.addRow(); table.setInt(1, row, 20007); table = personnel.getTable("users_to_groups", 2); //for trader2 row=table.addRow(); table.setInt(1, row, 20001); row=table.addRow(); table.setInt(1, row, 20007); personnel.viewTable(); retval = RefBase.savePersonnel(personnel); if (retval!= OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nREF_SavePersonnel() has failed !")); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); if ((retval = RefBase.updatePersonnelStatus("trader3", PERSONNEL_STATUS_TYPE.PERSONNEL_AUTHORIZED_STATUS.toInt())) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nRef.updatePersonnelStatus() failed.")); Util.exitFail(); } else { OConsole.oprint("\nRef.updatePersonnelStatus() succeeded."); Util.exitSucceed(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int rc; current_date = OCalendar.strToDate("05/22/2002"); rc = RefBase.changePartyDefaultAddress(20116); if (rc == 0){ OConsole.oprint("Unable to Change Party Address"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int current_date, rc; current_date = OCalendar.strToDate("05/22/2002"); rc = RefBase.changePartyDefaultAddress(20116, current_date); if (rc == 0){ OConsole.oprint("Unable to Change Party Address"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int current_date, rc, addressType = 0; current_date = OCalendar.strToDate("05/22/2002"); rc = RefBase.changePartyDefaultAddress(20116, current_date, addressType); if (rc == 0){ OConsole.oprint("Unable to Change Party Address"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table personnel_table; personnel_table = RefBase.retrievePersonnel(20001); personnel_table.viewTable(); personnel_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table intable, outtable; int retval; intable = Table.tableNew("Personnels"); intable.addCol("name", COL_TYPE_ENUM.COL_STRING); intable.addNumRows(3); intable.setString(1, 1, "trader1"); intable.setString(1, 2, "trader2"); intable.setString(1, 3, "administrator"); outtable = Table.tableNew("personnel_table"); retval = RefBase.retrievePersonnelTable(intable, outtable); if (retval!= OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nREF_RetrievePersonnelTable() has failed !")); } outtable.viewTable(); intable.destroy(); outtable.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table account_table; account_table = Ref.retrieveAccount(Ref.getValue(SHM_USR_TABLES_ENUM.ACCOUNT_TABLE, "NOVA-55555")); account_table.viewTable(); account_table.destroy(); return; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table acct; acct = Ref.retrieveAccount(Ref.getValue(SHM_USR_TABLES_ENUM.ACCOUNT_TABLE, "NOVA-55555")); acct.setInt("account_id", 1, 0); // clear the account id acct.setString("account_name",1,"Copy of NOVA-55555"); Ref.addNewAccount(acct); acct.destroy(); return; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table acct; acct = Ref.retrieveAccount(Ref.getValue(SHM_USR_TABLES_ENUM.ACCOUNT_TABLE, "NOVA-55555")); acct.setString("description", 1, "To test update account OpenJvs func"); Ref.updateAccount(acct); acct.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing account_id=20075, existing party_id=20076 retval = RefBase.linkAccountToParty(20075, 20076); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nTest has failed !")); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing account_id = 20075, existing party_id = 20076 retval = RefBase.unLinkAccountFromParty(20075, 20076); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nTest has failed !")); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table settle; settle = RefBase.retrieveSettleInstruction(20079); // settle_id=20079 settle.viewTable(); settle.destroy(); } }
```

```java
See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_SUCCEED OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE OLF_RETURN_DB_FATAL OLF_RETURN_DB_RETRYABLE
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table settle = null; int retval = 0; int settleId = 20308; // the template settle instruction int currentStatus = 0; try { // retrieve the existing settle instruction settle = RefBase.retrieveSettleInstruction(settleId); // get the current status of the Settle Instruction currentStatus = settle.getInt("settle_status", 1); // Set a new settle name and clear the settle ID and status settle.setString("settle_name", 1, "New SI"); settle.setInt("settle_id", 1, 0); settle.setInt("settle_status", 1, REF_DATA_STATUS_TYPE.REF_DATA_PENDING_STATUS.toInt()); // If the loaded Settle Instruction is a template, link to the template settle ID if (currentStatus == REF_DATA_STATUS_TYPE.REF_DATA_TEMPLATE.toInt()) { settle.setInt("template_id", 1, settleId); settle.setString("settle_name", 1, "New SI From Template"); } // save the new Settle Instruction retval = RefBase.updateSettleInstruction(settle); // throw an exeption if the save fails but did not throw an exception if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ throw new OException(DBUserTable.dbRetrieveErrorInfo(retval, "Settle Instruction update failed !")); } } catch (OException oex) { OConsole.oprint("Unable to update SI " + settleId + ": " + oex.getMessage()); } finally { if (settle != null) { settle.destroy(); } } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // settle_id = 20082, party_id = 20094 retval = RefBase.linkSettleInstructionToParty(20082, 20094); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.tolnt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nTest has failed!")); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing settle_id = 20075, existing party_id = 20076 retval = RefBase.unLinkSettleInstructionFromParty(20075, 20076); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nTest has failed !")); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table party; party = RefBase.retrieveParty(20175); party.viewTable(); party.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table newBunit; int retval; newBunit = RefBase.createParty(1); // business unit's party class is 1 newBunit.setString("short_name", 1, "NEW BU FROM OpenJvs"); newBunit.setInt("group_id", 1, 20030); newBunit.setInt("int_ext", 1, 1); //1 = Ext, & party group 20030 is external retval = RefBase.addNewParty( newBunit ); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nAdd New Party has failed !" ) ); newBunit.viewTable(); newBunit.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table party, party_info, bunit; int retval, row; party = Ref.retrieveParty(20175); // party id# 20175 is business unit bunit = party.getTable("business_unit", 1); bunit.setString("description", 1, "Testing OpenJvs func RefBase.updateParty()"); party_info = party.getTable("party_info", 1); row = party_info.addRow(); party_info.setInt(1, row, 20041); party_info.setString(2, row, "trader1"); row = party_info.unsortedFindInt(1, 20038); if (row > 0){ party_info.setClob(3, row, "I am testing Clob party info from OpenJvs"); } retval = Ref.updateParty(party); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "\nREF_UpdateParty has failed !")); } party.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = RefBase.moveParty(20385, 20154, 20014); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "\nREF_MoveParty() has failed !")); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = RefBase.moveLegalEntityAndLinkedBUs("TEST LE", "XYZ Party Group"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "\nREF_ MoveLegalEntityAndLinkedBUs() has failed !")); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table portfolio; portfolio = RefBase.newPortfolioTable(); portfolio.viewTable(); portfolio.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table portfolio; int portfolio_id; portfolio_id = 80008; portfolio = RefBase.retrievePortfolio(portfolio_id); portfolio.viewTable(); portfolio.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table newPfolio; int retval; newPfolio = RefBase.newPortfolioTable(); newPfolio.setString("name", 1, "New pfolio from OpenJVS"); newPfolio.setInt("restricted", 1, 1); retval = RefBase.createPortfolio(newPfolio); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ SQLHandle ssql = DBMaint.ssqlNew(); OConsole.oprint (DBMaint.retrieveErrorInfo(ssql, retval, "\nAdd New Portfolio has failed !" ) ); } newPfolio.viewTable(); newPfolio.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table portfolio, work_tbl; int retval; portfolio = RefBase.retrievePortfolio(20043); portfolio.setString("long_name", 1, "The portfolio to test update from OpenJVS"); work_tbl = portfolio.getTable("index_selected", 1); work_tbl.addNumRows(2); work_tbl.setInt(1, 1, 1020019); work_tbl.setInt(1, 2, 1020021); retval = RefBase.updatePortfolio(portfolio); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ SQLHandle ssql = DBMaint.ssqlNew(); OConsole.oprint(DBMaint.retrieveErrorInfo(ssql, retval, "\nUpdate Portfolio has failed !")); } portfolio.viewTable(); portfolio.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = RefBase.linkPortfolioToParty(20043, 20156); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ SQLHandle ssql = DBMaint.ssqlNew(); OConsole.oprint(DBMaint.retrieveErrorInfo(ssql, retval, "\nLinking Portfolio to Party has failed !" )); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing portfolio_id=20064, existing party_id=20068 retval = RefBase.unlinkPortfolioFromParty(20064, 20068); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nUnlink Portfolio From Party has failed!")); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = RefBase.getLicenseData(); table.viewTable(); table.destroy(); } }
```

```java
package com.customer; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { String definitionName, fileName; // Export the following defintion. Note: this doesn't // do anything unless the definition is configured properly definitionName = "STD_EXPORT Currency"; Ref.importEXPORTRunDefinition(definitionName); fileName = Ref.importExportGetDefinitionFileName(definitionName); Ask.ok("Currencies exported to file " + fileName); return; } }
```

```java
package com.customer; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { String definitionName, fileName; // Export the following defintion. Note: this doesn't // do anything unless the definition is configured properly definitionName = "STD_EXPORT Currency"; fileName = Ref.importExportGetDefinitionFileName(definitionName); Ref.importEXPORTRunDefinition(definitionName, fileName); Ask.ok("Currencies exported to file " + fileName); return; } }
```

```java
package com.customer; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int adapterId, impExp; String definitionName, fileName; Table paramsTable; // The name of the file to export the data to fileName = "C:\\temp\\STD_Export_Currencies.xml"; // The adapter id is the numeric representation of the type_name column // in the dtb_definition table. This is the type of data that is // being imported or exported definitionName = "STD_EXPORT Currency"; adapterId = Ref.importExportGetDefinitionDataType(definitionName); impExp = Ref.importExportGetDefinitionMode(definitionName); // get the parameters and set the currencies to be exported // The parameter names can be found by viewing the paramsTable // or by loading the definition in the standard import/export window paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterId, impExp, paramsTable); Ref.importExportSetParamsTableColVal(paramsTable, "Currency Name", "USD+GBP"); // Run the export definition Ref.importEXPORTRunDefinition(definitionName, fileName, paramsTable); // clean up the params table paramsTable.destroy(); return; } }
```

```java
package com.customer; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int adapterId, impExp; String definitionName, fileName; Table paramsTable; // The name of the file to export the data to fileName = "C:\\temp\\STD_Export_Currencies.csv"; // The adapter id is the numeric representation of the type_name column // in the dtb_definition table. This is the type of data that is // being imported or exported definitionName = "STD_EXPORT Currency"; adapterId = Ref.importExportGetDefinitionDataType(definitionName); impExp = Ref.importExportGetDefinitionMode(definitionName); // get the parameters and set the currencies to be exported // The parameter names can be found by viewing the paramsTable // or by loading the definition in the standard import/export window paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterId, impExp, paramsTable); Ref.importExportSetParamsTableColVal(paramsTable, "Currency Name", "USD+GBP+DEM"); // Run the export definition Ref.importEXPORTRunDefinition(definitionName, fileName, paramsTable, "CSV"); // clean up the params table paramsTable.destroy(); return; } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { RefBase.savePartyAgreementDocument(20001, "C:\\Temp\\Party_Agreement_For_OLF.doc", 1); } }
```

```java
Deprecated function see description for details
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table, rtn_table; table = RefBase.createPartyAgreementTable(); // populate party agreement data rtn_table = RefBase.importPartyAgreementTable(table); table.viewTable(); rtn_table.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, today, my_user_id, contact_len, start_row, end_row, len_total, bunit_len, ins_type_col, last_ins_type, num_trades, int_col_num = 0, str_col_num = 0; String tod_str, my_user_name, what_str, from_str, where_str, internal_contact, internal_bunit, upper_contact, lower_contact, upper_bunit, lower_bunit, info_str, last_ins_type_str; Table ab_tran; today = OCalendar.today(); tod_str = OCalendar.formatDateInt(today); my_user_name = RefBase.getUserName(); my_user_id = RefBase.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, my_user_name); // Get tran_num, internal contract and internal bunit what_str = "tran_num, internal_contact, internal_bunit, ins_type"; from_str = "ab_tran"; where_str = "tran_status = 3 and trade_flag = 1"; DBase.fixSqlStr(where_str); ab_tran = Table.tableNew(); DBaseTable.loadFromDbWithSQL(ab_tran, what_str, from_str, where_str); ab_tran.setColFormatAsRef("ins_type", SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE); // Add Some Extra columns ab_tran.addCols("S(contact_name), S(contact_name_upper), S(contact_name_lower), I(contact_len)"); ab_tran.addCols("S(bunit_name), S(bunit_name_upper), S(bunit_name_lower), I(bunit_len)"); // Get the party and contact names RefBase.loadPartyNameFromDb(ab_tran, int_col_num, str_col_num); RefBase.loadTraderNameFromDb(ab_tran, "internal_contact", "contact_name"); num_rows = ab_tran.getNumRows(); for (int x = 1; x <= num_rows; x++){ internal_contact = ab_tran.getString("contact_name",x); internal_bunit = ab_tran.getString("bunit_name",x); if (Str.isNotEmpty(internal_contact) != 0){ upper_contact = Str.toUpper(internal_contact); lower_contact = Str.toLower(internal_contact); contact_len = Str.len(internal_contact); ab_tran.setString("contact_name_upper",x,upper_contact); ab_tran.setString("contact_name_lower",x,lower_contact); ab_tran.setInt("contact_len",x, contact_len); } if(Str.isNotEmpty(internal_bunit) != 0){ upper_bunit = Str.toUpper(internal_bunit); lower_bunit = Str.toLower(internal_bunit); bunit_len = Str.len(internal_bunit); ab_tran.setString("bunit_name_upper",x,upper_bunit); ab_tran.setString("bunit_name_lower",x,lower_bunit); ab_tran.setInt("bunit_len",x, bunit_len); } } // Sort By ab_tran.sortCol("contact_name"); start_row = ab_tran.findString("contact_name", my_user_name, SEARCH_ENUM.FIRST_IN_GROUP); end_row = ab_tran.findString("contact_name", my_user_name, SEARCH_ENUM.LAST_IN_GROUP); if (start_row < 0){ info_str = my_user_name + " who has an id of " + Str.intToStr(my_user_id) + " hasn't booked any deals as of " + tod_str; OConsole.oprint(info_str); } else { len_total = 0; for (int x = start_row; x <= end_row; x++){ bunit_len = ab_tran.getInt("bunit_len", x); len_total += bunit_len; } num_trades = (end_row - start_row) + 1; info_str = my_user_name + " who has an id of " + Str.intToStr(my_user_id) + " has booked " + Str.intToStr(num_trades) + "\n" + " trades as of " + tod_str + " with a total length of names of " + Str.intToStr(len_total) + "\n"; OConsole.oprint(info_str); } // Sort based on the instrument type name and the tran_num ab_tran.groupFormatted("ins_type, tran_num"); num_rows = ab_tran.getNumRows(); ins_type_col = ab_tran.getColNum( "ins_type"); last_ins_type = ab_tran.getInt( ins_type_col, num_rows); last_ins_type_str = Table.formatRefInt(last_ins_type, SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE); if ((Str.isNull(last_ins_type_str) == 1) || (Str.isEmpty(last_ins_type_str) == 1)){ info_str = "The Last Instrument Type Name is Unknown"; } else { info_str = "The Last Instrument Type Name is " + last_ins_type_str + "\n"; } OConsole.oprint(info_str); ab_tran.viewTable(); ab_tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, today, my_user_id, contact_len, start_row, end_row, len_total, bunit_len, ins_type_col, last_ins_type, num_trades; String tod_str, my_user_name, what_str, from_str, where_str, internal_contact, internal_bunit, upper_contact, lower_contact, upper_bunit, lower_bunit, info_str, last_ins_type_str; Table ab_tran; today = OCalendar.today(); tod_str = OCalendar.formatDateInt(today); my_user_name = RefBase.getUserName(); my_user_id = RefBase.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, my_user_name); // Get tran_num, internal contract and internal bunit what_str = "tran_num, internal_contact, internal_bunit, ins_type"; from_str = "ab_tran"; where_str = "tran_status = 3 and trade_flag = 1"; DBase.fixSqlStr(where_str); ab_tran = Table.tableNew(); DBaseTable.loadFromDbWithSQL(ab_tran, what_str, from_str, where_str); ab_tran.setColFormatAsRef("ins_type", SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE); // Add Some Extra columns ab_tran.addCols("S(contact_name), S(contact_name_upper), S(contact_name_lower), I(contact_len)"); ab_tran.addCols("S(bunit_name), S(bunit_name_upper), S(bunit_name_lower), I(bunit_len)"); // Get the party and contact names RefBase.loadPartyNameFromDb(ab_tran, "internal_bunit", "bunit_name"); RefBase.loadTraderNameFromDb(ab_tran, "internal_contact", "contact_name"); num_rows = ab_tran.getNumRows(); for (int x = 1; x <= num_rows; x++){ internal_contact = ab_tran.getString("contact_name",x); internal_bunit = ab_tran.getString("bunit_name",x); if (Str.isNotEmpty(internal_contact) != 0){ upper_contact = Str.toUpper(internal_contact); lower_contact = Str.toLower(internal_contact); contact_len = Str.len(internal_contact); ab_tran.setString("contact_name_upper",x,upper_contact); ab_tran.setString("contact_name_lower",x,lower_contact); ab_tran.setInt("contact_len",x, contact_len); } if(Str.isNotEmpty(internal_bunit) != 0){ upper_bunit = Str.toUpper(internal_bunit); lower_bunit = Str.toLower(internal_bunit); bunit_len = Str.len(internal_bunit); ab_tran.setString("bunit_name_upper",x,upper_bunit); ab_tran.setString("bunit_name_lower",x,lower_bunit); ab_tran.setInt("bunit_len",x, bunit_len); } } // Sort By ab_tran.sortCol("contact_name"); start_row = ab_tran.findString("contact_name", my_user_name, SEARCH_ENUM.FIRST_IN_GROUP); end_row = ab_tran.findString("contact_name", my_user_name, SEARCH_ENUM.LAST_IN_GROUP); if (start_row < 0){ info_str = my_user_name + " who has an id of " + Str.intToStr(my_user_id) + " hasn't booked any deals as of " + tod_str; OConsole.oprint(info_str); } else { len_total = 0; for (int x = start_row; x <= end_row; x++){ bunit_len = ab_tran.getInt("bunit_len", x); len_total += bunit_len; } num_trades = (end_row - start_row) + 1; info_str = my_user_name + " who has an id of " + Str.intToStr(my_user_id) + " has booked " + Str.intToStr(num_trades) + "\n" + " trades as of " + tod_str + " with a total length of names of " + Str.intToStr(len_total) + "\n"; OConsole.oprint(info_str); } // Sort based on the instrument type name and the tran_num ab_tran.groupFormatted("ins_type, tran_num"); num_rows = ab_tran.getNumRows(); ins_type_col = ab_tran.getColNum( "ins_type"); last_ins_type = ab_tran.getInt( ins_type_col, num_rows); last_ins_type_str = Table.formatRefInt(last_ins_type, SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE); if ((Str.isNull(last_ins_type_str) == 1) || (Str.isEmpty(last_ins_type_str) == 1)){ info_str = "The Last Instrument Type Name is Unknown"; } else { info_str = "The Last Instrument Type Name is " + last_ins_type_str + "\n"; } OConsole.oprint(info_str); ab_tran.viewTable(); ab_tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, today, my_user_id, contact_len, start_row, end_row, len_total, bunit_len, ins_type_col, last_ins_type, num_trades, int_col_num = 0, str_col_num = 0; String tod_str, my_user_name, what_str, from_str, where_str, internal_contact, internal_bunit, upper_contact, lower_contact, upper_bunit, lower_bunit, info_str, last_ins_type_str; Table ab_tran; today = OCalendar.today(); tod_str = OCalendar.formatDateInt(today); my_user_name = RefBase.getUserName(); my_user_id = RefBase.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, my_user_name); // Get tran_num, internal contract and internal bunit what_str = "tran_num, internal_contact, internal_bunit, ins_type"; from_str = "ab_tran"; where_str = "tran_status = 3 and trade_flag = 1"; DBase.fixSqlStr(where_str); ab_tran = Table.tableNew(); DBaseTable.loadFromDbWithSQL(ab_tran, what_str, from_str, where_str); ab_tran.setColFormatAsRef("ins_type", SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE); // Add Some Extra columns ab_tran.addCols("S(contact_name), S(contact_name_upper), S(contact_name_lower), I(contact_len)"); ab_tran.addCols("S(bunit_name), S(bunit_name_upper), S(bunit_name_lower), I(bunit_len)"); // Get the party and contact names RefBase.loadPartyNameFromDb(ab_tran, "internal_bunit", "bunit_name"); RefBase.loadTraderNameFromDb(ab_tran, int_col_num, str_col_num); num_rows = ab_tran.getNumRows(); for (int x = 1; x <= num_rows; x++){ internal_contact = ab_tran.getString("contact_name",x); internal_bunit = ab_tran.getString("bunit_name",x); if (Str.isNotEmpty(internal_contact) != 0){ upper_contact = Str.toUpper(internal_contact); lower_contact = Str.toLower(internal_contact); contact_len = Str.len(internal_contact); ab_tran.setString("contact_name_upper",x,upper_contact); ab_tran.setString("contact_name_lower",x,lower_contact); ab_tran.setInt("contact_len",x, contact_len); } if(Str.isNotEmpty(internal_bunit) != 0){ upper_bunit = Str.toUpper(internal_bunit); lower_bunit = Str.toLower(internal_bunit); bunit_len = Str.len(internal_bunit); ab_tran.setString("bunit_name_upper",x,upper_bunit); ab_tran.setString("bunit_name_lower",x,lower_bunit); ab_tran.setInt("bunit_len",x, bunit_len); } } // Sort By ab_tran.sortCol("contact_name"); start_row = ab_tran.findString("contact_name", my_user_name, SEARCH_ENUM.FIRST_IN_GROUP); end_row = ab_tran.findString("contact_name", my_user_name, SEARCH_ENUM.LAST_IN_GROUP); if (start_row < 0){ info_str = my_user_name + " who has an id of " + Str.intToStr(my_user_id) + " hasn't booked any deals as of " + tod_str; OConsole.oprint(info_str); } else { len_total = 0; for (int x = start_row; x <= end_row; x++){ bunit_len = ab_tran.getInt("bunit_len", x); len_total += bunit_len; } num_trades = (end_row - start_row) + 1; info_str = my_user_name + " who has an id of " + Str.intToStr(my_user_id) + " has booked " + Str.intToStr(num_trades) + "\n" + " trades as of " + tod_str + " with a total length of names of " + Str.intToStr(len_total) + "\n"; OConsole.oprint(info_str); } // Sort based on the instrument type name and the tran_num ab_tran.groupFormatted("ins_type, tran_num"); num_rows = ab_tran.getNumRows(); ins_type_col = ab_tran.getColNum( "ins_type"); last_ins_type = ab_tran.getInt( ins_type_col, num_rows); last_ins_type_str = Table.formatRefInt(last_ins_type, SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE); if ((Str.isNull(last_ins_type_str) == 1) || (Str.isEmpty(last_ins_type_str) == 1)){ info_str = "The Last Instrument Type Name is Unknown"; } else { info_str = "The Last Instrument Type Name is " + last_ins_type_str + "\n"; } OConsole.oprint(info_str); ab_tran.viewTable(); ab_tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int party_id; party_id = 20001; OConsole.oprint("Party (" + party_id + ") is " + RefBase.getPartyLongName(20001)); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int bunit; bunit = 20001; OConsole.oprint("The default legal entity for business unit (" + bunit + ") is " + RefBase.getDefaultLentityForBunit(bunit)); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblSettle; tblSettle = Table.tableNew(); RefBase.settleINSTRetrieveAll(tblSettle, 22131); //enter a valid transaction number here tblSettle.viewTable(); tblSettle.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblSettl; Table tblDeliv; int intRetVal; tblSettl = Table.tableNew(); tblDeliv = Table.tableNew(); intRetVal = RefBase.settleINSTRetrieveAll(tblSettl, 28715); OConsole.oprint("\nSETTLE_Retrieve " + intRetVal); intRetVal = RefBase.settleINSTRetrievePossibleForDelivery(tblDeliv, tblSettl, 2); tblDeliv.viewTable(); tblSettl.destroy(); tblDeliv.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblSettle; tblSettle = Table.tableNew(); RefBase.settleINSTRetrieveAll(tblSettle, 22131); //enter a valid transaction number here RefBase.settleINSTSave(tblSettle, 22131); tblSettle.viewTable(); tblSettle.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblSettle; tblSettle = Table.tableNew(); RefBase.settleINSTRetrieveAll(tblSettle, 22131); //enter a valid transaction number here RefBase.settleINSTSave(tblSettle, 22131, 1); tblSettle.viewTable(); tblSettle.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, my_user_id, num_rows, contact_len, bunit_len, start_row, end_row, num_trades, len_total, ins_type_col, last_ins_type; String tod_str, my_user_name, what_str, from_str, where_str, internal_contact, internal_bunit, upper_contact, lower_contact, upper_bunit, lower_bunit, info_str, last_ins_type_str; Table ab_tran; today = OCalendar.today(); tod_str = OCalendar.formatDateInt(today); my_user_name = RefBase.getUserName(); my_user_id = RefBase.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, my_user_name); // Get tran_num, internal contract and internal bunit what_str = "tran_num, internal_contact, internal_bunit, ins_type"; from_str = "ab_tran"; where_str = "tran_status = 3 and trade_flag = 1"; DBase.fixSqlStr(where_str); ab_tran = Table.tableNew(); DBaseTable.loadFromDbWithSQL(ab_tran, what_str, from_str, where_str); ab_tran.setColFormatAsRef("ins_type", SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE); // Add Some Extra Columns ab_tran.addCols("S(contact_name), S(contact_name_upper), S(contact_name_lower), I(contact_len)"); ab_tran.addCols("S(bunit_name), S(bunit_name_upper), S(bunit_name_lower), I(bunit_len)"); // Get the party and contact names RefBase.loadPartyNameFromDb(ab_tran, "internal_bunit", "bunit_name"); RefBase.loadTraderNameFromDb(ab_tran, "internal_contact", "contact_name"); num_rows = ab_tran.getNumRows(); for (int x = 1; x <= num_rows; x++){ internal_contact = ab_tran.getString("contact_name",x); internal_bunit = ab_tran.getString("bunit_name",x); if(Str.isNotEmpty(internal_contact) != 0){ upper_contact = Str.toUpper(internal_contact); lower_contact = Str.toLower(internal_contact); contact_len = Str.len(internal_contact); ab_tran.setString("contact_name_upper",x,upper_contact); ab_tran.setString("contact_name_lower",x,lower_contact); ab_tran.setInt("contact_len",x, contact_len); } if(Str.isNotEmpty(internal_bunit) != 0){ upper_bunit = Str.toUpper(internal_bunit); lower_bunit = Str.toLower(internal_bunit); bunit_len = Str.len(internal_bunit); ab_tran.setString("bunit_name_upper",x,upper_bunit); ab_tran.setString("bunit_name_lower",x,lower_bunit); ab_tran.setInt("bunit_len",x, bunit_len); } } // Sort By ab_tran.sortCol("contact_name"); start_row = ab_tran.findString("contact_name", my_user_name, SEARCH_ENUM.FIRST_IN_GROUP); end_row = ab_tran.findString("contact_name", my_user_name, SEARCH_ENUM.LAST_IN_GROUP); if (start_row < 0){ info_str = my_user_name + " who has an id of " + Str.intToStr(my_user_id) + " hasn't booked any deals as of " + tod_str; OConsole.oprint(info_str); }else{ len_total = 0; for (int x = start_row; x <= end_row; x++){ bunit_len = ab_tran.getInt("bunit_len",x); len_total += bunit_len; } num_trades = (end_row - start_row) + 1; info_str = my_user_name + " who has an id of " + Str.intToStr(my_user_id) + " has booked " + Str.intToStr(num_trades) + "\n" + " trades as of " + tod_str + " with a total length of names of " + Str.intToStr(len_total) + "\n"; OConsole.oprint(info_str); } // Sort based on the instrument type name and the tran_num ab_tran.groupFormatted("ins_type, tran_num"); num_rows = ab_tran.getNumRows(); ins_type_col = ab_tran.getColNum("ins_type"); last_ins_type = ab_tran.getInt(ins_type_col, num_rows); last_ins_type_str = Table.formatRefInt(last_ins_type, SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE); if ((Str.isNull(last_ins_type_str) == 1) || (Str.isEmpty(last_ins_type_str) == 1)){ info_str = "The Last Instrument Type Name is Unknown"; } else { info_str = "The Last Instrument Type Name is " + last_ins_type_str + "\n"; } OConsole.oprint(info_str); ab_tran.viewTable(); ab_tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String party_name; int party_id; party_id = RefBase.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "CHASE - BU"); party_name = RefBase.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, party_id); OConsole.oprint("\nParty ID: " + party_id); OConsole.oprint("\nParty Name: " + party_name); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int localCurr; localCurr = RefBase.getLocalCurrency(); OConsole.oprint(localCurr); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table ccy_info; ccy_info = RefBase.getCurrencyInfo(); ccy_info.viewTable(); ccy_info.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int all_pfolios = 0, qid; String select, from, where; Table argt = Util.NULL_TABLE, tran_info, output = Util.NULL_TABLE, pfolio_list, pfolio; // get saved query id if (all_pfolios == 0){ qid = argt.getInt("QueryId", 1); // get ab_tran info select = "deal_num=ab.deal_tracking_num, internal_bunit, external_bunit, " + "pfolio=internal_portfolio, start_date, maturity_date, trade_date," + "reference, internal_contact,toolset,ins_sub_type"; from = "ab_tran ab, query_result"; where = "ab.tran_num = query_result.query_result and query_result.unique_id = " + qid; tran_info = Table.tableNew(); DBaseTable.loadFromDbWithSQL(tran_info, select, from, where); tran_info.setColFormatAsRef("internal_bunit", SHM_USR_TABLES_ENUM.PARTY_TABLE); tran_info.setColFormatAsRef("pfolio", SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); tran_info.setColFormatAsRef("internal_contact", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE); tran_info.setColFormatAsRef("external_bunit", SHM_USR_TABLES_ENUM.PARTY_TABLE); tran_info.setColFormatAsRef("toolset", SHM_USR_TABLES_ENUM.TOOLSETS_TABLE); tran_info.setColFormatAsRef("ins_sub_type", SHM_USR_TABLES_ENUM.INS_SUB_TYPE_TABLE); tran_info.setColFormatAsDate("start_date"); tran_info.setColFormatAsDate("trade_date"); tran_info.setColFormatAsDate("maturity_date"); output.select(tran_info, "*", "deal_num GT 0"); pfolio_list = Table.tableNew(); pfolio_list.addCol("pfolio", COL_TYPE_ENUM.COL_INT); pfolio_list.select(tran_info, "DISTINCT, pfolio", "pfolio GT 0"); tran_info.destroy(); } else { pfolio = RefBase.loadRefList(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); pfolio_list = Table.tableNew(); pfolio_list.select( pfolio, "id(pfolio),name", "id GT 0"); pfolio.destroy(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String moduleName; moduleName = RefBase.getModuleName(); OConsole.oprint(moduleName); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int moduleID; moduleID = RefBase.getModuleId(); OConsole.oprint(moduleID); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int proc_id; proc_id = RefBase.getProcessId(); OConsole.oprint(proc_id); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table version; version = RefBase.getVersion(); OConsole.oprint("\n" + version.getInt(1, 1) + "." + version.getInt(2, 1) + "." + version.getInt(3, 1) + "\n" ); OConsole.oprint("\nmajor-" + version.getInt("major_version", 1)); OConsole.oprint("\nminor-" + version.getInt("minor_version", 1)); OConsole.oprint("\nversion-" + version.getInt("code_revision", 1)); version.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int return_status; return_status = RefBase.amIConnex(); if (return_status > 0){ OConsole.oprint("\nI am being run in Connex. Status = " + Str.intToStr(return_status) ); } else { OConsole.oprint("\nI am NOT being run in Connex."); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int return_status; return_status = RefBase.amIScreng(); if (return_status > 0){ OConsole.oprint("\nI am being run by the Script Engine. Status = " + Str.intToStr(return_status) ); } else { OConsole.oprint("\nI am NOT being run by the Script Engine."); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int user_id; user_id = RefBase.getUserId(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table scriptInfo; scriptInfo = RefBase.getInfo(); scriptInfo.viewTable(); scriptInfo.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, num_pfolios, pfolio_id, irr_start, irr_end, index_id, num_rows_report, three_m_point, gpt_id; String pfolio_name, file_name, index_name, gpt_name, info_str; Table pfolio_list, report, full_report, sim_results, gen_results, irr_results; Double three_m_rate; today = OCalendar.today(); pfolio_list = Table.tableNew(); RefBase.loadFromRef(pfolio_list, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); report = Table.tableNew(); report.addCols("I(gpt_id), S(gpt_name), I(gpt_date), F(index_rate), F(three_m_rate)," + " F(offset), S(index_name), S(pfolio_name)"); report.setColFormatAsDate("gpt_date"); full_report = report.cloneTable(); num_pfolios = pfolio_list.getNumRows(); for(int x = 1; x <= num_pfolios; x++) { pfolio_id = pfolio_list.getInt(1,x); pfolio_name = pfolio_list.getString(2,x); sim_results = SimResult.tableLoadSrun(pfolio_id, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today); if (Table.isTableValid(sim_results) == 0){ OConsole.oprint("Portfolio " + pfolio_name + " does not have EOD results saved!\n"); continue; } gen_results = SimResult.getGenResults(sim_results,1); irr_start = gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.INDEX_EFF_RATE_RESULT.toInt(), SEARCH_ENUM.FIRST_IN_GROUP); irr_end = gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.INDEX_EFF_RATE_RESULT.toInt(), SEARCH_ENUM.LAST_IN_GROUP); if (irr_start <= 0){ continue; } for (int y = irr_start; y <= irr_end; y++){ index_id = gen_results.getInt(RESULT_GEN_COL_ENUM.GEN_DISC_IDX.toInt(), y); index_name = Table.formatRefInt(index_id, SHM_USR_TABLES_ENUM.INDEX_TABLE); irr_results = gen_results.getTable(RESULT_GEN_COL_ENUM.GEN_RESULT_TABLE.toInt(), y); report.fillClear(); report.fillSetSourceTable(irr_results); report.fillAddMatchInt(0, "id", MATCH_CMP_ENUM.MATCH_GE); report.fillAddData("gpt_id", "id"); report.fillAddData("gpt_name", "label"); report.fillAddData("index_rate", "result"); report.fill(); Index.tableColConvertGptNameToJd(report, index_id, "gpt_name", "gpt_date"); num_rows_report = report.getNumRows(); three_m_point = 0; for (int z = 1; z <= num_rows_report; z++){ gpt_name = Str.pureString(report.getString("gpt_name", z)); if (Str.iEqual(gpt_name, "3m") == 1){ three_m_point = z; break; } if (Str.containsSubString(gpt_name, "3m") == 1){ three_m_point = z; break; } } if (three_m_point > 0){ gpt_id = report.getInt("gpt_id", three_m_point); three_m_rate = report.getDouble("index_rate", three_m_point); info_str = "Three 3m point is Gpt. Id " + Str.intToStr(gpt_id) + " with a Rate of " + Str.doubleToStr(three_m_rate) + " for Index " + index_name + "\n"; OConsole.oprint(info_str); } else { three_m_rate = 0.0; info_str = "No 3m point for Index " + index_name + "\n"; OConsole.oprint(info_str); } report.setColValString( "index_name", index_name); report.setColValString( "pfolio_name", pfolio_name); report.setColValDouble( "three_m_rate", three_m_rate); report.mathSubCol( "three_m_rate", "index_rate", "offset"); file_name = "index_eff_rates." + index_name + "." + pfolio_name + ".txt"; report.hideTitles(); report.hideTitleBreaks(); report.colAllHide(); report.colShow( 2); report.colShow( 6); report.commaSep(); report.printTableToFile(file_name); report.copyRowAddAll(full_report); report.clearRows(); } sim_results.destroy(); } file_name = "all_data.txt"; full_report.printTableDumpToFile(file_name); full_report.destroy(); pfolio_list.destroy(); report.destroy(); Util.exitSucceed(); } }
```

```java
package com.customer; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int adapterId, impExp; String definitionName, fileName, paramValue; Table paramsTable; // The name of the file to export the data to fileName = "C:\\temp\\STD_Export_Currencies.xml"; // The adapter id is the numeric representation of the type_name column // in the dtb_definition table. This is the type of data that is // being imported or exported definitionName = "STD_EXPORT Currency"; adapterId = Ref.importExportGetDefinitionDataType(definitionName); impExp = Ref.importExportGetDefinitionMode(definitionName); // get the parameters and set the currencies to be exported // The parameter names can be found by viewing the paramsTable // or by loading the definition in the standard import/export window paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterId, impExp, paramsTable); paramValue = Ref.importExportGetParamsTableColVal(paramsTable, "Currency Name"); if ((paramValue == null) || (paramValue.length() <= 0)) Ref.importExportSetParamsTableColVal(paramsTable, "Currency Name", "USD+GBP"); // Run the export definition Ref.importEXPORTRunDefinition(definitionName, fileName, paramsTable); // clean up the params table paramsTable.destroy(); return; } }
```

```java
package com.customer; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int adapterId, impExp, defFormatId, defMode; String definitionName, fileName, adapterName, defFormatName, defModeName; Table paramsTable; // The adapter id is the numeric representation of the type_name column // in the dtb_definition table. This is the type of data that is // being imported or exported definitionName = "STD_EXPORT Currency"; adapterName = "Currency"; adapterId = Ref.importExportGetAdapterIdFromName(definitionName, adapterName); impExp = Ref.importExportGetDefinitionMode(definitionName); defMode = Ref.importExportGetDefinitionModeIdFromName("Import"); if (defMode != impExp) { defModeName = Ref.importExportGetDefinitionModeNameFromId(impExp); throw new OException("This in an import plugin but the specified defintion is " + defModeName); } fileName = Ref.importExportGetDefinitionFileName(definitionName); defFormatId = Ref.importExportGetDefinitionDataFormat(definitionName); defFormatName = Ref.importExportGetDefinitionFormatNameFromId(definitionName, defFormatId); if (defFormatName.equalsIgnoreCase("CSV")) throw new OException("The consumer of this data requires the data to be in XML format."); // get the parameters and set the currencies to be exported // The parameter names can be found by viewing the paramsTable // or by loading the definition in the standard import/export window paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterId, impExp, paramsTable); Ref.importExportSetParamsTableColVal(paramsTable, "Currency Name", "USD+GBP"); // Run the export definition Ref.importEXPORTRunDefinition(definitionName, fileName, paramsTable); Ask.ok("The data was exported to file: " + fileName); // clean up the params table paramsTable.destroy(); return; } }
```

```java
package com.customer; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int adapterId, impExp, defFormatId; String definitionName, fileName, adapterName, defFormatName; Table paramsTable; // The adapter id is the numeric representation of the type_name column // in the dtb_definition table. This is the type of data that is // being imported or exported definitionName = "STD_EXPORT Currency"; adapterName = "Currency"; adapterId = Ref.importExportGetAdapterIdFromName(definitionName, adapterName); impExp = Ref.importExportGetDefinitionMode(definitionName); fileName = Ref.importExportGetDefinitionFileName(definitionName); defFormatId = Ref.importExportGetDefinitionDataFormat(definitionName); defFormatName = Ref.importExportGetDefinitionFormatNameFromId(definitionName, defFormatId); if (defFormatName.equalsIgnoreCase("CSV")) throw new OException("The consumer of this data requires the data to be in XML format."); // get the parameters and set the currencies to be exported // The parameter names can be found by viewing the paramsTable // or by loading the definition in the standard import/export window paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterId, impExp, paramsTable); Ref.importExportSetParamsTableColVal(paramsTable, "Currency Name", "USD+GBP"); // Run the export definition Ref.importEXPORTRunDefinition(definitionName, fileName, paramsTable); Ask.ok("The data was exported to file: " + fileName); // clean up the params table paramsTable.destroy(); return; } }
```

```java
package com.customer; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int adapterId, impExp, csvFormatId, defFormatId; String definitionName, fileName, adapterName; Table paramsTable; // The adapter id is the numeric representation of the type_name column // in the dtb_definition table. This is the type of data that is // being imported or exported definitionName = "STD_EXPORT Currency"; adapterName = "Currency"; adapterId = Ref.importExportGetAdapterIdFromName(definitionName, adapterName); impExp = Ref.importExportGetDefinitionMode(definitionName); fileName = Ref.importExportGetDefinitionFileName(definitionName); // check to make sure the definition is in XML format csvFormatId = Ref.importExportGetDefinitionFormatIdFromName(definitionName, "XML"); defFormatId = Ref.importExportGetDefinitionDataFormat(definitionName); if (csvFormatId != defFormatId) throw new OException("The consumer requires this data to be in XML format."); // get the parameters and set the currencies to be exported // The parameter names can be found by viewing the paramsTable // or by loading the definition in the standard import/export window paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterId, impExp, paramsTable); Ref.importExportSetParamsTableColVal(paramsTable, "Currency Name", "USD+GBP"); // Run the export definition Ref.importEXPORTRunDefinition(definitionName, fileName, paramsTable); Ask.ok("The data was exported to file: " + fileName); // clean up the params table paramsTable.destroy(); return; } }
```

```java
package com.customer; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int adapterId, impExp; String definitionName, fileName, adapterName, defAdapterName; Table paramsTable; // The name of the file to export the data to fileName = "C:\\temp\\STD_Export_Currencies.xml"; // The adapter id is the numeric representation of the type_name column // in the dtb_definition table. This is the type of data that is // being imported or exported definitionName = "STD_EXPORT Currency"; adapterName = "Currency"; adapterId = Ref.importExportGetAdapterIdFromName(definitionName, adapterName); defAdapterName = Ref.importExportGetAdapterNameFromId(definitionName, adapterId); if (!adapterName.equals(defAdapterName)) throw new OException("Adapter Name provided does not match the definition."); impExp = Ref.importExportGetDefinitionMode(definitionName); // get the parameters and set the currencies to be exported // The parameter names can be found by viewing the paramsTable // or by loading the definition in the standard import/export window paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterId, impExp, paramsTable); Ref.importExportSetParamsTableColVal(paramsTable, "Currency Name", "USD+GBP"); // Run the export definition Ref.importEXPORTRunDefinition(definitionName, fileName, paramsTable); // clean up the params table paramsTable.destroy(); return; } }
```

```java
package com.customer; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int adapterId, impExp; String definitionName, fileName, adapterName; Table paramsTable; // The name of the file to export the data to fileName = "C:\\temp\\STD_Export_Currencies.xml"; // The adapter id is the numeric representation of the type_name column // in the dtb_definition table. This is the type of data that is // being imported or exported definitionName = "STD_EXPORT Currency"; adapterName = "Currency"; adapterId = Ref.importExportGetAdapterIdFromName(definitionName, adapterName); impExp = Ref.importExportGetDefinitionMode(definitionName); // get the parameters and set the currencies to be exported // The parameter names can be found by viewing the paramsTable // or by loading the definition in the standard import/export window paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterId, impExp, paramsTable); Ref.importExportSetParamsTableColVal(paramsTable, "Currency Name", "USD+GBP"); // Run the export definition Ref.importEXPORTRunDefinition(definitionName, fileName, paramsTable); // clean up the params table paramsTable.destroy(); return; } }
```

```java
package com.customer; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int adapterId, impExp; String definitionName, fileName, adapterName; Table paramsTable; // The adapter id is the numeric representation of the type_name column // in the dtb_definition table. This is the type of data that is // being imported or exported definitionName = "STD_EXPORT Currency"; adapterName = "Currency"; adapterId = Ref.importExportGetAdapterIdFromName(definitionName, adapterName); impExp = Ref.importExportGetDefinitionMode(definitionName); fileName = Ref.importExportGetDefinitionFileName(definitionName); // get the parameters and set the currencies to be exported // The parameter names can be found by viewing the paramsTable // or by loading the definition in the standard import/export window paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterId, impExp, paramsTable); Ref.importExportSetParamsTableColVal(paramsTable, "Currency Name", "USD+GBP"); // Run the export definition Ref.importEXPORTRunDefinition(definitionName, fileName, paramsTable); Ask.ok("The data was exported to file: " + fileName); // clean up the params table paramsTable.destroy(); return; } }
```

```java
package com.customer; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int adapterId, impExp, dataFormat; String definitionName, fileName, adapterName, fileExtension; Table paramsTable; // The adapter id is the numeric representation of the type_name column // in the dtb_definition table. This is the type of data that is // being imported or exported definitionName = "STD_EXPORT Currency"; adapterName = "Currency"; adapterId = Ref.importExportGetAdapterIdFromName(definitionName, adapterName); impExp = Ref.importExportGetDefinitionMode(definitionName); // give the proper extension to the file. dataFormat = Ref.importExportGetDefinitionDataFormat(definitionName); if (dataFormat == 1) fileExtension = ".csv"; else fileExtension = ".xml"; // The name of the file to export the data to fileName = "C:\\temp\\STD_Export_Currencies" + fileExtension; // get the parameters and set the currencies to be exported // The parameter names can be found by viewing the paramsTable // or by loading the definition in the standard import/export window paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterId, impExp, paramsTable); Ref.importExportSetParamsTableColVal(paramsTable, "Currency Name", "USD+GBP"); // Run the export definition Ref.importEXPORTRunDefinition(definitionName, fileName, paramsTable); // clean up the params table paramsTable.destroy(); return; } }
```

```java
package com.customer; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { String definitionName, fileName, desc, ccyName; int adapterType, dataFormat, numRows, x; Table importTable, paramsTable; definitionName = "STD_IMPORT Currency"; adapterType = Ref.importExportGetDefinitionDataType(definitionName); dataFormat = Ref.importExportGetDefinitionDataFormat(definitionName); fileName = Ref.importExportGetDefinitionFileName(definitionName); // Imports don't usually have parameters but this will guarantee correct format paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterType, dataFormat, paramsTable); importTable = Table.tableNew(); Ref.importExportGetImportTable(adapterType, paramsTable, fileName, dataFormat, importTable); // modify the import table as needed and import the data into the system numRows = importTable.getNumRows(); for(x=1;x<=numRows;x++) { desc = importTable.getString("ccy:description", x); ccyName = importTable.getString("ccy:name", x); desc = "This is a super duper currency " + ccyName; importTable.setString("ccy:description", x, desc); } Ref.importExportRunDefinitionWithTable(definitionName, importTable); importTable.viewTable(); importTable.destroy(); paramsTable.destroy(); return; } }
```

```java
package com.customer; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int x, numRows; Table importTable; String defName, desc, ccyName; // This method requires that a valid import file already exist. The best way to // create this file is export one using the Standard Import/Export methods or // directly from the Standard Import/Export window. defName = "STD_IMPORT Currency"; importTable = Table.tableNew(); Ref.importExportGetDefinitionImportTable(defName, importTable); // modify the import table as needed and import the data into the system numRows = importTable.getNumRows(); for(x=1;x<=numRows;x++) { desc = importTable.getString("ccy:description", x); ccyName = importTable.getString("ccy:name", x); desc = ccyName + " what an awesome currency!"; importTable.setString("ccy:description", x, desc); } Ref.importExportRunDefinitionWithTable(defName, importTable); importTable.viewTable(); importTable.destroy(); return; } }
```

```java
package com.customer; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { String definitionName; int adapterType, dataFormat; Table importTable, paramsTable; definitionName = "STD_IMPORT Currency"; adapterType = Ref.importExportGetDefinitionDataType(definitionName); dataFormat = Ref.importExportGetDefinitionDataFormat(definitionName); // Imports don't usually have parameters but this will guarantee correct format paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterType, dataFormat, paramsTable); importTable = Table.tableNew(); Ref.importExportGetImportTableStructure(adapterType, paramsTable, importTable); importTable.setInt("idNumber", 1, -1); importTable.setString("name", 1, "MYCCY"); importTable.setString("description", 1, "My Test Currency"); importTable.setString("defaultIndex", 1, "LIBOR.USD"); importTable.setInt("userId", 1, Ref.getUserId()); importTable.setString("spotIndex", 1, "SPOT_FX"); importTable.setString("convention", 1, "Standard"); importTable.setInt("holidayId", 1, Ref.getValue(SHM_USR_TABLES_ENUM.HOL_ID_TABLE, "NYC")); importTable.setInt("round", 1, 2); Ref.importExportRunDefinitionWithTable(definitionName, importTable); importTable.viewTable(); importTable.destroy(); paramsTable.destroy(); return; } }
```

```java
package com.customer; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; public class stdImpExpTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { String definitionName, fileName, desc, ccyName; int adapterType, dataFormat, numRows, x, impExp; Table importTable, paramsTable; definitionName = "STD_IMPORT Currency"; adapterType = Ref.importExportGetDefinitionDataType(definitionName); dataFormat = Ref.importExportGetDefinitionDataFormat(definitionName); fileName = Ref.importExportGetDefinitionFileName(definitionName); impExp = Ref.importExportGetDefinitionMode(definitionName); // Imports don't usually have parameters but this will guarantee correct format paramsTable = Table.tableNew(); Ref.importExportGetParamsTable(adapterType, dataFormat, paramsTable); importTable = Table.tableNew(); Ref.importExportGetImportTable(adapterType, paramsTable, fileName, dataFormat, importTable); // modify the import table as needed and import the data into the system numRows = importTable.getNumRows(); for(x=1;x<=numRows;x++) { desc = importTable.getString("ccy:description", x); ccyName = importTable.getString("ccy:name", x); desc = ccyName + " is a solid currency."; importTable.setString("ccy:description", x, desc); } Ref.importExportRunWithTable(adapterType, impExp, dataFormat, paramsTable, importTable); importTable.viewTable(); importTable.destroy(); paramsTable.destroy(); return; } }
```

```java
package jvs.scripts; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestDTS51035Link implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table returnt = context.getReturnTable(); int iRet; Table party_table = Table.tableNew("TestDTS51035"); iRet = DBaseTable.loadFromDbWithSQL(party_table, "party_id", "PARTY", "int_ext = 0"); iRet = RefBase.linkPersonnelToParties(20371, party_table); if (iRet != OLF_RETURN_CODE.OLF_RETURN_SUCCEED){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(iRet, "RefBase.linkPersonnelToParties FAILED!")); } } }
```

```java
package jvs.scripts; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestDTS51035Unlink implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table returnt = context.getReturnTable(); int iRet; Table party_table = Table.tableNew("TestDTS51035"); iRet = DBaseTable.loadFromDbWithSQL(party_table, "party_id", "PARTY", "int_ext = 0"); iRet = REF_UnlinkPersonnelFromParties(20371, party_table); if (iRet != OLF_RETURN_CODE.OLF_RETURN_SUCCEED){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(iRet, "REF_UnlinkPersonnelFromParties FAILED!")); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int logId = 20001; //unique_id from object_verification table OConsole.oprint("\nScript Start\n"); RefBase.updateVerifiedObjectByLogId(logId); OConsole.oprint("\nScript End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing personnel_id=20064, existing portfolio_id=20068 try { retval = RefBase.linkPersonnelToPortfolio(20064, 20068, PORTFOLIO_ACCESS_TYPE.PORTFOLIO_ACCESS_TYPE_WRITE.toInt()); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nLink Personnel to Portfolio has failed!"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing portfolio_id=20068, existing personnel_id=20064 try { retval = RefBase.linkPortfolioToPersonnel(20068, 20064, PORTFOLIO_ACCESS_TYPE.PORTFOLIO_ACCESS_TYPE_WRITE.toInt()); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nLink Portfolio to Personnel has failed!"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing personnel_id=20064, existing party_id=20685 try { retval = RefBase.linkPersonnelToParty(20064, 20685); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nLink Personnel to Party has failed!"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing party_id=20685, existing personnel_id=20064 try { retval = RefBase.linkPartyToPersonnel(20685, 20064); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nLink Party to Personnel as failed!"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing party_id=20685, existing portfolio_id=20068 try { retval = RefBase.linkPartyToPortfolio(20685, 20068); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nLink Business Unit to Portfolio has failed!"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing personnel_id=20064, existing portfolio_id=20068 retval = RefBase.unlinkPersonnelFromPortfolio(20064, 20068); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nUnlink Personnel From Portfolio has failed!")); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing portfolio_id=20068, existing personnel_id=20064 retval = RefBase.unlinkPortfolioFromPersonnel(20068, 20064); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nUnlink Portfolio From Personnel has failed!")); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing personnel_id=20064, existing party_id=20685 retval = RefBase.unlinkPersonnelFromParty(20064, 20685); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nUnlink Personnel from Party has failed!")); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing party_id=20685, existing personnel_id=20064 retval = RefBase.unlinkPartyFromPersonnel(20685, 20064); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nUnlink Party from Personnel has failed!")); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // existing party_id=20685, existing portfolio_id=20068 retval = RefBase.unlinkPartyFromPortfolio(20685, 20068); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "\nUnlink Business Unit from Portfolio has failed!")); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pSecurityGroupsTable = Util.NULL_TABLE; // existing personnel_id = 20001 try { pSecurityGroupsTable = RefBase.retrievePersonnelSecurityGroups(20001); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nTEST has failed!"); } if (Table.isTableValid(pSecurityGroupsTable) == 1){ pSecurityGroupsTable.viewTable(); pSecurityGroupsTable.destroy(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pSecurityGroupsTable = Util.NULL_TABLE; // existing personnel name = trader1 try { pSecurityGroupsTable = RefBase.retrievePersonnelSecurityGroups("trader1"); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nTEST has failed!"); } if (Table.isTableValid(pSecurityGroupsTable) == 1){ pSecurityGroupsTable.viewTable(); pSecurityGroupsTable.destroy(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pSecurityPrivilegesTable = Util.NULL_TABLE; // existing personnel_id = 20001 try { pSecurityPrivilegesTable = RefBase.retrievePersonnelSecurityPrivileges(20001); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nTEST has failed!"); } if (Table.isTableValid(pSecurityPrivilegesTable) == 1){ pSecurityPrivilegesTable.viewTable(); pSecurityPrivilegesTable.destroy(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pSecurityPrivilegesTable = Util.NULL_TABLE; // existing personnel name = trader1 try { pSecurityPrivilegesTable = RefBase.retrievePersonnelSecurityPrivileges("trader1"); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nTEST has failed!"); } if (Table.isTableValid(pSecurityPrivilegesTable) == 1){ pSecurityPrivilegesTable.viewTable(); pSecurityPrivilegesTable.destroy(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pPortfoliosTable = Util.NULL_TABLE; // existing personnel_id = 20001 try { pPortfoliosTable = RefBase.retrievePersonnelPortfolios(20001); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nTEST has failed!"); } if (Table.isTableValid(pPortfoliosTable) == 1){ pPortfoliosTable.viewTable(); pPortfoliosTable.destroy(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pPortfoliosTable = Util.NULL_TABLE; // existing personnel name = trader1 try { pPortfoliosTable = RefBase.retrievePersonnelPortfolios("trader1"); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nTEST has failed!"); } if (Table.isTableValid(pPortfoliosTable) == 1){ pPortfoliosTable.viewTable(); pPortfoliosTable.destroy(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pBUTable = Util.NULL_TABLE; // existing personnel_id = 20001 try { pBUTable = RefBase.retrievePersonnelBU(20001); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nTEST has failed!"); } if (Table.isTableValid(pBUTable) == 1){ pBUTable.viewTable(); pBUTable.destroy(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pBUTable = Util.NULL_TABLE; // existing personnel name = trader1 try { pBUTable = RefBase.retrievePersonnelBU("trader1"); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nTEST has failed!"); } if (Table.isTableValid(pBUTable) == 1){ pBUTable.viewTable(); pBUTable.destroy(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pLETable = Util.NULL_TABLE; // existing personnel_id = 20001 try { pLETable = RefBase.retrievePersonnelLE(20001); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nTEST has failed!"); } if (Table.isTableValid(pLETable) == 1){ pLETable.viewTable(); pLETable.destroy(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pLETable = Util.NULL_TABLE; // existing personnel name = trader1 try { pLETable = RefBase.retrievePersonnelLE("trader1"); } catch (OException e) { OConsole.oprint(e.getMessage() + "\nTEST has failed!"); } if (Table.isTableValid(pLETable) == 1){ pLETable.viewTable(); pLETable.destroy(); } } }
```

```java
import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.ODateTime; import com.olf.openjvs.OException; import com.olf.openjvs.Ref; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class GetNameTestScript implements IScript { private final String scriptName = "GetNameTestScript"; @Override public void execute(IContainerContext context) throws OException { print("START"); int partyId = 20620; String partyName = Ref.getShortName(SHM_USR_TABLES_ENUM.PARTY_TABLE, partyId); print("\n\t\tParty ID = " + partyId + "\n\t\tParty Name = " + partyName + "\n\t\tLength = " + partyName.length()); print("END"); } private void print(String message) throws OException { OConsole.oprint("\n\n\n\t" + scriptName + " - " + ODateTime.getServerCurrentDateTime().toString() + " - " + message + "\n\n\n\n"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int return_flag; return_flag = Ref.isPartyValidForBroker(20030); if (return_flag ==1){ OConsole.oprint("\nThe party id# 20030 is BROKER." ); } else { OConsole.oprint("\nThe party id# 20030 is not BROKER."); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int return_flag; return_flag = Ref.isPartyValidForPartyFunction(30030, PARTY_FUNCTION_TYPE.TRADING_PARTY); if (return_flag == 1){ OConsole.oprint("\nThe Party Id#20030 has function type Trading."); } else { OConsole.oprint("\nThe Party Id#20030 does not have function type Trading."); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { Table function_types_table; function_types_table = Ref.getFunctionTypesForParty(20002); // party_id=20002, it is business unit function_types_table.viewTable(); function_types.table.destroy(); }
```

```java
public class DeleteUserScript implements IScript { public void execute(IContainerContext context) throws OException { int personnelId = Ref.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, "trader5"); Ref.deletePersonnel(personnelId); } }
```

```java
public class DeleteUserScript implements IScript { public void execute(IContainerContext context) throws OException { Ref.deletePersonnel("trader5"); OConsole.oprint("user trader5 deleted successfully"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table life_cycle_table, life_cycle_table2; int row, retval; life_cycle_table = RefBase.retrievePartyAgreementLifeCycle(20212); //20212 - party_agreement_id life_cycle_table.viewTable(); row = life_cycle_table.addRow(); life_cycle_table.setInt("life_cycle_id", row, 0); life_cycle_table.setInt("personnel_id", row, 1); // administrator life_cycle_table.setInt("int_party_id", row, 20413); // internal legal entity (party_id) life_cycle_table.setInt("int_ext", row, 1); // external party sent to life_cycle_table.setInt("party_id", row, 20415); // party legal entity life_cycle_table.setInt("sent_personnel_id", row, 20058); // party contact name ODateTime dt = ODateTime.strToDateTime("24-Feb-2016 12:00:00 AM"); life_cycle_table.setDateTime("date_sent", row, dt); // Sent date life_cycle_table.setDateTime("date_received", row, dt); // Received date life_cycle_table.setString("life_cycle_comment", row, "Contract terminated under BPCNA on 10-12-2012 - testing"); retval = RefBase.savePartyAgreementLifeCycle(20212, life_cycle_table); //add and save new life cycle entry if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "\nTest has failed !")); } life_cycle_table2 = RefBase.retrievePartyAgreementLifeCycle(20212); life_cycle_table2.viewTable(); life_cycle_table.destroy(); life_cycle_table2.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table life_cycle_table; life_cycle_table = RefBase.retrievePartyAgreementLifeCycle(0); life_cycle_table.addRow(); life_cycle_table.setInt("life_cycle_id", 1, 0); life_cycle_table.setInt("personnel_id", 1, 1); // administrator life_cycle_table.setInt("int_party_id", 1, 20413); // internal legal entity (party_id) life_cycle_table.setInt("int_ext", 1, 1); // external party sent to life_cycle_table.setInt("party_id", 1, 20415); // party legal entity life_cycle_table.setInt("sent_personnel_id", 1, 20058); // party contact name ODateTime dt = ODateTime.strToDateTime("01-Feb-2016 12:00:00 AM"); life_cycle_table.setDateTime("date_sent", 1, dt); // Sent date life_cycle_table.setDateTime("date_received", 1, dt); // Received date life_cycle_table.setString("life_cycle_comment", 1, "Contract terminated under BPCNA on 10-12-2012"); retval = RefBase.savePartyAgreementLifeCycle(20212, life_cycle_table); //20212 - party_agreement_id if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "\nTest has failed !")); } life_cycle_table.destroy(); } }
```

```java
import com.olf.embedded.generic.AbstractGenericScript; import com.olf.openjvs.Ref; import com.olf.openrisk.table.ConstTable; import com.olf.openrisk.table.Table; import com.olf.embedded.application.ScriptCategory; import com.olf.embedded.application.Context; import com.olf.embedded.application.EnumScriptCategory; @ScriptCategory({ EnumScriptCategory.Generic }) public class dateSequenceImporter extends AbstractGenericScript { @Override public Table execute(Context context, ConstTable table) { try { Ref.importDefinedDateSequence("C:\\DateSequences\\testDateSequenceImport"); } catch(Exception e) { System.out.println(e.toString()); } return null; } }
```

```java
package com.olf.collateralmanagement; import com.olf.openjvs.*; import com.olf.openjvs.fnd.RefBase; public class UpdateHaircutOverrideScript implements IScript { public void execute(IContainerContext context) throws OException { RefBase.saveAgreementHaircutOverrideScript(20039, 20648); RefBase.saveAgreementHaircutOverrideScript(20001, "TestSummary"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table noYesTable = Table.tableNew(); RefBase.loadFromUserPickList("No_Yes", noYesTable); noYesTable.viewTable(); noYesTable.dispose(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table noYesTable = Table.tableNew(); RefBase.loadFromUserPickList(20001, noYesTable); // change 20001 to the id of the intended picklist noYesTable.viewTable(); noYesTable.dispose(); } }
```

## Provenance

Embedded pages: `RefBase.html`, `RefBase_1.html`
