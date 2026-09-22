# Import

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Import extends ImportBase`

This class provides an import functionality for the standard import interface.

## Constructors

### `Import`

```java
public Import()
```

No description documented.

## Methods

### `insertBar`

```java
public static Table insertBar( Table table) throws OException
```

Using bar data from the given table, inserts a bar into the bars database table. If an error is found, an error message is generated in an error table and returned. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to a table with one row containing the details of a bar to be imported.

**Throws**
- OException

**AvsFunction:** IMPORT_InsertBar

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table import_table = Util.NULL_TABLE; Table error_table; String name2 = ""; String inventory_ref2 = ""; double weight2 = 0; double fineness2 = 0; int custodian2 = 0; int account2 = 0; int unit2 = 0; int pmtl_currency2 = 0; int date_of_receipt2 = 0; int deal_tracking_num2 = 0; int event_num2 = 0; int bar_status2 = 0; error_table = Import.insertBar(import_table); import_table.setString("name", 1, name2); import_table.setString("inventory_ref", 1, inventory_ref2); import_table.setDouble("weight", 1, weight2); import_table.setDouble("fineness", 1, fineness2); import_table.setInt("custodian", 1, custodian2); import_table.setInt("account", 1, account2); import_table.setInt("unit", 1, unit2); import_table.setInt("pmtl_currency", 1, pmtl_currency2); import_table.setDateTimeByParts("date_of_receipt", 1, date_of_receipt2, 0); import_table.setInt("deal_tracking_num", 1, deal_tracking_num2); import_table.setInt("event_num", 1, event_num2); import_table.setInt("bar_status", 1, bar_status2); error_table = Import.insertBar(import_table); } }

### `createBarTable`

```java
public static Table createBarTable() throws OException
```

This function creates a table to be filled with bar information. It is then passed to insertBar which validates the table and inserts into the database. GUI: This function is used in conjunction with insertBar (). This feature saves bar to the database and can be done in Operations->Bar Management. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** IMPORT_CreateBarTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table error_table, import_table; import_table = Import.createBarTable(); import_table.addRow(); //Fill table error_table = Import.insertBar(import_table); error_table.destroy(); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table import_table = Util.NULL_TABLE; Table error_table; String name2 = ""; String inventory_ref2 = ""; double weight2 = 0; double fineness2 = 0; int custodian2 = 0; int account2 = 0; int unit2 = 0; int pmtl_currency2 = 0; int date_of_receipt2 = 0; int deal_tracking_num2 = 0; int event_num2 = 0; int bar_status2 = 0; error_table = Import.insertBar(import_table); import_table.setString("name", 1, name2); import_table.setString("inventory_ref", 1, inventory_ref2); import_table.setDouble("weight", 1, weight2); import_table.setDouble("fineness", 1, fineness2); import_table.setInt("custodian", 1, custodian2); import_table.setInt("account", 1, account2); import_table.setInt("unit", 1, unit2); import_table.setInt("pmtl_currency", 1, pmtl_currency2); import_table.setDateTimeByParts("date_of_receipt", 1, date_of_receipt2, 0); import_table.setInt("deal_tracking_num", 1, deal_tracking_num2); import_table.setInt("event_num", 1, event_num2); import_table.setInt("bar_status", 1, bar_status2); error_table = Import.insertBar(import_table); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table error_table, import_table; import_table = Import.createBarTable(); import_table.addRow(); //Fill table error_table = Import.insertBar(import_table); error_table.destroy(); } }
```

## Provenance

Embedded pages: `Import.html`, `Import_1.html`
