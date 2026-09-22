# CostOfGoods

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class CostOfGoods extends java.lang.Object`

In order to evaluate the pricing of goods, companies need information on all pricing and costs associated with a quantity of goods in storage.

## Constructors

### `CostOfGoods`

```java
public CostOfGoods()
```

No description documented.

## Methods

### `update`

```java
public static int update( Table cog_price_data) throws OException
```

Used to insert/update/delete rows for cost of goods associated with a nomination. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- cog_price_data - Table that contains all the columns of comm_schedule_cog_price + row_deleted, row_processed

**Returns:** Number of rows processed. This should equal the number of rows on the table.

**Throws**
- OException - OException can be thrown when it tries to access core code functions

**AvsFunction:** COG_DB_Update

**Example:** Table cog_price_data_table; cog_price_data_table = Table.tableNew("COG Data"); cog_price_data_table.addCol("deal_num", COL_TYPE_ENUM.COL_INT); cog_price_data_table.addCol("idx_subgroup", COL_TYPE_ENUM.COL_INT); cog_price_data_table.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); cog_price_data_table.addCol("end_date", COL_TYPE_ENUM.COL_DATE_TIME); cog_price_data_table.addCol("bav_quantity", COL_TYPE_ENUM.COL_DOUBLE); cog_price_data_table.addCol("bav_balance", COL_TYPE_ENUM.COL_DOUBLE); cog_price_data_table.addCol("unit_contract_price", COL_TYPE_ENUM.COL_DOUBLE); cog_price_data_table.addCol("unit_fee_price", COL_TYPE_ENUM.COL_DOUBLE); cog_price_data_table.addCol("unit_landed_cost_price", COL_TYPE_ENUM.COL_DOUBLE); cog_price_data_table.addCol("unit_cog_price", COL_TYPE_ENUM.COL_DOUBLE); cog_price_data_table.addCol("row_deleted", COL_TYPE_ENUM.COL_INT); // row_processed column will be set for every row processed cog_price_data_table.addCol("row_processed", COL_TYPE_ENUM.COL_INT); // Delete a row new_cog_row = cog_price_data_table.addRow(); cog_price_data_table.setInt("row_deleted", new_cog_row, 1); cog_price_data_table.setInt("delivery_id", new_cog_row, 12345); cog_price_data_table.setInt("deal_num", new_cog_row, 98765); // Add or update a row new_cog_row = cog_price_data_table.addRow(); cog_price_data_table.setInt("row_deleted", new_cog_row, 0); cog_price_data_table.setInt("delivery_id", new_cog_row, 23456); cog_price_data_table.setInt("deal_num", new_cog_row, 87654); cog_price_data_table.setInt("idx_subgroup", new_cog_row, -1); cog_price_data_table.setDouble("bav_quantity", new_cog_row, 1.1); cog_price_data_table.setDouble("bav_balance", new_cog_row, 1.2); cog_price_data_table.setDouble("unit_contract_price", new_cog_row, 1.3); cog_price_data_table.setDouble("unit_fee_price", new_cog_row, 1.4); cog_price_data_table.setDouble("unit_landed_cost_price", new_cog_row, 1.5); cog_price_data_table.setDouble("unit_cog_price", new_cog_row, 1.6); cog_price_data_table.setDateTimeByParts("end_date", new_cog_row, 30000, 0); // function returns number of rows processed num_cog_rows = CostOfGoods.update(cog_price_data_table); if (num_cog_rows != cog_price_data_table.getNumRows()) { // error condition }

### `getNomCosts`

```java
public static Table getNomCosts( Transaction from_tran, Transaction to_tran, int pay_receive, int delivery_id, int from_param_seq_num, int from_profile_seq_num, int endur_nom_type, int model_type_id, int start_date, int end_date, int nomination_type) throws OException
```

Breaks out contract price and fees for a given nomination based on the from and to transaction types

**Parameters**
- from_tran - Source transaction record
- to_tran - Destination transaction record
- pay_receive - Injections (0) / Withdrawals (1)
- delivery_id - Delivery ID of the nomination
- from_param_seq_num - The side associated with this nomination on source transaction
- from_profile_seq_num - The profile_seq_num associated with this nomination on source transaction
- endur_nom_type - The nomination type associated with this nomination
- model_type_id - The model type associated with this nomination
- start_date - Start date of the nomination
- end_date - End date of the nomination
- nomination_type - Nomination type

**Returns:** Returns a table with three columns, wacog_value, price_table and fee_table

**Throws**
- OException - OException can be thrown when it tries to access core code functions

**AvsFunction:** COG_GetNomCosts

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestWacog implements IScript { public void execute(IContainerContext context) throws OException { // Display Cost of Goods for Delivery ID 20400 from COMM-PHYS Deal 21293 (side 1) to COMM-STOR Deal 25705 // Movement Date of April 15, 2011 Transaction fromTran = Transaction.retrieve(21293); Transaction toTran = Transaction.retrieve(25705); int payReceive = 0; int deliveryId = 20400; int fromParamSeqNum = 1; int profileSeqNum = 9; // Profile seq num associated with April 15, 2011 int endurNomType = 3; // cMotion int modelTypeId = 0; int startDate = 40646; int endDate = 40647; int fxDate = 40800; int nominationType = 1; // Phys Nom Table costTable = CostOfGoods.getNomCosts(fromTran, toTran, payReceive, deliveryId, fromParamSeqNum, profileSeqNum, endurNomType, modelTypeId, startDate, endDate, nominationType, COG_FXCALC_METHOD_ENUM.COG_FXCALC_USE_FIXED_DATE_SPOT_ONLY.toInt(), fxDate); costTable.viewTable(); fromTran.destroy(); toTran.destroy(); costTable.destroy(); } }

### `getNomCosts`

```java
public static Table getNomCosts( Transaction from_tran, Transaction to_tran, int pay_receive, int delivery_id, int from_param_seq_num, int from_profile_seq_num, int endur_nom_type, int model_type_id, int start_date, int end_date, int nomination_type, COG_FXCALC_METHOD_ENUM fx_calc_method) throws OException
```

Breaks out contract price and fees for a given nomination based on the from and to transaction types

**Parameters**
- from_tran - Source transaction record
- to_tran - Destination transaction record
- pay_receive - Injections (0) / Withdrawals (1)
- delivery_id - Delivery ID of the nomination
- from_param_seq_num - The side associated with this nomination on source transaction
- from_profile_seq_num - The profile_seq_num associated with this nomination on source transaction
- endur_nom_type - The nomination type associated with this nomination
- model_type_id - The model type associated with this nomination
- start_date - Start date of the nomination
- end_date - End date of the nomination
- nomination_type - Nomination type
- fx_calc_method - Method used to determinate FX rate to use

**Returns:** Returns a table with three columns, wacog_value, price_table and fee_table

**Throws**
- OException - OException can be thrown when it tries to access core code functions

**AvsFunction:** COG_GetNomCosts

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestWacog implements IScript { public void execute(IContainerContext context) throws OException { // Display Cost of Goods for Delivery ID 20400 from COMM-PHYS Deal 21293 (side 1) to COMM-STOR Deal 25705 // Movement Date of April 15, 2011 Transaction fromTran = Transaction.retrieve(21293); Transaction toTran = Transaction.retrieve(25705); int payReceive = 0; int deliveryId = 20400; int fromParamSeqNum = 1; int profileSeqNum = 9; // Profile seq num associated with April 15, 2011 int endurNomType = 3; // cMotion int modelTypeId = 0; int startDate = 40646; int endDate = 40647; int fxDate = 40800; int nominationType = 1; // Phys Nom Table costTable = CostOfGoods.getNomCosts(fromTran, toTran, payReceive, deliveryId, fromParamSeqNum, profileSeqNum, endurNomType, modelTypeId, startDate, endDate, nominationType, COG_FXCALC_METHOD_ENUM.COG_FXCALC_USE_FIXED_DATE_SPOT_ONLY.toInt(), fxDate); costTable.viewTable(); fromTran.destroy(); toTran.destroy(); costTable.destroy(); } }

### `getNomCosts`

```java
public static Table getNomCosts( Transaction from_tran, Transaction to_tran, int pay_receive, int delivery_id, int from_param_seq_num, int from_profile_seq_num, int endur_nom_type, int model_type_id, int start_date, int end_date, int nomination_type, COG_FXCALC_METHOD_ENUM fx_calc_method, int fx_calc_date) throws OException
```

Breaks out contract price and fees for a given nomination based on the from and to transaction types MINIMUM_SYSTEM_VERSION: V100R2

**Parameters**
- from_tran - Source transaction record
- to_tran - Destination transaction record
- pay_receive - Injections (0) / Withdrawals (1)
- delivery_id - Delivery ID of the nomination
- from_param_seq_num - The side associated with this nomination on source transaction
- from_profile_seq_num - The profile_seq_num associated with this nomination on source transaction
- endur_nom_type - The nomination type associated with this nomination
- model_type_id - The model type associated with this nomination
- start_date - Start date of the nomination
- end_date - End date of the nomination
- nomination_type - Nomination type
- fx_calc_method - Method used to determinate FX rate to use
- fx_calc_date - Date to use for methods that value as of a single date

**Returns:** Returns a table with three columns, wacog_value, price_table and fee_table

**Throws**
- OException - OException can be thrown when it tries to access core code functions

**AvsFunction:** COG_GetNomCosts

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestWacog implements IScript { public void execute(IContainerContext context) throws OException { // Display Cost of Goods for Delivery ID 20400 from COMM-PHYS Deal 21293 (side 1) to COMM-STOR Deal 25705 // Movement Date of April 15, 2011 Transaction fromTran = Transaction.retrieve(21293); Transaction toTran = Transaction.retrieve(25705); int payReceive = 0; int deliveryId = 20400; int fromParamSeqNum = 1; int profileSeqNum = 9; // Profile seq num associated with April 15, 2011 int endurNomType = 3; // cMotion int modelTypeId = 0; int startDate = 40646; int endDate = 40647; int fxDate = 40800; int nominationType = 1; // Phys Nom Table costTable = CostOfGoods.getNomCosts(fromTran, toTran, payReceive, deliveryId, fromParamSeqNum, profileSeqNum, endurNomType, modelTypeId, startDate, endDate, nominationType, COG_FXCALC_METHOD_ENUM.COG_FXCALC_USE_FIXED_DATE_SPOT_ONLY.toInt(), fxDate); costTable.viewTable(); fromTran.destroy(); toTran.destroy(); costTable.destroy(); } }

## Source examples

```java
Table cog_price_data_table; cog_price_data_table = Table.tableNew("COG Data"); cog_price_data_table.addCol("deal_num", COL_TYPE_ENUM.COL_INT); cog_price_data_table.addCol("idx_subgroup", COL_TYPE_ENUM.COL_INT); cog_price_data_table.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); cog_price_data_table.addCol("end_date", COL_TYPE_ENUM.COL_DATE_TIME); cog_price_data_table.addCol("bav_quantity", COL_TYPE_ENUM.COL_DOUBLE); cog_price_data_table.addCol("bav_balance", COL_TYPE_ENUM.COL_DOUBLE); cog_price_data_table.addCol("unit_contract_price", COL_TYPE_ENUM.COL_DOUBLE); cog_price_data_table.addCol("unit_fee_price", COL_TYPE_ENUM.COL_DOUBLE); cog_price_data_table.addCol("unit_landed_cost_price", COL_TYPE_ENUM.COL_DOUBLE); cog_price_data_table.addCol("unit_cog_price", COL_TYPE_ENUM.COL_DOUBLE); cog_price_data_table.addCol("row_deleted", COL_TYPE_ENUM.COL_INT); // row_processed column will be set for every row processed cog_price_data_table.addCol("row_processed", COL_TYPE_ENUM.COL_INT); // Delete a row new_cog_row = cog_price_data_table.addRow(); cog_price_data_table.setInt("row_deleted", new_cog_row, 1); cog_price_data_table.setInt("delivery_id", new_cog_row, 12345); cog_price_data_table.setInt("deal_num", new_cog_row, 98765); // Add or update a row new_cog_row = cog_price_data_table.addRow(); cog_price_data_table.setInt("row_deleted", new_cog_row, 0); cog_price_data_table.setInt("delivery_id", new_cog_row, 23456); cog_price_data_table.setInt("deal_num", new_cog_row, 87654); cog_price_data_table.setInt("idx_subgroup", new_cog_row, -1); cog_price_data_table.setDouble("bav_quantity", new_cog_row, 1.1); cog_price_data_table.setDouble("bav_balance", new_cog_row, 1.2); cog_price_data_table.setDouble("unit_contract_price", new_cog_row, 1.3); cog_price_data_table.setDouble("unit_fee_price", new_cog_row, 1.4); cog_price_data_table.setDouble("unit_landed_cost_price", new_cog_row, 1.5); cog_price_data_table.setDouble("unit_cog_price", new_cog_row, 1.6); cog_price_data_table.setDateTimeByParts("end_date", new_cog_row, 30000, 0); // function returns number of rows processed num_cog_rows = CostOfGoods.update(cog_price_data_table); if (num_cog_rows != cog_price_data_table.getNumRows()) { // error condition }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestWacog implements IScript { public void execute(IContainerContext context) throws OException { // Display Cost of Goods for Delivery ID 20400 from COMM-PHYS Deal 21293 (side 1) to COMM-STOR Deal 25705 // Movement Date of April 15, 2011 Transaction fromTran = Transaction.retrieve(21293); Transaction toTran = Transaction.retrieve(25705); int payReceive = 0; int deliveryId = 20400; int fromParamSeqNum = 1; int profileSeqNum = 9; // Profile seq num associated with April 15, 2011 int endurNomType = 3; // cMotion int modelTypeId = 0; int startDate = 40646; int endDate = 40647; int fxDate = 40800; int nominationType = 1; // Phys Nom Table costTable = CostOfGoods.getNomCosts(fromTran, toTran, payReceive, deliveryId, fromParamSeqNum, profileSeqNum, endurNomType, modelTypeId, startDate, endDate, nominationType, COG_FXCALC_METHOD_ENUM.COG_FXCALC_USE_FIXED_DATE_SPOT_ONLY.toInt(), fxDate); costTable.viewTable(); fromTran.destroy(); toTran.destroy(); costTable.destroy(); } }
```

## Provenance

Embedded pages: `CostOfGoods.html`, `CostOfGoods_1.html`
