# HistoricalMarketPrices

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class HistoricalMarketPrices extends OIntPtr implements java.lang.AutoCloseable`

This class contains methods for working with historical market prices.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static HistoricalMarketPrices wrapCPtr(long cPtr, boolean ownPtr)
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

### `getMarketPrices`

```java
public Table getMarketPrices() throws OException
```

Gets the Market Prices for all the instruments associated with the given definition.

**Returns:** A pointer to a table that contains the columns for instrument number, market date, market price, reference source and hmp definition id.

**Throws**
- OException

**AvsFunction:** SCRIPT_HMP_GetMarketPrices

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int defnId = 20232; HistoricalMarketPrices hNew = HistoricalMarketPrices.getHMPDef(defnId); Table priceTable = hNew.getMarketPrices(); for(int row = 1;row < table.getNumRows(); row++) { table.printRow(row); } } }

### `saveHMPDef`

```java
public int saveHMPDef() throws OException
```

Saves a Historical Market Prices definition to the database.

**Returns:** 1 if Saved successfully to the database, 0 if not.

**Throws**
- OException

**AvsFunction:** SCRIPT_HMPDef_Save

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { HistoricalMarketPrices h = HistoricalMarketPrices.newHMPDef(); h.setField(HMPDEFF_FIELD.HMPDefF_DEFN_NAME.toInt(), "My java definition 1"); h.setField(HMPDEFF_FIELD.HMPDefF_INS_QUERY.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.TRAN_QUERY_TABLE, 0)); h.setField(HMPDEFF_FIELD.HMPDefF_SAVE_FREQUENCY.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.HMPD_SAVE_FREQUENCY_TABLE,2)); h.setField(HMPDEFF_FIELD.HMPDefF_REF_SOURCE.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.REF_SOURCE_TABLE,2)); h.setField(HMPDEFF_FIELD.HMPDefF_HOL_LIST.toInt(), "NYC+LDN+FFT"); h.saveHMPDef(); } }

### `setField`

```java
public int setField(int field, java.lang.String edit_string) throws OException
```

No description documented.

**Parameters**
- field -
- edit_string -

**Throws**
- OException

**AvsFunction:** SCRIPT_HMP_SetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { HistoricalMarketPrices h = HistoricalMarketPrices.newHMPDef(); h.setField(HMPDEFF_FIELD.HMPDefF_DEFN_NAME.toInt(), "My java definition 1"); int retn = h.setField(HMPDEFF_FIELD.HMPDefF_DATE_ENGINE_SEQ_ID.toInt(),Ref.getName(SHM_USR_TABLES_ENUM.DATE_SEQUENCE_TABLE,2)); if(retn) { OConsole.oprint("Success"); } else { OConsole.oprint("Failure"); } } }

### `setField`

```java
public int setField(int field, java.lang.String edit_string, int seq_num_1) throws OException
```

No description documented.

**Parameters**
- field -
- edit_string -
- seq_num_1 -

**Throws**
- OException

**AvsFunction:** SCRIPT_HMP_SetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { HistoricalMarketPrices h = HistoricalMarketPrices.newHMPDef(); h.setField(HMPDEFF_FIELD.HMPDefF_DEFN_NAME.toInt(), "My java definition 1"); int retn = h.setField(HMPDEFF_FIELD.HMPDefF_DATE_ENGINE_SEQ_ID.toInt(),Ref.getName(SHM_USR_TABLES_ENUM.DATE_SEQUENCE_TABLE,2)); if(retn) { OConsole.oprint("Success"); } else { OConsole.oprint("Failure"); } } }

### `setField`

```java
public int setField(int field, java.lang.String edit_string, int seq_num_1, int seq_num_2) throws OException
```

No description documented.

**Parameters**
- field -
- edit_string -
- seq_num_1 -
- seq_num_2 -

**Throws**
- OException

**AvsFunction:** SCRIPT_HMP_SetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { HistoricalMarketPrices h = HistoricalMarketPrices.newHMPDef(); h.setField(HMPDEFF_FIELD.HMPDefF_DEFN_NAME.toInt(), "My java definition 1"); h.setField(HMPDEFF_FIELD.HMPDefF_INS_QUERY.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.TRAN_QUERY_TABLE, 0)); int retn = h.setField(HMPDEFF_FIELD.HMPDefF_DATE_ENGINE_SEQ_ID.toInt(),Ref.getName(SHM_USR_TABLES_ENUM.DATE_SEQUENCE_TABLE,2)); if(retn) { OConsole.oprint("Success"); } else { OConsole.oprint("Failure"); } } }

### `setField`

```java
public int setField(int field, java.lang.String edit_string, int seq_num_1, int seq_num_2, int seq_num_3) throws OException
```

No description documented.

**Parameters**
- field -
- edit_string -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -

**Throws**
- OException

**AvsFunction:** SCRIPT_HMP_SetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { HistoricalMarketPrices h = HistoricalMarketPrices.newHMPDef(); h.setField(HMPDEFF_FIELD.HMPDefF_DEFN_NAME.toInt(), "My java definition 1"); h.setField(HMPDEFF_FIELD.HMPDefF_INS_QUERY.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.TRAN_QUERY_TABLE, 0)); h.setField(HMPDEFF_FIELD.HMPDefF_SAVE_FREQUENCY.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.HMPD_SAVE_FREQUENCY_TABLE,2)); int retn = h.setField(HMPDEFF_FIELD.HMPDefF_DATE_ENGINE_SEQ_ID.toInt(),Ref.getName(SHM_USR_TABLES_ENUM.DATE_SEQUENCE_TABLE,2)); if(retn) { OConsole.oprint("Success"); } else { OConsole.oprint("Failure"); } } }

### `setField`

```java
public int setField(int field, java.lang.String edit_string, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

No description documented.

**Parameters**
- field -
- edit_string -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -
- seq_num_4 -

**Throws**
- OException

**AvsFunction:** SCRIPT_HMP_SetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { HistoricalMarketPrices h = HistoricalMarketPrices.newHMPDef(); h.setField(HMPDEFF_FIELD.HMPDefF_DEFN_NAME.toInt(), "My java definition 1"); h.setField(HMPDEFF_FIELD.HMPDefF_INS_QUERY.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.TRAN_QUERY_TABLE, 0)); h.setField(HMPDEFF_FIELD.HMPDefF_SAVE_FREQUENCY.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.HMPD_SAVE_FREQUENCY_TABLE,2)); h.setField(HMPDEFF_FIELD.HMPDefF_REF_SOURCE.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.REF_SOURCE_TABLE,2)); int retn = h.setField(HMPDEFF_FIELD.HMPDefF_DATE_ENGINE_SEQ_ID.toInt(),Ref.getName(SHM_USR_TABLES_ENUM.DATE_SEQUENCE_TABLE,2)); if(retn) { OConsole.oprint("Success"); } else { OConsole.oprint("Failure"); } } }

### `setField`

```java
public int setField(int field, java.lang.String edit_string, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

Sets the field in a Historical Market Prices Definition to a specified value.

**Parameters**
- field - the field number to be updated, should belong to the enum HMPDEFF_FIELD edit_string The field value to be set in string format. If the field is a holiday list, edit_string will contain the holiday list in a '+' delimited string format. seq_num_1 Optional argument defaults to 0 seq_num_2 Optional argument defaults to -1 seq_num_2 Optional argument defaults to -1 seq_num_3 Optional argument defaults to -1 seq_num_4 Optional argument defaults to -1 seq_num_5 Optional argument defaults to -1
- edit_string -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -
- seq_num_4 -
- seq_num_5 -

**Returns:** 1 if the field was set successfully , 0 if not.

**Throws**
- OException

**AvsFunction:** SCRIPT_HMP_SetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { HistoricalMarketPrices h = HistoricalMarketPrices.newHMPDef(); h.setField(HMPDEFF_FIELD.HMPDefF_DEFN_NAME.toInt(), "My java definition 1"); h.setField(HMPDEFF_FIELD.HMPDefF_INS_QUERY.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.TRAN_QUERY_TABLE, 0)); h.setField(HMPDEFF_FIELD.HMPDefF_SAVE_FREQUENCY.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.HMPD_SAVE_FREQUENCY_TABLE,2)); h.setField(HMPDEFF_FIELD.HMPDefF_REF_SOURCE.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.REF_SOURCE_TABLE,2)); h.setField(HMPDEFF_FIELD.HMPDefF_HOL_LIST.toInt(), "NYC+LDN+FFT"); int retn = h.setField(HMPDEFF_FIELD.HMPDefF_DATE_ENGINE_SEQ_ID.toInt(),Ref.getName(SHM_USR_TABLES_ENUM.DATE_SEQUENCE_TABLE,2)); if(retn) { OConsole.oprint("Success"); } else { OConsole.oprint("Failure"); } } }

### `getField`

```java
public java.lang.String getField(int field) throws OException
```

No description documented.

**Parameters**
- field -

**Throws**
- OException

**AvsFunction:** SCRIPT_HMP_GetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int defn_id = 20232; HistoricalMarketPrices h = HistoricalMarketPrices.getHMPDef(defn_id); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_HOL_LIST.toInt())); } }

### `getField`

```java
public java.lang.String getField(int field, int seq_num_1) throws OException
```

No description documented.

**Parameters**
- field -
- seq_num_1 -

**Throws**
- OException

**AvsFunction:** SCRIPT_HMP_GetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int defn_id = 20232; HistoricalMarketPrices h = HistoricalMarketPrices.getHMPDef(defn_id); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_HOL_LIST.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_INS_QUERY.toInt())); } }

### `getField`

```java
public java.lang.String getField(int field, int seq_num_1, int seq_num_2) throws OException
```

No description documented.

**Parameters**
- field -
- seq_num_1 -
- seq_num_2 -

**Throws**
- OException

**AvsFunction:** SCRIPT_HMP_GetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int defn_id = 20232; HistoricalMarketPrices h = HistoricalMarketPrices.getHMPDef(defn_id); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_HOL_LIST.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_INS_QUERY.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_SAVE_FREQUENCY.toInt())); } }

### `getField`

```java
public java.lang.String getField(int field, int seq_num_1, int seq_num_2, int seq_num_3) throws OException
```

No description documented.

**Parameters**
- field -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -

**Throws**
- OException

**AvsFunction:** SCRIPT_HMP_GetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int defn_id = 20232; HistoricalMarketPrices h = HistoricalMarketPrices.getHMPDef(defn_id); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_HOL_LIST.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_INS_QUERY.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_SAVE_FREQUENCY.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_DATE_ENGINE_SEQ_ID.toInt())); } }

### `getField`

```java
public java.lang.String getField(int field, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

No description documented.

**Parameters**
- field -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -
- seq_num_4 -

**Throws**
- OException

**AvsFunction:** SCRIPT_HMP_GetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int defn_id = 20232; HistoricalMarketPrices h = HistoricalMarketPrices.getHMPDef(defn_id); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_HOL_LIST.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_INS_QUERY.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_SAVE_FREQUENCY.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_DATE_ENGINE_SEQ_ID.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_DEFN_NAME.toInt())); } }

### `getField`

```java
public java.lang.String getField(int field, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

Gets the value of a field in the string format in the historical Market Price Definiton. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- field - the field number whose value is to be displayed, should belong to the enum HMPDEFF_FIELD seq_num_1 side seq_num_2 Optional argument defaults to -1 seq_num_2 Optional argument defaults to -1 seq_num_3 Optional argument defaults to -1 seq_num_4 Optional argument defaults to -1 seq_num_5 Optional argument defaults to -1
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -
- seq_num_4 -
- seq_num_5 -

**Returns:** String representation of the field.

**Throws**
- OException

**AvsFunction:** SCRIPT_HMP_GetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int defn_id = 20232; HistoricalMarketPrices h = HistoricalMarketPrices.getHMPDef(defn_id); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_HOL_LIST.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_INS_QUERY.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_SAVE_FREQUENCY.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_DATE_ENGINE_SEQ_ID.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_DEFN_NAME.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_REF_SOURCE.toInt())); } }

### `hmpSave`

```java
public static int hmpSave( Table mktPrices) throws OException
```

Saves the market Prices obtained by a getMarketPrices call to the database.

**Parameters**
- mktPrices - A pointer to a table containing marketPrices returned by a call to getMarketPrices.

**Returns:** 1 if Saved successfully to the database, 0 if not.

**Throws**
- OException

**AvsFunction:** SCRIPT_HMP_Save

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int defnId = 20232; HistoricalMarketPrices hNew = HistoricalMarketPrices.getHMPDef(defnId); Table table = hNew.getMarketPrices(); int stat = HistoricalMarketPrices.hmpSave(table); if(stat == 1) { OConsole.oprint("Market Prices Saved successfully"); } else { OConsole.oprint("Error!"); } } }

### `getHMPDef`

```java
public static HistoricalMarketPrices getHMPDef(int defn_id) throws OException
```

Retrieves a Historical Market Prices Definition.

**Parameters**
- defn_id - Historical Market Prices definition id

**Returns:** A pointer to the Historical Market Prices Definition.

**Throws**
- OException

**AvsFunction:** SCRIPT_HMPDef_Get

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int defnId = 20232; HistoricalMarketPrices hNew = HistoricalMarketPrices.getHMPDef(defnId); Table table = hNew.getMarketPrices(); int stat = HistoricalMarketPrices.hmpSave(table); if(stat == 1) { OConsole.oprint("Market Prices Saved successfully"); } else { OConsole.oprint("Error!"); } } }

### `getHMPDefByName`

```java
public static HistoricalMarketPrices getHMPDefByName(java.lang.String defn_name) throws OException
```

Retrieves a Historical Market Prices Definition.

**Parameters**
- defn_name - Historical Market Prices definition name

**Returns:** A pointer to the Historical Market Prices Definition.

**Throws**
- OException

**AvsFunction:** SCRIPT_HMPDef_GetByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String defnName = "My HMPDEF"; HistoricalMarketPrices hNew = HistoricalMarketPrices.getHMPDefByName(defnName); Table table = hNew.getMarketPrices(); int stat = HistoricalMarketPrices.hmpSave(table); if(stat == 1) { OConsole.oprint("Market Prices Saved successfully"); } else { OConsole.oprint("Error!"); } } }

### `newHMPDef`

```java
public static HistoricalMarketPrices newHMPDef() throws OException
```

Creates a new Historical Market Prices definition with default values(zero).

**Returns:** A pointer to the Historical Market Prices Definition.

**Throws**
- OException

**AvsFunction:** HMPDef_New

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { HistoricalMarketPrices h = HistoricalMarketPrices.newHMPDef(); h.setField(HMPDEFF_FIELD.HMPDefF_DEFN_NAME.toInt(), "My java definition 1"); h.setField(HMPDEFF_FIELD.HMPDefF_INS_QUERY.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.TRAN_QUERY_TABLE, 0)); h.setField(HMPDEFF_FIELD.HMPDefF_SAVE_FREQUENCY.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.HMPD_SAVE_FREQUENCY_TABLE,2)); h.setField(HMPDEFF_FIELD.HMPDefF_REF_SOURCE.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.REF_SOURCE_TABLE,2)); h.setField(HMPDEFF_FIELD.HMPDefF_HOL_LIST.toInt(), "NYC+LDN+FFT"); h.saveHMPDef(); } }

### `retrieveMarketPrices`

```java
public static Table retrieveMarketPrices(int ref_source, int mkt_date) throws OException
```

Returns a table with the instruments for the given market date and reference source.

**Parameters**
- ref_source - Reference source id mkt_date Julian Market Date
- mkt_date -

**Returns:** The instrument market price

**Throws**
- OException

**AvsFunction:** SCRIPT_HMP_retrieveMarketPrices

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ins_num = 22734; int mkt_date = 39138; int ref_source = 4; double price = 0; Table priceTable = HistoricalMarketPrices.retrieveMarketPrices(mkt_date, ref_source); } }

### `retrieveMarketPriceForInsAndDate`

```java
public static Table retrieveMarketPriceForInsAndDate(int ref_source, int mkt_date, int ins_num) throws OException
```

Returns a table with the instrument and the market price for the given market date.

**Parameters**
- ref_source - Reference source id mkt_date Julian Market Date ins_num Instrument Number
- mkt_date -
- ins_num -

**Returns:** A table containing the instrument market price.

**Throws**
- OException - An OException will be thrown in the event of an error.

**AvsFunction:** SCRIPT_HMP_retrieveMarketPriceforInsandDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { HistoricalMarketPrices h = HistoricalMarketPrices.newHMPDef(); h.setField(HMPDEFF_FIELD.HMPDefF_DEFN_NAME.toInt(), defnName); h.setField(HMPDEFF_FIELD.HMPDefF_INS_QUERY.toInt(), "santosh1.query"); h.setField(HMPDEFF_FIELD.HMPDefF_SAVE_FREQUENCY.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.HMPD_SAVE_FREQUENCY_TABLE,0)); h.setField(HMPDEFF_FIELD.HMPDefF_REF_SOURCE.toInt(), "NYMEX"); h.saveHMPDef(); Table table = hNew.getMarketPrices(); if(table!=null) { int stat = HistoricalMarketPrices.hmpSave(table); if(stat == 1) { OConsole.oprint("Market Prices Saved successfully"); } else { OConsole.oprint("Error!"); } table.destroy(); } try { int insNum = 24999; int refSource = Ref.getValue(SHM_USR_TABLES_ENUM.REF_SOURCE_TABLE, "NYMEX"); int julianDate = OCalendar.convertYYYYMMDDToJd("20070228"); Table table3 = HistoricalMarketPrices.retrieveMarketPriceForInsAndDate(refSource, julianDate, insNum); table3.viewTable(); table3.destroy(); } catch(OException exception) { OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }

### `retrieveMarketPricesForInsandDateRange`

```java
public static Table retrieveMarketPricesForInsandDateRange(int ref_source, int mkt_start_date, int mkt_end_date, int ins_num) throws OException
```

Returns a table with the instrument and the market prices for the given date range.

**Parameters**
- ref_source - Reference source id mkt_start_date Julian Market Start Date mkt_end_date Julian Market End Date ins_num Instrument Number
- mkt_start_date -
- mkt_end_date -
- ins_num -

**Returns:** The instrument market prices for the given date range

**Throws**
- OException - An OException will be thrown in the event of an error.

**AvsFunction:** SCRIPT_HMP_retrieveMarketPricesforInsandDateRange

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { HistoricalMarketPrices h = HistoricalMarketPrices.newHMPDef(); h.setField(HMPDEFF_FIELD.HMPDefF_DEFN_NAME.toInt(), defnName); h.setField(HMPDEFF_FIELD.HMPDefF_INS_QUERY.toInt(), "santosh1.query"); h.setField(HMPDEFF_FIELD.HMPDefF_SAVE_FREQUENCY.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.HMPD_SAVE_FREQUENCY_TABLE,0)); h.setField(HMPDEFF_FIELD.HMPDefF_REF_SOURCE.toInt(), "NYMEX"); h.saveHMPDef(); Table table = hNew.getMarketPrices(); if(table!=null) { int stat = HistoricalMarketPrices.hmpSave(table); if(stat == 1) { OConsole.oprint("Market Prices Saved successfully"); } else { OConsole.oprint("Error!"); } table.destroy(); } try { int insNum = 24999; int refSource = Ref.getValue(SHM_USR_TABLES_ENUM.REF_SOURCE_TABLE, "NYMEX"); int fromjd = OCalendar.convertYYYYMMDDToJd("20070101"); int tojd = OCalendar.convertYYYYMMDDToJd("20070531"); Table table6 = HistoricalMarketPrices.retrieveMarketPricesForInsandDateRange(refSource, fromjd, tojd, insNum); table6.viewTable(); table6.destroy(); } catch(OException exception) { OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }

### `HMPDef_Destroy`

```java
public static void HMPDef_Destroy( HistoricalMarketPrices hmpdef)
```

No description documented.

**Parameters**
- hmpdef - HistoricalMarketPrices Definition.

**AvsFunction:** HMPDef_Destroy

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int defnId = 20232; HistoricalMarketPrices hNew = HistoricalMarketPrices.HMPDef_Destroy(defnId); Table priceTable = hNew.getMarketPrices(); for(int row = 1;row < table.getNumRows(); row++) { table.printRow(row); } } }

### `retrievePoolFactors`

```java
public static Table retrievePoolFactors(int ins_num) throws OException
```

This method retrieves pool factors from the historical market prices table for the given instrument number. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- ins_num - The instrument number.

**Returns:** Returns a table with the instrument pool factors on success and throws an OException on failure.

**Throws**
- OException - An OException is thrown if the operation fails.

**AvsFunction:** SCRIPT_HMP_retrievePoolFactors

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory(SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC) @PluginType(SCRIPT_TYPE_ENUM.MAIN_SCRIPT) public class HMPRetrievePoolFactors implements IScript { public void execute(IContainerContext context) throws OException { try { int insNum = 59483; String stdImpExpDefName = "hmpImportTest"; Ref.importEXPORTRunDefinition(stdImpExpDefName); Table poolFactorTable = HistoricalMarketPrices.retrievePoolFactors(insNum); poolFactorTable.viewTable(); } catch (OException e) { OConsole.oprint("HMPRetrievePoolFactors failed: " + e.getLocalizedMessage() + "\n"); } } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int defnId = 20232; HistoricalMarketPrices hNew = HistoricalMarketPrices.getHMPDef(defnId); Table priceTable = hNew.getMarketPrices(); for(int row = 1;row < table.getNumRows(); row++) { table.printRow(row); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { HistoricalMarketPrices h = HistoricalMarketPrices.newHMPDef(); h.setField(HMPDEFF_FIELD.HMPDefF_DEFN_NAME.toInt(), "My java definition 1"); h.setField(HMPDEFF_FIELD.HMPDefF_INS_QUERY.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.TRAN_QUERY_TABLE, 0)); h.setField(HMPDEFF_FIELD.HMPDefF_SAVE_FREQUENCY.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.HMPD_SAVE_FREQUENCY_TABLE,2)); h.setField(HMPDEFF_FIELD.HMPDefF_REF_SOURCE.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.REF_SOURCE_TABLE,2)); h.setField(HMPDEFF_FIELD.HMPDefF_HOL_LIST.toInt(), "NYC+LDN+FFT"); h.saveHMPDef(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { HistoricalMarketPrices h = HistoricalMarketPrices.newHMPDef(); h.setField(HMPDEFF_FIELD.HMPDefF_DEFN_NAME.toInt(), "My java definition 1"); int retn = h.setField(HMPDEFF_FIELD.HMPDefF_DATE_ENGINE_SEQ_ID.toInt(),Ref.getName(SHM_USR_TABLES_ENUM.DATE_SEQUENCE_TABLE,2)); if(retn) { OConsole.oprint("Success"); } else { OConsole.oprint("Failure"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { HistoricalMarketPrices h = HistoricalMarketPrices.newHMPDef(); h.setField(HMPDEFF_FIELD.HMPDefF_DEFN_NAME.toInt(), "My java definition 1"); h.setField(HMPDEFF_FIELD.HMPDefF_INS_QUERY.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.TRAN_QUERY_TABLE, 0)); int retn = h.setField(HMPDEFF_FIELD.HMPDefF_DATE_ENGINE_SEQ_ID.toInt(),Ref.getName(SHM_USR_TABLES_ENUM.DATE_SEQUENCE_TABLE,2)); if(retn) { OConsole.oprint("Success"); } else { OConsole.oprint("Failure"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { HistoricalMarketPrices h = HistoricalMarketPrices.newHMPDef(); h.setField(HMPDEFF_FIELD.HMPDefF_DEFN_NAME.toInt(), "My java definition 1"); h.setField(HMPDEFF_FIELD.HMPDefF_INS_QUERY.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.TRAN_QUERY_TABLE, 0)); h.setField(HMPDEFF_FIELD.HMPDefF_SAVE_FREQUENCY.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.HMPD_SAVE_FREQUENCY_TABLE,2)); int retn = h.setField(HMPDEFF_FIELD.HMPDefF_DATE_ENGINE_SEQ_ID.toInt(),Ref.getName(SHM_USR_TABLES_ENUM.DATE_SEQUENCE_TABLE,2)); if(retn) { OConsole.oprint("Success"); } else { OConsole.oprint("Failure"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { HistoricalMarketPrices h = HistoricalMarketPrices.newHMPDef(); h.setField(HMPDEFF_FIELD.HMPDefF_DEFN_NAME.toInt(), "My java definition 1"); h.setField(HMPDEFF_FIELD.HMPDefF_INS_QUERY.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.TRAN_QUERY_TABLE, 0)); h.setField(HMPDEFF_FIELD.HMPDefF_SAVE_FREQUENCY.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.HMPD_SAVE_FREQUENCY_TABLE,2)); h.setField(HMPDEFF_FIELD.HMPDefF_REF_SOURCE.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.REF_SOURCE_TABLE,2)); int retn = h.setField(HMPDEFF_FIELD.HMPDefF_DATE_ENGINE_SEQ_ID.toInt(),Ref.getName(SHM_USR_TABLES_ENUM.DATE_SEQUENCE_TABLE,2)); if(retn) { OConsole.oprint("Success"); } else { OConsole.oprint("Failure"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { HistoricalMarketPrices h = HistoricalMarketPrices.newHMPDef(); h.setField(HMPDEFF_FIELD.HMPDefF_DEFN_NAME.toInt(), "My java definition 1"); h.setField(HMPDEFF_FIELD.HMPDefF_INS_QUERY.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.TRAN_QUERY_TABLE, 0)); h.setField(HMPDEFF_FIELD.HMPDefF_SAVE_FREQUENCY.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.HMPD_SAVE_FREQUENCY_TABLE,2)); h.setField(HMPDEFF_FIELD.HMPDefF_REF_SOURCE.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.REF_SOURCE_TABLE,2)); h.setField(HMPDEFF_FIELD.HMPDefF_HOL_LIST.toInt(), "NYC+LDN+FFT"); int retn = h.setField(HMPDEFF_FIELD.HMPDefF_DATE_ENGINE_SEQ_ID.toInt(),Ref.getName(SHM_USR_TABLES_ENUM.DATE_SEQUENCE_TABLE,2)); if(retn) { OConsole.oprint("Success"); } else { OConsole.oprint("Failure"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int defn_id = 20232; HistoricalMarketPrices h = HistoricalMarketPrices.getHMPDef(defn_id); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_HOL_LIST.toInt())); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int defn_id = 20232; HistoricalMarketPrices h = HistoricalMarketPrices.getHMPDef(defn_id); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_HOL_LIST.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_INS_QUERY.toInt())); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int defn_id = 20232; HistoricalMarketPrices h = HistoricalMarketPrices.getHMPDef(defn_id); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_HOL_LIST.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_INS_QUERY.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_SAVE_FREQUENCY.toInt())); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int defn_id = 20232; HistoricalMarketPrices h = HistoricalMarketPrices.getHMPDef(defn_id); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_HOL_LIST.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_INS_QUERY.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_SAVE_FREQUENCY.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_DATE_ENGINE_SEQ_ID.toInt())); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int defn_id = 20232; HistoricalMarketPrices h = HistoricalMarketPrices.getHMPDef(defn_id); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_HOL_LIST.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_INS_QUERY.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_SAVE_FREQUENCY.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_DATE_ENGINE_SEQ_ID.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_DEFN_NAME.toInt())); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int defn_id = 20232; HistoricalMarketPrices h = HistoricalMarketPrices.getHMPDef(defn_id); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_HOL_LIST.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_INS_QUERY.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_SAVE_FREQUENCY.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_DATE_ENGINE_SEQ_ID.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_DEFN_NAME.toInt())); OConsole.oprint(h.getField(HMPDEFF_FIELD.HMPDefF_REF_SOURCE.toInt())); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int defnId = 20232; HistoricalMarketPrices hNew = HistoricalMarketPrices.getHMPDef(defnId); Table table = hNew.getMarketPrices(); int stat = HistoricalMarketPrices.hmpSave(table); if(stat == 1) { OConsole.oprint("Market Prices Saved successfully"); } else { OConsole.oprint("Error!"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String defnName = "My HMPDEF"; HistoricalMarketPrices hNew = HistoricalMarketPrices.getHMPDefByName(defnName); Table table = hNew.getMarketPrices(); int stat = HistoricalMarketPrices.hmpSave(table); if(stat == 1) { OConsole.oprint("Market Prices Saved successfully"); } else { OConsole.oprint("Error!"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ins_num = 22734; int mkt_date = 39138; int ref_source = 4; double price = 0; Table priceTable = HistoricalMarketPrices.retrieveMarketPrices(mkt_date, ref_source); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { HistoricalMarketPrices h = HistoricalMarketPrices.newHMPDef(); h.setField(HMPDEFF_FIELD.HMPDefF_DEFN_NAME.toInt(), defnName); h.setField(HMPDEFF_FIELD.HMPDefF_INS_QUERY.toInt(), "santosh1.query"); h.setField(HMPDEFF_FIELD.HMPDefF_SAVE_FREQUENCY.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.HMPD_SAVE_FREQUENCY_TABLE,0)); h.setField(HMPDEFF_FIELD.HMPDefF_REF_SOURCE.toInt(), "NYMEX"); h.saveHMPDef(); Table table = hNew.getMarketPrices(); if(table!=null) { int stat = HistoricalMarketPrices.hmpSave(table); if(stat == 1) { OConsole.oprint("Market Prices Saved successfully"); } else { OConsole.oprint("Error!"); } table.destroy(); } try { int insNum = 24999; int refSource = Ref.getValue(SHM_USR_TABLES_ENUM.REF_SOURCE_TABLE, "NYMEX"); int julianDate = OCalendar.convertYYYYMMDDToJd("20070228"); Table table3 = HistoricalMarketPrices.retrieveMarketPriceForInsAndDate(refSource, julianDate, insNum); table3.viewTable(); table3.destroy(); } catch(OException exception) { OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { HistoricalMarketPrices h = HistoricalMarketPrices.newHMPDef(); h.setField(HMPDEFF_FIELD.HMPDefF_DEFN_NAME.toInt(), defnName); h.setField(HMPDEFF_FIELD.HMPDefF_INS_QUERY.toInt(), "santosh1.query"); h.setField(HMPDEFF_FIELD.HMPDefF_SAVE_FREQUENCY.toInt(), Ref.getName(SHM_USR_TABLES_ENUM.HMPD_SAVE_FREQUENCY_TABLE,0)); h.setField(HMPDEFF_FIELD.HMPDefF_REF_SOURCE.toInt(), "NYMEX"); h.saveHMPDef(); Table table = hNew.getMarketPrices(); if(table!=null) { int stat = HistoricalMarketPrices.hmpSave(table); if(stat == 1) { OConsole.oprint("Market Prices Saved successfully"); } else { OConsole.oprint("Error!"); } table.destroy(); } try { int insNum = 24999; int refSource = Ref.getValue(SHM_USR_TABLES_ENUM.REF_SOURCE_TABLE, "NYMEX"); int fromjd = OCalendar.convertYYYYMMDDToJd("20070101"); int tojd = OCalendar.convertYYYYMMDDToJd("20070531"); Table table6 = HistoricalMarketPrices.retrieveMarketPricesForInsandDateRange(refSource, fromjd, tojd, insNum); table6.viewTable(); table6.destroy(); } catch(OException exception) { OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int defnId = 20232; HistoricalMarketPrices hNew = HistoricalMarketPrices.HMPDef_Destroy(defnId); Table priceTable = hNew.getMarketPrices(); for(int row = 1;row < table.getNumRows(); row++) { table.printRow(row); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory(SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC) @PluginType(SCRIPT_TYPE_ENUM.MAIN_SCRIPT) public class HMPRetrievePoolFactors implements IScript { public void execute(IContainerContext context) throws OException { try { int insNum = 59483; String stdImpExpDefName = "hmpImportTest"; Ref.importEXPORTRunDefinition(stdImpExpDefName); Table poolFactorTable = HistoricalMarketPrices.retrievePoolFactors(insNum); poolFactorTable.viewTable(); } catch (OException e) { OConsole.oprint("HMPRetrievePoolFactors failed: " + e.getLocalizedMessage() + "\n"); } } }
```

## Provenance

Embedded pages: `HistoricalMarketPrices.html`, `HistoricalMarketPrices_1.html`
