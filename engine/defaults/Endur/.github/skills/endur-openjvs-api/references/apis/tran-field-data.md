# TranFieldData

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class TranFieldData extends OIntPtr`

This class provides all functions associated with Tranf function data structure

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static TranFieldData wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `init`

```java
public void init( ETag etag, int field, int mseg, int pseg, int seq_3, java.lang.String name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- etag -
- field -
- mseg -
- pseg -
- seq_3 -
- name -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_FuncDataInit

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt = Util.NULL_TABLE; TranFieldData tfd; etag = ETag.tableGetETag (argt, 1, 1); tfd = TranFieldData.tranfFuncDataNew(); tfd.init(etag, ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, 0, 0, ""); } }

### `init`

```java
public void init( ETag etag, int field, int mseg, int pseg, int seq_3, java.lang.String name, int seq_4) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- etag -
- field -
- mseg -
- pseg -
- seq_3 -
- name -
- seq_4 -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_FuncDataInit

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt = Util.NULL_TABLE; TranFieldData tfd; etag = ETag.tableGetETag (argt, 1, 1); tfd = TranFieldData.tranfFuncDataNew(); tfd.init(etag, ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, 0, 0, "", 0); } }

### `init`

```java
public void init( ETag etag, int field, int mseg, int pseg, int seq_3, java.lang.String name, int seq_4, int seq_5) throws OException
```

Sets the value of every qualifier (tran, tranf_field,side, seq_num_2, seq_num_3, and name) on the given tranf function data pointer. This prepares the tranf function data pointer for data subscription. When all of the qualifier values are set, the tranf function data pointer is ready to subscribe to the tranf value that is specified. Starting in in V60, this function accepts Transaction or Nomination values. The value to be assigned to the side qualifier. For tran leveltranf fields, the value assigned to this qualifier is ignored. The transaction pointer to be assigned to the tran qualifier. Starting in V60, either a transaction or nomination pointer can be used here. The value to be assigned to the seq_num_2 qualifier. For Tran and side level tranf fields, the value assigned to this qualifier is ignored. The tranf function data pointer for which qualifier values are to be set. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- etag -
- field - The tranf field enumeration to be assigned to the tranf_field qualifier. See tranf_field_enumerations for valid choices.
- mseg -
- pseg -
- seq_3 - The value to be assigned to the seq_num_3 qualifier. For Tran, side, and seq_num_2 level tranf fields, the value assigned to this qualifiers ignored.
- name - The tran info field name to be assigned to the name qualifier. For all tranf fields except TRANF_FIELD.TRANF_TRAN_INFO and TRANF_FIELD.TRANF_INS_INFO, the value assigned to this qualifier is ignored.
- seq_4 -
- seq_5 -

**Throws**
- OException

**AvsFunction:** SCRIPT_ETAGF_FuncDataInit

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt = Util.NULL_TABLE; TranFieldData tfd; etag = ETag.tableGetETag (argt, 1, 1); tfd = TranFieldData.tranfFuncDataNew(); tfd.init(etag, ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, 0, 0, "", 0, 0); } }

### `setETag`

```java
public int setETag( ETag etag) throws OException
```

Assigns the given ETag to the Tran qualifier of the given tranf function data pointer MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- etag - The ETag to be assigned to the Tran qualifier.

**Throws**
- OException

**AvsFunction:** SCRIPT_TRANF_FuncDataSetETag

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt = Util.NULL_TABLE; TranFieldData tfd; etag = ETag.tableGetETag (argt, 1, 1); tfd = TranFieldData.tranfFuncDataNew(); tfd.init(Util.NULL_TRAN, ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, 0, 0, ""); tfd.setETag(etag); } }

### `init`

```java
public void init( Transaction tran, int field, int side, int seq_2, int seq_3, java.lang.String name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran -
- field -
- side -
- seq_2 -
- seq_3 -
- name -

**Throws**
- OException

**AvsFunction:** SCRIPT_TRANF_FuncDataInit

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblDetailTable = Util.NULL_TABLE, tblInitTran = Util.NULL_TABLE; TranFieldData td; td = TranFieldData.tranfFuncDataNew(); td.init(Util.NULL_TRAN, TRANF_FIELD.TRANF_OPTION_TYPE.toInt(), 0, 0, 0, ""); tblDetailTable.setColFormatAsTranf("option_type", td, "tran", "", "", ""); tblInitTran.setTran("tran", 1, Util.NULL_TRAN); tblInitTran.setString("String", 1, ""); tblInitTran.destroy(); td.destroy(); } }

### `init`

```java
public void init( Transaction tran, int field, int side, int seq_2, int seq_3, java.lang.String name, int seq_4) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran -
- field -
- side -
- seq_2 -
- seq_3 -
- name -
- seq_4 -

**Throws**
- OException

**AvsFunction:** SCRIPT_TRANF_FuncDataInit

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblDetailTable = Util.NULL_TABLE, tblInitTran = Util.NULL_TABLE; TranFieldData td; td = TranFieldData.tranfFuncDataNew(); td.init(Util.NULL_TRAN, TRANF_FIELD.TRANF_OPTION_TYPE.toInt(), 0, 0, 0, "", 0); tblDetailTable.setColFormatAsTranf("option_type", td, "tran", "", "", ""); tblInitTran.setTran("tran", 1, Util.NULL_TRAN); tblInitTran.setString("String", 1, ""); tblInitTran.destroy(); td.destroy(); } }

### `init`

```java
public void init( Transaction tran, int field, int side, int seq_2, int seq_3, java.lang.String name, int seq_4, int seq_5) throws OException
```

Sets the value of every qualifier (tran, tranf_field,side, seq_num_2, seq_num_3, and name) on the given tranf function data pointer. This prepares the tranf function data pointer for data subscription. When all of the qualifier values are set, the tranf function data pointer is ready to subscribe to the tranf value that is specified. Starting in in V60, this function accepts Transaction or Nomination values. The tranf function data pointer for which qualifier values are to be set. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran - The transaction pointer to be assigned to the tran qualifier. Starting in V60, either a transaction or nomination pointer can be used here.
- field - The tranf field enumeration to be assigned to the tranf_field qualifier. See tranf_field_enumerations for valid choices.
- side - The value to be assigned to the side qualifier. For tran leveltranf fields, the value assigned to this qualifier is ignored.
- seq_2 - The value to be assigned to the seq_num_2 qualifier. For Tran and side level tranf fields, the value assigned to this qualifier is ignored.
- seq_3 - The value to be assigned to the seq_num_3 qualifier. For Tran, side, and seq_num_2 level tranf fields, the value assigned to this qualifiers ignored.
- name - The tran info field name to be assigned to the name qualifier. For all tranf fields except TRANF_FIELD.TRANF_TRAN_INFO and TRANF_FIELD.TRANF_INS_INFO, the value assigned to this qualifier is ignored.
- seq_4 -
- seq_5 -

**Throws**
- OException

**AvsFunction:** SCRIPT_TRANF_FuncDataInit

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblDetailTable = Util.NULL_TABLE, tblInitTran = Util.NULL_TABLE; TranFieldData td; td = TranFieldData.tranfFuncDataNew(); td.init(Util.NULL_TRAN, TRANF_FIELD.TRANF_OPTION_TYPE.toInt(), 0, 0, 0, "", 0, 0); tblDetailTable.setColFormatAsTranf("option_type", td, "tran", "", "", ""); tblInitTran.setTran("tran", 1, Util.NULL_TRAN); tblInitTran.setString("String", 1, ""); tblInitTran.destroy(); td.destroy(); } }

### `copy`

```java
public void copy( TranFieldData to) throws OException
```

Copies the qualifier values of one tranf function data pointer to another. The tranf function data pointer to be copied to. The tranf function data pointer to be copied from. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- to -

**Throws**
- OException

**AvsFunction:** TRANF_FuncDataCopy

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table tranf_table; TranFieldData tranf_func_data, tranf_func_data2; Transaction tran; tranf_func_data = TranFieldData.tranfFuncDataNew(); tran = Transaction.retrieve(23830); if (Transaction.isNull(tran) == 1){ Util.exitSucceed(); } retval = tranf_func_data.setTran(tran); tranf_table = Transaction.tableTranfNew("Script Panel Test"); tranf_table.addCol("internal_bunit", COL_TYPE_ENUM.COL_STRING); tranf_table.addCol("internal_lentity", COL_TYPE_ENUM.COL_STRING); tranf_table.addCol("internal_portfolio", COL_TYPE_ENUM.COL_STRING); tranf_table.addCol("tran", COL_TYPE_ENUM.COL_TRAN); tranf_table.addRow(); tranf_table.setTran(4, 1, tran); tranf_func_data.init(tran, TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt(), 0, -1, -1, "", -1, -1); tranf_table.setColFormatAsTranf("internal_bunit", tranf_func_data, "tran", "", "", ""); tranf_func_data.init(tran, TRANF_FIELD.TRANF_INTERNAL_LENTITY.toInt(), 0, 0, 0, ""); tranf_table.setColFormatAsTranf("internal_lentity", tranf_func_data, "tran", "", "", ""); tranf_func_data.init(tran, TRANF_FIELD.TRANF_INTERNAL_PORTFOLIO.toInt(), 0, 0, 0, ""); tranf_table.setColFormatAsTranf("internal_portfolio", tranf_func_data, "tran", "", "", ""); Transaction.tableTranfSubscribe(tranf_table); // Comment/Uncomment the following line //tran.setField(TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt(), 0, "", "CORP TREASURY"); tranf_table.colHide("tran"); if (Transaction.tableTranfTableIsValid(tranf_table) == 1){ for (int i = 1; i <= 3; i++){ if (tranf_table.getColFormat(i) == COL_FORMAT_TYPE_ENUM.FMT_TRANF.toInt()){ Transaction.tableTranfInvalCell(tranf_table, i, 1); } } tranf_table.viewTable(); } Transaction.tableTranfUnsubscribe(tranf_table); //Copy pointer and add tran info field tranf_func_data2 = TranFieldData.tranfFuncDataNew(); tranf_func_data.copy(tranf_func_data2); tranf_func_data2.setName("Effectiveness Status"); tranf_table.setColFormatAsTranf("internal_bunit", tranf_func_data2, "tran", "", "", ""); tranf_table.setColFormatAsTranf("internal_lentity", tranf_func_data2, "tran", "", "", ""); tranf_table.setColFormatAsTranf("internal_portfolio", tranf_func_data2, "tran", "", "", ""); tranf_table.setColFormatAsTranf("Effectiveness Status", tranf_func_data2, "tran", "", "", ""); Transaction.tableTranfSubscribe(tranf_table); tranf_table.viewTable(); tranf_func_data2.unsetName(); Transaction.tableTranfUnsubscribe(tranf_table); tranf_func_data2.destroy(); tranf_func_data.destroy(); Transaction.tableTranfDestroy(tranf_table); Util.exitSucceed(); } }

### `destroy`

```java
public void destroy() throws OException
```

Frees the memory allocated to the given tranf function data pointer. See tranfFuncDataNew for details on allocating memory for a tranf function data pointer. The tranf function data pointer for which memory is to be freed. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** TRANF_FuncDataDestroy

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblDetailTable = Util.NULL_TABLE, tblInitTran = Util.NULL_TABLE; TranFieldData td = TranFieldData.tranfFuncDataNew(); td.init(Util.NULL_TRAN, TRANF_FIELD.TRANF_OPTION_TYPE.toInt(), 0, 0, 0, ""); tblDetailTable.setColFormatAsTranf("option_type", td, "tran", "", "", ""); tblInitTran.setTran("tran", 1, Util.NULL_TRAN); tblInitTran.setString("String", 1, ""); tblInitTran.destroy(); td.destroy(); } }

### `setTran`

```java
public int setTran( Transaction tran) throws OException
```

Assigns the given transaction pointer to the Tran qualifier of the given tranf function data pointer. The tranf function data pointer for which the Tran qualifier value is to be set. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran - The transaction pointer to be assigned to the tran qualifier.

**Throws**
- OException

**AvsFunction:** TRANF_FuncDataSetTran

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table tranf_table; TranFieldData tranf_func_data, tranf_func_data2; Transaction tran; tranf_func_data = TranFieldData.tranfFuncDataNew(); tran = Transaction.retrieve(23830); if (Transaction.isNull(tran) == 1){ Util.exitSucceed(); } retval = tranf_func_data.setTran(tran); tranf_table = Transaction.tableTranfNew("Script Panel Test"); tranf_table.addCol("internal_bunit", COL_TYPE_ENUM.COL_STRING); tranf_table.addCol("internal_lentity", COL_TYPE_ENUM.COL_STRING); tranf_table.addCol("internal_portfolio", COL_TYPE_ENUM.COL_STRING); tranf_table.addCol("tran", COL_TYPE_ENUM.COL_TRAN); tranf_table.addRow(); tranf_table.setTran(4, 1, tran); tranf_func_data.init(tran, TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt(), 0, -1, -1, "", -1, -1); tranf_table.setColFormatAsTranf("internal_bunit", tranf_func_data, "tran", "", "", ""); tranf_func_data.init(tran, TRANF_FIELD.TRANF_INTERNAL_LENTITY.toInt(), 0, 0, 0, ""); tranf_table.setColFormatAsTranf("internal_lentity", tranf_func_data, "tran", "", "", ""); tranf_func_data.init(tran, TRANF_FIELD.TRANF_INTERNAL_PORTFOLIO.toInt(), 0, 0, 0, ""); tranf_table.setColFormatAsTranf("internal_portfolio", tranf_func_data, "tran", "", "", ""); Transaction.tableTranfSubscribe(tranf_table); // Comment/Uncomment the following line //tran.setField(TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt(), 0, "", "CORP TREASURY"); tranf_table.colHide("tran"); if (Transaction.tableTranfTableIsValid(tranf_table) == 1){ for (int i = 1; i <= 3; i++){ if (tranf_table.getColFormat(i) == COL_FORMAT_TYPE_ENUM.FMT_TRANF.toInt()){ Transaction.tableTranfInvalCell(tranf_table, i, 1); } } tranf_table.viewTable(); } Transaction.tableTranfUnsubscribe(tranf_table); //Copy pointer and add tran info field tranf_func_data2 = TranFieldData.tranfFuncDataNew(); tranf_func_data.copy(tranf_func_data2); tranf_func_data2.setName("Effectiveness Status"); tranf_table.setColFormatAsTranf("internal_bunit", tranf_func_data2, "tran", "", "", ""); tranf_table.setColFormatAsTranf("internal_lentity", tranf_func_data2, "tran", "", "", ""); tranf_table.setColFormatAsTranf("internal_portfolio", tranf_func_data2, "tran", "", "", ""); tranf_table.setColFormatAsTranf("Effectiveness Status", tranf_func_data2, "tran", "", "", ""); Transaction.tableTranfSubscribe(tranf_table); tranf_table.viewTable(); tranf_func_data2.unsetName(); Transaction.tableTranfUnsubscribe(tranf_table); tranf_func_data2.destroy(); tranf_func_data.destroy(); Transaction.tableTranfDestroy(tranf_table); Util.exitSucceed(); } }

### `setGroup`

```java
public int setGroup(int group) throws OException
```

Allows the script writer to set the TRANF_GROUP field in the TRANF_DATA structure. Prerequisites: TRANF_FUNC_DATA structure must be allocated. If the field value currently set in the tranf_data object is not a part of the TRANF_GROUP that is about to be set, then the field value will be cleared, otherwise the field value will remain unchanged. This is done to maintain consistency within the tranf_data object. GUI equivalent: Trading Manager, any window that supports TRANF, such as Trade Blotter, all toolset input windows, etc. The TRANF_GROUP value that will be set in the tranf_data object. the data object that will have its group updated for. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- group - The TRANF_GROUP value that will be set in the tranf_data object.

**Throws**
- OException

**AvsFunction:** TRANF_FuncDataSetGroup

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TranFieldData tranFData; Transaction tran; int retval; tranFData = TranFieldData.tranfFuncDataNew (); tran = Transaction.retrieve (12345); tranFData.setTran(tran); retval = tranFData.setGroup(TRANF_GROUP.TRANF_GROUP_PARM.toInt()); if (retval == 1){ OConsole.oprint ("Added a deal side successfully.\n"); } else { OConsole.oprint ("Could not add a deal side.\n"); } tranFData.unsetGroup(); tranFData.destroy(); tran.destroy(); } }

### `setField`

```java
public int setField(int field) throws OException
```

Sets the value of the tranf_field qualifier of the given tranf function data pointer. The tranf field enumeration to be assigned to the tranf_field qualifier. See tranf_field_enumerations for valid choices. The tranf function data pointer for which the tranf_field qualifier value is to be set. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- field - The tranf field enumeration to be assigned to the tranf_field qualifier. See tranf_field_enumerations for valid choices.

**Throws**
- OException

**AvsFunction:** TRANF_FuncDataSetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TranFieldData td; Table tblDetailTable = Util.NULL_TABLE; td = TranFieldData.tranfFuncDataNew(); td.init(Util.NULL_TRAN, -1, -1, 0, 0, ""); td.unsetField(); td.setField(TRANF_FIELD.TRANF_DAILY_VOLUME.toInt()); td.unsetLevel(TRANF_LEVEL.TRANF_LEVEL_SIDE.toInt()); td.setLevel(TRANF_LEVEL.TRANF_LEVEL_SIDE.toInt(), 0); td.init(Util.NULL_TRAN,TRANF_FIELD.TRANF_BUY_SELL.toInt(), 0, 0, 0, ""); tblDetailTable.setColFormatAsTranf("buy_sell", td, "tran", "", "", ""); td.init(Util.NULL_TRAN, TRANF_FIELD.TRANF_INS_TYPE.toInt(), 0, 0, 0, ""); tblDetailTable.setColFormatAsTranf("instrument", td, "tran", "", "", ""); } }

### `setLevel`

```java
public int setLevel(int level, int val) throws OException
```

Sets the value of the specified level qualifier (side,seq_num_2, or seq_num_3) of the given tranf function data pointer. The tranf function data pointer for which a level qualifier value is to be set. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- level - The tranf level qualifier (1=side, 2=seq_num_2, 3=seq_num_3)for which the value is to be set.
- val - The value to be assigned to the specified level qualifier.

**Throws**
- OException

**AvsFunction:** TRANF_FuncDataSetLevel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TranFieldData td; Table tblDetailTable = Util.NULL_TABLE; td = TranFieldData.tranfFuncDataNew(); td.init(Util.NULL_TRAN,-1,-1,0,0,""); td.unsetField(); td.setField(TRANF_FIELD.TRANF_DAILY_VOLUME.toInt()); td.unsetLevel(TRANF_LEVEL.TRANF_LEVEL_SIDE.toInt()); td.setLevel(TRANF_LEVEL.TRANF_LEVEL_SIDE.toInt(), 0); td.init(Util.NULL_TRAN,TRANF_FIELD.TRANF_BUY_SELL.toInt(),0,0,0,""); tblDetailTable .setColFormatAsTranf("buy_sell", td, "tran", "", "", ""); td.init(Util.NULL_TRAN, TRANF_FIELD.TRANF_INS_TYPE.toInt(), 0, 0, 0, ""); tblDetailTable.setColFormatAsTranf("instrument", td, "tran", "", "", ""); } }

### `setName`

```java
public int setName(java.lang.String name) throws OException
```

Sets the value of the name qualifier of the given Tranf function data pointer. The name qualifier specifies a tran info field. The tranf function data pointer for which the name qualifier value is to be set. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- name - The tran info field name to be assigned to the name qualifier.

**Throws**
- OException

**AvsFunction:** TRANF_FuncDataSetName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table tranf_table; TranFieldData tranf_func_data, tranf_func_data2; Transaction tran; tranf_func_data = TranFieldData.tranfFuncDataNew(); tran = Transaction.retrieve(23830); if (Transaction.isNull(tran) == 1){ Util.exitSucceed(); } retval = tranf_func_data.setTran(tran); tranf_table = Transaction.tableTranfNew("Script Panel Test"); tranf_table.addCol("internal_bunit", COL_TYPE_ENUM.COL_STRING); tranf_table.addCol("internal_lentity", COL_TYPE_ENUM.COL_STRING); tranf_table.addCol("internal_portfolio", COL_TYPE_ENUM.COL_STRING); tranf_table.addCol("tran", COL_TYPE_ENUM.COL_TRAN); tranf_table.addRow(); tranf_table.setTran(4, 1, tran); tranf_func_data.init(tran, TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt(), 0, -1, -1, "", -1, -1); tranf_table.setColFormatAsTranf("internal_bunit", tranf_func_data, "tran", "", "", ""); tranf_func_data.init(tran, TRANF_FIELD.TRANF_INTERNAL_LENTITY.toInt(), 0, 0, 0, ""); tranf_table.setColFormatAsTranf("internal_lentity", tranf_func_data, "tran", "", "", ""); tranf_func_data.init(tran, TRANF_FIELD.TRANF_INTERNAL_PORTFOLIO.toInt(), 0, 0, 0, ""); tranf_table.setColFormatAsTranf("internal_portfolio", tranf_func_data, "tran", "", "", ""); Transaction.tableTranfSubscribe(tranf_table); // Comment/Uncomment the following line //tran.setField(TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt(), 0, "", "CORP TREASURY"); tranf_table.colHide("tran"); if (Transaction.tableTranfTableIsValid(tranf_table) == 1){ for (int i = 1; i <= 3; i++){ if (tranf_table.getColFormat(i) == COL_FORMAT_TYPE_ENUM.FMT_TRANF.toInt()){ Transaction.tableTranfInvalCell(tranf_table, i, 1); } } tranf_table.viewTable(); } Transaction.tableTranfUnsubscribe(tranf_table); //Copy pointer and add tran info field tranf_func_data2 = TranFieldData.tranfFuncDataNew(); tranf_func_data.copy(tranf_func_data2); tranf_func_data2.setName("Effectiveness Status"); tranf_table.setColFormatAsTranf("internal_bunit", tranf_func_data2, "tran", "", "", ""); tranf_table.setColFormatAsTranf("internal_lentity", tranf_func_data2, "tran", "", "", ""); tranf_table.setColFormatAsTranf("internal_portfolio", tranf_func_data2, "tran", "", "", ""); tranf_table.setColFormatAsTranf("Effectiveness Status", tranf_func_data2, "tran", "", "", ""); Transaction.tableTranfSubscribe(tranf_table); tranf_table.viewTable(); tranf_func_data2.unsetName(); Transaction.tableTranfUnsubscribe(tranf_table); tranf_func_data2.destroy(); tranf_func_data.destroy(); Transaction.tableTranfDestroy(tranf_table); Util.exitSucceed(); } }

### `unsetTran`

```java
public int unsetTran() throws OException
```

Unsets the value of the tran qualifier of the given Tranf function data pointer leaving it unspecified. The tranf function data pointer for which the Tran qualifier value is to be unset. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** TRANF_FuncDataUnsetTran

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TranFieldData tfd, tfdCopy; Transaction tran = Util.NULL_TRAN; int level = 0, field = 0, val = 0, side = 0, seq_2 = 0, seq_3 = 0; String name = ""; tfd = TranFieldData.tranfFuncDataNew(); tfd.init(tran, field, side, seq_2, seq_3, name); tfdCopy = TranFieldData.tranfFuncDataNew(); tfd.copy(tfdCopy); tfdCopy.destroy(); tfd.setTran(tran); tfd.setField(field); tfd.setLevel(level, val); tfd.setName(name); tfd.unsetTran(); tfd.unsetField(); tfd.unsetLevel(level); tfd.unsetName(); } }

### `unsetGroup`

```java
public int unsetGroup() throws OException
```

Allows the script writer to clear the TRANF_GROUP field in the TRANF_DATA structure. Prerequisites: TRANF_FUNC_DATA structure must be allocated. GUI equivalent: Trading Manager, any window that supports TRANF, such as Trade Blotter, all toolset input windows, etc. The tranf_data object that will have its TRANF_GROUP field cleared. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** TRANF_FuncDataUnsetGroup

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TranFieldData tranFData; Transaction tran; int retval; tranFData = TranFieldData.tranfFuncDataNew (); tran = Transaction.retrieve (12345); tranFData.setTran(tran); retval = tranFData.setGroup(TRANF_GROUP.TRANF_GROUP_PARM.toInt()); if (retval == 1){ OConsole.oprint ("Added a deal side successfully.\n"); } else { OConsole.oprint ("Could not add a deal side.\n"); } tranFData.unsetGroup(); tranFData.destroy(); tran.destroy(); } }

### `unsetField`

```java
public int unsetField() throws OException
```

Unsets the value of the tranf_field qualifier of the given tranf function data pointer leaving it unspecified. The tranf function data pointer for which the tranf_field qualifier value is to be unset. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** TRANF_FuncDataUnsetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TranFieldData td; td = TranFieldData.tranfFuncDataNew(); td.init(Util.NULL_TRAN,-1,-1,0,0,""); td.unsetField(); td.setField(TRANF_FIELD.TRANF_DAILY_VOLUME.toInt()); td.unsetLevel(TRANF_LEVEL.TRANF_LEVEL_SIDE.toInt()); td.setLevel(TRANF_LEVEL.TRANF_LEVEL_SIDE.toInt(),0); } }

### `unsetLevel`

```java
public int unsetLevel(int level) throws OException
```

Unsets the value of the specified level qualifier (side,seq_num_2, or seq_num_3) of the given tranf function data pointer leaving it unspecified. The tranf function data pointer for which a level qualifier value is to be unset. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- level - The tranf level qualifier (1=side, 2=seq_num_2, 3=seq_num_3)for which the value is to be unset.

**Throws**
- OException

**AvsFunction:** TRANF_FuncDataUnsetLevel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TranFieldData td; td = TranFieldData.tranfFuncDataNew(); td.init(Util.NULL_TRAN,-1,-1,0,0,""); td.unsetField(); td.setField(TRANF_FIELD.TRANF_DAILY_VOLUME.toInt()); td.unsetLevel(TRANF_LEVEL.TRANF_LEVEL_SIDE.toInt()); td.setLevel(TRANF_LEVEL.TRANF_LEVEL_SIDE.toInt(),0); } }

### `unsetName`

```java
public int unsetName() throws OException
```

Unsets the value of the name qualifier of the given Tranf function data pointer leaving it unspecified. The name qualifier specifies a tran info field. The tranf function data pointer for which the name qualifier value is to be unset. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** TRANF_FuncDataUnsetName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table tranf_table; TranFieldData tranf_func_data, tranf_func_data2; Transaction tran; tranf_func_data = TranFieldData.tranfFuncDataNew(); tran = Transaction.retrieve(23830); if (Transaction.isNull(tran) == 1){ Util.exitSucceed(); } retval = tranf_func_data.setTran(tran); tranf_table = Transaction.tableTranfNew("Script Panel Test"); tranf_table.addCol("internal_bunit", COL_TYPE_ENUM.COL_STRING); tranf_table.addCol("internal_lentity", COL_TYPE_ENUM.COL_STRING); tranf_table.addCol("internal_portfolio", COL_TYPE_ENUM.COL_STRING); tranf_table.addCol("tran", COL_TYPE_ENUM.COL_TRAN); tranf_table.addRow(); tranf_table.setTran(4, 1, tran); tranf_func_data.init(tran, TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt(), 0, -1, -1, "", -1, -1); tranf_table.setColFormatAsTranf("internal_bunit", tranf_func_data, "tran", "", "", ""); tranf_func_data.init(tran, TRANF_FIELD.TRANF_INTERNAL_LENTITY.toInt(), 0, 0, 0, ""); tranf_table.setColFormatAsTranf("internal_lentity", tranf_func_data, "tran", "", "", ""); tranf_func_data.init(tran, TRANF_FIELD.TRANF_INTERNAL_PORTFOLIO.toInt(), 0, 0, 0, ""); tranf_table.setColFormatAsTranf("internal_portfolio", tranf_func_data, "tran", "", "", ""); Transaction.tableTranfSubscribe(tranf_table); // Comment/Uncomment the following line //tran.setField(TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt(), 0, "", "CORP TREASURY"); tranf_table.colHide("tran"); if (Transaction.tableTranfTableIsValid(tranf_table) == 1){ for (int i = 1; i <= 3; i++){ if (tranf_table.getColFormat(i) == COL_FORMAT_TYPE_ENUM.FMT_TRANF.toInt()){ Transaction.tableTranfInvalCell(tranf_table, i, 1); } } tranf_table.viewTable(); } Transaction.tableTranfUnsubscribe(tranf_table); //Copy pointer and add tran info field tranf_func_data2 = TranFieldData.tranfFuncDataNew(); tranf_func_data.copy(tranf_func_data2); tranf_func_data2.setName("Effectiveness Status"); tranf_table.setColFormatAsTranf("internal_bunit", tranf_func_data2, "tran", "", "", ""); tranf_table.setColFormatAsTranf("internal_lentity", tranf_func_data2, "tran", "", "", ""); tranf_table.setColFormatAsTranf("internal_portfolio", tranf_func_data2, "tran", "", "", ""); tranf_table.setColFormatAsTranf("Effectiveness Status", tranf_func_data2, "tran", "", "", ""); Transaction.tableTranfSubscribe(tranf_table); tranf_table.viewTable(); tranf_func_data2.unsetName(); Transaction.tableTranfUnsubscribe(tranf_table); tranf_func_data2.destroy(); tranf_func_data.destroy(); Transaction.tableTranfDestroy(tranf_table); Util.exitSucceed(); } }

### `init`

```java
public void init( Nomination nom, int field, int side, int seq_2, int seq_3, java.lang.String name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- nom -
- field -
- side -
- seq_2 -
- seq_3 -
- name -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_FuncDataInit

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table tblDetailTable = Util.NULL_TABLE, tblInitTran = Util.NULL_TABLE; TranFieldData td; td = TranFieldData.tranfFuncDataNew(); nom = Nomination.create(); td.init(nom, TRANF_FIELD.TRANF_OPTION_TYPE.toInt(), 0, 0, 0, ""); tblDetailTable.setColFormatAsTranf("option_type", td, "tran", "", "", ""); tblInitTran.setTran("tran", 1, Util.NULL_TRAN); tblInitTran.setString("String", 1, ""); tblInitTran.destroy(); td.destroy(); } }

### `init`

```java
public void init( Nomination nom, int field, int side, int seq_2, int seq_3, java.lang.String name, int seq_4) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- nom -
- field -
- side -
- seq_2 -
- seq_3 -
- name -
- seq_4 -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_FuncDataInit

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table tblDetailTable = Util.NULL_TABLE, tblInitTran = Util.NULL_TABLE; TranFieldData td; td = TranFieldData.tranfFuncDataNew(); nom = Nomination.create(); td.init(nom, TRANF_FIELD.TRANF_OPTION_TYPE.toInt(), 0, 0, 0, "", 0); tblDetailTable.setColFormatAsTranf("option_type", td, "tran", "", "", ""); tblInitTran.setTran("tran", 1, Util.NULL_TRAN); tblInitTran.setString("String", 1, ""); tblInitTran.destroy(); td.destroy(); } }

### `init`

```java
public void init( Nomination nom, int field, int side, int seq_2, int seq_3, java.lang.String name, int seq_4, int seq_5) throws OException
```

Sets the value of every qualifier (tran, tranf_field,side, seq_num_2, seq_num_3, and name) on the given tranf function data pointer. This prepares the tranf function data pointer for data subscription. When all of the qualifier values are set, the tranf function data pointer is ready to subscribe to the tranf value that is specified. Starting in in V60, this function accepts Transaction or Nomination values. The transaction pointer to be assigned to the tran qualifier. Starting in V60, either a transaction or nomination pointer can be used here. The tranf function data pointer for which qualifier values are to be set. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- nom -
- field - The tranf field enumeration to be assigned to the tranf_field qualifier. See tranf_field_enumerations for valid choices.
- side - The value to be assigned to the side qualifier. For tran leveltranf fields, the value assigned to this qualifier is ignored.
- seq_2 - The value to be assigned to the seq_num_2 qualifier. For Tran and side level tranf fields, the value assigned to this qualifier is ignored.
- seq_3 - The value to be assigned to the seq_num_3 qualifier. For Tran, side, and seq_num_2 level tranf fields, the value assigned to this qualifiers ignored.
- name - The tran info field name to be assigned to the name qualifier. For all tranf fields except TRANF_FIELD.TRANF_TRAN_INFO and TRANF_FIELD.TRANF_INS_INFO, the value assigned to this qualifier is ignored.
- seq_4 -
- seq_5 -

**Throws**
- OException

**AvsFunction:** SCRIPT_NOMF_FuncDataInit

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table tblDetailTable = Util.NULL_TABLE, tblInitTran = Util.NULL_TABLE; TranFieldData td; td = TranFieldData.tranfFuncDataNew(); nom = Nomination.create(); td.init(nom, TRANF_FIELD.TRANF_OPTION_TYPE.toInt(), 0, 0, 0, "", 0, 0); tblDetailTable.setColFormatAsTranf("option_type", td, "tran", "", "", ""); tblInitTran.setTran("tran", 1, Util.NULL_TRAN); tblInitTran.setString("String", 1, ""); tblInitTran.destroy(); td.destroy(); } }

### `setNom`

```java
public int setNom( Nomination nom) throws OException
```

No description documented.

**Parameters**
- nom -

**Throws**
- OException

**AvsFunction:** SCRIPT_TRANF_FuncDataSetNom

### `setTran`

```java
public int setTran( Nomination nom) throws OException
```

No description documented.

**Throws**
- OException

### `setParcel`

```java
public int setParcel( Parcel parcel) throws OException
```

Assigns the given parcel pointer to the given tranf function data pointer. MINIMUM_SYSTEM_VERSION: V22

**Parameters**
- parcel - The parcel pointer to be assigned to the tranf function data pointer.

**Throws**
- OException

**AvsFunction:** SCRIPT_TRANF_FuncDataSetParcel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.TranFieldData; import com.olf.openjvs.enums.*; import com.olf.openjvs.enums.TRANF_LEVEL; import com.olf.openjvs.enums.PARCELF_FIELD; import com.olf.openjvs.scenario_test_bridge.ScenarioTestXF; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TranFieldData tfd = null; int tranNum = 452211; int parcelId = 1313006; Table tableOfParcels = null; Transaction tran = null; try { tran = Transaction.retrieve(tranNum); tableOfParcels = Parcel.getParcelsFromTran(tran); int numRows = tableOfParcels.getNumRows(); for(int row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, 2, row); tfd = TranFieldData.tranfFuncDataNew(); tfd.setParcel(parcel); tfd.setLevel(TRANF_LEVEL.TRANF_LEVEL_SIDE.toInt(), 0); tfd.setField(PARCELF_FIELD.PARCELF_INT_STRATEGY.toInt()); String strategy = ScenarioTestXF.getStringValueOrNA(tfd); OConsole.oprint(String.format("The parcels internal trading strategy is %s%n", strategy)); if (tfd != null){ tfd.destroy(); } } } finally { if (tfd != null){ tfd.destroy(); } tableOfParcels.destroy(); if (tran != null) { tran.destroy(); } } } }

### `UnsetNom`

```java
public int UnsetNom() throws OException
```

Unsets Tranf Function Data TRANF_FUNC_DATA_ITEM_RECORD field. Used when it is a nomination Record. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataUnsetNominationRecord

**Example:** Toolkit function. No example available.

### `UnsetETag`

```java
public int UnsetETag() throws OException
```

Unsets Tranf Data TRANF_FUNC_DATA_ITEM_RECORD field. It is a ETAG record. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin

**AvsFunction:** NTK_TRANF_FuncDataUnsetETagRecord

**Example:** Toolkit function. No example available.

### `UnSetTranData`

```java
public int UnSetTranData() throws OException
```

Unsets Tranf Function Data TRANF_FUNC_DATA_ITEM_XF_DATA field. Used when it is a Transaction Data. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataUnsetTransactionData

**Example:** Toolkit function. No example available.

### `UnSetNomData`

```java
public int UnSetNomData() throws OException
```

Unsets Tranf Function Data TRANF_FUNC_DATA_ITEM_XF_DATA field, which is a nomination data. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw when called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataUnsetNominationData

**Example:** Toolkit function. No example available.

### `UnSetETagData`

```java
public int UnSetETagData() throws OException
```

Unsets Tranf Function Data TRANF_FUNC_DATA_ITEM_XF_DATA field. The field is a ETAG Data. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataUnsetETagData

**Example:** Toolkit function. No example available.

### `UnsetDspFunc`

```java
public int UnsetDspFunc() throws OException
```

Unsets Tranf Function Data TRANF_FUNC_DATA_ITEM_DSP_FUNC field. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataUnsetDspFunc

**Example:** Toolkit function. No example available.

### `UnsetDspFuncData`

```java
public int UnsetDspFuncData() throws OException
```

Unsets Tranf Function Data TRANF_FUNC_DATA_ITEM_DSP_FUNC_DATA field. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataUnsetDspFuncData

**Example:** Toolkit function. No example available.

### `UnsetVldFunc`

```java
public int UnsetVldFunc() throws OException
```

Unsets Tranf Function Data TRANF_FUNC_DATA_ITEM_VLD_FUNC field which is the validation callback function. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataUnsetVldFunc

**Example:** Toolkit function. No example available.

### `UnsetVldFuncData`

```java
public int UnsetVldFuncData() throws OException
```

Unsets Tranf Function Data TRANF_FUNC_DATA_ITEM_VLD_FUNC_DATA field which is data table passed to the validation callback function. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataUnsetVldFuncData

**Example:** Toolkit function. No example available.

### `UnsetAlertFunc`

```java
public int UnsetAlertFunc() throws OException
```

Unsets Tranf Function Data TRANF_FUNC_DATA_ITEM_ALERT_FUNC alert callback function. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataUnsetAlertFunc

**Example:** Toolkit function. No example available.

### `UnsetAlertFuncData`

```java
public int UnsetAlertFuncData() throws OException
```

Unsets Tranf Function Data TRANF_FUNC_DATA_ITEM_ALERT_FUNC_DATA field. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataUnsetAlertFuncData

**Example:** Toolkit function. No example available.

### `UnsetComponent`

```java
public int UnsetComponent() throws OException
```

Unsets Tranf Function Data TRANF_FUNC_DATA_ITEM_COMPONENT field. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin

**AvsFunction:** NTK_TRANF_FuncDataUnsetComponent

**Example:** Toolkit function. No example available.

### `UnsetSN1Name`

```java
public int UnsetSN1Name() throws OException
```

Unsets Tranf Function Data TRANF_FUNC_DATA_ITEM_SN1_NAME field. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataUnsetSN1Name

**Example:** Toolkit function. No example available.

### `UnsetSN2Name`

```java
public int UnsetSN2Name() throws OException
```

Unsets Tranf Function Data TRANF_FUNC_DATA_ITEM_SN2_NAME field. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataUnsetSN2Name

**Example:** Toolkit function. No example available.

### `UnsetSN3Name`

```java
public int UnsetSN3Name() throws OException
```

Unsets Tranf Function Data TRANF_FUNC_DATA_ITEM_SN3_NAME field. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataUnsetSN3Name

**Example:** Toolkit function. No example available.

### `UnsetSN4Name`

```java
public int UnsetSN4Name() throws OException
```

Unsets Tranf Function Data TRANF_FUNC_DATA_ITEM_SN4_NAME field. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataUnsetSN4Name

**Example:** Toolkit function. No example available.

### `UnsetSN5Name`

```java
public int UnsetSN5Name() throws OException
```

Unsets Tranf Function Data TRANF_FUNC_DATA_ITEM_SN5_NAME field. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataUnsetSN5Name

**Example:** Toolkit function. No example available.

### `UnsetDatesNotMenus`

```java
public int UnsetDatesNotMenus() throws OException
```

Unsets Tranf Function Data TRANF_FUNC_DATA_ITEM_DATES_NOT_MENUS field. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataUnsetDatesNotMenus

**Example:** Toolkit function. No example available.

### `UnsetFgColorId`

```java
public int UnsetFgColorId() throws OException
```

Unsets Tranf Function Data TRANF_FUNC_DATA_ITEM_FG_COLOR_ID field. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataUnsetFgColorId

**Example:** Toolkit function. No example available.

### `UnsetBgColorId`

```java
public int UnsetBgColorId() throws OException
```

Unsets Tranf Function Data background color id TRANF_FUNC_DATA_ITEM_BG_COLOR_ID field. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataUnsetBgColorId

**Example:** Toolkit function. No example available.

### `UnsetJustify`

```java
public int UnsetJustify() throws OException
```

Unsets Tranf Function Data TRANF_FUNC_DATA_ITEM_JUSTIFY field. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataUnsetJustify

**Example:** Toolkit function. No example available.

### `SetTranData`

```java
public int SetTranData( Table xf_func_data) throws OException
```

Set the TRANF_FUNC_DATA_ITEM_XF_DATA data item of the Tranf Function Data MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- xf_func_data - table pointer that contains data of TRANF_FUNC_DATA_ITEM_XF_DATA

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataSetTransactionData

**Example:** Toolkit function. No example available.

### `SetNomData`

```java
public int SetNomData( Table xf_func_data) throws OException
```

Sets Tranf Function Data Nomination data. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- xf_func_data - nomination data table to assign to the Tranf Function Data

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataSetNominationData

**Example:** Toolkit function. No example available.

### `SetETagData`

```java
public int SetETagData( Table xf_func_data) throws OException
```

Sets Tranf Function Data ETAG data. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- xf_func_data - ETAG data

**Throws**
- OException - An exceptio will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataSetETagData

**Example:** Toolkit function. No example available.

### `SetDspFunc`

```java
public int SetDspFunc( ITranfDspFuncCallback dsp_func) throws OException
```

Sets Tranf Function Data display callback function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dsp_func - display callback function

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataSetDspFunc

**Example:** Toolkit function. No example available.

### `SetDspFuncData`

```java
public int SetDspFuncData( Table dsp_func_data) throws OException
```

Sets the data table to the Tranf Function Data display callback function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dsp_func_data - data table passed to the display callback function

**Throws**
- OException - This function will throw an exception if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataSetDspFuncData

**Example:** Toolkit function. No example available.

### `SetDspCallback`

```java
public int SetDspCallback( ITranfDspFuncCallback dsp_func, Table dsp_func_data) throws OException
```

Sets Tranf Function Data display callback function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dsp_func - the display callback function
- dsp_func_data - data passed to the callback function

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataSetDspCallback

**Example:** Toolkit function. No example available.

### `SetVldFunc`

```java
public int SetVldFunc( ITranfVldFuncCallback vld_func) throws OException
```

Sets Tranf Function Data TRANF_FUNC_DATA_ITEM_VLD_FUNC callback function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vld_func - validate callback function

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataSetVldFunc

**Example:** Toolkit function. No example available.

### `SetVldFuncData`

```java
public int SetVldFuncData( Table vld_func_data) throws OException
```

Sets Tranf Function Data TRANF_FUNC_DATA_ITEM_VLD_FUNC_DATA field. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vld_func_data - data table for validate callback

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataSetVldFuncData

**Example:** Toolkit function. No example available.

### `SetVldCallback`

```java
public int SetVldCallback( ITranfVldFuncCallback vld_func, Table vld_func_data) throws OException
```

Sets Tranf Function Data TRANF_FUNC_DATA_ITEM_VLD_FUNC callback. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vld_func - validate callback function
- vld_func_data - data table passed to the validate callback function

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataSetVldCallback

**Example:** Toolkit function. No example available.

### `SetAlertFunc`

```java
public int SetAlertFunc( ITranfAlertFuncCallback dsp_func) throws OException
```

Assign the alert callback function to the Tranf Function Data. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dsp_func - alert callback function

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataSetAlertFunc

**Example:** Toolkit function. No example available.

### `SetAlertFuncData`

```java
public int SetAlertFuncData( Table dsp_func_data) throws OException
```

Sets the alert function data to the Tranf Function Data TRANF_FUNC_DATA_ITEM_ALERT_FUNC_DATA field. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dsp_func_data - the data passed to the Tranf Function Data alert callback function

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataSetAlertFuncData

**Example:** Toolkit function. No example available.

### `SetAlertCallback`

```java
public int SetAlertCallback( ITranfAlertFuncCallback alert_func, Table alert_func_data) throws OException
```

Assign the alert callback function to the Tranf Function Data and pass the function data. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- alert_func - Tranf Alert callback Function pointer
- alert_func_data - data passed to the alert callback function.

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataSetAlertCallback

**Example:** Toolkit function. No example available.

### `SetSN1Name`

```java
public int SetSN1Name(java.lang.String name) throws OException
```

Sets Seq Num1 name value of the Tranf Function Data. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- name - the name of Seq Num1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataSetSN1Name

**Example:** Toolkit function. No example available.

### `SetSN2Name`

```java
public int SetSN2Name(java.lang.String name) throws OException
```

Sets the Seq Num2 name value of the Tranf Function Data. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- name - the name of Seq Num 2

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataSetSN2Name

**Example:** Toolkit function. No example available.

### `SetSN3Name`

```java
public int SetSN3Name(java.lang.String name) throws OException
```

Sets the Seq Num3 value of the Tranf Function Data. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- name - the name of the Seq Num 3

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataSetSN3Name

**Example:** Toolkit function. No example available.

### `SetSN4Name`

```java
public int SetSN4Name(java.lang.String name) throws OException
```

Sets the Seq Num4 name value of the Tranf Function Data. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- name - the name of Seq Num4

**Throws**
- OException - An exception will be throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataSetSN4Name

**Example:** Toolkit function. No example available.

### `SetSN5Name`

```java
public int SetSN5Name(java.lang.String name) throws OException
```

Sets the Seq Num5 name value of the Tranf Function Data. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- name - name of the Seq Num 5

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataSetSN5Name

**Example:** Toolkit function. No example available.

### `SetComponent`

```java
public int SetComponent(int component) throws OException
```

Sets Tranf Function Data TRANF_FUNC_DATA_ITEM_COMPONENT value. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- component - integer value of the component pointer

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataSetComponent

**Example:** Toolkit function. No example available.

### `SetDatesNotMenus`

```java
public int SetDatesNotMenus(int dateNotMenus) throws OException
```

Sets Tranf Function Data TRANF_FUNC_DATA_ITEM_DATES_NOT_MENUS field. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dateNotMenus -

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataSetDatesNotMenus

**Example:** Toolkit function. No example available.

### `SetInternal`

```java
public int SetInternal(int intern) throws OException
```

Sets Tranf Function Data TRANF_FUNC_DATA_ITEM_INTERNAL field. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- intern - the integer pointer of the internal data

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataSetInternal

**Example:** Toolkit function. No example available.

### `SetFgColorId`

```java
public int SetFgColorId(int color_id) throws OException
```

Sets Tranf Function Data Forground Color id. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- color_id - integer value of color id

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataSetFgColorId

**Example:** Toolkit function. No example available.

### `SetBgColorId`

```java
public int SetBgColorId(int color_id) throws OException
```

Sets the background colorid of the Tranf Function Data. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- color_id - integer value of the color

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataSetBgColorId

**Example:** Toolkit function. No example available.

### `SetJustify`

```java
public int SetJustify(int justify) throws OException
```

Sets Tranf Function Data TRANF_FUNC_DATA_ITEM_JUSTIFY field. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- justify - the integer pointer of the TRANF_FUNC_DATA_ITEM_JUSTIFY data item.

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataSetJustify

**Example:** Toolkit function. No example available.

### `GetTran`

```java
public Transaction GetTran() throws OException
```

Gets the transaction from the Tran qualifier of the given tranf function data. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataGetTransactionRecord

**Example:** Toolkit function. No example available.

### `GetETag`

```java
public ETag GetETag() throws OException
```

Gets ETAG of the Tran qualifier of the given tranf function data MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataGetETagRecord

**Example:** Toolkit function. No example available.

### `GetNom`

```java
public Nomination GetNom() throws OException
```

Retrieve the Nomination Record of the specified the Tranf Function Data. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataGetNominationRecord

**Example:** Toolkit function. No example available.

### `GetTranData`

```java
public Table GetTranData() throws OException
```

Retrieves the Transaction Data from the Tranf Function Data. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataGetTransactionData

**Example:** Toolkit function. No example available.

### `GetNomData`

```java
public Table GetNomData() throws OException
```

Retrieves the Nomination data from the Tranf Function Data. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataGetNominationData

**Example:** Toolkit function. No example available.

### `GetETagData`

```java
public Table GetETagData() throws OException
```

Gets the ETAG from the Tran qualifier of the given tranf function data pointer MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataGetETagData

**Example:** Toolkit function. No example available.

### `GetSN1Name`

```java
public java.lang.String GetSN1Name() throws OException
```

Gets the value of the Seq Num 1 name qualifier of the given Tranf function data pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataGetSN1Name

**Example:** Toolkit function. No example available.

### `GetSN2Name`

```java
public java.lang.String GetSN2Name() throws OException
```

Gets the value of the Seq Num 2 name qualifier of the given Tranf function data pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataGetSN2Name

**Example:** Toolkit function. No example available.

### `GetSN3Name`

```java
public java.lang.String GetSN3Name() throws OException
```

Get the value of Seq Num 3 name qualifier of the given Tranf function data pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataGetSN3Name

**Example:** Toolkit function. No example available.

### `GetSN4Name`

```java
public java.lang.String GetSN4Name() throws OException
```

Get value of the Seq Num 4 name qualifier of the given Tranf function data pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataGetSN4Name

**Example:** Toolkit function. No example available.

### `GetSN5Name`

```java
public java.lang.String GetSN5Name() throws OException
```

Gets the value of the Seq Num 5 name qualifier of the given Tranf function data pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataGetSN5Name

**Example:** Toolkit function. No example available.

### `GetName`

```java
public java.lang.String GetName() throws OException
```

Gets the value of the name qualifier of the given Tranf function data pointer. The name qualifier specifies a tran info field. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataGetName

**Example:** Toolkit function. No example available.

### `GetField`

```java
public int GetField() throws OException
```

Gets the value of the tranf_field qualifier of the given tranf function data pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataGetField

**Example:** Toolkit function. No example available.

### `GetLevel`

```java
public int GetLevel(int level) throws OException
```

Given the TRANF_FUNC_DATA_ITEM_LEVEL field of the Tranf Function Data, retrieves the address of the Tranf Function Data TRANF_FUNC_DATA_ITEM_LEVEL value. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- level -

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataGetLevel

**Example:** Toolkit function. No example available.

### `GetGroup`

```java
public int GetGroup() throws OException
```

Gets Tranf Function Data TRANF_FUNC_DATA_ITEM_GROUP pointer value. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataGetGroup

**Example:** Toolkit function. No example available.

### `GetInternal`

```java
public int GetInternal() throws OException
```

Gets Tranf Function Data TRANF_FUNC_DATA_ITEM_INTERNAL pointer value. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataGetInternal

**Example:** Toolkit function. No example available.

### `GetComponent`

```java
public int GetComponent() throws OException
```

Gets the Tranf Function Data TRANF_FUNC_DATA_ITEM_COMPONENT Pointer value. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataGetComponent

**Example:** Toolkit function. No example available.

### `GetDatesNotMenus`

```java
public int GetDatesNotMenus() throws OException
```

Gets the Tranf Function Data TRANF_FUNC_DATA_ITEM_DATES_NOT_MENUS Pointer value. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataGetDatesNotMenus

**Example:** Toolkit function. No example available.

### `GetFgColorId`

```java
public int GetFgColorId() throws OException
```

Gets the Tranf Function Data Foreground Color id. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataGetFgColorId

**Example:** Toolkit function. No example available.

### `GetBgColorId`

```java
public int GetBgColorId() throws OException
```

Gets Tranf Function Data Background Color id. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataGetBgColorId

**Example:** Toolkit function. No example available.

### `GetJustify`

```java
public int GetJustify() throws OException
```

Gets Tranf Function Data TRANF_FUNC_DATA_ITEM_JUSTIFY pointer value. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataGetJustify

**Example:** Toolkit function. No example available.

### `ValidateTranFieldData`

```java
public int ValidateTranFieldData() throws OException
```

Check whether the Tranf Function Data is valid. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataValidate

**Example:** Toolkit function. No example available.

### `IsStructFieldMenu`

```java
public int IsStructFieldMenu() throws OException
```

For the given tranf function data, this function gets whether its tranf field is a TF_MENU type. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_StructFieldIsMenu_DefaultUsage

**Example:** Toolkit function. No example available.

### `IsStructFieldMenu`

```java
public int IsStructFieldMenu(int usage_flag) throws OException
```

This function will execute the Tranf Function Data XF_StructFieldIsMenu callback function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- usage_flag - flag to treat dates as menus

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_StructFieldIsMenu

**Example:** Toolkit function. No example available.

### `IsStructFieldNotAppl`

```java
public int IsStructFieldNotAppl() throws OException
```

Checks whether the tranf field for the Tranf Function Data is applicable or not. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_StructFieldIsNotAppl

**Example:** Toolkit function. No example available.

### `IsStructFieldReadOnly`

```java
public int IsStructFieldReadOnly() throws OException
```

Checks whether the tranf field is readonly or not. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_StructFieldIsReadOnly

**Example:** Toolkit function. No example available.

### `StructDisplayString`

```java
public java.lang.String StructDisplayString(int label_size) throws OException
```

Retrieve the value of the tranf field of the given Tranf function data with the specified string length. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- label_size - length of the string value

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_StructDisplayString

**Example:** Toolkit function. No example available.

### `StructEndEdit`

```java
public int StructEndEdit(java.lang.String edit_string, int edit_string_size) throws OException
```

This function will execute the Tranf Function Data xf_StructEndEdit callback function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- edit_string - value of the Tranf Field after edit
- edit_string_size - string length of the Tranf Field

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_StructEndEdit

**Example:** Toolkit function. No example available.

### `StructSubscribe`

```java
public int StructSubscribe( INotifyUserMsgStringCallback callback, Table clientdata) throws OException
```

Subscribe to Tranf Function Data change message with a callback function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- callback - Function called upon receipt of the Tranf Function Data change message.
- clientdata - Client data on the message. This parameter can be used to pass information along with the message.

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_StructSubscribe

**Example:** Toolkit function. No example available.

### `StructValidationList`

```java
public Table StructValidationList() throws OException
```

Retrieves the list of the list of applicable values of the Tranf Function Data. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_StructValidationList

**Example:** Toolkit function. No example available.

### `GetFieldLabel`

```java
public java.lang.String GetFieldLabel(int label_size) throws OException
```

Retrieve the name of the tranf field of the given Tranf function data. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- label_size - length of the string value

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FieldLabel

**Example:** Toolkit function. No example available.

### `SetTranfField`

```java
public int SetTranfField(java.lang.String edit_str, int edit_str_size) throws OException
```

This function sets the value of the specified Tranf Function Data tranf field. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- edit_str - The value of the tranf field
- edit_str_size - string length of the value.

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_SetTranfField

**Example:** Toolkit function. No example available.

### `GetTranfField`

```java
public java.lang.String GetTranfField() throws OException
```

Gets the value of the tranf field of the tranf function data. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_GetTranfField

**Example:** Toolkit function. No example available.

### `setTranfField`

```java
public int setTranfField(java.lang.String edit_string) throws OException
```

Runs SetField on the input TranfFuncData. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- edit_string - The String Correlating to the new Value for the Input Field.

**Returns:** < 0 on Failure, else Success.

**Throws**
- OException

**AvsFunction:** SCRIPT_TRANF_SetTranfField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = -1, seqNum3 = -1; String infoName = "", value = "LIBOR.USD"; TRANF_FIELD tranfField = TRANF_FIELD.TRANF_PROJ_INDEX; TranFieldData tranfFuncData; Transaction tran; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // Initialize the TranfFieldData tranfFuncData = TranFieldData.tranfFuncDataNew(); tranfFuncData.init(tran, tranfField.toInt(), side, seqNum2, seqNum3, infoName); // Set the Field Value tranfFuncData.setTranfField(value); // Clean Up Memory tranfFuncData.destroy(); tran.destroy(); Util.exitSucceed(); } }

### `setTranfFieldNoTrigger`

```java
public int setTranfFieldNoTrigger(java.lang.String edit_string) throws OException
```

Runs SetField on the input TranfFuncData. This method also enables Trigger Suppression on the Input Field, then resets it to where it was when the method was called. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- edit_string - The String Correlating to the new Value for the Input Field.

**Returns:** <0 on Failure, else Success.

**Throws**
- OException

**AvsFunction:** SCRIPT_TRANF_SetTranfField_NoTrigger

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = -1, seqNum3 = -1; String infoName = "", value = "LIBOR.USD"; TRANF_FIELD tranfField = TRANF_FIELD.TRANF_PROJ_INDEX; TranFieldData tranfFuncData; Transaction tran; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // Initialize the TranfFieldData tranfFuncData = TranFieldData.tranfFuncDataNew(); tranfFuncData.init(tran, tranfField.toInt(), side, seqNum2, seqNum3, infoName); // Set the Field Value, and Do Not Trigger Other Fields tranfFuncData.setTranfFieldNoTrigger(value); // Clean Up Memory tranfFuncData.destroy(); tran.destroy(); Util.exitSucceed(); } }

### `isTriggerSuppressionSupported`

```java
public int isTriggerSuppressionSupported() throws OException
```

Determines if Trigger Suppression is Supported for the current Field. MINIMUM_SYSTEM_VERSION: V10

**Returns:** TRUE if Supported, else FALSE

**Throws**
- OException

**AvsFunction:** XF_TriggerSuppression_StructIsSupported

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = -1, seqNum3 = -1; String infoName = "", value = "LIBOR.USD"; TRANF_FIELD tranfField = TRANF_FIELD.TRANF_PROJ_INDEX; TranFieldData tranfFuncData; Transaction tran; boolean isEnabled; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // Initialize the TranfFieldData tranfFuncData = TranFieldData.tranfFuncDataNew(); tranfFuncData.init(tran, tranfField.toInt(), side, seqNum2, seqNum3, infoName); // Enable All Trigger Suppressions tranfFuncData.disableTriggeringAll(); // Determine if Trigger Suppression is Supported if ( tranfFuncData.isTriggerSuppressionSupported() != 0 ) { TablePtr fieldTable = tranfFuncData.getSuppressedFieldTable(); fieldTable.viewTable(); tranfFuncData.setSuppressedFieldTable(fieldTable); fieldTable.destroy(); } // Disable All Trigger Suppressions tranfFuncData.enableTriggeringAll(); // Determine if Trigger Suppression is Enabled isEnabled = tranfFuncData.isTriggeringDisabled() == 0; // Enable Trigger Suppression if ( !isEnabled ) tranfFuncData.disableTriggering(); // Set the Field Value tranfFuncData.setTranfField(value); // Disable Trigger Suppression if ( !isEnabled ) tranfFuncData.enableTriggering(); // Clean Up Memory tranfFuncData.destroy(); tran.destroy(); Util.exitSucceed(); } }

### `isTriggerSuppressionSupported`

```java
public int isTriggerSuppressionSupported( XF_TRIGGER_SUPPRESSION_TYPE trigger_suppression_type) throws OException
```

Determines if Trigger Suppression is Supported for the current Field. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- trigger_suppression_type - The Trigger Suppression Type.

**Returns:** TRUE if Supported, else FALSE

**Throws**
- OException

**AvsFunction:** XF_TriggerSuppression_StructIsSupported

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = -1, seqNum3 = -1; String infoName = "", value = "LIBOR.USD"; TRANF_FIELD tranfField = TRANF_FIELD.TRANF_PROJ_INDEX; XF_TRIGGER_SUPPRESSION_TYPE triggerSuppressionType = XF_TRIGGER_SUPPRESSION_TYPE.XF_TRIGGER_SUPPRESSIONT_TYPE_ANY; TranFieldData tranfFuncData; Transaction tran; boolean isEnabled; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // Initialize the TranfFieldData tranfFuncData = TranFieldData.tranfFuncDataNew(); tranfFuncData.init(tran, tranfField.toInt(), side, seqNum2, seqNum3, infoName); // Enable All Trigger Suppressions tranfFuncData.disableTriggeringAll(triggerSuppressionType); // Determine if Trigger Suppression is Supported if ( tranfFuncData.isTriggerSuppressionSupported(triggerSuppressionType) != 0 ) { TablePtr fieldTable = tranfFuncData.getSuppressedFieldTable(triggerSuppressionType); fieldTable.viewTable(); tranfFuncData.setSuppressedFieldTable(fieldTable, triggerSuppressionType); fieldTable.destroy(); } // Disable All Trigger Suppressions tranfFuncData.enableTriggeringAll(triggerSuppressionType); // Determine if Trigger Suppression is Enabled isEnabled = tranfFuncData.isTriggeringDisabled(triggerSuppressionType) == 0; // Enable Trigger Suppression if ( !isEnabled ) tranfFuncData.disableTriggering(triggerSuppressionType); // Set the Field Value tranfFuncData.setTranfField(value); // Disable Trigger Suppression if ( !isEnabled ) tranfFuncData.enableTriggering(triggerSuppressionType); // Clean Up Memory tranfFuncData.destroy(); tran.destroy(); Util.exitSucceed(); } }

### `disableTriggering`

```java
public int disableTriggering() throws OException
```

Disables All Supported Triggering on the Input Field. MINIMUM_SYSTEM_VERSION: V10

**Returns:** TRANF_FUNC_RETURN_SUCCEED on Success. TRANF_FUNC_RETURN_FAIL on Failure. TRANF_FUNC_RETURN_NOP when no action occurred.

**Throws**
- OException

**AvsFunction:** XF_TriggerSuppression_StructDisableTriggering

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = -1, seqNum3 = -1; String infoName = "", value = "LIBOR.USD"; TRANF_FIELD tranfField = TRANF_FIELD.TRANF_PROJ_INDEX; TranFieldData tranfFuncData; Transaction tran; boolean isEnabled; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // Initialize the TranfFieldData tranfFuncData = TranFieldData.tranfFuncDataNew(); tranfFuncData.init(tran, tranfField.toInt(), side, seqNum2, seqNum3, infoName); // Enable All Trigger Suppressions tranfFuncData.disableTriggeringAll(); // Determine if Trigger Suppression is Supported if ( tranfFuncData.isTriggerSuppressionSupported() != 0 ) { TablePtr fieldTable = tranfFuncData.getSuppressedFieldTable(); fieldTable.viewTable(); tranfFuncData.setSuppressedFieldTable(fieldTable); fieldTable.destroy(); } // Disable All Trigger Suppressions tranfFuncData.enableTriggeringAll(); // Determine if Trigger Suppression is Enabled isEnabled = tranfFuncData.isTriggeringDisabled() == 0; // Enable Trigger Suppression if ( !isEnabled ) tranfFuncData.disableTriggering(); // Set the Field Value tranfFuncData.setTranfField(value); // Disable Trigger Suppression if ( !isEnabled ) tranfFuncData.enableTriggering(); // Clean Up Memory tranfFuncData.destroy(); tran.destroy(); Util.exitSucceed(); } }

### `disableTriggering`

```java
public int disableTriggering( XF_TRIGGER_SUPPRESSION_TYPE trigger_suppression_type) throws OException
```

Disables All Supported Triggering on the Input Field. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- trigger_suppression_type - The Trigger Suppression Type.

**Returns:** TRANF_FUNC_RETURN_SUCCEED on Success. TRANF_FUNC_RETURN_FAIL on Failure. TRANF_FUNC_RETURN_NOP when no action occurred.

**Throws**
- OException

**AvsFunction:** XF_TriggerSuppression_StructDisableTriggering

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = -1, seqNum3 = -1; String infoName = "", value = "LIBOR.USD"; TRANF_FIELD tranfField = TRANF_FIELD.TRANF_PROJ_INDEX; XF_TRIGGER_SUPPRESSION_TYPE triggerSuppressionType = XF_TRIGGER_SUPPRESSION_TYPE.XF_TRIGGER_SUPPRESSIONT_TYPE_ANY; TranFieldData tranfFuncData; Transaction tran; boolean isEnabled; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // Initialize the TranfFieldData tranfFuncData = TranFieldData.tranfFuncDataNew(); tranfFuncData.init(tran, tranfField.toInt(), side, seqNum2, seqNum3, infoName); // Enable All Trigger Suppressions tranfFuncData.disableTriggeringAll(triggerSuppressionType); // Determine if Trigger Suppression is Supported if ( tranfFuncData.isTriggerSuppressionSupported(triggerSuppressionType) != 0 ) { TablePtr fieldTable = tranfFuncData.getSuppressedFieldTable(triggerSuppressionType); fieldTable.viewTable(); tranfFuncData.setSuppressedFieldTable(fieldTable, triggerSuppressionType); fieldTable.destroy(); } // Disable All Trigger Suppressions tranfFuncData.enableTriggeringAll(triggerSuppressionType); // Determine if Trigger Suppression is Enabled isEnabled = tranfFuncData.isTriggeringDisabled(triggerSuppressionType) == 0; // Enable Trigger Suppression if ( !isEnabled ) tranfFuncData.disableTriggering(triggerSuppressionType); // Set the Field Value tranfFuncData.setTranfField(value); // Disable Trigger Suppression if ( !isEnabled ) tranfFuncData.enableTriggering(triggerSuppressionType); // Clean Up Memory tranfFuncData.destroy(); tran.destroy(); Util.exitSucceed(); } }

### `disableTriggeringAll`

```java
public int disableTriggeringAll() throws OException
```

No description documented.

**Throws**
- OException

### `disableTriggeringAll`

```java
public int disableTriggeringAll( XF_TRIGGER_SUPPRESSION_TYPE trigger_suppression_type) throws OException
```

No description documented.

**Throws**
- OException

### `enableTriggering`

```java
public int enableTriggering() throws OException
```

Enables Triggering for the Input Field. MINIMUM_SYSTEM_VERSION: V10

**Returns:** TRANF_FUNC_RETURN_SUCCEED on Success. TRANF_FUNC_RETURN_FAIL on Failure. TRANF_FUNC_RETURN_NOP when no action occurred.

**Throws**
- OException

**AvsFunction:** XF_TriggerSuppression_StructEnableTriggering

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = -1, seqNum3 = -1; String infoName = "", value = "LIBOR.USD"; TRANF_FIELD tranfField = TRANF_FIELD.TRANF_PROJ_INDEX; TranFieldData tranfFuncData; Transaction tran; boolean isEnabled; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // Initialize the TranfFieldData tranfFuncData = TranFieldData.tranfFuncDataNew(); tranfFuncData.init(tran, tranfField.toInt(), side, seqNum2, seqNum3, infoName); // Enable All Trigger Suppressions tranfFuncData.disableTriggeringAll(); // Determine if Trigger Suppression is Supported if ( tranfFuncData.isTriggerSuppressionSupported() != 0 ) { TablePtr fieldTable = tranfFuncData.getSuppressedFieldTable(); fieldTable.viewTable(); tranfFuncData.setSuppressedFieldTable(fieldTable); fieldTable.destroy(); } // Disable All Trigger Suppressions tranfFuncData.enableTriggeringAll(); // Determine if Trigger Suppression is Enabled isEnabled = tranfFuncData.isTriggeringDisabled() == 0; // Enable Trigger Suppression if ( !isEnabled ) tranfFuncData.disableTriggering(); // Set the Field Value tranfFuncData.setTranfField(value); // Disable Trigger Suppression if ( !isEnabled ) tranfFuncData.enableTriggering(); // Clean Up Memory tranfFuncData.destroy(); tran.destroy(); Util.exitSucceed(); } }

### `enableTriggering`

```java
public int enableTriggering( XF_TRIGGER_SUPPRESSION_TYPE trigger_suppression_type) throws OException
```

Enables Triggering for the Input Field. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- trigger_suppression_type - The Trigger Suppression Type.

**Returns:** TRANF_FUNC_RETURN_SUCCEED on Success. TRANF_FUNC_RETURN_FAIL on Failure. TRANF_FUNC_RETURN_NOP when no action occurred.

**Throws**
- OException

**AvsFunction:** XF_TriggerSuppression_StructEnableTriggering

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = -1, seqNum3 = -1; String infoName = "", value = "LIBOR.USD"; TRANF_FIELD tranfField = TRANF_FIELD.TRANF_PROJ_INDEX; XF_TRIGGER_SUPPRESSION_TYPE triggerSuppressionType = XF_TRIGGER_SUPPRESSION_TYPE.XF_TRIGGER_SUPPRESSIONT_TYPE_ANY; TranFieldData tranfFuncData; Transaction tran; boolean isEnabled; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // Initialize the TranfFieldData tranfFuncData = TranFieldData.tranfFuncDataNew(); tranfFuncData.init(tran, tranfField.toInt(), side, seqNum2, seqNum3, infoName); // Enable All Trigger Suppressions tranfFuncData.disableTriggeringAll(triggerSuppressionType); // Determine if Trigger Suppression is Supported if ( tranfFuncData.isTriggerSuppressionSupported(triggerSuppressionType) != 0 ) { TablePtr fieldTable = tranfFuncData.getSuppressedFieldTable(triggerSuppressionType); fieldTable.viewTable(); tranfFuncData.setSuppressedFieldTable(fieldTable, triggerSuppressionType); fieldTable.destroy(); } // Disable All Trigger Suppressions tranfFuncData.enableTriggeringAll(triggerSuppressionType); // Determine if Trigger Suppression is Enabled isEnabled = tranfFuncData.isTriggeringDisabled(triggerSuppressionType) == 0; // Enable Trigger Suppression if ( !isEnabled ) tranfFuncData.disableTriggering(triggerSuppressionType); // Set the Field Value tranfFuncData.setTranfField(value); // Disable Trigger Suppression if ( !isEnabled ) tranfFuncData.enableTriggering(triggerSuppressionType); // Clean Up Memory tranfFuncData.destroy(); tran.destroy(); Util.exitSucceed(); } }

### `enableTriggeringAll`

```java
public int enableTriggeringAll() throws OException
```

Enables All Supported Triggering for the Input Field. MINIMUM_SYSTEM_VERSION: V10

**Returns:** TRANF_FUNC_RETURN_SUCCEED on Success. TRANF_FUNC_RETURN_FAIL on Failure. TRANF_FUNC_RETURN_NOP when no action occurred.

**Throws**
- OException

**AvsFunction:** XF_TriggerSuppression_StructEnableTriggeringAll

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = -1, seqNum3 = -1; String infoName = "", value = "LIBOR.USD"; TRANF_FIELD tranfField = TRANF_FIELD.TRANF_PROJ_INDEX; TranFieldData tranfFuncData; Transaction tran; boolean isEnabled; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // Initialize the TranfFieldData tranfFuncData = TranFieldData.tranfFuncDataNew(); tranfFuncData.init(tran, tranfField.toInt(), side, seqNum2, seqNum3, infoName); // Enable All Trigger Suppressions tranfFuncData.disableTriggeringAll(); // Determine if Trigger Suppression is Supported if ( tranfFuncData.isTriggerSuppressionSupported() != 0 ) { TablePtr fieldTable = tranfFuncData.getSuppressedFieldTable(); fieldTable.viewTable(); tranfFuncData.setSuppressedFieldTable(fieldTable); fieldTable.destroy(); } // Disable All Trigger Suppressions tranfFuncData.enableTriggeringAll(); // Determine if Trigger Suppression is Enabled isEnabled = tranfFuncData.isTriggeringDisabled() == 0; // Enable Trigger Suppression if ( !isEnabled ) tranfFuncData.disableTriggering(); // Set the Field Value tranfFuncData.setTranfField(value); // Disable Trigger Suppression if ( !isEnabled ) tranfFuncData.enableTriggering(); // Clean Up Memory tranfFuncData.destroy(); tran.destroy(); Util.exitSucceed(); } }

### `enableTriggeringAll`

```java
public int enableTriggeringAll( XF_TRIGGER_SUPPRESSION_TYPE trigger_suppression_type) throws OException
```

Enables All Supported Triggering for the Input Field. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- trigger_suppression_type - The Trigger Suppression Type.

**Returns:** TRANF_FUNC_RETURN_SUCCEED on Success. TRANF_FUNC_RETURN_FAIL on Failure. TRANF_FUNC_RETURN_NOP when no action occurred.

**Throws**
- OException

**AvsFunction:** XF_TriggerSuppression_StructEnableTriggeringAll

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = -1, seqNum3 = -1; String infoName = "", value = "LIBOR.USD"; TRANF_FIELD tranfField = TRANF_FIELD.TRANF_PROJ_INDEX; XF_TRIGGER_SUPPRESSION_TYPE triggerSuppressionType = XF_TRIGGER_SUPPRESSION_TYPE.XF_TRIGGER_SUPPRESSIONT_TYPE_ANY; TranFieldData tranfFuncData; Transaction tran; boolean isEnabled; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // Initialize the TranfFieldData tranfFuncData = TranFieldData.tranfFuncDataNew(); tranfFuncData.init(tran, tranfField.toInt(), side, seqNum2, seqNum3, infoName); // Enable All Trigger Suppressions tranfFuncData.disableTriggeringAll(triggerSuppressionType); // Determine if Trigger Suppression is Supported if ( tranfFuncData.isTriggerSuppressionSupported(triggerSuppressionType) != 0 ) { TablePtr fieldTable = tranfFuncData.getSuppressedFieldTable(triggerSuppressionType); fieldTable.viewTable(); tranfFuncData.setSuppressedFieldTable(fieldTable, triggerSuppressionType); fieldTable.destroy(); } // Disable All Trigger Suppressions tranfFuncData.enableTriggeringAll(triggerSuppressionType); // Determine if Trigger Suppression is Enabled isEnabled = tranfFuncData.isTriggeringDisabled(triggerSuppressionType) == 0; // Enable Trigger Suppression if ( !isEnabled ) tranfFuncData.disableTriggering(triggerSuppressionType); // Set the Field Value tranfFuncData.setTranfField(value); // Disable Trigger Suppression if ( !isEnabled ) tranfFuncData.enableTriggering(triggerSuppressionType); // Clean Up Memory tranfFuncData.destroy(); tran.destroy(); Util.exitSucceed(); } }

### `getSuppressedFieldTable`

```java
public Table getSuppressedFieldTable() throws OException
```

Retrieves the list of Fields that have Suppressed Triggers. MINIMUM_SYSTEM_VERSION: V10

**Returns:** The Table of Fields that have Suppressed Triggers, else NULL.

**Throws**
- OException

**AvsFunction:** XF_TriggerSuppression_StructGetSuppressedFieldTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = -1, seqNum3 = -1; String infoName = "", value = "LIBOR.USD"; TRANF_FIELD tranfField = TRANF_FIELD.TRANF_PROJ_INDEX; TranFieldData tranfFuncData; Transaction tran; boolean isEnabled; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // Initialize the TranfFieldData tranfFuncData = TranFieldData.tranfFuncDataNew(); tranfFuncData.init(tran, tranfField.toInt(), side, seqNum2, seqNum3, infoName); // Enable All Trigger Suppressions tranfFuncData.disableTriggeringAll(); // Determine if Trigger Suppression is Supported if ( tranfFuncData.isTriggerSuppressionSupported() != 0 ) { TablePtr fieldTable = tranfFuncData.getSuppressedFieldTable(); fieldTable.viewTable(); tranfFuncData.setSuppressedFieldTable(fieldTable); fieldTable.destroy(); } // Disable All Trigger Suppressions tranfFuncData.enableTriggeringAll(); // Determine if Trigger Suppression is Enabled isEnabled = tranfFuncData.isTriggeringDisabled() == 0; // Enable Trigger Suppression if ( !isEnabled ) tranfFuncData.disableTriggering(); // Set the Field Value tranfFuncData.setTranfField(value); // Disable Trigger Suppression if ( !isEnabled ) tranfFuncData.enableTriggering(); // Clean Up Memory tranfFuncData.destroy(); tran.destroy(); Util.exitSucceed(); } }

### `getSuppressedFieldTable`

```java
public Table getSuppressedFieldTable( XF_TRIGGER_SUPPRESSION_TYPE trigger_suppression_type) throws OException
```

Retrieves the list of Fields that have Suppressed Triggers. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- trigger_suppression_type - The Trigger Suppression Type.

**Returns:** The Table of Fields that have Suppressed Triggers, else NULL.

**Throws**
- OException

**AvsFunction:** XF_TriggerSuppression_StructGetSuppressedFieldTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = -1, seqNum3 = -1; String infoName = "", value = "LIBOR.USD"; TRANF_FIELD tranfField = TRANF_FIELD.TRANF_PROJ_INDEX; XF_TRIGGER_SUPPRESSION_TYPE triggerSuppressionType = XF_TRIGGER_SUPPRESSION_TYPE.XF_TRIGGER_SUPPRESSIONT_TYPE_ANY; TranFieldData tranfFuncData; Transaction tran; boolean isEnabled; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // Initialize the TranfFieldData tranfFuncData = TranFieldData.tranfFuncDataNew(); tranfFuncData.init(tran, tranfField.toInt(), side, seqNum2, seqNum3, infoName); // Enable All Trigger Suppressions tranfFuncData.disableTriggeringAll(triggerSuppressionType); // Determine if Trigger Suppression is Supported if ( tranfFuncData.isTriggerSuppressionSupported(triggerSuppressionType) != 0 ) { TablePtr fieldTable = tranfFuncData.getSuppressedFieldTable(triggerSuppressionType); fieldTable.viewTable(); tranfFuncData.setSuppressedFieldTable(fieldTable, triggerSuppressionType); fieldTable.destroy(); } // Disable All Trigger Suppressions tranfFuncData.enableTriggeringAll(triggerSuppressionType); // Determine if Trigger Suppression is Enabled isEnabled = tranfFuncData.isTriggeringDisabled(triggerSuppressionType) == 0; // Enable Trigger Suppression if ( !isEnabled ) tranfFuncData.disableTriggering(triggerSuppressionType); // Set the Field Value tranfFuncData.setTranfField(value); // Disable Trigger Suppression if ( !isEnabled ) tranfFuncData.enableTriggering(triggerSuppressionType); // Clean Up Memory tranfFuncData.destroy(); tran.destroy(); Util.exitSucceed(); } }

### `setSuppressedFieldTable`

```java
public int setSuppressedFieldTable( Table table) throws OException
```

No description documented.

**Throws**
- OException

### `setSuppressedFieldTable`

```java
public int setSuppressedFieldTable( Table table, XF_TRIGGER_SUPPRESSION_TYPE trigger_suppression_type) throws OException
```

No description documented.

**Throws**
- OException

### `isTriggeringDisabled`

```java
public int isTriggeringDisabled() throws OException
```

Determines if the Current Field is Allowed to Trigger other Fields. MINIMUM_SYSTEM_VERSION: V10

**Returns:** TRUE if Triggering is Disabled, else FALSE.

**Throws**
- OException

**AvsFunction:** XF_TriggerSuppression_StructIsTriggeringDisabled

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = -1, seqNum3 = -1; String infoName = "", value = "LIBOR.USD"; TRANF_FIELD tranfField = TRANF_FIELD.TRANF_PROJ_INDEX; TranFieldData tranfFuncData; Transaction tran; boolean isEnabled; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // Initialize the TranfFieldData tranfFuncData = TranFieldData.tranfFuncDataNew(); tranfFuncData.init(tran, tranfField.toInt(), side, seqNum2, seqNum3, infoName); // Enable All Trigger Suppressions tranfFuncData.disableTriggeringAll(); // Determine if Trigger Suppression is Supported if ( tranfFuncData.isTriggerSuppressionSupported() != 0 ) { TablePtr fieldTable = tranfFuncData.getSuppressedFieldTable(); fieldTable.viewTable(); tranfFuncData.setSuppressedFieldTable(fieldTable); fieldTable.destroy(); } // Disable All Trigger Suppressions tranfFuncData.enableTriggeringAll(); // Determine if Trigger Suppression is Enabled isEnabled = tranfFuncData.isTriggeringDisabled() == 0; // Enable Trigger Suppression if ( !isEnabled ) tranfFuncData.disableTriggering(); // Set the Field Value tranfFuncData.setTranfField(value); // Disable Trigger Suppression if ( !isEnabled ) tranfFuncData.enableTriggering(); // Clean Up Memory tranfFuncData.destroy(); tran.destroy(); Util.exitSucceed(); } }

### `isTriggeringDisabled`

```java
public int isTriggeringDisabled( XF_TRIGGER_SUPPRESSION_TYPE trigger_suppression_type) throws OException
```

Determines if the Current Field is Allowed to Trigger other Fields. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- trigger_suppression_type - The Trigger Suppression Type.

**Returns:** TRUE if Triggering is Disabled, else FALSE.

**Throws**
- OException

**AvsFunction:** XF_TriggerSuppression_StructIsTriggeringDisabled

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = -1, seqNum3 = -1; String infoName = "", value = "LIBOR.USD"; TRANF_FIELD tranfField = TRANF_FIELD.TRANF_PROJ_INDEX; XF_TRIGGER_SUPPRESSION_TYPE triggerSuppressionType = XF_TRIGGER_SUPPRESSION_TYPE.XF_TRIGGER_SUPPRESSIONT_TYPE_ANY; TranFieldData tranfFuncData; Transaction tran; boolean isEnabled; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // Initialize the TranfFieldData tranfFuncData = TranFieldData.tranfFuncDataNew(); tranfFuncData.init(tran, tranfField.toInt(), side, seqNum2, seqNum3, infoName); // Enable All Trigger Suppressions tranfFuncData.disableTriggeringAll(triggerSuppressionType); // Determine if Trigger Suppression is Supported if ( tranfFuncData.isTriggerSuppressionSupported(triggerSuppressionType) != 0 ) { TablePtr fieldTable = tranfFuncData.getSuppressedFieldTable(triggerSuppressionType); fieldTable.viewTable(); tranfFuncData.setSuppressedFieldTable(fieldTable, triggerSuppressionType); fieldTable.destroy(); } // Disable All Trigger Suppressions tranfFuncData.enableTriggeringAll(triggerSuppressionType); // Determine if Trigger Suppression is Enabled isEnabled = tranfFuncData.isTriggeringDisabled(triggerSuppressionType) == 0; // Enable Trigger Suppression if ( !isEnabled ) tranfFuncData.disableTriggering(triggerSuppressionType); // Set the Field Value tranfFuncData.setTranfField(value); // Disable Trigger Suppression if ( !isEnabled ) tranfFuncData.enableTriggering(triggerSuppressionType); // Clean Up Memory tranfFuncData.destroy(); tran.destroy(); Util.exitSucceed(); } }

### `setTranfFieldStatus`

```java
public int setTranfFieldStatus(java.lang.String edit_string) throws OException
```

This method allows the user to easily set the Value Status for the Input Field, without having to explicitly know where the Status Field resides. ASSOCIATED_GUI_PROCESS: This can be achieved in the GUI by opening the Properties Dialog of the Input TRANF_FIELD, selecting the Status Field and changing its value. This is meant to ease development by not having to explicitly know the associated Status Field. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- edit_string - The String representing the Status to which the field should be set.

**Returns:** > 0 on Success, else <= 0 on Failure

**Throws**
- OException - Exceptions can be thrown if the SetField fails, or there is no associated Status Field.

**AvsFunction:** SCRIPT_TRANF_SetTranfFieldStatus

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = 0, seqNum3 = -1; String infoName = "", value = "Known"; // This will Fix the Value TRANF_FIELD tranfField = TRANF_FIELD.TRANF_RESET_VALUE; TranFieldData tranfFuncData; Transaction tran; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // Initialize the TranfFieldData tranfFuncData = TranFieldData.tranfFuncDataNew(); tranfFuncData.init(tran, tranfField.toInt(), side, seqNum2, seqNum3, infoName); // Set the Field's Value Status tranfFuncData.setTranfFieldStatus(value); // Clean Up Memory tranfFuncData.destroy(); tran.destroy(); Util.exitSucceed(); } }

### `setTranfFieldAndFix`

```java
public int setTranfFieldAndFix(java.lang.String edit_string) throws OException
```

This method allows the user to easily set the Value of the Input Field as well as Fix (set to Known/Fixed) its associated Status Field, without having to explicitly know where the Status Field resides. ASSOCIATED_GUI_PROCESS: This can be achieved in the GUI by opening the Profile, Reset, ResetView or Cashflow Tabs on the Deal Entry Screen, typing a value into a Field with a Status Property and pressing the 'Fix' key (F5). MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- edit_string - The String representing the Value to which the field should be set.

**Returns:** > 0 on Success, else <= 0 on Failure

**Throws**
- OException - Exceptions can be thrown if the SetField fails, or there is no associated Status Field.

**AvsFunction:** SCRIPT_TRANF_SetTranfFieldAndFix

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = 0, seqNum3 = -1; String infoName = "", value = "5.0"; TRANF_FIELD tranfField = TRANF_FIELD.TRANF_RESET_VALUE; TranFieldData tranfFuncData; Transaction tran; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // Initialize the TranfFieldData tranfFuncData = TranFieldData.tranfFuncDataNew(); tranfFuncData.init(tran, tranfField.toInt(), side, seqNum2, seqNum3, infoName); // Set the Field's Value Status tranfFuncData.setTranfFieldAndFix(value); // Clean Up Memory tranfFuncData.destroy(); tran.destroy(); Util.exitSucceed(); } }

### `getStatusFieldStruct`

```java
public TranFieldData getStatusFieldStruct() throws OException
```

Retrieves the Input Field's associated Status Field TranfFieldData. This can then be used to Get/Set the Status. MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: NoneNone

**Returns:** NULL on Failure, else Success.

**Throws**
- OException

**AvsFunction:** XF_StructGetStatusFieldStruct

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = 0, seqNum3 = -1; String infoName = "", value = "Known"; // This will Fix the Value TRANF_FIELD tranfField = TRANF_FIELD.TRANF_RESET_VALUE; TranFieldData tranfFuncData; TranFieldData statusTranfFuncData; Transaction tran; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // Initialize the TranfFieldData tranfFuncData = TranFieldData.tranfFuncDataNew(); tranfFuncData.init(tran, tranfField.toInt(), side, seqNum2, seqNum3, infoName); // Get the Status Field statusTranfFuncData = tranfFuncData.getStatusFieldStruct(); // Set the Status statusTranfFuncData.setTranfField(value); // Clean Up Memory tranfFuncData.destroy(); statusTranfFuncData.destroy(); tran.destroy(); Util.exitSucceed(); } }

### `getTranfFieldStatus`

```java
public java.lang.String getTranfFieldStatus() throws OException
```

This method allows the user to easily get the Value Status for the Input Field, without having to explicitly know where the Status Field resides. MINIMUM_SYSTEM_VERSION: V11

**Returns:** NULL on Failure, else Success.

**Throws**
- OException

**AvsFunction:** SCRIPT_TRANF_GetTranfFieldStatus

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = 0, seqNum3 = -1; String infoName = "", value; TRANF_FIELD tranfField = TRANF_FIELD.TRANF_RESET_VALUE; TranFieldData tranfFuncData; Transaction tran; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // Initialize the TranfFieldData tranfFuncData = TranFieldData.tranfFuncDataNew(); tranfFuncData.init(tran, tranfField.toInt(), side, seqNum2, seqNum3, infoName); // Set the Field's Value Status value = tranfFuncData.getTranfFieldStatus(value); // Clean Up Memory tranfFuncData.destroy(); tran.destroy(); Util.exitSucceed(); } }

### `tranfFuncDataNew`

```java
public static TranFieldData tranfFuncDataNew() throws OException
```

Allocates memory for a tranf function data structure and returns a pointer to it. Tranf function data pointers are used within Tranf tables for tranf field value subscription. They are pointers to specific tranf field values for a transaction in memory. Memory allocated to a Tranf function data pointer must be freed with destroy . Tranf function data pointers have six (6) qualifiers: tran, tranf_field,side, seq_num_2, seq_num_3, and name. When a value has been assigned to each qualifier, the structure becomes a pointer to a specific tranf field value in memory. See destroy for details on freeing memory allocated to a tranf function data pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** TRANF_FuncDataNew

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TranFieldData td; Table tblDetailTable; td = TranFieldData.tranfFuncDataNew(); tblDetailTable = Table.tableNew(); td.init(Util.NULL_TRAN,-1,-1,0,0,""); td.unsetField(); td.setField(TRANF_FIELD.TRANF_DAILY_VOLUME.toInt()); td.unsetLevel(TRANF_LEVEL.TRANF_LEVEL_SIDE.toInt()); td.setLevel(TRANF_LEVEL.TRANF_LEVEL_SIDE.toInt(), 0); td.init(Util.NULL_TRAN,TRANF_FIELD.TRANF_BUY_SELL.toInt(),0,0,0,""); tblDetailTable.setColFormatAsTranf("buy_sell", td, "tran", "", "", ""); td.init(Util.NULL_TRAN, TRANF_FIELD.TRANF_INS_TYPE.toInt(), 0, 0, 0, ""); tblDetailTable.setColFormatAsTranf("instrument", td, "tran", "", "", ""); tblDetailTable.destroy(); } }

### `CreateTranFieldData`

```java
public static TranFieldData CreateTranFieldData( Transaction tran) throws OException
```

Allocates memory for a tranf function data structure and assign it to the Transaction. Tranf function data pointers are used within Tranf tables for tranf field value subscription. They are pointers to specific tranf field values for a transaction in memory. Memory allocated to a Tranf function data pointer must be freed with TRANF_FuncDataDestroy. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran - Transaction pointer to assign the newly allocated Tranf function data

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FuncDataCreate

**Example:** Toolkit function. No example available.

### `IsFieldMenu`

```java
@Deprecated public static int IsFieldMenu( Transaction tran, int field, int side, int seq_num_2, int seq_num_3, java.lang.String name, int usage_flag, int seq_num_4, int seq_num_5) throws OException
```

Deprecated.

**Parameters**
- tran - The transaction to get the tranf field information
- field - The enumeration for the tranf field.
- side - The parameter side for which the tranf field is referring to.
- seq_num_2 - A qualifier applicable only to seq_num_2 level tranf fields
- seq_num_3 - A qualifier applicable only to seq_num_3 level tranf fields
- name - Specifies the tran info field.
- usage_flag - the flag to specify TREAT_DATES_AS_MENUS is set or not
- seq_num_4 - A qualifier applicable only to seq_num_4 level tranf fields
- seq_num_5 - A qualifier applicable only to seq_num_5 level tranf fields

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_FieldIsMenu

**Example:** Toolkit function. No example available.

### `IsFieldNotAppl`

```java
@Deprecated public static int IsFieldNotAppl( Transaction tran, int field, int side, int seq_num_2, int seq_num_3, java.lang.String name, int seq_num_4, int seq_num_5) throws OException
```

Deprecated.

**Parameters**
- tran - The transaction to get the tranf field information
- field - The enumeration for the tranf field.
- side - The parameter side for which the tranf field is referring to.
- seq_num_2 - A qualifier applicable only to seq_num_2 level tranf fields
- seq_num_3 - A qualifier applicable only to seq_num_3 level tranf fields
- name - Specifies the tran info field.
- seq_num_4 - A qualifier applicable only to seq_num_4 level tranf fields
- seq_num_5 - A qualifier applicable only to seq_num_5 level tranf fields

**Returns:** The method will reture 1 if the field is not valid otherwise 0.

**Throws**
- OException

**AvsFunction:** NTK_TRANF_FieldIsNotAppl

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = -1, seqNum3 = -1, seqNum4 = -1, seqNum5 = -1; TRANF_FIELD tranfField = TRANF_FIELD.TRANF_PROJ_INDEX; Transaction tran; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // check whether the field is not applicable int ret = TranFieldData.IsFieldNotAppl(tran, tranfField.toInt(), side, seqNum2, seqNum3, "", seqNum4, seqNum5 ); if (ret == 1) { OConsole.oprint("TranField is invalid.\n"); } else { OConsole.oprint("TranField is valid.\n"); } // Clean Up Memory tran.destroy(); Util.exitSucceed(); } }

### `IsFieldReadOnly`

```java
@Deprecated public static int IsFieldReadOnly( Transaction tran, int field, int side, int seq_num_2, int seq_num_3, java.lang.String name, int seq_num_4, int seq_num_5) throws OException
```

Deprecated.

**Parameters**
- tran - The transaction to get the tranf field information
- field - The enumeration for the tranf field.
- side - The parameter side for which the tranf field is referring to.
- seq_num_2 - A qualifier applicable only to seq_num_2 level tranf fields
- seq_num_3 - A qualifier applicable only to seq_num_3 level tranf fields
- name - Specifies the tran info field.
- seq_num_4 - A qualifier applicable only to seq_num_4 level tranf fields
- seq_num_5 - A qualifier applicable only to seq_num_5 level tranf fields

**Returns:** The method will reture 1 if the field is read only otherwise 0.

**Throws**
- OException

**AvsFunction:** NTK_TRANF_FieldIsReadOnly

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = -1, seqNum3 = -1, seqNum4 = -1, seqNum5 = -1; TRANF_FIELD tranfField = TRANF_FIELD.TRANF_PROJ_INDEX; Transaction tran; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // if the field is valid if (TranFieldData.IsFieldNotAppl(tran, tranfField.toInt(), side, seqNum2, seqNum3, "", seqNum4, seqNum5 ) != 0) { // check whether the field is read only int ret = TranFieldData.IsFieldReadOnly(tran, tranfField.toInt(), side, seqNum2, seqNum3, "", seqNum4, seqNum5 ); if (ret == 1) { OConsole.oprint("TranField is read only.\n"); } else { OConsole.oprint("TranField is editable.\n"); } } else { OConsole.oprint("TranField is invalid.\n"); } // Clean Up Memory tran.destroy(); Util.exitSucceed(); } }

### `DisplayString`

```java
public static java.lang.String DisplayString( Transaction tran, int field, int side, int seq_num_2, int seq_num_3, java.lang.String name, int seq_num_4, int seq_num_5) throws OException
```

For the given transaction pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function gets the value of the specified tranf field. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran - The transaction from which a Tranf field value is to be retrieved.
- field - The enumeration for the tranf field to be retrieved.
- side - Usually indicates the parameter side for which the tranf field value is to be retrieved.
- seq_num_2 - A qualifier applicable only to seq_num_2 and seq_num_3 level tranf fields.
- seq_num_3 - A qualifier applicable only to seq_num_3 level tranf fields.
- name - Needed only when tranf_field=TRANF_TRAN_INFO or TRANF_INS_INFO,otherwise the argument is ignored and may be set to "". Specifies the name of the tran info field for which a value is to be retrieved.
- seq_num_4 - A qualifier applicable only to seq_num_4 level tranf fields.
- seq_num_5 - A qualifier applicable only to seq_num_5 level tranf fields.

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_DisplayString

**Example:** Toolkit function. No example available.

### `ValidationList`

```java
@Deprecated public static Table ValidationList( Transaction tran, int field, int side, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5, java.lang.String name) throws OException
```

Deprecated.

**Parameters**
- tran - The transaction pointer from which a Tranf field list value is to be retrieved.
- field - The enumeration for the tranf field to be retrieved
- side - The parameter side for which the tranf field value is to be retrieved.
- seq_num_2 - A qualifier applicable only to seq_num_2 level tranf fields.
- seq_num_3 - A qualifier applicable only to seq_num_3 level tranf fields.
- seq_num_4 - A qualifier applicable only to seq_num_4 level tranf fields.
- seq_num_5 - A qualifier applicable only to seq_num_5 level tranf fields.
- name - Needed only when tranf_field=TRANF_TRAN_INFO or TRANF_INS_INFO,otherwise the argument is ignored and may be set to "". Specifies the name of the tran info field for which a value is to be retrieved.

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_ValidationList

**Example:** Toolkit function. No example available.

### `ProcessSelection`

```java
public static int ProcessSelection( Transaction tran, int field, int side, int seq_num_2, int seq_num_3, java.lang.String name, int chosen_val, Table chosen_ivl_list, int seq_num_4, int seq_num_5) throws OException
```

For the given transaction pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, the selection list and the picked value, this function will process the selection and update the display string accordingly. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran - The transaction pointer
- field - The enumeration for the tranf field.
- side - The parameter side for which the tranf field is referring to.
- seq_num_2 - A qualifier applicable only to seq_num_2 level tranf fields
- seq_num_3 - A qualifier applicable only to seq_num_3 level tranf fields
- name - Specifies the tran info field.
- chosen_val - The value picked from the selection
- chosen_ivl_list - The list of selection
- seq_num_4 - A qualifier applicable only to seq_num_4 level tranf fields
- seq_num_5 - A qualifier applicable only to seq_num_5 level tranf fields

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_ProcessSelection

**Example:** Toolkit function. No example available.

### `EndEdit`

```java
public static int EndEdit( Transaction tran, int field, int side, int seq_num_2, int seq_num_3, java.lang.String name, java.lang.String edit_string, int edit_string_size, int seq_num_4, int seq_num_5) throws OException
```

For the given transaction and the indicated field, side, seq_num_2, and seq_num_3 qualifiers, this function sets the string value of the specified tranf field. The side, seq_num_2, and seq_num_3 qualifiers are not applicable to all tranf fields. The tranf_field_enumerationstable indicates for each tranf field, which, if any, of these qualifiers are required. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran - The transaction for which a Tranf field value is to be set
- field - The enumeration for the tranf field to be set.
- side - Usually indicates the parameter side for which the tranf field value is to be set.
- seq_num_2 - A qualifier applicable only to seq_num_2 level tranf fields.
- seq_num_3 - A qualifier applicable only to seq_num_3 level tranf fields.
- name - Needed only when tranf_field=TRANF_TRAN_INFO, TRANF_INS_INFO or TRANF_PARAM_INFO, otherwise the argument is ignored and may be set to "". Specifies the tran info field for which a value is to be set.
- edit_string - The character string with which to set the value of the Tranf field.
- edit_string_size - Length of the string to set the value of the Tranf field.
- seq_num_4 - A qualifier applicable only to seq_num_4 level tranf fields
- seq_num_5 - A qualifier applicable only to seq_num_5 level tranf fields

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_EndEdit

**Example:** Toolkit function. No example available.

### `GetFieldType`

```java
public static int GetFieldType(int field) throws OException
```

Gets default type information from the tranf field MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- field - The enumeration for the tranf field

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANFDEF_GetFieldType

**Example:** Toolkit function. No example available.

### `GetFormatType`

```java
public static int GetFormatType(int field) throws OException
```

Gets the default COL_FORMAT_TYPE_ENUM of the Tranf Field MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- field - The enumeration for the tranf field

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANFDEF_GetFormatType

**Example:** Toolkit function. No example available.

### `GetGroup`

```java
public static int GetGroup(int field) throws OException
```

Gets default group information of the Tranf Field. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- field - The enumeration for the tranf field

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANFDEF_GetGroup

**Example:** Toolkit function. No example available.

### `TranfSubscribe`

```java
public static int TranfSubscribe( Transaction tran, int field, int side, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5, INotifyUserMsgStringCallback callback, Table clientdata) throws OException
```

For the given transaction pointer and for the indicated field, side, seq_num_2, seq_num_3, seq_num_4, seq_num_5 qualifiers, this function subscribe to transaction record change message with a callback function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran - The transaction record to subscribe
- field - The enumeration for the tranf field
- side - The parameter side of the tranf field.
- seq_num_2 - A qualifier applicable only to seq_num_2 level tranf fields.
- seq_num_3 - A qualifier applicable only to seq_num_3 level tranf fields.
- seq_num_4 - A qualifier applicable only to seq_num_4 level tranf fields.
- seq_num_5 - A qualifier applicable only to seq_num_5 level tranf fields.
- callback - Function called upon receipt of the Transaction Record change message.
- clientdata - Client data on the message. This parameter can be used to pass information along with the message.

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_Subscribe

**Example:** Toolkit function. No example available.

### `TranfUnSubscribe`

```java
public static int TranfUnSubscribe(int handle) throws OException
```

This toolkit function unsubscribes from a subscribed subject. The function accepts a handle to a subject retrieved through the TRANF_Subscribe function. This function is used to terminate the subscription. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- handle - The handle of the subscription retrieved from the TRANF_Subscribe function.

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_Unsubscribe

**Example:** Toolkit function. No example available.

### `TranfSubscribeTable`

```java
public static int TranfSubscribeTable( Transaction user_tran, TRANF_GROUP group, int side, INotifyUserMsgStringCallback callback, Table clientdata) throws OException
```

For the given transaction pointer and for the indicated group, side, this function subscribe to tranf field group change message with a callback function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- user_tran - The transaction record to subscribe
- group - The group of the tranf fields
- side - The parameter side of the tranf fields
- callback - Function called upon receipt of the group of Transaction field change message.
- clientdata - Client data on the message. This parameter can be used to pass information along with the message.

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_SubscribeTable

**Example:** Toolkit function. No example available.

### `TranfUnSubscribeTable`

```java
public static int TranfUnSubscribeTable(int handle) throws OException
```

This toolkit function unsubscribes from a subscribed subject. The function accepts a handle to a subject retrieved through the TRANF_SubscribeTable function. This function is used to terminate the subscription. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- handle - The handle of the subscription retrieved from the TRANF_SubscribeTable function.

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_UnsubscribeTable

**Example:** Toolkit function. No example available.

### `StructUnSubscribe`

```java
public static int StructUnSubscribe(int handle) throws OException
```

This toolkit function unsubscribes from a subscribed subject. The function accepts a handle to a subject retrieved through the TRANF_StructSubscribe function. This function is used to terminate the subscription. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- handle - The handle of the subscription retrieved from the TRANF_StructSubscribe function.

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TRANF_StructUnsubscribe

**Example:** Toolkit function. No example available.

### `TableTranfSubscribe`

```java
public static void TableTranfSubscribe( Table table) throws OException
```

Enables data subscription on the cells within the given tranf table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - the tranf table for which data subscription is to be established.

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TABLE_TranfSubscribe

**Example:** Toolkit function. No example available.

### `TableTranfUnSubscribe`

```java
public static void TableTranfUnSubscribe( Table table) throws OException
```

Disables data subscription on the cells within the given tranf table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - the tranf table for which data subscription is to be disabled

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TABLE_TranfUnsubscribe

**Example:** Toolkit function. No example available.

### `TableTranfDestroy`

```java
public static Table TableTranfDestroy( Table table) throws OException
```

Frees the memory allocated to the specified tranf table. Memory may be allocated to a tranf table with TABLE_TranfNew. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to the tranf table for which memory is to be freed.

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TABLE_TranfDestroy

**Example:** Toolkit function. No example available.

### `TableTranfStartInvalCache`

```java
public static int TableTranfStartInvalCache( Table table) throws OException
```

Turn caching on to the tranf table MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - the tranf table

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TABLE_TranfStartInvalCache

**Example:** Toolkit function. No example available.

### `TableTranfFlushInvalCache`

```java
public static int TableTranfFlushInvalCache( Table table) throws OException
```

Flush the invalidated values in the cells within the given tranf table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - the tranf table

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TABLE_TranfFlushInvalCache

**Example:** Toolkit function. No example available.

### `GetCellTranFieldData`

```java
public static TranFieldData GetCellTranFieldData( Table table, int col, int row) throws OException
```

Retrieve the Tranf Function data from specified Tranf Table cell. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - tranf table structure
- col - column number
- row - row number

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TABLE_TranfGetCellTranfFuncData

**Example:** Toolkit function. No example available.

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt = Util.NULL_TABLE; TranFieldData tfd; etag = ETag.tableGetETag (argt, 1, 1); tfd = TranFieldData.tranfFuncDataNew(); tfd.init(etag, ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, 0, 0, ""); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt = Util.NULL_TABLE; TranFieldData tfd; etag = ETag.tableGetETag (argt, 1, 1); tfd = TranFieldData.tranfFuncDataNew(); tfd.init(etag, ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, 0, 0, "", 0); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt = Util.NULL_TABLE; TranFieldData tfd; etag = ETag.tableGetETag (argt, 1, 1); tfd = TranFieldData.tranfFuncDataNew(); tfd.init(etag, ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, 0, 0, "", 0, 0); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ETag etag; Table argt = Util.NULL_TABLE; TranFieldData tfd; etag = ETag.tableGetETag (argt, 1, 1); tfd = TranFieldData.tranfFuncDataNew(); tfd.init(Util.NULL_TRAN, ETAGF_FIELD.ETAGF_TEST_FLAG.toInt(), 0, 0, 0, ""); tfd.setETag(etag); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblDetailTable = Util.NULL_TABLE, tblInitTran = Util.NULL_TABLE; TranFieldData td; td = TranFieldData.tranfFuncDataNew(); td.init(Util.NULL_TRAN, TRANF_FIELD.TRANF_OPTION_TYPE.toInt(), 0, 0, 0, ""); tblDetailTable.setColFormatAsTranf("option_type", td, "tran", "", "", ""); tblInitTran.setTran("tran", 1, Util.NULL_TRAN); tblInitTran.setString("String", 1, ""); tblInitTran.destroy(); td.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblDetailTable = Util.NULL_TABLE, tblInitTran = Util.NULL_TABLE; TranFieldData td; td = TranFieldData.tranfFuncDataNew(); td.init(Util.NULL_TRAN, TRANF_FIELD.TRANF_OPTION_TYPE.toInt(), 0, 0, 0, "", 0); tblDetailTable.setColFormatAsTranf("option_type", td, "tran", "", "", ""); tblInitTran.setTran("tran", 1, Util.NULL_TRAN); tblInitTran.setString("String", 1, ""); tblInitTran.destroy(); td.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblDetailTable = Util.NULL_TABLE, tblInitTran = Util.NULL_TABLE; TranFieldData td; td = TranFieldData.tranfFuncDataNew(); td.init(Util.NULL_TRAN, TRANF_FIELD.TRANF_OPTION_TYPE.toInt(), 0, 0, 0, "", 0, 0); tblDetailTable.setColFormatAsTranf("option_type", td, "tran", "", "", ""); tblInitTran.setTran("tran", 1, Util.NULL_TRAN); tblInitTran.setString("String", 1, ""); tblInitTran.destroy(); td.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table tranf_table; TranFieldData tranf_func_data, tranf_func_data2; Transaction tran; tranf_func_data = TranFieldData.tranfFuncDataNew(); tran = Transaction.retrieve(23830); if (Transaction.isNull(tran) == 1){ Util.exitSucceed(); } retval = tranf_func_data.setTran(tran); tranf_table = Transaction.tableTranfNew("Script Panel Test"); tranf_table.addCol("internal_bunit", COL_TYPE_ENUM.COL_STRING); tranf_table.addCol("internal_lentity", COL_TYPE_ENUM.COL_STRING); tranf_table.addCol("internal_portfolio", COL_TYPE_ENUM.COL_STRING); tranf_table.addCol("tran", COL_TYPE_ENUM.COL_TRAN); tranf_table.addRow(); tranf_table.setTran(4, 1, tran); tranf_func_data.init(tran, TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt(), 0, -1, -1, "", -1, -1); tranf_table.setColFormatAsTranf("internal_bunit", tranf_func_data, "tran", "", "", ""); tranf_func_data.init(tran, TRANF_FIELD.TRANF_INTERNAL_LENTITY.toInt(), 0, 0, 0, ""); tranf_table.setColFormatAsTranf("internal_lentity", tranf_func_data, "tran", "", "", ""); tranf_func_data.init(tran, TRANF_FIELD.TRANF_INTERNAL_PORTFOLIO.toInt(), 0, 0, 0, ""); tranf_table.setColFormatAsTranf("internal_portfolio", tranf_func_data, "tran", "", "", ""); Transaction.tableTranfSubscribe(tranf_table); // Comment/Uncomment the following line //tran.setField(TRANF_FIELD.TRANF_INTERNAL_BUNIT.toInt(), 0, "", "CORP TREASURY"); tranf_table.colHide("tran"); if (Transaction.tableTranfTableIsValid(tranf_table) == 1){ for (int i = 1; i <= 3; i++){ if (tranf_table.getColFormat(i) == COL_FORMAT_TYPE_ENUM.FMT_TRANF.toInt()){ Transaction.tableTranfInvalCell(tranf_table, i, 1); } } tranf_table.viewTable(); } Transaction.tableTranfUnsubscribe(tranf_table); //Copy pointer and add tran info field tranf_func_data2 = TranFieldData.tranfFuncDataNew(); tranf_func_data.copy(tranf_func_data2); tranf_func_data2.setName("Effectiveness Status"); tranf_table.setColFormatAsTranf("internal_bunit", tranf_func_data2, "tran", "", "", ""); tranf_table.setColFormatAsTranf("internal_lentity", tranf_func_data2, "tran", "", "", ""); tranf_table.setColFormatAsTranf("internal_portfolio", tranf_func_data2, "tran", "", "", ""); tranf_table.setColFormatAsTranf("Effectiveness Status", tranf_func_data2, "tran", "", "", ""); Transaction.tableTranfSubscribe(tranf_table); tranf_table.viewTable(); tranf_func_data2.unsetName(); Transaction.tableTranfUnsubscribe(tranf_table); tranf_func_data2.destroy(); tranf_func_data.destroy(); Transaction.tableTranfDestroy(tranf_table); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblDetailTable = Util.NULL_TABLE, tblInitTran = Util.NULL_TABLE; TranFieldData td = TranFieldData.tranfFuncDataNew(); td.init(Util.NULL_TRAN, TRANF_FIELD.TRANF_OPTION_TYPE.toInt(), 0, 0, 0, ""); tblDetailTable.setColFormatAsTranf("option_type", td, "tran", "", "", ""); tblInitTran.setTran("tran", 1, Util.NULL_TRAN); tblInitTran.setString("String", 1, ""); tblInitTran.destroy(); td.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TranFieldData tranFData; Transaction tran; int retval; tranFData = TranFieldData.tranfFuncDataNew (); tran = Transaction.retrieve (12345); tranFData.setTran(tran); retval = tranFData.setGroup(TRANF_GROUP.TRANF_GROUP_PARM.toInt()); if (retval == 1){ OConsole.oprint ("Added a deal side successfully.\n"); } else { OConsole.oprint ("Could not add a deal side.\n"); } tranFData.unsetGroup(); tranFData.destroy(); tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TranFieldData td; Table tblDetailTable = Util.NULL_TABLE; td = TranFieldData.tranfFuncDataNew(); td.init(Util.NULL_TRAN, -1, -1, 0, 0, ""); td.unsetField(); td.setField(TRANF_FIELD.TRANF_DAILY_VOLUME.toInt()); td.unsetLevel(TRANF_LEVEL.TRANF_LEVEL_SIDE.toInt()); td.setLevel(TRANF_LEVEL.TRANF_LEVEL_SIDE.toInt(), 0); td.init(Util.NULL_TRAN,TRANF_FIELD.TRANF_BUY_SELL.toInt(), 0, 0, 0, ""); tblDetailTable.setColFormatAsTranf("buy_sell", td, "tran", "", "", ""); td.init(Util.NULL_TRAN, TRANF_FIELD.TRANF_INS_TYPE.toInt(), 0, 0, 0, ""); tblDetailTable.setColFormatAsTranf("instrument", td, "tran", "", "", ""); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TranFieldData td; Table tblDetailTable = Util.NULL_TABLE; td = TranFieldData.tranfFuncDataNew(); td.init(Util.NULL_TRAN,-1,-1,0,0,""); td.unsetField(); td.setField(TRANF_FIELD.TRANF_DAILY_VOLUME.toInt()); td.unsetLevel(TRANF_LEVEL.TRANF_LEVEL_SIDE.toInt()); td.setLevel(TRANF_LEVEL.TRANF_LEVEL_SIDE.toInt(), 0); td.init(Util.NULL_TRAN,TRANF_FIELD.TRANF_BUY_SELL.toInt(),0,0,0,""); tblDetailTable .setColFormatAsTranf("buy_sell", td, "tran", "", "", ""); td.init(Util.NULL_TRAN, TRANF_FIELD.TRANF_INS_TYPE.toInt(), 0, 0, 0, ""); tblDetailTable.setColFormatAsTranf("instrument", td, "tran", "", "", ""); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TranFieldData tfd, tfdCopy; Transaction tran = Util.NULL_TRAN; int level = 0, field = 0, val = 0, side = 0, seq_2 = 0, seq_3 = 0; String name = ""; tfd = TranFieldData.tranfFuncDataNew(); tfd.init(tran, field, side, seq_2, seq_3, name); tfdCopy = TranFieldData.tranfFuncDataNew(); tfd.copy(tfdCopy); tfdCopy.destroy(); tfd.setTran(tran); tfd.setField(field); tfd.setLevel(level, val); tfd.setName(name); tfd.unsetTran(); tfd.unsetField(); tfd.unsetLevel(level); tfd.unsetName(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TranFieldData td; td = TranFieldData.tranfFuncDataNew(); td.init(Util.NULL_TRAN,-1,-1,0,0,""); td.unsetField(); td.setField(TRANF_FIELD.TRANF_DAILY_VOLUME.toInt()); td.unsetLevel(TRANF_LEVEL.TRANF_LEVEL_SIDE.toInt()); td.setLevel(TRANF_LEVEL.TRANF_LEVEL_SIDE.toInt(),0); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table tblDetailTable = Util.NULL_TABLE, tblInitTran = Util.NULL_TABLE; TranFieldData td; td = TranFieldData.tranfFuncDataNew(); nom = Nomination.create(); td.init(nom, TRANF_FIELD.TRANF_OPTION_TYPE.toInt(), 0, 0, 0, ""); tblDetailTable.setColFormatAsTranf("option_type", td, "tran", "", "", ""); tblInitTran.setTran("tran", 1, Util.NULL_TRAN); tblInitTran.setString("String", 1, ""); tblInitTran.destroy(); td.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table tblDetailTable = Util.NULL_TABLE, tblInitTran = Util.NULL_TABLE; TranFieldData td; td = TranFieldData.tranfFuncDataNew(); nom = Nomination.create(); td.init(nom, TRANF_FIELD.TRANF_OPTION_TYPE.toInt(), 0, 0, 0, "", 0); tblDetailTable.setColFormatAsTranf("option_type", td, "tran", "", "", ""); tblInitTran.setTran("tran", 1, Util.NULL_TRAN); tblInitTran.setString("String", 1, ""); tblInitTran.destroy(); td.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Nomination nom; Table tblDetailTable = Util.NULL_TABLE, tblInitTran = Util.NULL_TABLE; TranFieldData td; td = TranFieldData.tranfFuncDataNew(); nom = Nomination.create(); td.init(nom, TRANF_FIELD.TRANF_OPTION_TYPE.toInt(), 0, 0, 0, "", 0, 0); tblDetailTable.setColFormatAsTranf("option_type", td, "tran", "", "", ""); tblInitTran.setTran("tran", 1, Util.NULL_TRAN); tblInitTran.setString("String", 1, ""); tblInitTran.destroy(); td.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.TranFieldData; import com.olf.openjvs.enums.*; import com.olf.openjvs.enums.TRANF_LEVEL; import com.olf.openjvs.enums.PARCELF_FIELD; import com.olf.openjvs.scenario_test_bridge.ScenarioTestXF; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TranFieldData tfd = null; int tranNum = 452211; int parcelId = 1313006; Table tableOfParcels = null; Transaction tran = null; try { tran = Transaction.retrieve(tranNum); tableOfParcels = Parcel.getParcelsFromTran(tran); int numRows = tableOfParcels.getNumRows(); for(int row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, 2, row); tfd = TranFieldData.tranfFuncDataNew(); tfd.setParcel(parcel); tfd.setLevel(TRANF_LEVEL.TRANF_LEVEL_SIDE.toInt(), 0); tfd.setField(PARCELF_FIELD.PARCELF_INT_STRATEGY.toInt()); String strategy = ScenarioTestXF.getStringValueOrNA(tfd); OConsole.oprint(String.format("The parcels internal trading strategy is %s%n", strategy)); if (tfd != null){ tfd.destroy(); } } } finally { if (tfd != null){ tfd.destroy(); } tableOfParcels.destroy(); if (tran != null) { tran.destroy(); } } } }
```

```java
Toolkit function. No example available.
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = -1, seqNum3 = -1; String infoName = "", value = "LIBOR.USD"; TRANF_FIELD tranfField = TRANF_FIELD.TRANF_PROJ_INDEX; TranFieldData tranfFuncData; Transaction tran; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // Initialize the TranfFieldData tranfFuncData = TranFieldData.tranfFuncDataNew(); tranfFuncData.init(tran, tranfField.toInt(), side, seqNum2, seqNum3, infoName); // Set the Field Value tranfFuncData.setTranfField(value); // Clean Up Memory tranfFuncData.destroy(); tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = -1, seqNum3 = -1; String infoName = "", value = "LIBOR.USD"; TRANF_FIELD tranfField = TRANF_FIELD.TRANF_PROJ_INDEX; TranFieldData tranfFuncData; Transaction tran; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // Initialize the TranfFieldData tranfFuncData = TranFieldData.tranfFuncDataNew(); tranfFuncData.init(tran, tranfField.toInt(), side, seqNum2, seqNum3, infoName); // Set the Field Value, and Do Not Trigger Other Fields tranfFuncData.setTranfFieldNoTrigger(value); // Clean Up Memory tranfFuncData.destroy(); tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = -1, seqNum3 = -1; String infoName = "", value = "LIBOR.USD"; TRANF_FIELD tranfField = TRANF_FIELD.TRANF_PROJ_INDEX; TranFieldData tranfFuncData; Transaction tran; boolean isEnabled; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // Initialize the TranfFieldData tranfFuncData = TranFieldData.tranfFuncDataNew(); tranfFuncData.init(tran, tranfField.toInt(), side, seqNum2, seqNum3, infoName); // Enable All Trigger Suppressions tranfFuncData.disableTriggeringAll(); // Determine if Trigger Suppression is Supported if ( tranfFuncData.isTriggerSuppressionSupported() != 0 ) { TablePtr fieldTable = tranfFuncData.getSuppressedFieldTable(); fieldTable.viewTable(); tranfFuncData.setSuppressedFieldTable(fieldTable); fieldTable.destroy(); } // Disable All Trigger Suppressions tranfFuncData.enableTriggeringAll(); // Determine if Trigger Suppression is Enabled isEnabled = tranfFuncData.isTriggeringDisabled() == 0; // Enable Trigger Suppression if ( !isEnabled ) tranfFuncData.disableTriggering(); // Set the Field Value tranfFuncData.setTranfField(value); // Disable Trigger Suppression if ( !isEnabled ) tranfFuncData.enableTriggering(); // Clean Up Memory tranfFuncData.destroy(); tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = -1, seqNum3 = -1; String infoName = "", value = "LIBOR.USD"; TRANF_FIELD tranfField = TRANF_FIELD.TRANF_PROJ_INDEX; XF_TRIGGER_SUPPRESSION_TYPE triggerSuppressionType = XF_TRIGGER_SUPPRESSION_TYPE.XF_TRIGGER_SUPPRESSIONT_TYPE_ANY; TranFieldData tranfFuncData; Transaction tran; boolean isEnabled; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // Initialize the TranfFieldData tranfFuncData = TranFieldData.tranfFuncDataNew(); tranfFuncData.init(tran, tranfField.toInt(), side, seqNum2, seqNum3, infoName); // Enable All Trigger Suppressions tranfFuncData.disableTriggeringAll(triggerSuppressionType); // Determine if Trigger Suppression is Supported if ( tranfFuncData.isTriggerSuppressionSupported(triggerSuppressionType) != 0 ) { TablePtr fieldTable = tranfFuncData.getSuppressedFieldTable(triggerSuppressionType); fieldTable.viewTable(); tranfFuncData.setSuppressedFieldTable(fieldTable, triggerSuppressionType); fieldTable.destroy(); } // Disable All Trigger Suppressions tranfFuncData.enableTriggeringAll(triggerSuppressionType); // Determine if Trigger Suppression is Enabled isEnabled = tranfFuncData.isTriggeringDisabled(triggerSuppressionType) == 0; // Enable Trigger Suppression if ( !isEnabled ) tranfFuncData.disableTriggering(triggerSuppressionType); // Set the Field Value tranfFuncData.setTranfField(value); // Disable Trigger Suppression if ( !isEnabled ) tranfFuncData.enableTriggering(triggerSuppressionType); // Clean Up Memory tranfFuncData.destroy(); tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = 0, seqNum3 = -1; String infoName = "", value = "Known"; // This will Fix the Value TRANF_FIELD tranfField = TRANF_FIELD.TRANF_RESET_VALUE; TranFieldData tranfFuncData; Transaction tran; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // Initialize the TranfFieldData tranfFuncData = TranFieldData.tranfFuncDataNew(); tranfFuncData.init(tran, tranfField.toInt(), side, seqNum2, seqNum3, infoName); // Set the Field's Value Status tranfFuncData.setTranfFieldStatus(value); // Clean Up Memory tranfFuncData.destroy(); tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = 0, seqNum3 = -1; String infoName = "", value = "5.0"; TRANF_FIELD tranfField = TRANF_FIELD.TRANF_RESET_VALUE; TranFieldData tranfFuncData; Transaction tran; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // Initialize the TranfFieldData tranfFuncData = TranFieldData.tranfFuncDataNew(); tranfFuncData.init(tran, tranfField.toInt(), side, seqNum2, seqNum3, infoName); // Set the Field's Value Status tranfFuncData.setTranfFieldAndFix(value); // Clean Up Memory tranfFuncData.destroy(); tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = 0, seqNum3 = -1; String infoName = "", value = "Known"; // This will Fix the Value TRANF_FIELD tranfField = TRANF_FIELD.TRANF_RESET_VALUE; TranFieldData tranfFuncData; TranFieldData statusTranfFuncData; Transaction tran; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // Initialize the TranfFieldData tranfFuncData = TranFieldData.tranfFuncDataNew(); tranfFuncData.init(tran, tranfField.toInt(), side, seqNum2, seqNum3, infoName); // Get the Status Field statusTranfFuncData = tranfFuncData.getStatusFieldStruct(); // Set the Status statusTranfFuncData.setTranfField(value); // Clean Up Memory tranfFuncData.destroy(); statusTranfFuncData.destroy(); tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = 0, seqNum3 = -1; String infoName = "", value; TRANF_FIELD tranfField = TRANF_FIELD.TRANF_RESET_VALUE; TranFieldData tranfFuncData; Transaction tran; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // Initialize the TranfFieldData tranfFuncData = TranFieldData.tranfFuncDataNew(); tranfFuncData.init(tran, tranfField.toInt(), side, seqNum2, seqNum3, infoName); // Set the Field's Value Status value = tranfFuncData.getTranfFieldStatus(value); // Clean Up Memory tranfFuncData.destroy(); tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TranFieldData td; Table tblDetailTable; td = TranFieldData.tranfFuncDataNew(); tblDetailTable = Table.tableNew(); td.init(Util.NULL_TRAN,-1,-1,0,0,""); td.unsetField(); td.setField(TRANF_FIELD.TRANF_DAILY_VOLUME.toInt()); td.unsetLevel(TRANF_LEVEL.TRANF_LEVEL_SIDE.toInt()); td.setLevel(TRANF_LEVEL.TRANF_LEVEL_SIDE.toInt(), 0); td.init(Util.NULL_TRAN,TRANF_FIELD.TRANF_BUY_SELL.toInt(),0,0,0,""); tblDetailTable.setColFormatAsTranf("buy_sell", td, "tran", "", "", ""); td.init(Util.NULL_TRAN, TRANF_FIELD.TRANF_INS_TYPE.toInt(), 0, 0, 0, ""); tblDetailTable.setColFormatAsTranf("instrument", td, "tran", "", "", ""); tblDetailTable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = -1, seqNum3 = -1, seqNum4 = -1, seqNum5 = -1; TRANF_FIELD tranfField = TRANF_FIELD.TRANF_PROJ_INDEX; Transaction tran; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // check whether the field is not applicable int ret = TranFieldData.IsFieldNotAppl(tran, tranfField.toInt(), side, seqNum2, seqNum3, "", seqNum4, seqNum5 ); if (ret == 1) { OConsole.oprint("TranField is invalid.\n"); } else { OConsole.oprint("TranField is valid.\n"); } // Clean Up Memory tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 12345, side = 0, seqNum2 = -1, seqNum3 = -1, seqNum4 = -1, seqNum5 = -1; TRANF_FIELD tranfField = TRANF_FIELD.TRANF_PROJ_INDEX; Transaction tran; // Retrieve the Transaction tran = Transaction.retrieve(tranNum); if ( Transaction.isNull(tran) != 0 ) { Util.exitSucceed(); } // if the field is valid if (TranFieldData.IsFieldNotAppl(tran, tranfField.toInt(), side, seqNum2, seqNum3, "", seqNum4, seqNum5 ) != 0) { // check whether the field is read only int ret = TranFieldData.IsFieldReadOnly(tran, tranfField.toInt(), side, seqNum2, seqNum3, "", seqNum4, seqNum5 ); if (ret == 1) { OConsole.oprint("TranField is read only.\n"); } else { OConsole.oprint("TranField is editable.\n"); } } else { OConsole.oprint("TranField is invalid.\n"); } // Clean Up Memory tran.destroy(); Util.exitSucceed(); } }
```

## Provenance

Embedded pages: `TranFieldData.html`, `TranFieldData_1.html`
