# Power

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Power extends java.lang.Object`

This class provides functionality for dealing with power scheduling and management.

## Constructors

### `Power`

```java
public Power()
```

No description documented.

## Methods

### `getInvoiceDeliveryDates`

```java
public static Table getInvoiceDeliveryDates(int tran_num, int param_seq_num, int profile_seq_num) throws OException
```

This function returns the total billable amount for the given transaction / profile aggregated by volume_type. It is typically used in the invoice / confirmation scripts to determine what the invoice amount should be based on the volume_type of the deal. The table contains the price, total amount, total volume, time frames for each volume type that is present on the tran_schedule_details for the given deal. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- tran_num - the tran_num of the transaction to invoice.
- param_seq_num - the parameter (side) for which the billable amount is desired. NOTE: Always set this to 0 for power
- profile_seq_num - the profile / settlement period for the information desired.

**Throws**
- OException

**AvsFunction:** PWR_GetInvoiceDeliveryDates

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Table billable_table; tran_num = 10000; // retrieve the billing details for the 1st profile... billable_table = Power.getInvoiceDeliveryDates(tran_num, 0, 0); billable_table.viewTable(); } }

### `getProfileDeliveryDates`

```java
public static Table getProfileDeliveryDates(int tran_num, int param_seq_num, int profile_seq_num) throws OException
```

This function returns the total billable amount for the given transaction / profile as found in the tran_schedule_details. It is typically used in the invoice / confirmation scripts to determine what the invoice amount should be based on the volume_type of the deal. The table contains the price, total amount, total volume, time frames for each volume type that is present on the tran_schedule_details for the given deal. This function is similar to getInvoiceDeliveryDates , but it does not aggregate the results by volume_type. It can potentially have multiple rows per volume_type. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num - the tran_num of the transaction to invoice.
- param_seq_num - the parameter (side) for which the billable amount is desired. NOTE: Always set this to 0 for power
- profile_seq_num - the profile / settlement period for which the information is desired for

**Throws**
- OException

**AvsFunction:** PWR_GetProfileDeliveryDates

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Table billable_table; tran_num = 10000; // retrieve the billing details for the 1st profile... billable_table = Power.getProfileDeliveryDates(tran_num, 0, 0); billable_table.viewTable(); } }

### `getBillingAmount`

```java
public static Table getBillingAmount(int tran_num, int param_seq_num, int profile_seq_num) throws OException
```

This function returns the total billable amount for the given transaction / profile as found in the tran_schedule_details_view. It is typically used in the invoice / confirmation scripts to determine what the invoice amount should be based on the volume_type of the deal. The table contains the price, total amount, total volume, time frames for each volume type that is present on the tran_schedule_details for the given deal. This function is similar to getProfileDeliveryDates , but it uses the tran_schedule_details_view table instead and shows a finer granularity for the billable amount. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num - the tran_num of the transaction to invoice.
- param_seq_num - the parameter (side) for which the billable amount is desired. NOTE: Always set this to 0 for power.
- profile_seq_num - the profile / settlement period for which the information is desired for

**Throws**
- OException

**AvsFunction:** PWR_GetBillingAmount

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Table billable_table; tran_num = 10000; // retrieve the billing details for the 1st profile... billable_table = Power.getBillingAmount(tran_num, 0, 0); billable_table.viewTable(); } }

### `expandProductTable`

```java
public static Table expandProductTable(int product_id, int include_empty_rows) throws OException
```

This function returns a table with all the relevant information that pertains to the power product that is specified. It has all the days where this product delivers and its corresponding price band information. It is similar to the product / matrix definition screen that is found in the Admin Mgr. If include_empty_rows is set to TRUE, then rows where there are no delivery is also displayed (similar to the setup screen in Admin Mgr). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- product_id - the product requested.
- include_empty_rows - TRUE / FALSE indicating whether or not to include empty rows in the table for hours where there is no delivery.

**Throws**
- OException

**AvsFunction:** PWR_ExpandProductTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int product_id = 10000; // 5 x 16 Table product_table; product_table = Power.expandProductTable(product_id, 0); } }

### `dayisInBitmap`

```java
public static int dayisInBitmap(int date_encoding, int weekday) throws OException
```

This function determines whether or not a given day of the week is applicable for a given schedule. The date_encoding field is the field from the tran_schedule table and the weekday field is a value from 0 to 13 indicating the days of the week including holidays. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- date_encoding - the encrypted date_encoding field that is found in the tran_schedule table
- weekday - a value from 0 to 13 indicating the days of the week. It has the following valid values: 0 - Sunday 1 - Monday 2 - Tuesday 3 - Wed ... 6 - Saturaday 7 - Holidays on Sunday 8 - Holidays on Monday 9 - Holidays on Tuesday ... 13 - Holidays on Saturday

**Throws**
- OException

**AvsFunction:** day_is_in_bitmap

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int date_encoding; int tran_num; Table tran_schedule_table; Transaction tran_data = Util.NULL_TRAN; Instrument ins_data; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins_data = tran_data.getInsFromTran(); tran_schedule_table = ins_data.tranScheduleToTable(); date_encoding = tran_schedule_table.getInt("date_encoding", 1); if (Power.dayisInBitmap(date_encoding, 0) != 0) //Sunday { // There is delivery on Sundays.... } } }

### `hourisInBitmap`

```java
public static int hourisInBitmap(int hour_encoding, int hour_ending) throws OException
```

This function determines whether or not a given hour in a day is applicable for a given schedule. The hour_encoding field is the field from the tran_schedule table and the hour_ending is a value from 1 to 24 indicating the hours of any given day. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- hour_encoding - the encrypted hour_encoding field that is found in the tran_schedule table.
- hour_ending - a value from 1 to 24 indicating the hours of any given day.

**Throws**
- OException

**AvsFunction:** hour_is_in_bitmap

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int hour_encoding; int tran_num; Table tran_schedule_table; Transaction tran_data = Util.NULL_TRAN; Instrument ins_data; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num + "\n"); Util.exitFail(); } ins_data = tran_data.getInsFromTran(); tran_schedule_table = ins_data.tranScheduleToTable(); hour_encoding = tran_schedule_table.getInt("hour_encoding", 1); if (Power.hourisInBitmap(hour_encoding, 1) != 0) // 00:00 - 01:00 { // There is delivery on the 1st hour.... } } }

### `minuteisInBitmap`

```java
public static int minuteisInBitmap(int minute_encoding, int minute_ending) throws OException
```

This function determines whether or not a given interval in an hour is applicable for a given schedule. The minute_encoding field is the field from the tran_schedule table and the minute_ending field is a value from 1 to 20 indicating the various intervals in an hour. The valid range of values for minute_ending is dependant on the increment_type for the corresponding row in the tran_schedule table. For example, for an PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_15_MINUTE, minute_ending can be 1, 2, 3, or 4 for each quarter of a given hour. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- minute_encoding - the encrypted minute_encoding field that is found in the tran_schedule table.
- minute_ending - a value from 1 to 20 indicating the interval for a given hour. Dependant of the increment_type of the schedule.

**Throws**
- OException

**AvsFunction:** minute_is_in_bitmap

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int increment_type, minute_encoding, tran_num; Table tran_schedule_table; Transaction tran_data = Util.NULL_TRAN; Instrument ins_data; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num + "\n"); Util.exitFail(); } ins_data = tran_data.getInsFromTran(); tran_schedule_table = ins_data.tranScheduleToTable(); minute_encoding = tran_schedule_table.getInt("minute_encoding", 1); increment_type = tran_schedule_table.getInt("increment_type", 1); if (increment_type == PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_30_MINUTE.toInt()) { if (Power.minuteisInBitmap (minute_encoding, 1) != 0) // 1st half hour of a given hour { // There is delivery on the 1st half hour.... } if (Power.minuteisInBitmap (minute_encoding, 2) != 0) // 2nd half hour of a given hour { // There is delivery on the 2nd half hour.... } } } }

### `gettotalSecondsFromIncrementType`

```java
public static int gettotalSecondsFromIncrementType( PWR_INCREMENT_TYPE_ENUM increment_type) throws OException
```

For the given system defined increment_type, this function returns the total number of seconds that are present in that increment. See pwr_increment_type_enumerations. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- increment_type - one of the predefined increment types that is set up in the system. Valid values are: PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_60_MINUTE PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_30_MINUTE PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_20_MINUTE PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_15_MINUTE PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_10_MINUTE PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_05_MINUTE

**Throws**
- OException

**AvsFunction:** get_total_seconds_from_increment_type

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { PWR_INCREMENT_TYPE_ENUM increment_type; int total_seconds; increment_type = PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_15_MINUTE; // determine how many seconds there are in 15 Minutes.... total_seconds = Power.gettotalSecondsFromIncrementType(increment_type); } }

### `regenerateScheduleDetails`

```java
public static int regenerateScheduleDetails( Transaction tran) throws OException
```

This function regenerates the tran_schedule_details of a given deal back to its original state when the deal was first entered. It is primarily used to remove any scheduled / imported volumes and put the tran_schedule_details back to its primary state. NOTE: You must call dailyVolumeAdjustment after calling this function. Please see dailyVolumeAdjustment for further information. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran - A pointer to the transaction in memory for which schedule details will be regenerated.

**Throws**
- OException

**AvsFunction:** PWR_RegenerateScheduleDetails

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, retval; Transaction tran_data = Util.NULL_TRAN; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } tran_num = 10000; retval = Power.regenerateScheduleDetails(tran_data); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // Error regenerating schedules... } else { retval = Power.dailyVolumeAdjustment(tran_data); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // Error updating profiles / parameter... } } } }

### `regeneratePriceBands`

```java
public static int regeneratePriceBands( Transaction tran) throws OException
```

This function recomputes the aggregated price band fields that is found in the primary input screen for power, based on the tran_schedule table for the deal. It is primary used to make sure that the price band tables are in-sync with the deal. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran - the tran regenerating the price bands.

**Throws**
- OException

**AvsFunction:** PWR_RegeneratePriceBands

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, retval; Transaction tran_data = Util.NULL_TRAN; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException oerr) { OConsole.oprint("Failed to retrieve transaction " + tran_num + "\n"); Util.exitFail(); } try { Power.regeneratePriceBands(tran_data); } catch (OException oerr) { OConsole.oprint("Error regenerating price bands.\n"); Util.exitFail(); } OConsole.oprint("SUCCESS\n"); } }

### `dailyVolumeAdjustment`

```java
public static int dailyVolumeAdjustment( Transaction tran) throws OException
```

Updates the database profile records of the Power deal represented by the given transaction pointer. This function should only be used after using the regenerateScheduleDetails function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran - A pointer to the transaction in memory for which profile details will be updated in the database.

**Throws**
- OException

**AvsFunction:** PWR_DailyVolumeAdjustment

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, retval; Transaction tran_data = Util.NULL_TRAN; try { tran_data = Transaction.retrieve(tran_num); } catch (OException oerr) { OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } tran_num = 10000; retval = Power.regenerateScheduleDetails(tran_data); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // Error regenerating schedules... } else { retval = Power.dailyVolumeAdjustment(tran_data); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // Error updating profiles / parameter... } } } }

### `regeneratePwrProfileAux`

```java
public static int regeneratePwrProfileAux( Transaction tran) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran -

**Throws**
- OException

**AvsFunction:** PWR_RegeneratePwrProfileAux

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran = Util.NULL_TRAN; tran_num = 53430; try { tran = Transaction.retrieve(tran_num); } catch (OException oerr) { OConsole.oprint("Failed to retrieve transaction " + tran_num + "\n"); Util.exitFail(); } try { Power.regeneratePwrProfileAux(tran); } catch (OException oerr) { OConsole.oprint ("\nUnable to regenerate transaction: " + tran_num + "\n"); Util.exitFail(); } OConsole.oprint("SUCCESS\n"); } }

### `regeneratePwrProfileAux`

```java
public static int regeneratePwrProfileAux( Transaction tran, int apply_diffs) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran -
- apply_diffs -

**Throws**
- OException

**AvsFunction:** PWR_RegeneratePwrProfileAux

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, apply_diffs; Transaction tran = Util.NULL_TRAN; tran_num = 53430; apply_diffs = 1; try { tran = Transaction.retrieve(tran_num); } catch (OException oerr) { OConsole.oprint("Failed to retrieve transaction " + tran_num + "\n"); Util.exitFail(); } try { Power.regeneratePwrProfileAux(tran, apply_diffs); } catch (OException oerr) { OConsole.oprint ("\nUnable to regenerate transaction: " + tran_num + "\n"); Util.exitFail(); } OConsole.oprint("SUCCESS\n"); } }

### `regeneratePwrProfileAux`

```java
public static int regeneratePwrProfileAux( Transaction tran, int apply_diffs, int save_results) throws OException
```

This function takes a Transaction and normalizes its profile_aux structure. Normalizing ensures that profile_aux structures across parameters all have the same number of records. This is essential to price a power deal correctly. After the normalizing is successful, the new profile_aux records are saved to the database. This function regenerates the pwr profile_aux structure and then re-blobs the instrument. This function only updates PWR deals. Security: User must have security BLOB_INS_FROM_SCRIPT(3030) to use this function. GUI: This feature is not available from the GUI. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran - This is a transaction. The function checks and returns if the tran is NULL.
- apply_diffs -
- save_results -

**Throws**
- OException

**AvsFunction:** PWR_RegeneratePwrProfileAux

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, apply_diffs, save_results; Transaction tran = Util.NULL_TRAN; tran_num = 53430; apply_diffs = 1; save_results = 1; try { tran = Transaction.retrieve(tran_num); } catch (OException oerr) { OConsole.oprint("Failed to retrieve transaction " + tran_num + "\n"); Util.exitFail(); } try { Power.regeneratePwrProfileAux(tran, apply_diffs,save_results); } catch (OException oerr) { OConsole.oprint ("\nUnable to regenerate transaction: " + tran_num + "\n"); Util.exitFail(); } OConsole.oprint("SUCCESS\n"); } }

### `regenerateProfileAuxGivenTranNum`

```java
public static int regenerateProfileAuxGivenTranNum(int tran_num) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num -

**Throws**
- OException

**AvsFunction:** PWR_RegenerateProfileAuxGivenTranNum

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; tran_num = 12345; try { Power.regenerateProfileAuxGivenTranNum(tran_num); } catch (OException oerr) { OConsole.oprint ("\nUnable to regenerate transaction: " + tran_num + "\n"); Util.exitFail(); } OConsole.oprint("SUCCESS\n"); } }

### `regenerateProfileAuxGivenTranNum`

```java
public static int regenerateProfileAuxGivenTranNum(int tran_num, int apply_diffs) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num -
- apply_diffs -

**Throws**
- OException

**AvsFunction:** PWR_RegenerateProfileAuxGivenTranNum

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, apply_diffs; tran_num = 12345; apply_diffs = 1; try { Power.regenerateProfileAuxGivenTranNum(tran_num, apply_diffs); } catch (OException oerr) { OConsole.oprint ("\nUnable to regenerate transaction: " + tran_num + "\n"); Util.exitFail(); } OConsole.oprint("SUCCESS\n"); } }

### `regenerateProfileAuxGivenTranNum`

```java
public static int regenerateProfileAuxGivenTranNum(int tran_num, int apply_diffs, int save_results) throws OException
```

The function regenerates the profile aux records of a power deal. This is a maintenance only function that can be run if the profile aux records are not in sync with the deal. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num - int , the tran_number of the deal you want to change
- apply_diffs - int , TRUE or FALSE, should a difference be done to see what changes are done. If no differences have been encountered, then the transaction is NOT modified. Default is FALSE.
- save_results - int , TRUE or FALSE, should the transaction be saved to the database after regenerated.

**Throws**
- OException

**AvsFunction:** PWR_RegenerateProfileAuxGivenTranNum

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, apply_diffs, save_results; tran_num = 12345; apply_diffs = 1; save_results = 1; try { Power.regenerateProfileAuxGivenTranNum(tran_num, apply_diffs,save_results); } catch (OException oerr) { OConsole.oprint ("\nUnable to regenerate transaction: " + tran_num + "\n"); Util.exitFail(); } OConsole.oprint("SUCCESS\n"); } }

### `createStandardTransactionSchedule`

```java
public static Table createStandardTransactionSchedule( Transaction pTran, Table pTable) throws OException
```

This function imports a new standard schedule (schedule data as seen in the schedule screen) for the transaction. This effects the positions of the corresponding transaction. The transaction MUST be re-inserted into the database for the effect to be saved (an amendment process must take place). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pTran - A pointer to the transaction in memory for which a standard schedule will be saved in the database.
- pTable - A table containing the standard schedule information to be used. The table must have the following columns: price(COL_TYPE_ENUM.COL_DOUBLE) - the price; price_band(COL_TYPE_ENUM.COL_INT) - the price band id.

**Throws**
- OException

**AvsFunction:** PWR_CreateStandardTransactionSchedule

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, new_row; Transaction tran_data = Util.NULL_TRAN; Table external_schedule_table, tran_schedule_table; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num + "\n"); Util.exitFail(); } external_schedule_table = Table.tableNew(); external_schedule_table.addCol("price", COL_TYPE_ENUM.COL_DOUBLE); external_schedule_table.addCol("price_band", COL_TYPE_ENUM.COL_INT); new_row = external_schedule_table.addRow(); external_schedule_table.setDouble("price", new_row, 50.00); external_schedule_table.setInt("price_band", new_row, 20001); // Off-Peak tran_schedule_table = Power.createStandardTransactionSchedule(tran_data, external_schedule_table); try { tran_data.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception) { OConsole.oprint("Insert by status failed.\n"); tran_data.destroy(); external_schedule_table.destroy(); } } }

### `createCustomTransactionSchedule`

```java
public static Table createCustomTransactionSchedule( Transaction pTran, Table pTable) throws OException
```

Updates the database with the custom transaction schedule information given in custom_sched_tbl for the Power deal represented by the given transaction pointer. This function is typically used for importing deal information from an external system into the system. Import can be performed with or without GMT date time information. GMT date time information should be included in custom_sched_tbl if the user needs to import different prices/volumes at the same local time on the day light savig date. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- pTran - A pointer to the transaction in memory for which a custom schedule will be saved in the database.
- pTable - A table containing the custom schedule information to be used. The table must have the following columns: (Without GMT date time information for the day light saving date) start_date (COL_TYPE_ENUM.COL_INT), the start date in Julian date form; end_date (COL_TYPE_ENUM.COL_INT), the end date in Julian date form; price (COL_TYPE_ENUM.COL_DOUBLE), the price; volume (COL_TYPE_ENUM.COL_DOUBLE), the volume; date_encode (COL_TYPE_ENUM.COL_INT), the date encoding bit map value; time_encode (COL_TYPE_ENUM.COL_INT), the time encoding bit map value; price_band (COL_TYPE_ENUM.COL_INT), the price band id. OR (With GMT date time information for the day light saving date) loc_start_date_time (COL_TYPE_ENUM.COL_DATE_TIME), the local start date time in date time form; loc_end_date_time (COL_TYPE_ENUM.COL_DATE_TIME), the local end date time in date time form; gmt_start_date_time (COL_TYPE_ENUM.COL_DATE_TIME), the GMT start date time in date time form; gmt_end_date_time (COL_TYPE_ENUM.COL_DATE_TIME), the GMT end date time in date time form; price (COL_TYPE_ENUM.COL_DOUBLE), the price; volume (COL_TYPE_ENUM.COL_DOUBLE), the volume; date_encode (COL_TYPE_ENUM.COL_INT), the date encoding bit map value; time_encode (COL_TYPE_ENUM.COL_INT), the time encoding bit map value; price_band (COL_TYPE_ENUM.COL_INT), the price band id.

**Throws**
- OException

**AvsFunction:** PWR_CreateCustomTransactionSchedule

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Math; import com.olf.openjvs.fnd.OCalendarBase; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, new_row; Transaction tran_data = Util.NULL_TRAN; Table external_schedule_table, tran_schedule_table; int date = OCalendar.today (); int weekday = OCalendarBase.getDayOfWeek(date); int date_encode = (int)Math.mathPower(2.0, (double)weekday); tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num + "\n"); Util.exitFail(); } int time_zone = tran_data.getFieldInt(TRANF_FIELD.TRANF_TIME_ZONE, 0); if(OCalendarBase.dateIsDaylightSavings (date, time_zone) == 0) { external_schedule_table = Table.tableNew(); external_schedule_table.addCol("start_date", COL_TYPE_ENUM.COL_INT); external_schedule_table.addCol("end_date", COL_TYPE_ENUM.COL_INT); external_schedule_table.addCol("price", COL_TYPE_ENUM.COL_DOUBLE); external_schedule_table.addCol("volume", COL_TYPE_ENUM.COL_DOUBLE); external_schedule_table.addCol("date_encode", COL_TYPE_ENUM.COL_INT); external_schedule_table.addCol("hour_encode", COL_TYPE_ENUM.COL_INT); external_schedule_table.addCol("price_band", COL_TYPE_ENUM.COL_INT); external_schedule_table.addCol("minute_encode", COL_TYPE_ENUM.COL_INT); external_schedule_table.addCol("increment_type", COL_TYPE_ENUM.COL_INT); new_row = external_schedule_table.addRow(); external_schedule_table.setInt("start_date", new_row, date); external_schedule_table.setInt("end_date", new_row, date); external_schedule_table.setDouble("price", new_row, 50.00); external_schedule_table.setDouble("volume", new_row, 100.00); external_schedule_table.setInt("price_band", new_row, 20001); // Off-Peak external_schedule_table.setInt("date_encode", new_row, date_encode); external_schedule_table.setInt("hour_encode", new_row, 1); // 00:00 - 01:00 external_schedule_table.setInt("increment_type", new_row, PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_60_MINUTE.toInt()); external_schedule_table.setInt("minute_encode", new_row, 1); // 1st hour of the hour } else { external_schedule_table = Table.tableNew(); external_schedule_table.addCol("loc_start_date_time", COL_TYPE_ENUM.COL_DATE_TIME); external_schedule_table.addCol("loc_end_date_time", COL_TYPE_ENUM.COL_DATE_TIME); external_schedule_table.addCol("gmt_start_date_time", COL_TYPE_ENUM.COL_DATE_TIME); external_schedule_table.addCol("gmt_end_date_time", COL_TYPE_ENUM.COL_DATE_TIME); external_schedule_table.addCol("price", COL_TYPE_ENUM.COL_DOUBLE); external_schedule_table.addCol("volume", COL_TYPE_ENUM.COL_DOUBLE); external_schedule_table.addCol("date_encode", COL_TYPE_ENUM.COL_INT); external_schedule_table.addCol("hour_encode", COL_TYPE_ENUM.COL_INT); external_schedule_table.addCol("price_band", COL_TYPE_ENUM.COL_INT); external_schedule_table.addCol("minute_encode", COL_TYPE_ENUM.COL_INT); external_schedule_table.addCol("increment_type", COL_TYPE_ENUM.COL_INT); ODateTime locStartDateTime = new ODateTime(date, 0); ODateTime locEndDateTime = new ODateTime(); ODateTime gmtDateTime = new ODateTime(); ODateTime gmtStartDateTime = new ODateTime(); ODateTime gmtEndDateTime = new ODateTime(); locStartDateTime.convertToGMT(gmtDateTime, time_zone); int hour_end, hour_encode; for (int hour = 1; hour <= 4; hour++) { gmtDateTime.addHoursToDateTime(gmtStartDateTime, hour-1); gmtDateTime.addHoursToDateTime(gmtEndDateTime, hour); gmtStartDateTime.convertFromGMT(locStartDateTime, time_zone, 0); gmtEndDateTime.convertFromGMT(locEndDateTime, time_zone, 1); hour_end = (locStartDateTime.getTime() / 3600) + 1; hour_encode = Power.stringToHourEncoding(Integer.toString(hour_end)); new_row = external_schedule_table.addRow(); external_schedule_table.setDateTime("loc_start_date_time", new_row, locStartDateTime); external_schedule_table.setDateTime("loc_end_date_time", new_row, locEndDateTime); external_schedule_table.setDateTime("gmt_start_date_time", new_row, gmtStartDateTime); external_schedule_table.setDateTime("gmt_end_date_time", new_row, gmtEndDateTime); external_schedule_table.setDouble("price", new_row, 50.00*hour); external_schedule_table.setDouble("volume", new_row, 100.00*hour); external_schedule_table.setInt("price_band", new_row, 20001); // Off-Peak external_schedule_table.setInt("date_encode", new_row, date_encode); external_schedule_table.setInt("hour_encode", new_row, hour_encode); external_schedule_table.setInt("increment_type", new_row, PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_60_MINUTE.toInt()); external_schedule_table.setInt("minute_encode", new_row, 1); // 1st hour of the hour } locStartDateTime.destroy(); locEndDateTime.destroy(); gmtDateTime.destroy(); gmtStartDateTime.destroy(); gmtEndDateTime.destroy(); } tran_schedule_table = Power.createCustomTransactionSchedule(tran_data, external_schedule_table); try { tran_data.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception) { OConsole.oprint("Insert by status failed.\n"); tran_data.destroy(); external_schedule_table.destroy(); } } }

### `createPositionPage`

```java
public static void createPositionPage() throws OException
```

Function Not Supported. This is an Openlink internal function and should not be used by scripters. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** PWR_Create_Position_Page

**Example:** Function Not Supported. This is an Openlink internal function and should not be used by scripters.

### `dateEncodingToString`

```java
public static java.lang.String dateEncodingToString(int date_encoding) throws OException
```

Converts the given date encoding bit map value to a string representing the days of the week and holiday days of the week that are represented in the value. For example, a date_encoding value of 15 will result in the string "SUN,MON,TUE,WED". A date_encoding value of129 will result in the string "SUN,HSUN" meaning power delivery on Sundays and Sunday holidays. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- date_encoding - The date encoding bit map value that is to be converted.

**Throws**
- OException

**AvsFunction:** PWR_DateEncodingToString

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_encoding_str, hour_encoding_str, min_str; int date_encoding, hour_encoding, min_encode; date_encoding_str = Power.dateEncodingToString (15); OConsole.oprint(date_encoding_str); hour_encoding_str = Power.hourEncodingToString(15); OConsole.oprint (hour_encoding_str); min_str = Power.minuteEncodingToString(15,PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_10_MINUTE); OConsole.oprint(min_str); date_encoding = Power.stringToDateEncoding("SUN,MON,TUE,WED"); OConsole.oprint(date_encoding); hour_encoding = Power.stringToHourEncoding("1,3-4,6"); OConsole.oprint(hour_encoding); min_encode = Power.stringToMinuteEncoding("1-4",PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_10_MINUTE); OConsole.oprint(min_encode); } }

### `hourEncodingToString`

```java
public static java.lang.String hourEncodingToString(int hour_encoding) throws OException
```

Converts the given hour encoding bit map value to a string representing the hours of the day that are represented in the value. For example, an hour_encoding value of 15 will result in the string "1-4" meaning power delivery during the hours ending at 1, 2, 3,and 4 AM (i.e. from midnight to 4AM). An hour_encoding value of 12582919 will result in the string "1-3,23-24" meaning power delivery during the hours ending at 1, 2, 3, 23, and 24 (i.e. from midnight to 3AM and from 10PM to midnight). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- hour_encoding - The hour encoding bit map value that is to be converted.

**Throws**
- OException

**AvsFunction:** PWR_HourEncodingToString

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_encoding_str, hour_encoding_str, min_str; int date_encoding, hour_encoding, min_encode; date_encoding_str = Power.dateEncodingToString (15); OConsole.oprint(date_encoding_str); hour_encoding_str = Power.hourEncodingToString(15); OConsole.oprint(hour_encoding_str); min_str = Power.minuteEncodingToString(15,PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_10_MINUTE); OConsole.oprint(min_str); date_encoding = Power.stringToDateEncoding("SUN,MON,TUE,WED"); OConsole.oprint(date_encoding); hour_encoding = Power.stringToHourEncoding("1,3-4,6"); OConsole.oprint(hour_encoding); min_encode = Power.stringToMinuteEncoding("1-4",PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_10_MINUTE); OConsole.oprint(min_encode); } }

### `minuteEncodingToString`

```java
public static java.lang.String minuteEncodingToString(int minute_encoding, PWR_INCREMENT_TYPE_ENUM increment) throws OException
```

Converts the given minute encoding bit map value to a string representing the valid segments of an hour that are represented in the value based on the given increment type. If any of the hour segments represented in the minute encoding value are invalid for the given increment type, those segments will not appear in the string. For example, a minute_encoding value of 6 with increment_type=2 (15 minute segments) will result in the string "2-3" meaning power delivery during hour segments 2 and 3 (i.e. from HH:15 to HH:45 for this increment type). However, since there are only two 30 minute segments in an hour, if increment_type=4(30 minute segments), the function will return the string "2" meaning power delivery only during hour segment 2 (i.e. from HH:30 to the end of the hour for this increment type) because segment 3 is not valid for this increment type. See pwr_increment_type_enumerations. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- minute_encoding - The minute encoding bit map value that is to be converted.
- increment - The increment type to be used for determining the validity of an hour segment. See pwr_increment_type_enumerations for valid values and the segment sizes they represent.

**Throws**
- OException

**AvsFunction:** PWR_MinuteEncodingToString

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_encoding_str, hour_encoding_str, min_str; int date_encoding, hour_encoding, min_encode; date_encoding_str = Power.dateEncodingToString(15); OConsole.oprint(date_encoding_str); hour_encoding_str = Power.hourEncodingToString(15); OConsole.oprint (hour_encoding_str); min_str = Power.minuteEncodingToString(15, PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_10_MINUTE); OConsole.oprint(min_str); date_encoding = Power.stringToDateEncoding("SUN,MON,TUE,WED"); OConsole.oprint(date_encoding); hour_encoding = Power.stringToHourEncoding("1,3-4,6"); OConsole.oprint(hour_encoding); min_encode = Power.stringToMinuteEncoding("1-4", PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_10_MINUTE); OConsole.oprint(min_encode); } }

### `stringToDateEncoding`

```java
public static int stringToDateEncoding(java.lang.String string) throws OException
```

Takes a string representing the days of the week and holiday days of the week during which power is to be delivered and returns the equivalent date encoding bit map value. For example, the string,"SUN,MON,TUE,WED" will result in the integer 15 which is the date encoding bit map value that represents those days. The string,"SUN,HSUN" will result in the integer 129, the date encoding bitmap value that represents Sundays and Sunday holidays. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- string - A string representing the days of the week and holiday days of the week for which a date encoding value is to be returned.

**Throws**
- OException

**AvsFunction:** PWR_StringToDateEncoding

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_encoding_str, hour_encoding_str, min_str; int date_encoding, hour_encoding, min_encode; date_encoding_str = Power.dateEncodingToString (15); OConsole.oprint(date_encoding_str); hour_encoding_str = Power.hourEncodingToString(15); OConsole.oprint(hour_encoding_str); min_str = Power.minuteEncodingToString(15, PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_10_MINUTE); OConsole.oprint(min_str); date_encoding = Power.stringToDateEncoding("SUN,MON,TUE,WED"); OConsole.oprint(date_encoding); hour_encoding = Power.stringToHourEncoding("1,3-4,6"); OConsole.oprint(hour_encoding); min_encode = Power.stringToMinuteEncoding("1-4", PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_10_MINUTE); OConsole.oprint(min_encode); } }

### `stringToHourEncoding`

```java
public static int stringToHourEncoding(java.lang.String string) throws OException
```

Takes a string representing the hours during which power is to be delivered and returns the equivalent hour encoding bit map value. For example, the string "1-4", meaning power delivery during the hours ending at 1, 2, 3, and 4 AM (i.e. from midnight to 4AM), will result in the integer 15 which is the hour encoding bit map value that represents those hours. The string, "1-3,23-24" meaning power delivery during the hours ending at 1, 2, 3, 23, and 24 (i.e. from midnight to 3AM and from 10PM to midnight) will result in the integer 12582919, the hour encoding bit map value that represents those hours. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- string - A string representing the hour ending values for which an hour encoding bit map value is to be returned.

**Throws**
- OException

**AvsFunction:** PWR_StringToHourEncoding

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_encoding_str, hour_encoding_str, min_str; int date_encoding, hour_encoding, min_encode; date_encoding_str = Power.dateEncodingToString(15); OConsole.oprint(date_encoding_str); hour_encoding_str = Power.hourEncodingToString(15); OConsole.oprint (hour_encoding_str); min_str = Power.minuteEncodingToString(15, PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_10_MINUTE); OConsole.oprint(min_str); date_encoding = Power.stringToDateEncoding("SUN,MON,TUE,WED"); OConsole.oprint(date_encoding); hour_encoding = Power.stringToHourEncoding("1,3-4,6"); OConsole.oprint(hour_encoding); min_encode = Power.stringToMinuteEncoding("1-4",PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_10_MINUTE); OConsole.oprint(min_encode); } }

### `stringToMinuteEncoding`

```java
public static int stringToMinuteEncoding(java.lang.String string, PWR_INCREMENT_TYPE_ENUM increment_type) throws OException
```

Takes a string representing the hour segments during which power is to be delivered and returns the equivalent minute encoding bit map value. If any of the hour segments represented in the string are invalid for the given increment type, the function will return an invalid minute encoding value. For example, the string "1-2,4" represents the hour segments 1, 2, and 4. These hour segments are valid if the increment type is 0, 1, or2 (representing segments sizes of 5, 10, or 15 minutes respectively) and the function will return the integer 11, the minute encoding value that represents these segments. However, one or more of these segments are not valid if the increment type is 3, 4, or 5 (representing segment sizes of 20,30, or 60 minutes respectively) so the function will return an invalid minute encoding value. See pwr_increment_type_enumerations. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- string - A string representing the hour segments for which a minute encoding bit map value is to be returned.
- increment_type - The increment type to be used for determining the validity of an hour segment. See pwr_increment_type_enumerations for valid values and the segment sizes they represent.

**Throws**
- OException

**AvsFunction:** PWR_StringToMinuteEncoding

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_encoding_str, hour_encoding_str, min_str; int date_encoding, hour_encoding, min_encode; date_encoding_str = Power.dateEncodingToString(15); OConsole.oprint(date_encoding_str); hour_encoding_str = Power.hourEncodingToString(15); OConsole.oprint (hour_encoding_str); min_str = Power.minuteEncodingToString(15, PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_10_MINUTE); OConsole.oprint(min_str); date_encoding = Power.stringToDateEncoding("SUN,MON,TUE,WED"); OConsole.oprint(date_encoding); hour_encoding = Power.stringToHourEncoding("1,3-4,6"); OConsole.oprint(hour_encoding); min_encode = Power.stringToMinuteEncoding("1-4",PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_10_MINUTE); OConsole.oprint(min_encode); } }

### `getAbsoluteStartTime`

```java
public static int getAbsoluteStartTime( Transaction tran, ODateTime datetime) throws OException
```

This function computes the ACTUAL starting time of delivery for the given transaction. It uses the tran_schedule (schedule data) to determine which day and which hour delivery first starts for the given deal. For example, if we have a 5x16 product that delivers from Sunday to Saturday, this function sets start_date_time to be Monday 6:00AM. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran - the transaction which you want the profiles and any other instrument-based information to be synced with the tran_schedule_details.
- datetime - the actual starting date/time of the schedule for the given deal.

**Throws**
- OException

**AvsFunction:** PWR_GetAbsoluteStartTime

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, retval; Transaction tran_data = Util.NULL_TRAN; ODateTime start_date_time; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } start_date_time = ODateTime.dtNew(); retval = Power.getAbsoluteStartTime (tran_data, start_date_time); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // Process failed... } else { // We now have the actual starting date time of the deal... } } }

### `getAbsoluteStopTime`

```java
public static int getAbsoluteStopTime( Transaction tran, ODateTime datetime) throws OException
```

This function computes the ACTUAL stopping time of delivery for the given transaction. It uses the tran_schedule (schedule data) to determine which day and which hour delivery actually stops for the given deal. For example, if we have a 5x16 product that delivers from Sunday to Saturday, this function sets stop_date_time to be Friday 10:00PM. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran - the transaction which you want the profiles and any other instrument-based information to be synced with the tran_schedule_details.
- datetime - the actual stopping date/time of the schedule for the given deal.

**Throws**
- OException

**AvsFunction:** PWR_GetAbsoluteStopTime

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, retval; Transaction tran_data = Util.NULL_TRAN, tran = Util.NULL_TRAN; ODateTime stop_date_time; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } stop_date_time = ODateTime.dtNew(); retval = Power.getAbsoluteStopTime (tran, stop_date_time); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // Process failed... } else { // We now have the actual stopping date time of the deal... } } }

### `getAbsoluteStartTimeForRow`

```java
public static int getAbsoluteStartTimeForRow( Transaction tran, Table tran_schedule_table, int row, ODateTime datetime) throws OException
```

This function computes the ACTUAL starting time of delivery for the given transaction and tran_schedule_table for the row specified. It uses the tran_schedule (schedule data) to determine which day and which hour delivery first starts for the given deal. For example, if we have a 5x16 product that delivers from Sunday to Saturday, with a separate row for each day, and row is set to 2, the function will return Monday 06:00 as the start date/time. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran - the transaction which you want the profiles and any other instrument-based information to be synced with the tran_schedule_details.
- tran_schedule_table - the tran_schedule_table for the given transaction.
- row - the row for which we want to compute the actual starting time.
- datetime - the actual starting date/time of the schedule for the given deal.

**Throws**
- OException

**AvsFunction:** PWR_GetAbsoluteStartTimeForRow

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran_data = Util.NULL_TRAN, tran = Util.NULL_TRAN; Instrument ins_data; Table tran_schedule_table; ODateTime start_date_time; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num + "\n"); Util.exitFail(); } ins_data = tran_data.getInsFromTran(); start_date_time = ODateTime.dtNew(); tran_schedule_table = ins_data.tranScheduleToTable(); try { Power.getAbsoluteStartTimeForRow(tran, tran_schedule_table, 2, start_date_time); } catch (OException oerr) { OConsole.oprint("Process Failed: Unable to determine absolute start time for row\n"); Util.exitFail(); } OConsole.oprint("We now have the actual starting date time of the deal..."); } }

### `getAbsoluteStopTimeForRow`

```java
public static int getAbsoluteStopTimeForRow( Transaction tran, Table tran_schedule_table, int row, ODateTime datetime) throws OException
```

This function computes the ACTUAL stopping time of delivery for the given transaction and tran_schedule_table for the row specified. It uses the tran_schedule (schedule data) to determine which day and which hour delivery stops for the given deal. For example, if we have a 5x16 product that delivers from Sunday to Saturday, with a separate row for each day, and row is set to 2, the function will return Monday 10:00PM as the stop date/time. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran - the transaction which you want the profiles and any other instrument-based information to be synced with the tran_schedule_details.
- tran_schedule_table - the tran_schedule_table for the given transaction.
- row - the row for which we want to compute the actual stopping time.
- datetime - the actual stopping date/time of the schedule for the given deal.

**Throws**
- OException

**AvsFunction:** PWR_GetAbsoluteStopTimeForRow

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran_data = Util.NULL_TRAN, tran = Util.NULL_TRAN; ODateTime stop_date_time; Instrument ins_data; Table tran_schedule_table; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException oerr) { OConsole.oprint("Failed to retrieve transaction " + tran_num + "\n"); Util.exitFail(); } ins_data = tran_data.getInsFromTran(); stop_date_time = ODateTime.dtNew(); tran_schedule_table = ins_data.tranScheduleToTable(); try { Power.getAbsoluteStopTimeForRow(tran, tran_schedule_table, 2, stop_date_time); } catch (OException oerr) { OConsole.oprint("Process Failed: Unable to determine absolute stop time for row\n"); Util.exitFail(); } OConsole.oprint("We now have the actual stoping date time of the deal..."); } }

### `exportPowerTables`

```java
public static int exportPowerTables(java.lang.String filename) throws OException
```

This function will dump the contents of the 9 power-related database tables (pwr_regions, pwr_nerc_regions, pwr_control_area, pwr_control_area_products, pwr_sub_ctl_area, pwr_connections, pwr_location_type, pwr_locations, & pwr_transmissions) to the specified file in standard .csv format. Security: Access Electricity Delivery (2997) GUI: Admin Manager --> Energy Administration --> Electricity Delivery --> File --> Export MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename - a pointer to the fully-qualified name of the export file. If the file exists, it will be overwritten.

**Throws**
- OException

**AvsFunction:** PWR_ExportPowerTables

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String importfile; int retval; importfile = "C://tmp//PowerGrid.csv"; retval = Power.exportPowerTables(importfile); } }

### `exportReferenceData`

```java
public static Table exportReferenceData() throws OException
```

This function will copy the contents of upto 12 power-related database tables (pwr_regions, pwr_nerc_regions, pwr_control_area, pwr_control_area_products, pwr_sub_ctl_area, pwr_connections, pwr_location_type, pwr_locations, pwr_transmissions, pwr_source_sink - if licensed, pwr_provider_phys_loss - if licensed & pwr_pricing_config) to memory-based tables. The column headings for each of these tables are shown below: 1)pwr_regions: region_id, region_name, user_id, last_update, inactive 2)pwr_nerc_regions: id_number, name,long_name, user_id, last_update 3)pwr_control_area:ctl_area_id, ctl_area_name, ctl_area_region, user_id, last_update, inactive, allow_transmission, transmission_index, control_area_info1, control_area_info2, control_area_info3, ctl_area_long_name, nerc_region_id, bunit, lentity 4)pwr_control_area_products: ctl_area_id, product_id 5)pwr_sub_ctl_area: id_number, name, long_name, region, ctl_area, user_id, last_update, inactive, info1, info2, info3 6)pwr_connections: connection_id, connection_name, user_id, last_update 7)pwr_location_type: location_type_id, location_type_name, user_id, last_update 8)pwr_locations: location_id, location_name, location_ctl_area, location_type, location_timezone, loc_interconnect_id, loc_value_index, loc_value_product, loc_tax_reference, user_id, last_update, inactive, default_pricing, location_info1, location_info2, location_info3, location_info4, location_info5, location_long_name, matrix_adjustment, loc_sub_ctrl_area_id 9)pwr_transmissions: transmission_id, src_pwr_location, dest_pwr_location, user_id, last_update, transmission_idx, loss 10) pwr_source_sink: retrieved only if licensed for OASIS ETag. 11) pwr_provider_phys_loss: retrieved only if licensed for OASIS ETag. 12) pwr_pricing_config: index_id, adjustment_id, valuation_product_id, daily_pricing_range, time_increment, user_id, last_update The caller is responsible for destroying the returned Table (along with it's sub tables). Security: Access Electricity Delivery (2997) MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** PWR_ExportReferenceData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table exportTable; exportTable = Power.exportReferenceData(); exportTable.viewTable(); } }

### `importPowerTables`

```java
public static int importPowerTables(java.lang.String filename) throws OException
```

This function will load the contents of properly formatted Power .csv import file into the 9 power-related database tables (pwr_regions, pwr_nerc_regions, pwr_control_area, pwr_control_area_products, pwr_sub_ctl_area, pwr_connections, pwr_location_type, pwr_locations, & pwr_transmissions). Security: Access Electricity Delivery (2997) GUI: Admin Manager --> Energy Administration --> Electricity Delivery--> File--> Import MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename - a pointer to the fully-qualified name of the import file.

**Throws**
- OException

**AvsFunction:** PWR_ImportPowerTables

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; String importFile = "C:\\tmp\\PowerGrid.csv"; ret = Power.importPowerTables(importFile); } }

### `importReferenceData`

```java
public static int importReferenceData( Table importTable) throws OException
```

This function will load the contents of properly formatted power-related memory-based tables into the power-related database tables (pwr_regions, pwr_nerc_regions, pwr_control_area, pwr_control_area_products, pwr_sub_ctl_area, pwr_connections, pwr_location_type, pwr_locations, & pwr_transmissions). The column headings for each of these tables are shown below: 1)pwr_regions: region_id, region_name, user_id, last_update, inactive 2)pwr_nerc_regions: id_number, name,long_name, user_id, last_update 3)pwr_control_area:ctl_area_id, ctl_area_name, ctl_area_region, user_id, last_update, inactive, allow_transmission, transmission_index, control_area_info1, control_area_info2, control_area_info3, ctl_area_long_name, nerc_region_id, bunit, lentity 4)pwr_control_area_products: ctl_area_id, product_id 5)pwr_sub_ctl_area: id_number, name, long_name, region, ctl_area, user_id, last_update, inactive, info1, info2, info3 6)pwr_connections: connection_id, connection_name, user_id, last_update 7)pwr_location_type: location_type_id, location_type_name, user_id, last_update 8)pwr_locations: location_id, location_name, location_ctl_area, location_type, location_timezone, loc_interconnect_id, loc_value_index, loc_value_product, loc_tax_reference, user_id, last_update, inactive, default_pricing, location_info1, location_info2, location_info3, location_info4, location_info5, location_long_name, matrix_adjustment, loc_sub_ctrl_area_id 9)pwr_transmissions: transmission_id, src_pwr_location, dest_pwr_location, user_id, last_update, transmission_idx, loss To add a new row to the database, leave the corresponding id value blank, it must be assigned by the system. The caller is responsible for destroying the importTable and its members. Security: Access Electricity Delivery (2997) MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- importTable - a pointer to a single-column table where each row value is a pointer to a power table. Each power table's name should be the same as the database table to which it pertains (e.g., "pwr_regions"). Each power table to be imported should have the same format as the corresponding database table.

**Throws**
- OException

**AvsFunction:** PWR_ImportReferenceData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table importTable, importTable1, importTable2, importTable3, importTable4, importTable5, importTable6, importTable7, importTable8, importTable9; //create import table with 1 column and 9 rows to hold sub tables importTable = Table.tableNew("Power Import Table"); importTable.addCol("import_tables", COL_TYPE_ENUM.COL_TABLE); importTable.addNumRows(9); //create import sub tables 1-9 //copy the relevant database table structures to the sub tables importTable1 = Table.tableNew("pwr_regions"); DBUserTable.structure(importTable1); importTable1.addRow(); importTable1.setString("region_name", 1, "Southwest"); importTable.setTable(1, 1, importTable1); importTable2 = Table.tableNew("pwr_nerc_regions"); DBUserTable.structure(importTable2); importTable2.addRow(); importTable2.setString("name", 1, "NE-NERC"); importTable2.setString("long_name", 1, "Northeastern NERC"); importTable.setTable(1, 2, importTable2); importTable3 = Table.tableNew("pwr_control_area"); DBUserTable.structure(importTable3); importTable3.addRow(); importTable3.setString("ctl_area_name", 1, "NAME1"); importTable3.setInt("ctl_area_region", 1, 20004); importTable3.setString("control_area_info1", 1, ""); importTable3.setString("control_area_info2", 1, ""); importTable3.setString("control_area_info3", 1, ""); importTable3.setString("ctl_area_long_name", 1, "NAME1-South"); importTable.setTable(1, 3, importTable3); importTable4 = Table.tableNew("pwr_control_area_products"); DBUserTable.structure(importTable4); importTable4.addRow(); importTable4.setInt("ctl_area_id", 1, 20008); importTable4.setInt("product_id", 1, 20009); importTable.setTable(1, 4, importTable4); importTable5 = Table.tableNew("pwr_sub_ctl_area"); DBUserTable.structure(importTable5); importTable5.addRow(); importTable5.setString("name", 1, "NAME2"); importTable5.setInt("ctl_area", 1, 20002); importTable5.setString("info1", 1, ""); importTable5.setString("info2", 1, ""); importTable5.setString("info3", 1, ""); importTable5.setString("long_name", 1, "NAME2-New Business"); importTable.setTable(1, 5, importTable5); importTable6 = Table.tableNew("pwr_connections"); DBUserTable.structure(importTable6); importTable6.addRow(); importTable6.setString("connection_name", 1, "NAME3"); importTable.setTable(1, 6, importTable6); importTable7 = Table.tableNew("pwr_location_type"); DBUserTable.structure(importTable7); importTable7.addRow(); importTable7.setString("location_type_name", 1, "Round"); importTable.setTable(1, 7, importTable7); importTable8 = Table.tableNew("pwr_locations"); DBUserTable.structure(importTable8); importTable8.addRow(); importTable8.setInt("location_id", 1, 20001); importTable8.setString("location_name", 1, "NAME4"); importTable.setTable(1, 8, importTable8); importTable9 = Table.tableNew("pwr_transmissions"); DBUserTable.structure(importTable9); importTable9.addRow(); importTable9.setInt("src_pwr_location", 1, 20035); importTable9.setInt("dest_pwr_location", 1, 20034); importTable9.setInt("transmission_idx", 1, 1020883); importTable.setTable(1, 9, importTable9); importTable.viewTable(); Power.importReferenceData(importTable); importTable.destroy(); } }

### `computeDeliveryHoursInPeriod`

```java
public static int computeDeliveryHoursInPeriod(int index_id, int price_band_id, int product_id, int start_date, int start_time, int end_date, int end_time) throws OException
```

This function computes the number of hours in the delivery period for the specified price_band and product between the specified start_date/start_time and the end_date/end_time. The holiday schedule and time zone for the calculation are taken from the specified index. If a price band of zero is specified, all delivery hours for the specified product will be included. The start_date and end_date must be specified as julian dates, and the start_time and end_time as seconds since midnight. The product may be either a Standard Power product or a Valuation Power product. This function does not work the same as the power position page equivalent for daylight savings (long and short days). Do not use timeframes that do not exist. 1) Valid timeframes for a long day is: 00:00 - 01:00 01:00 - 01:00 01:00 - 02:00 02:00 - 03:00 ... 2) Valid timeframes for a short day is: 00:00 - 01:00 01:00 - 03:00 03:00 - 04:00 04:00 - 05:00 .... 3) Since hour 2 doesn't exist, don't pass it to the function. The system should protect against this and it currently doesn't. computeDeliveryHoursInPeriod does not work for Custom products. It is necessary to use tran_schedule_details to derive the total MW from MWH. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- index_id - the index ID
- price_band_id - the price band ID
- product_id - the product ID
- start_date - delivery start date (Julian date)
- start_time - delivery start time (seconds past midnight)
- end_date - delivery end date (Julian date)
- end_time - delivery end time (seconds past midnight)

**Throws**
- OException

**AvsFunction:** PWR_ComputeDeliveryHoursInPeriod

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int intVolume, intIndexId, intProductId, intDay, intRunTotal; intIndexId = 1028127; intProductId = 20002; //baseload //intDay = 38436; //short day intDay = 38653; // long day OConsole.oprint("\n\n\nSTART\n"); intRunTotal = 0; for (int i = 1; i <= 24; i++) { intVolume = Power.computeDeliveryHoursInPeriod(intIndexId, 0, intProductId, intDay, (i-1)*60*60, intDay , i * 60 * 60); OConsole.oprint("\nHour Ending " + i + " : " + intVolume); intRunTotal = intRunTotal + intVolume; } OConsole.oprint("\n\nTotal Of Above = " + intRunTotal + "\n\n"); intVolume = Power.computeDeliveryHoursInPeriod(intIndexId, 0, intProductId, intDay, 0, intDay , 24*60*60); OConsole.oprint("\n\n\nTotal Via Function = " + intVolume + "\n"); OConsole.oprint("\n\nEND\n\n"); } }

### `importTimeZones`

```java
public static int importTimeZones( Table table) throws OException
```

Imports Time Zones and Time Schedules. Takes a table of tables containing time zones and time schedules. It saves the data in the time_zones and time_zone_cnvrt database tables. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table should have the following columns: time_zone_id COL_TYPE_ENUM.COL_INT time_zone_label COL_TYPE_ENUM.COL_STRING description COL_TYPE_ENUM.COL_STRING time_zone_cnvrt COL_TYPE_ENUM.COL_TABLE. time_zone_id should be left blank if it is a new time_zone. It will get populated with the new time_zone_ids. time_zone_cnvrt table should have the following columns: time_zone_id COL_TYPE_ENUM.COL_INT start_gmt_time COL_TYPE_ENUM.COL_DATE_TIME end_gmt_time COL_TYPE_ENUM.COL_DATE_TIME offset COL_TYPE_ENUM.COL_INT.

**Throws**
- OException

**AvsFunction:** PWR_ImportTimeZones

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pTimeZones; Table pTimeZoneConverts; Table pTest; pTimeZones = Table.tableNew("pTimeZones"); pTimeZones.addCol("time_zone_id", COL_TYPE_ENUM.COL_INT); pTimeZones.addCol("time_zone_label", COL_TYPE_ENUM.COL_STRING); pTimeZones.addCol("description", COL_TYPE_ENUM.COL_STRING); pTimeZones.addCol("time_zone_cnvrt", COL_TYPE_ENUM.COL_TABLE); pTimeZones.addNumRows(4); pTimeZones.setString("time_zone_label", 1, "One"); pTimeZones.setString("description", 1, "Import Test"); pTimeZones.setString("time_zone_label", 2, "Two"); pTimeZones.setString("description", 2, "Import Test"); pTimeZones.setString("time_zone_label", 3, "Three"); pTimeZones.setString("description", 3, "Import Test"); pTimeZones.setString("time_zone_label", 4, "Four"); pTimeZones.setString("description", 4, "Import Test"); pTimeZoneConverts = Table.tableNew("pTimeZoneConverts"); pTimeZoneConverts.addCol("time_zone_id",COL_TYPE_ENUM.COL_INT); pTimeZoneConverts.addCol("start_gmt_time",COL_TYPE_ENUM.COL_DATE_TIME); pTimeZoneConverts.addCol("end_gmt_time",COL_TYPE_ENUM.COL_DATE_TIME); pTimeZoneConverts.addCol("offset",COL_TYPE_ENUM.COL_INT); pTimeZoneConverts.addNumRows(1); pTimeZoneConverts.setDateTimeByParts("start_gmt_time", 1, OCalendar.getServerDate(), Util.timeGetServerTime()); pTimeZoneConverts.setDateTimeByParts("end_gmt_time", 1, OCalendar.getServerDate() + 1, Util.timeGetServerTime()); pTimeZoneConverts.setInt("offset", 1, 5); pTimeZones.setTable("time_zone_cnvrt", 1, pTimeZoneConverts); pTimeZones.setTable("time_zone_cnvrt", 2, pTimeZoneConverts.copyTable()); pTimeZones.setTable("time_zone_cnvrt", 3, pTimeZoneConverts.copyTable()); pTimeZones.setTable("time_zone_cnvrt", 4, pTimeZoneConverts.copyTable()); pTimeZones.viewTable(); Power.importTimeZones(pTimeZones); pTimeZones.viewTable(); pTest = Power.exportTimeZones(); pTest.viewTable(); pTest.destroy(); pTimeZones.destroy(); } }

### `exportTimeZones`

```java
public static Table exportTimeZones() throws OException
```

Exports Time Zones and Time Schedules. Populates a table in memory with data from the database tables time_zones and time_zone_cnvrt. GUI: Admin Mgr -> Energy Administration -> Time Zones MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** PWR_ExportTimeZones

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pTest; pTest = Power.exportTimeZones(); pTest.viewTable(); pTest.destroy(); } }

### `verifyPhysSchedules`

```java
public static int verifyPhysSchedules( Transaction tran) throws OException
```

This method will recalculate the schedules for a deal. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- tran - transaction pointer

**Returns:** On success, method returns normally to process next statement. On failure, method throws an OException

**Throws**
- OException

**AvsFunction:** pwr_verify_phys_schedules

**Example:** package com.customer.mikeg; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class mikegScript implements IScript { private Transaction tran_ptr = null; private int location, time_zone; private String str_Select; private String sDate; private Table tbl_TempSQL; private int deal_volume, deal_volume_type; private int jstartDate, jmatDate; public void execute(IContainerContext context) throws OException { OConsole.oprint( "\nIn test script!!!\n"); for (int i = 1; i <= OpService.retrieveNumTrans(); i++) { // Get a pointer to the Transaction tran_ptr = OpService.retrieveOriginalTran(i); location = tran_ptr.getFieldInt(TRANF_FIELD.TRANF_POR_LOCATION.toInt(), 0, ""); str_Select = " SELECT location_timezone from pwr_locations where location_id = " + location; tbl_TempSQL = Table.tableNew(); try { DBaseTable.execISql( tbl_TempSQL, str_Select ); } catch( OException oex ){ OConsole.oprint( "\nOException, unsuccessful database query, " + oex.getMessage() ); return; } if (tbl_TempSQL.getNumRows() <= 0) return; time_zone = tbl_TempSQL.getInt(1, 1); if (time_zone <= 0) { OConsole.oprint( "\n No time zone set up for this location\n"); return; } // get the start date and add 1 to it. Save it back. jstartDate = tran_ptr.getFieldInt( TRANF_FIELD.TRANF_START_DATE.toInt()); sDate = OCalendar.formatDateInt (jstartDate+1, DATE_FORMAT.DATE_FORMAT_MDY_SLASH); tran_ptr.setField(TRANF_FIELD.TRANF_START_DATE.toInt(), 0, "", sDate); // get the end (maturity date) and add 1 to it. Save it back. jmatDate = tran_ptr.getFieldInt( TRANF_FIELD.TRANF_MAT_DATE.toInt()); sDate = OCalendar.formatDateInt (jmatDate+1, DATE_FORMAT.DATE_FORMAT_MDY_SLASH); tran_ptr.setField(TRANF_FIELD.TRANF_MAT_DATE.toInt(), 0, "", sDate); // get the deal volume, add 5 MW and save it back deal_volume = tran_ptr.getFieldInt(TRANF_FIELD.TRANF_DEAL_VOLUME.toInt(), 0, ""); tran_ptr.setField(TRANF_FIELD.TRANF_DEAL_VOLUME.toInt(), 0, "", String.valueOf(deal_volume+5)); // get the deal volume_type, add toggle between Daily (1) and Hourly (0) deal_volume_type = tran_ptr.getFieldInt(TRANF_FIELD.TRANF_DEAL_VOLUME_TYPE.toInt(), 0, ""); if (deal_volume_type == 1) deal_volume_type = 0; // Hourly else deal_volume_type = 1; // Daily tran_ptr.setField(TRANF_FIELD.TRANF_DEAL_VOLUME_TYPE.toInt(), 0, "", deal_volume_type); // update the time zone to the time zone at the location of the deal. tran_ptr.setField(TRANF_FIELD.TRANF_TIME_ZONE.toInt(), 0, "", time_zone); try { Power.verifyPhysSchedules(tran_ptr); } catch (OException oerr) { OConsole.oprint("ERROR - unable to verify physical schedules....\n"); Util.exitFail(); } } OConsole.oprint("SUCCESS: physical schedules verified\n"); Util.exitSucceed(); } }

### `computeDeliveryHoursInPeriodSubHourly`

```java
public static double computeDeliveryHoursInPeriodSubHourly(int index_id, int price_band_id, int product_id, int start_date, int start_time, int end_date, int end_time) throws OException
```

No description documented.

**Throws**
- OException

### `fixupTSDBlobAndSaveTran`

```java
public static int fixupTSDBlobAndSaveTran(int tran_num) throws OException
```

Calls pwr_fixup_tsd_blob_and_save_tran() on the provided tran num - it will unpack the TSD Blobs for the given tran, find any data upgrades required based on the version, and save. It is not a complete re-blob, it will load adjust the data and save. If no data is altered but the blob version is not up to date, the blob version will be updated. Environment Variable - AB_POWER_FIXUP_TSD_BLOB_ON_LOAD must be enabled for full functionality - MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- tran_num - Tran Number

**Returns:** OLF_RETURN_SUCCEED / OLF_RETURN_APP_FAILURE

**Throws**
- OException

**AvsFunction:** PWR_FixupTSDBlobAndSaveTran

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class fixupTSDBlob implements IScript { public void execute(IContainerContext context) throws OException { int iTranNum, iReturnValue; iTranNum = 2367644; iReturnValue = Power.fixupTSDBlobAndSaveTran(iTranNum); } }

### `generateTransmissionPositions`

```java
public static Table generateTransmissionPositions(int query_id, ODateTime starting_period, ODateTime stopping_period, int time_zone, int increment_type, int date_sequence, Table query_parameter_table, Table timeframe_table, int losses_flag, int netting_flag) throws OException
```

This function generates transmission positions for all power deals in the specified query based on a side-by-side basis. Only physical deals are supported. The timeframe table will contain all the periods where the positions have been broken down by (hour, day, month, date sequence). Prerequisites: The timeframes table must be allocated with a tableNew without any columns before calling the function. See sample script for more info. Note: This function is only supported in the context of RTPE and APM MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- query_id - int, query_id of all transactions we want to report positions on
- starting_period - ODateTime *, the starting date/time we want positions for
- stopping_period - ODateTime *, the stopping date/time we want positions for
- time_zone - int, in which time-zone are we reporting the positions on
- increment_type - int, what is the granularity of the hourly positions we want, set it to NOT_FOUND if you want the positions using a date-sequence
- date_sequence - int , if you do not want hourly / sub-hourly positions, then specifiy a date-sequence to determine how you want to break up the positions
- query_parameter_table - Table , table with additional query that can limit or pull additional columns for position management (see sample script for more info)
- timeframe_table - Table , table with a break-down of the timeframes we are displaying.
- losses_flag - If set, calculates losses
- netting_flag - If set, does netting for POR/POD

**Returns:** On success, a Table Pointer is returned with position information On Failure an OException or Exception is thrown.

**Throws**
- OException

**AvsFunction:** SCRIPT_power_generate_transmission_positions_given_query_id

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DEV_group_test implements IScript { private int mode; public void execute(IContainerContext context) throws OException { setMode (1); do_main(); } public void do_main () throws OException { int query_id = GetQueryID (); ODateTime starting_period = GetStartingPeriod (); ODateTime stopping_period = GetStoppingPeriod (); int time_zone = GetTimeZone (); int increment_type = GetIncrementType(); int date_sequence = GetDateSequence(); int valuation_product = GetValProduct(); int date_format = DATE_FORMAT.DATE_FORMAT_DEFAULT.toInt(); int date_locale = DATE_LOCALE.DATE_LOCALE_DEFAULT.toInt(); int time_format = TIME_FORMAT.TIME_FORMAT_HM24.toInt(); int do_losses = GetLosses(); int do_netting = GetNetting(); Table query_criteria_table= GetCriteriaTable(); Table timeframes_table = GetTimeFrameTable(); Table output; try { output = Power.generateTransmissionPositions(query_id, starting_period, stopping_period, time_zone, increment_type, date_sequence, query_criteria_table, timeframes_table, do_losses, do_netting); } }catch(OException oe) { OConsole.oprint("Error message: " + oe.getMessage() + "\n"); query_criteria_table.destroy(); timeframes_table.destroy(); CleanQueryID(query_id); return; } output.viewTable (); output.destroy(); query_criteria_table.destroy(); timeframes_table.destroy(); CleanQueryID(query_id); } int GetQueryID () throws OException { int query_id; Table t = Table.tableNew("tran_nums"); t.addCol("tran_num", COL_TYPE_ENUM.COL_INT); switch (getMode()) { case 0: t.addRow(); t.setInt(1,1,36311); break; case 1: t.addRow(); t.setInt(1,1,36311); t.addRow(); t.setInt(1,2,36312); t.addRow(); t.setInt(1,3,36520); t.addRow(); t.setInt(1,4,36521); t.addRow(); t.setInt(1,4,25255); break; } query_id = Query.tableQueryInsert(t, 1 ); t.destroy(); return query_id; } void CleanQueryID (int query_id) throws OException { Query.clear(query_id); return; } ODateTime GetStartingPeriod() throws OException { ODateTime starting_period; int jd = 40131; starting_period = ODateTime.dtNew(); starting_period.setDateTime(jd, 0); return starting_period; } ODateTime GetStoppingPeriod() throws OException { ODateTime stopping_period; int jd = 40132; stopping_period = ODateTime.dtNew(); stopping_period.setDateTime(jd, 0); return stopping_period; } int GetTimeZone () throws OException { return 1001; } int GetIncrementType() throws OException { return 5; } int GetDateSequence() throws OException { return 0; } int GetValProduct() throws OException { return 0; } int GetLosses () throws OException { return 1; } int GetNetting () throws OException { return 0; } Table GetCriteriaTable() throws OException { int row; Table query_criteria_table; query_criteria_table = Table.tableNew("Query Criteria Table"); query_criteria_table.addCol( "query_type", COL_TYPE_ENUM.COL_INT); query_criteria_table.addCol( "query_what_str", COL_TYPE_ENUM.COL_STRING); query_criteria_table.addCol( "query_from_str", COL_TYPE_ENUM.COL_STRING); query_criteria_table.addCol( "query_where_str", COL_TYPE_ENUM.COL_STRING); switch (getMode()) { case 0: case 1: row = query_criteria_table.addRow(); query_criteria_table.setInt( 1 , row, 0); query_criteria_table.setString( 2 , row, ""); query_criteria_table.setString( 3 , row, ""); query_criteria_table.setString( 4 , row, " and ins_parameter.fx_flt = 1 "); row = query_criteria_table.addRow(); query_criteria_table.setInt( 1 , row, 1); query_criteria_table.setString( 2 , row, ""); query_criteria_table.setString( 3 , row, ""); query_criteria_table.setString( 4 , row, ""); row = query_criteria_table.addRow(); query_criteria_table.setInt( 1 , row, 2); query_criteria_table.setString( 2 , row, ""); query_criteria_table.setString( 3 , row, ""); query_criteria_table.setString( 4 , row, ""); break; } return query_criteria_table; } Table GetTimeFrameTable() throws OException { Table timeframes_table; timeframes_table = Table.tableNew("Time Frames"); return timeframes_table; } public int getMode() { return mode; } public void setMode(int mode) { this.mode = mode; } }

### `generateTransmissionPositions`

```java
public static Table generateTransmissionPositions(int query_id, ODateTime starting_period, ODateTime stopping_period, int time_zone, int increment_type, int date_sequence, Table query_parameter_table, Table timeframe_table, int losses_flag, int netting_flag, int source_license_encoding) throws OException
```

This function generates transmission positions for all power deals in the specified query based on a side-by-side basis. Only physical deals are supported. The timeframe table will contain all the periods where the positions have been broken down by (hour, day, month, date sequence). Prerequisites: The timeframes table must be allocated with a tableNew without any columns before calling the function. See sample script for more info. Note: This function is only supported in the context of RTPE and APM MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- query_id - int, query_id of all transactions we want to report positions on
- starting_period - ODateTime *, the starting date/time we want positions for
- stopping_period - ODateTime *, the stopping date/time we want positions for
- time_zone - int, in which time-zone are we reporting the positions on
- increment_type - int, what is the granularity of the hourly positions we want, set it to NOT_FOUND if you want the positions using a date-sequence
- date_sequence - int , if you do not want hourly / sub-hourly positions, then specifiy a date-sequence to determine how you want to break up the positions
- query_parameter_table - Table , table with additional query that can limit or pull additional columns for position management (see sample script for more info)
- timeframe_table - Table , table with a break-down of the timeframes we are displaying.
- losses_flag - If set, calculates losses
- netting_flag - If set, does netting for POR/POD
- source_license_encoding - Controls selected column & data configuration for RTPE/APM/OASIS/eTag result sets 0: Default - RTPE: No OASIS/eTag data columns support 1: RTPE: OASIS/eTag data columns are Supported 2: APM: No OASIS/eTag data columns support 3: APM: OASIS/eTag data columns are Supported

**Returns:** On success, a Table Pointer is returned with position information On Failure an OException or Exception is thrown.

**Throws**
- OException

**AvsFunction:** SCRIPT_power_generate_transmission_positions_given_query_id

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DEV_group_test implements IScript { private int mode; public void execute(IContainerContext context) throws OException { setMode (1); do_main(); } public void do_main () throws OException { int query_id = GetQueryID (); ODateTime starting_period = GetStartingPeriod (); ODateTime stopping_period = GetStoppingPeriod (); int time_zone = GetTimeZone (); int increment_type = GetIncrementType(); int date_sequence = GetDateSequence(); int valuation_product = GetValProduct(); int date_format = DATE_FORMAT.DATE_FORMAT_DEFAULT.toInt(); int date_locale = DATE_LOCALE.DATE_LOCALE_DEFAULT.toInt(); int time_format = TIME_FORMAT.TIME_FORMAT_HM24.toInt(); int do_losses = GetLosses(); int do_netting = GetNetting(); Table query_criteria_table= GetCriteriaTable(); Table timeframes_table = GetTimeFrameTable(); Table output; int source_license_encoding = 1; // Configure result set to hold Oasis & eTag data. try { output = Power.generateTransmissionPositions(query_id, starting_period, stopping_period, time_zone, increment_type, date_sequence, query_criteria_table, timeframes_table, do_losses, do_netting, source_license_encoding); } }catch(OException oe) { OConsole.oprint("Error message: " + oe.getMessage() + "\n"); query_criteria_table.destroy(); timeframes_table.destroy(); CleanQueryID(query_id); return; } output.viewTable (); output.destroy(); query_criteria_table.destroy(); timeframes_table.destroy(); CleanQueryID(query_id); } int GetQueryID () throws OException { int query_id; Table t = Table.tableNew("tran_nums"); t.addCol("tran_num", COL_TYPE_ENUM.COL_INT); switch (getMode()) { case 0: t.addRow(); t.setInt(1,1,36311); break; case 1: t.addRow(); t.setInt(1,1,36311); t.addRow(); t.setInt(1,2,36312); t.addRow(); t.setInt(1,3,36520); t.addRow(); t.setInt(1,4,36521); t.addRow(); t.setInt(1,4,25255); break; } query_id = Query.tableQueryInsert(t, 1 ); t.destroy(); return query_id; } void CleanQueryID (int query_id) throws OException { Query.clear(query_id); return; } ODateTime GetStartingPeriod() throws OException { ODateTime starting_period; int jd = 40131; starting_period = ODateTime.dtNew(); starting_period.setDateTime(jd, 0); return starting_period; } ODateTime GetStoppingPeriod() throws OException { ODateTime stopping_period; int jd = 40132; stopping_period = ODateTime.dtNew(); stopping_period.setDateTime(jd, 0); return stopping_period; } int GetTimeZone () throws OException { return 1001; } int GetIncrementType() throws OException { return 5; } int GetDateSequence() throws OException { return 0; } int GetValProduct() throws OException { return 0; } int GetLosses () throws OException { return 1; } int GetNetting () throws OException { return 0; } Table GetCriteriaTable() throws OException { int row; Table query_criteria_table; query_criteria_table = Table.tableNew("Query Criteria Table"); query_criteria_table.addCol( "query_type", COL_TYPE_ENUM.COL_INT); query_criteria_table.addCol( "query_what_str", COL_TYPE_ENUM.COL_STRING); query_criteria_table.addCol( "query_from_str", COL_TYPE_ENUM.COL_STRING); query_criteria_table.addCol( "query_where_str", COL_TYPE_ENUM.COL_STRING); switch (getMode()) { case 0: case 1: row = query_criteria_table.addRow(); query_criteria_table.setInt( 1 , row, 0); query_criteria_table.setString( 2 , row, ""); query_criteria_table.setString( 3 , row, ""); query_criteria_table.setString( 4 , row, " and ins_parameter.fx_flt = 1 "); row = query_criteria_table.addRow(); query_criteria_table.setInt( 1 , row, 1); query_criteria_table.setString( 2 , row, ""); query_criteria_table.setString( 3 , row, ""); query_criteria_table.setString( 4 , row, ""); row = query_criteria_table.addRow(); query_criteria_table.setInt( 1 , row, 2); query_criteria_table.setString( 2 , row, ""); query_criteria_table.setString( 3 , row, ""); query_criteria_table.setString( 4 , row, ""); break; } return query_criteria_table; } Table GetTimeFrameTable() throws OException { Table timeframes_table; timeframes_table = Table.tableNew("Time Frames"); return timeframes_table; } public int getMode() { return mode; } public void setMode(int mode) { this.mode = mode; } }

### `generateVolumetricPositions`

```java
public static Table generateVolumetricPositions(int query_id, ODateTime starting_period, ODateTime stopping_period, int time_zone, int increment_type, int date_sequence, int valuation_product, int date_offset, Table query_criteria_table, int date_format, int date_locale, int time_format, int use_physical_locations, Table timeframe_table) throws OException
```

This function is not supported and is for internal use only. This function generates volumetric positions for all power deals in the specified query based on a side-by-side basis. Both financial and physical deals are supported. The timeframe table will contain all the periods where the positions have been broken down by (hour, day, month, date sequence). Prerequisites: The timeframes table must be allocated with a tableNew without any columns before calling the function. See sample script for more info. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- query_id - int , query_id of all transactions we want to report positions on
- starting_period - ODateTime *, the starting date/time we want positions for
- stopping_period - ODateTime *, the stopping date/time we want positions for
- time_zone - int , in which time-zone are we reporting the positions on
- increment_type - int , what is the granularity of the hourly positions we want, set it to NOT_FOUND if you want the positions using a date-sequence
- date_sequence - int , if you do not want hourly / sub-hourly positions, then specifiy a date-sequence to determine how you want to break up the positions
- valuation_product - int , use this valuation product to determine the physical and financial price-bands, use NOT_FOUND if you want to use the default deal-based valuation-product
- date_offset - int , This is for manipulating internal structures and this should always be passed in as a 0
- query_criteria_table - Table , table with additional query that can limit or pull additional columns for position management (see sample script for more info)
- date_format - the date format enumeration
- date_locale - the date locale enumeration
- time_format - formatting for the date/time periods of the positions
- use_physical_locations - int , TRUE/FALSE should we use the physical locations on the financial sides of the deal
- timeframe_table - Table , table with a break-down of the timeframes we are displaying.

**Returns:** On success, a Table Pointer is returned with position information On Failure an OException or Exception is thrown.

**Throws**
- OException

**AvsFunction:** ieng_power_generate_volumetric_positions_given_query_id

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int RC_COMMOD_START = 1000; int query_id, time_zone, new_row; int valuation_product, use_physical_location; int increment_type, date_sequence; int date_format, date_locale, time_format; String what_str, from_str, where_str; Table timeframes_table, positions_table, tran_table, query_criteria_table; ODateTime starting_period, stopping_period; // grab a bunch of power deals... tran_table = Table.tableNew("tran_num"); try { DBaseTable.execISql(tran_table, "select tran_num from ab_tran where toolset = 33 and tran_status = 3 and tran_num != 28001"); } catch (OException exception) { OConsole.oprint("ExecISql failed."); tran_table.destroy(); Util.exitFail(); } // insert into the query result table... try { query_id = Query.tableQueryInsert(tran_table, "tran_num"); } catch (OException exception) { OConsole.oprint("Table query insert failed."); tran_table.destroy(); Util.exitFail(); } time_zone = 1002; // EDT increment_type = Util.NOT_FOUND; date_sequence = RC_COMMOD_START + 30; // ROLL_CONV_ENUM.RC_EOM; date_format = DATE_FORMAT.DATE_FORMAT_ISO8601_EXTENDED.toInt(); date_locale = DATE_LOCALE.DATE_LOCALE_US.toInt(); time_format = TIME_FORMAT.TIME_FORMAT_HM24.toInt(); valuation_product = 0; use_physical_location = 1; what_str = null; from_str = null; where_str = null; starting_period = ODateTime.strToDateTime("28-Oct-2006 00:00"); stopping_period = ODateTime.strToDateTime("01-Nov-2006 00:00"); timeframes_table = Table.tableNew("timeframes"); query_criteria_table = Table.tableNew("query_criteria"); query_criteria_table.addCol("query_type", COL_TYPE_ENUM.COL_INT); query_criteria_table.addCol("query_what_str", COL_TYPE_ENUM.COL_STRING); query_criteria_table.addCol("query_from_str", COL_TYPE_ENUM.COL_STRING); query_criteria_table.addCol("query_where_str", COL_TYPE_ENUM.COL_STRING); new_row = query_criteria_table.addRow(); query_criteria_table.setInt(1 // query_type , new_row, 0); query_criteria_table.setString(2 // query_what_str , new_row, " ,ins_parameter.pymt_date_offset "); query_criteria_table.setString(3 // query_from_str , new_row, " "); query_criteria_table.setString(4 // query_where_str , new_row, " and ins_parameter.fx_flt = 1 "); new_row = query_criteria_table.addRow(); query_criteria_table.setInt(1 // query_type , new_row, 1); query_criteria_table.setString(2 // query_what_str , new_row, ", tsd.user_id "); query_criteria_table.setString(3 // query_from_str , new_row, " "); query_criteria_table.setString(4 // query_where_str , new_row, " "); positions_table = Power.generateVolumetricPositions (query_id, starting_period, stopping_period, time_zone, increment_type, date_sequence, valuation_product, 0, query_criteria_table, date_format, date_locale, time_format, use_physical_location, timeframes_table, 1); // the "1" will cause the Oasis/eTag fields to be included in the position table. positions_table.viewTable(); timeframes_table.viewTable(); tran_table.destroy(); positions_table.destroy(); } }

### `generateVolumetricPositions`

```java
public static Table generateVolumetricPositions(int query_id, ODateTime starting_period, ODateTime stopping_period, int time_zone, int increment_type, int date_sequence, int valuation_product, int date_offset, Table query_criteria_table, int date_format, int date_locale, int time_format, int use_physical_locations, Table timeframe_table, int source_license_encoding) throws OException
```

This function is not supported and is for internal use only. This function generates volumetric positions for all power deals in the specified query based on a side-by-side basis. Both financial and physical deals are supported. The timeframe table will contain all the periods where the positions have been broken down by (hour, day, month, date sequence). Prerequisites: The timeframes table must be allocated with a tableNew without any columns before calling the function. See sample script for more info. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- query_id - int , query_id of all transactions we want to report positions on
- starting_period - ODateTime *, the starting date/time we want positions for
- stopping_period - ODateTime *, the stopping date/time we want positions for
- time_zone - int , in which time-zone are we reporting the positions on
- increment_type - int , what is the granularity of the hourly positions we want, set it to NOT_FOUND if you want the positions using a date-sequence
- date_sequence - int , if you do not want hourly / sub-hourly positions, then specifiy a date-sequence to determine how you want to break up the positions
- valuation_product - int , use this valuation product to determine the physical and financial price-bands, use NOT_FOUND if you want to use the default deal-based valuation-product
- date_offset - int , This is for manipulating internal structures and this should always be passed in as a 0
- query_criteria_table - Table , table with additional query that can limit or pull additional columns for position management (see sample script for more info)
- date_format - the date format enumeration
- date_locale - the date locale enumeration
- time_format - formatting for the date/time periods of the positions
- use_physical_locations - int , TRUE/FALSE should we use the physical locations on the financial sides of the deal
- timeframe_table - Table , table with a break-down of the timeframes we are displaying.
- source_license_encoding - Controls selected column & data configuration for RTPE/APM/OASIS/eTag result sets

**Returns:** On success, a Table Pointer is returned with position information On Failure an OException or Exception is thrown.

**Throws**
- OException

**AvsFunction:** ieng_power_generate_volumetric_positions_given_query_id

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int RC_COMMOD_START = 1000; int query_id, time_zone, new_row; int valuation_product, use_physical_location; int increment_type, date_sequence; int date_format, date_locale, time_format; String what_str, from_str, where_str; Table timeframes_table, positions_table, tran_table, query_criteria_table; ODateTime starting_period, stopping_period; // grab a bunch of power deals... tran_table = Table.tableNew("tran_num"); try { DBaseTable.execISql(tran_table, "select tran_num from ab_tran where toolset = 33 and tran_status = 3 and tran_num != 28001"); } catch (OException exception) { OConsole.oprint("ExecISql failed."); tran_table.destroy(); Util.exitFail(); } // insert into the query result table... try { query_id = Query.tableQueryInsert(tran_table, "tran_num"); } catch (OException exception) { OConsole.oprint("Table query insert failed."); tran_table.destroy(); Util.exitFail(); } time_zone = 1002; // EDT increment_type = Util.NOT_FOUND; date_sequence = RC_COMMOD_START + 30; // ROLL_CONV_ENUM.RC_EOM; date_format = DATE_FORMAT.DATE_FORMAT_ISO8601_EXTENDED.toInt(); date_locale = DATE_LOCALE.DATE_LOCALE_US.toInt(); time_format = TIME_FORMAT.TIME_FORMAT_HM24.toInt(); valuation_product = 0; use_physical_location = 1; what_str = null; from_str = null; where_str = null; starting_period = ODateTime.strToDateTime("28-Oct-2006 00:00"); stopping_period = ODateTime.strToDateTime("01-Nov-2006 00:00"); timeframes_table = Table.tableNew("timeframes"); query_criteria_table = Table.tableNew("query_criteria"); query_criteria_table.addCol("query_type", COL_TYPE_ENUM.COL_INT); query_criteria_table.addCol("query_what_str", COL_TYPE_ENUM.COL_STRING); query_criteria_table.addCol("query_from_str", COL_TYPE_ENUM.COL_STRING); query_criteria_table.addCol("query_where_str", COL_TYPE_ENUM.COL_STRING); new_row = query_criteria_table.addRow(); query_criteria_table.setInt(1 // query_type , new_row, 0); query_criteria_table.setString(2 // query_what_str , new_row, " ,ins_parameter.pymt_date_offset "); query_criteria_table.setString(3 // query_from_str , new_row, " "); query_criteria_table.setString(4 // query_where_str , new_row, " and ins_parameter.fx_flt = 1 "); new_row = query_criteria_table.addRow(); query_criteria_table.setInt(1 // query_type , new_row, 1); query_criteria_table.setString(2 // query_what_str , new_row, ", tsd.user_id "); query_criteria_table.setString(3 // query_from_str , new_row, " "); query_criteria_table.setString(4 // query_where_str , new_row, " "); positions_table = Power.generateVolumetricPositions (query_id, starting_period, stopping_period, time_zone, increment_type, date_sequence, valuation_product, 0, query_criteria_table, date_format, date_locale, time_format, use_physical_location, timeframes_table, 1); // the "1" will cause the Oasis/eTag fields to be included in the position table. positions_table.viewTable(); timeframes_table.viewTable(); tran_table.destroy(); positions_table.destroy(); } }

### `generateVolumetricPositions`

```java
public static Table generateVolumetricPositions(int query_id, ODateTime starting_period, ODateTime stopping_period, int time_zone, int increment_type, int date_sequence, int valuation_product, int date_offset, Table query_criteria_table, int date_format, int date_locale, int time_format, int use_physical_locations, Table timeframe_table, int source_license_encoding, Table tran_and_Dates_table) throws OException
```

This function is not supported and is for internal use only. This function generates volumetric positions for all power deals in the specified query based on a side-by-side basis. Both financial and physical deals are supported. The timeframe table will contain all the periods where the positions have been broken down by (hour, day, month, date sequence). Prerequisites: The timeframes table must be allocated with a tableNew without any columns before calling the function. See sample script for more info. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- query_id - int , query_id of all transactions we want to report positions on
- starting_period - ODateTime *, the starting date/time we want positions for
- stopping_period - ODateTime *, the stopping date/time we want positions for
- time_zone - int , in which time-zone are we reporting the positions on
- increment_type - int , what is the granularity of the hourly positions we want, set it to NOT_FOUND if you want the positions using a date-sequence
- date_sequence - int , if you do not want hourly / sub-hourly positions, then specifiy a date-sequence to determine how you want to break up the positions
- valuation_product - int , use this valuation product to determine the physical and financial price-bands, use NOT_FOUND if you want to use the default deal-based valuation-product
- date_offset - int , This is for manipulating internal structures and this should always be passed in as a 0
- query_criteria_table - Table , table with additional query that can limit or pull additional columns for position management (see sample script for more info)
- date_format - the date format enumeration
- date_locale - the date locale enumeration
- time_format - formatting for the date/time periods of the positions
- use_physical_locations - int , TRUE/FALSE should we use the physical locations on the financial sides of the deal
- timeframe_table - Table , table with a break-down of the timeframes we are displaying.
- source_license_encoding - Controls selected column & data configuration for RTPE/APM/OASIS/eTag result sets 0: Default - RTPE: No OASIS/eTag data columns support 1: RTPE: OASIS/eTag data columns are Supported 2: APM: No OASIS/eTag data columns support 3: APM: OASIS/eTag data columns are Supportedd
- tran_and_Dates_table - Table of tran numbers with the deal's start and end dates

**Returns:** On success, a Table Pointer is returned with position information On Failure an OException or Exception is thrown.

**Throws**
- OException

**AvsFunction:** ieng_power_generate_volumetric_positions_given_query_id

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int RC_COMMOD_START = 1000; int query_id, time_zone, new_row; int valuation_product, use_physical_location; int increment_type, date_sequence; int date_format, date_locale, time_format; String what_str, from_str, where_str; Table timeframes_table, positions_table, tran_table, query_criteria_table; ODateTime starting_period, stopping_period; // grab a bunch of power deals... tran_table = Table.tableNew("tran_num"); try { DBaseTable.execISql(tran_table, "select tran_num from ab_tran where toolset = 33 and tran_status = 3 and tran_num != 28001"); } catch (OException exception) { OConsole.oprint("ExecISql failed."); tran_table.destroy(); Util.exitFail(); } // insert into the query result table... try { query_id = Query.tableQueryInsert(tran_table, "tran_num"); } catch (OException exception) { OConsole.oprint("Table query insert failed."); tran_table.destroy(); Util.exitFail(); } time_zone = 1002; // EDT increment_type = Util.NOT_FOUND; date_sequence = RC_COMMOD_START + 30; // ROLL_CONV_ENUM.RC_EOM; date_format = DATE_FORMAT.DATE_FORMAT_ISO8601_EXTENDED.toInt(); date_locale = DATE_LOCALE.DATE_LOCALE_US.toInt(); time_format = TIME_FORMAT.TIME_FORMAT_HM24.toInt(); valuation_product = 0; use_physical_location = 1; what_str = null; from_str = null; where_str = null; starting_period = ODateTime.strToDateTime("28-Oct-2006 00:00"); stopping_period = ODateTime.strToDateTime("01-Nov-2006 00:00"); timeframes_table = Table.tableNew("timeframes"); query_criteria_table = Table.tableNew("query_criteria"); query_criteria_table.addCol("query_type", COL_TYPE_ENUM.COL_INT); query_criteria_table.addCol("query_what_str", COL_TYPE_ENUM.COL_STRING); query_criteria_table.addCol("query_from_str", COL_TYPE_ENUM.COL_STRING); query_criteria_table.addCol("query_where_str", COL_TYPE_ENUM.COL_STRING); new_row = query_criteria_table.addRow(); query_criteria_table.setInt(1 // query_type , new_row, 0); query_criteria_table.setString(2 // query_what_str , new_row, " ,ins_parameter.pymt_date_offset "); query_criteria_table.setString(3 // query_from_str , new_row, " "); query_criteria_table.setString(4 // query_where_str , new_row, " and ins_parameter.fx_flt = 1 "); new_row = query_criteria_table.addRow(); query_criteria_table.setInt(1 // query_type , new_row, 1); query_criteria_table.setString(2 // query_what_str , new_row, ", tsd.user_id "); query_criteria_table.setString(3 // query_from_str , new_row, " "); query_criteria_table.setString(4 // query_where_str , new_row, " "); positions_table = Power.generateVolumetricPositions (query_id, starting_period, stopping_period, time_zone, increment_type, date_sequence, valuation_product, 0, query_criteria_table, date_format, date_locale, time_format, use_physical_location, timeframes_table, 1); // the "1" will cause the Oasis/eTag fields to be included in the position table. positions_table.viewTable(); timeframes_table.viewTable(); tran_table.destroy(); positions_table.destroy(); } }

### `generatePwrPositions`

```java
public static void generatePwrPositions( Table argt, Table returnt, int position_type_data) throws OException
```

This method is called from a UDSR. The method receives reporting options (ie. time zone, valuation product, etc) via an argument table (argt). It returns a table of position data (returnt). For Power Positions This function generates volumetric positions for all power deals in the specified query based on a side-by-side basis. Both financial and physical deals are supported. For Power Transmission Positions: This function generates transmission positions for all power deals in the specified query based on a side-by-side basis. Only physical transmission deals are supported. Note: Both Sim types: Power Position and Power Transmission are only supported in the context of Reval and APM On success, returns a Table Pointer, returnt, with position information that goes back to Reval or APM engines. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- argt - This is a table of arguments (reporting options) passed in from a UDSR.
- returnt - Returned Position values to APM or Reval
- position_type_data - Type of simulation being run: POWER_TRANSMISSION_POSITION = 0, or POWER_POSITION = 1

**Throws**
- OException

**AvsFunction:** SCRIPT_pwr_generate_positions

**Example:** package jvs.scripts; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class APM_UDSR_Pwr_Position implements IScript { private Table argt; private Table returnt; private Boolean isDebug; static private final int POWER_POSITION = 1; public APM_UDSR_Pwr_Position() throws OException { isDebug = true; } public void execute(IContainerContext context) throws OException { argt = context.getArgumentsTable(); returnt = context.getReturnTable(); USER_RESULT_OPERATIONS operation; operation = USER_RESULT_OPERATIONS.fromInt(argt.getInt("operation", 1)); switch (operation) { case USER_RES_OP_CALCULATE: Power.generatePwrPositions(argt, returnt, POWER_POSITION); returnt.viewTable(); break; default: logDebugMessage("Incorrect operation code"); argt.setString("error_msg", 1, "Incorrect operation code"); Util.exitFail(); } if (isDebug) { logDebugMessage("\n JVS script was used to generate this APM Power Pos\n\n"); } Util.exitSucceed(); } public void logDebugMessage(String sProcessingMessage) throws OException { String msg; msg = OCalendar.formatDateInt(OCalendar.getServerDate(), DATE_FORMAT.DATE_FORMAT_DMLY_NOSLASH) + " " + Util.timeGetServerTimeHMS() + " : " + sProcessingMessage + "\n"; OConsole.oprint(msg); } }

### `getPowerVolumeTypesForInsType`

```java
public static Table getPowerVolumeTypesForInsType(int ins_type) throws OException
```

This function returns the volume types table with Power volume type name for the given instrument type The table contains volume type id and power volume type name MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- ins_type - given instrument type

**Returns:** volume types table with Power volume type name for the given instrument type on success and NULL table on failure

**Throws**
- OException

**AvsFunction:** SCRIPT_GetPowerVolumeTypesTableForInsType

**Example:** package com.customer.volumetypeperinstrumenttype; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Power; public class VolumeTypePerInstrumentTypeScript implements IScript { public void execute(IContainerContext context) throws OException { INS_TYPE_ENUM instrumentType = INS_TYPE_ENUM.power_opt_call_monthly; Table volumeTable = com.olf.openjvs.Power.getPowerVolumeTypesForInsType(instrumentType.toInt()); volumeTable.insertRowBefore(1); volumeTable.setInt ("volume_type_id", 1, instrumentType.toInt()); volumeTable.setString ("volume_type", 1, instrumentType.toString()); volumeTable.viewTable(); volumeTable.destroy(); } }

### `getDataSeriesFilteredVolumeTypeTable`

```java
public static Table getDataSeriesFilteredVolumeTypeTable( Transaction tran) throws OException
```

This function returns table of volume types that are eligible for data series usage for the given transaction for power trades. MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- tran - power trade to check if any of its volume types are used in pMotion that should be excluded from the return table.

**Returns:** This function returns table of volume types that are eligible for data series usage for the given transaction for power trades.

**Throws**
- OException - A NULL table if there is an exception

**AvsFunction:** SCRIPT_GetDataSeriesFilteredVolumeTypeTable

**Example:** package com.customer.dsfilteredvolumetype; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Power; public class DataSeriesFilteredVolumeTypeScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Util.NULL_TRAN; tran_num = 10000; try { tran = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } Table volumeTable = com.olf.openjvs.Power.getDataSeriesFilteredVolumeTypeTable(tran); volumeTable.viewTable(); volumeTable.destroy(); } }

### `powerFeeFormulaApplyFormula`

```java
public static int powerFeeFormulaApplyFormula( Transaction tran, int side, int fee_seq_num, java.lang.String formula) throws OException
```

This function applies a fee formula to given fee on the transaction to calculate cash flow data that is associated to the selected fee. MINIMUM_SYSTEM_VERSION: V22

**Parameters**
- tran - the transaction which you want to apply fee formula
- side - the param_seq_num for the fee which you want to apply fee formula
- fee_seq_num - the seq_num_2 for the fee which you want to apply fee formula
- formula - the formula string which you want to apply

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE on failure

**Throws**
- OException - Throw an exception if the selected fee has incorrect pricing_funtion data (must be "Formula")

**AvsFunction:** SCRIPT_ApplyPowerFeeFormula

**Example:** package com.customer.testing; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestFor_powerFeeFormulaApplyFormula implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran_data = Util.NULL_TRAN; String sPriceTypeFormula = "Formula"; String sFormula = "price = 2.0;"; tran_num = 60989; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num + "\n"); Util.exitFail(); } try { double cashFlowData; // Insert fee for side 1 tran_data.feeInsertFee(1); // Get Cash Flow data for the fee cashFlowData = tran_data.getFieldDouble(TRANF_FIELD.TRANF_CFLOW_PAYMENT, 1, "", 0); OConsole.oprint("CashFlow = [" + cashFlowData + "]\n"); // Set Price Type to Formula on the first fee tran_data.setField(TRANF_FIELD.TRANF_FEE_PARM_PRICING_FUNCTION.toInt(), 1, "", sPriceTypeFormula, 0); // Apply fee formula to the 1st fee whose pricing type is Formula Power.powerFeeFormulaApplyFormula(tran_data, 1, 0, sFormula); // Get Cash Flow data for the fee cashFlowData = tran_data.getFieldDouble(TRANF_FIELD.TRANF_CFLOW_PAYMENT, 1, "", 0); OConsole.oprint("CashFlow = [" + cashFlowData + "]\n"); // Book the deal tran_data.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException exception) { OConsole.oprint("Insert by status failed.\n"); tran_data.destroy(); } } }

### `powerFeeFormulaAddFormulaVariable`

```java
public static int powerFeeFormulaAddFormulaVariable( Transaction tran, int side, int fee_seq_num, java.lang.String variable_name) throws OException
```

This function adds a fee formula variable to given fee on the transaction and it will be used to calculate cash flow data that is associated to the selected fee MINIMUM_SYSTEM_VERSION: V22

**Parameters**
- tran - the transaction which you want to apply fee formula
- side - the param_seq_num for the fee which you want to apply fee formula
- fee_seq_num - the fee_seq_num for the fee which you want to apply fee formula
- variable_name - the name for the fee which you want to add to fee formula

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE on failure

**Throws**
- OException - Throw an exception if the selected fee has incorrect pricing_funtion data (must be "Formula")

**AvsFunction:** SCRIPT_AddPowerFeeFormulaVariable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestFor_powerFeeFormulaAddFormulaVariable implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran_data = Util.NULL_TRAN; String sPriceTypeFormula = "Formula"; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num + "\n"); Util.exitFail(); } Table variableTable = Table.tableNew(); try { double cashFlowData; // Insert fee for side 1 tran_data.feeInsertFee(1); // Get Cash Flow data for the fee cashFlowData = tran_data.getFieldDouble(TRANF_FIELD.TRANF_CFLOW_PAYMENT, 1, "", 0); OConsole.oprint("CashFlow = [" + cashFlowData + "]\n"); // Set Price Type to Formula on the first fee tran_data.setField(TRANF_FIELD.TRANF_FEE_PARM_PRICING_FUNCTION.toInt(), 1, "", sPriceTypeFormula, 0); // Load available formula variable name - double type String sql = "select type_name from pymt_fmla_variable_type where type_id > 20000 and data_type = 1 and associated_reset_id = 0 "; DBaseTable.execISql(variableTable, sql); if(variableTable.getNumRows() > 0) { // Add formula variable for the fee String variableName = variableTable.getString(1, 1); Power.powerFeeFormulaAddFormulaVariable(tran_data, 1, 0, variableName); Double variableValue = tran_data.getFieldDouble(TRANF_FIELD.TRANF_FEE_FMLA_VAR_CONSTANT_VALUE.toInt(), 1, "", 0, 1); OConsole.oprint("Variable [" + variableName + "] with the value [" + String.valueOf(variableValue) + "] was added to fee\n"); // Set the formula with using variable String sFormula = "price = " + variableName + ";"; // Apply fee formula to the 1st fee whose pricing type is Formula Power.powerFeeFormulaApplyFormula(tran_data, 1, 0, sFormula); OConsole.oprint("Fee formula, [" + sFormula + "] was applied\n"); // Get Cash Flow data for the fee cashFlowData = tran_data.getFieldDouble(TRANF_FIELD.TRANF_CFLOW_PAYMENT, 1, "", 0); OConsole.oprint("CashFlow = [" + cashFlowData + "]\n"); } // Book the deal tran_data.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException exception) { OConsole.oprint("Insert by status failed.\n"); tran_data.destroy(); } finally { variableTable.destroy(); } } }

### `pymtFormulaApplyFormula`

```java
public static int pymtFormulaApplyFormula( Transaction tran, int side, java.lang.String formula) throws OException
```

This function applies a formula to a given side on the transaction to calculate the profile data for the side. MINIMUM_SYSTEM_VERSION: V22

**Parameters**
- tran - power trade on which to apply formula
- side - side on which to apply formula
- formula - formula text to apply

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE on failure

**Throws**
- OException - OException - Throw an exception if the selected formula is invalid

**AvsFunction:** SCRIPT_ApplyPymtFormula

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ExamplePymtFormulaApplyFormula implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 444114, side1 = 1; Transaction tran = Util.NULL_TRAN; String formulaText = "price = 22.0; payment = 33.0;"; OConsole.oprint("ExamplePymtFormulaApplyFormula started.\n"); tran = Transaction.retrieve(tranNum); Power.pymtFormulaApplyFormula(tran, side1, formulaText); Instrument ins = tran.getInsFromTran(); Table profile = createProfileTable(); ins.loadProfileData(profile); profile.viewTable(); tran.destroy(); profile.destroy(); OConsole.oprint("ExamplePymtFormulaApplyFormula finished.\n"); } private Table createProfileTable() throws OException { int startDateCol = 4, endDateCol = 5, colWidth = 20; Table table = Table.tableNew("profile data"); table.addCols("I(ins_num) I(param_seq_num) I(profile_seq_num) I(start_date) I(end_date) F(notnl) F(rate) F(pymt)"); table.formatColDateTime(startDateCol, colWidth, COL_FORMAT_TYPE_ENUM.FMT_DATE.toInt(), "start_date"); table.formatColDateTime(endDateCol, colWidth, COL_FORMAT_TYPE_ENUM.FMT_DATE.toInt(), "end_date"); return table; } }

### `powerAddAdditionalFormulaSide`

```java
public static int powerAddAdditionalFormulaSide( Transaction tran) throws OException
```

This function adds a side with param_group = 1 to the transaction in the Power toolset and it will be used in payment formula or fee formula to calculate profile data or cash flow data To delete this additional side, use Transaction.deleteSide() MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- tran - the transaction which you want to add a new side

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE on failure

**Throws**
- OException - Throw an OException if the selected transaction is not power

**AvsFunction:** SCRIPT_PowerAddAdditionalFinancialSide

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Util.NULL_TRAN; int tran_num = 28132; // retrieve a tran pointer to the memory representation of transaction 12345 try { tran = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } Power.powerAddAdditionalFormulaSide(tran); // Add a new additional formula leg (In GUI add a new leg from the formula panels) } }

### `unmapDSWithoutRemovingTSD`

```java
@Deprecated public static int unmapDSWithoutRemovingTSD( Transaction tran, VOLUME_TYPE volume_type) throws OException
```

Deprecated.

**Parameters**
- tran - transaction pointer
- volume_type - volume type

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE on failure

**Throws**
- OException - OException - Throw an exception if the volume is not mapped

**AvsFunction:** SCRIPT_PowerDSRemoveDSFromVolTypeWithoutRemovingTSD

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DS_Unmap implements IScript { public void execute(IContainerContext context) throws OException { int dealNum, tranNum, retval; Table tranTable = Table.tableNew("tranTable"); Transaction tran = Util.NULL_TRAN; try { dealNum = 450757; String query = "Select tran_num from ab_tran where current_flag = 1 and deal_tracking_num = " + dealNum; DBaseTable.execISql(tranTable, query); if (tranTable.getNumRows() > 0) { tranNum = tranTable.getInt(1, 1); tran = Transaction.retrieve(tranNum); Power.unmapDSWithoutRemovingTSD(tran, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED); tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } else { OConsole.oprint("Deal number " + dealNum + " wasn't found.\n"); } } catch (OException ex) { OConsole.oprint(ex.getMessage() + "\n"); } finally { tran.destroy(); } } }

### `dataSeriesUpdateVolumes`

```java
@Deprecated public static OLF_RETURN_CODE dataSeriesUpdateVolumes( Transaction tran) throws OException
```

Deprecated.

**Parameters**
- tran - Transaction to update

**Returns:** OLF_RETURN_SUCCEED

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_DATA_SERIES_UpdateVolumes

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.TRANF_FIELD; import com.olf.openjvs.enums.VOLUME_TYPE; import com.olf.openjvs.enums.TRANF_GROUP; import com.olf.openjvs.enums.TRANF_GROUP_ACTION; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; public class dataSeriesUpdateVolumes implements IScript { // Columns Names private static final String sDealSchedulingTranNumColName = "tran_num"; private static final String sDealSchedulingGmtStartColName = "gmt_start_period"; private static final String sDealSchedulingGmtStopColName = "gmt_stop_period"; private static final String sDealSchedulingScheduleRateColName = "schedule_rate"; private static final String sDealSchedulingPriceColName = "price"; private static final String sDealSchedulingOasisIdColName = "oasis_id"; private static final String sDealSchedulingPorLocationColName = "pt_of_receipt"; private static final String sDealSchedulingPodLocationColName = "pt_of_delivery"; private static final String sDealSchedulingLocStartColName = "loc_start_period"; private static final String sDealSchedulingLocStopColName = "loc_stop_period"; private static final String sDealSchedulingDeliveryIdColName = "delivery_id"; private static final String sDealSchedulingExtDeliveryIdColName = "extern_delivery_id"; private static final String sDealSchedulingSystemIndicatorColName = "system_indicator"; private static final String sDealSchedulingOwnershipPathColName = "ownership_path"; private static final String sDealSchedulingDeliveryPathColName = "delivery_path"; private static final String sDealSchedulingScheduleStatusColName = "schedule_status"; private static final String sDealSchedulingPriceBandColName = "price_band"; private static final String sDealSchedulingTransmissionPathColName = "transmission_path"; private static final String sDealSchedulingSourceCtrlAreaColName = "source_control_area"; private static final String sDealSchedulingSourceLocationColName = "source_location"; private static final String sDealSchedulingSinkCtrlAreaColName = "sink_control_area"; private static final String sDealSchedulingSinkLocationColName = "sink_location"; private static final String sDealSchedulingLossesPerMwColName = "losses_per_mw"; private static final String sDealSchedulingActionFlagColName = "action_flag"; private static final String sDealSchedulingNercPriorityColName = "nerc_priority"; public void execute(IContainerContext context) throws OException { Table tranTable = Table.tableNew("tranTable"); Transaction tran = Util.NULL_TRAN; int tranNum = 0; int side0 = 0; int seqNum2 = 0; int volType = -1; int mappedVolType = 8; // power Actual Table externalSchedulingTable = PowerSchedule.createNewPowerExternalSchedulingTable(); Table modified = Table.tableNew("Modified"); int dealNum = 451173; ODateTime locStartODateTime = ODateTime.dtNew(); ODateTime locEndODateTime = ODateTime.dtNew(); ODateTime gmtStartODateTime = ODateTime.dtNew(); ODateTime gmtEndODateTime = ODateTime.dtNew(); try { // get the tran number from the deal tracking number String query = "Select tran_num from ab_tran where current_flag = 1 and deal_tracking_num = " + dealNum; DBaseTable.execISql(tranTable, query); if (tranTable.getNumRows() > 0) { tranNum = tranTable.getInt(1, 1); } else { throw new OException("Can't find deal # " + Integer.toString(dealNum)); } tran = Transaction.retrieve(tranNum); // look for mapped volume type do { volType = tran.getFieldInt(TRANF_FIELD.TRANF_DS_VOLUME_TYPE.toInt(), side0, "", seqNum2); seqNum2++; } while (volType != mappedVolType && volType != 0); seqNum2--; if (seqNum2 < 0) { throw new OException("Can't find data series mapped to volume type" + Integer.toString(mappedVolType)); } // unmap data series tran.groupAdd(TRANF_GROUP.TRANF_GROUP_DATA_SERIES, side0, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_DELETE_EXACT, seqNum2); Power.dataSeriesUpdateVolumes(tran); // fill in externalSchedulingTable (only one row) int timeZone = tran.getFieldInt(TRANF_FIELD.TRANF_TIME_ZONE.toInt()); int startDate = tran.getFieldInt(TRANF_FIELD.TRANF_START_DATE.toInt()); locStartODateTime.setDateTime(startDate, 0); locEndODateTime.setDateTime(startDate, 3600); locStartODateTime.convertToGMT(gmtStartODateTime, timeZone); locEndODateTime.convertToGMT(gmtEndODateTime, timeZone); int newRow = externalSchedulingTable.addRow(); externalSchedulingTable.setInt(sDealSchedulingTranNumColName, newRow, tran.getTranNum()); externalSchedulingTable.setInt(sDealSchedulingDeliveryIdColName, newRow, 0); externalSchedulingTable.setDateTime(sDealSchedulingLocStartColName, newRow, locStartODateTime); externalSchedulingTable.setDateTime(sDealSchedulingLocStopColName, newRow, locEndODateTime); externalSchedulingTable.setDateTime(sDealSchedulingGmtStartColName, newRow, gmtStartODateTime); externalSchedulingTable.setDateTime(sDealSchedulingGmtStopColName, newRow, gmtEndODateTime); externalSchedulingTable.setString(sDealSchedulingOasisIdColName, newRow, ""); externalSchedulingTable.setInt(sDealSchedulingPorLocationColName, newRow, tran.getFieldInt(TRANF_FIELD.TRANF_POR_LOCATION.toInt())); externalSchedulingTable.setInt(sDealSchedulingPodLocationColName, newRow, tran.getFieldInt(TRANF_FIELD.TRANF_POD_LOCATION.toInt())); externalSchedulingTable.setString(sDealSchedulingExtDeliveryIdColName, newRow, ""); externalSchedulingTable.setInt(sDealSchedulingSystemIndicatorColName, newRow, 0); externalSchedulingTable.setString(sDealSchedulingOwnershipPathColName, newRow, ""); externalSchedulingTable.setString(sDealSchedulingDeliveryPathColName, newRow, ""); externalSchedulingTable.setInt(sDealSchedulingScheduleStatusColName, newRow, mappedVolType); externalSchedulingTable.setInt(sDealSchedulingPriceBandColName, newRow, -1); externalSchedulingTable.setInt(sDealSchedulingTransmissionPathColName, newRow, 0); externalSchedulingTable.setInt(sDealSchedulingSourceCtrlAreaColName, newRow, 0); externalSchedulingTable.setInt(sDealSchedulingSourceLocationColName, newRow, 0); externalSchedulingTable.setInt(sDealSchedulingSinkCtrlAreaColName, newRow, 0); externalSchedulingTable.setInt(sDealSchedulingSinkLocationColName, newRow, 0); externalSchedulingTable.setInt(sDealSchedulingActionFlagColName, newRow, 0); externalSchedulingTable.setInt(sDealSchedulingNercPriorityColName, newRow, tran.getFieldInt(TRANF_FIELD.TRANF_PWR_OASIS_NERC_CURTAILMENT_PRIORITY.toInt())); externalSchedulingTable.setDouble(sDealSchedulingPriceColName, newRow, 6.0); externalSchedulingTable.setDouble(sDealSchedulingScheduleRateColName, newRow, 25.0); externalSchedulingTable.setDouble(sDealSchedulingLossesPerMwColName, newRow, 0.0); // Import TSD using in Memory TSDs rather then TSDs from the DB // PowerSchedule.importTsdWithoutSave(tran, externalSchedulingTable, modified, etag_overscheduling_rules, in_memory); PowerSchedule.importTsdWithoutSave(tran, externalSchedulingTable, modified, 0, 1); // optionally Save Transaction // PowerSchedule.saveTsdForTransaction(tran, modified); } catch (OException ex) { OConsole.oprint(ex.getMessage() + "\n"); } finally { tran.destroy(); locStartODateTime.destroy(); locEndODateTime.destroy(); gmtStartODateTime.destroy(); gmtEndODateTime.destroy(); modified.destroy(); externalSchedulingTable.destroy(); tranTable.destroy(); } } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Table billable_table; tran_num = 10000; // retrieve the billing details for the 1st profile... billable_table = Power.getInvoiceDeliveryDates(tran_num, 0, 0); billable_table.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Table billable_table; tran_num = 10000; // retrieve the billing details for the 1st profile... billable_table = Power.getProfileDeliveryDates(tran_num, 0, 0); billable_table.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Table billable_table; tran_num = 10000; // retrieve the billing details for the 1st profile... billable_table = Power.getBillingAmount(tran_num, 0, 0); billable_table.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int product_id = 10000; // 5 x 16 Table product_table; product_table = Power.expandProductTable(product_id, 0); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int date_encoding; int tran_num; Table tran_schedule_table; Transaction tran_data = Util.NULL_TRAN; Instrument ins_data; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins_data = tran_data.getInsFromTran(); tran_schedule_table = ins_data.tranScheduleToTable(); date_encoding = tran_schedule_table.getInt("date_encoding", 1); if (Power.dayisInBitmap(date_encoding, 0) != 0) //Sunday { // There is delivery on Sundays.... } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int hour_encoding; int tran_num; Table tran_schedule_table; Transaction tran_data = Util.NULL_TRAN; Instrument ins_data; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num + "\n"); Util.exitFail(); } ins_data = tran_data.getInsFromTran(); tran_schedule_table = ins_data.tranScheduleToTable(); hour_encoding = tran_schedule_table.getInt("hour_encoding", 1); if (Power.hourisInBitmap(hour_encoding, 1) != 0) // 00:00 - 01:00 { // There is delivery on the 1st hour.... } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int increment_type, minute_encoding, tran_num; Table tran_schedule_table; Transaction tran_data = Util.NULL_TRAN; Instrument ins_data; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num + "\n"); Util.exitFail(); } ins_data = tran_data.getInsFromTran(); tran_schedule_table = ins_data.tranScheduleToTable(); minute_encoding = tran_schedule_table.getInt("minute_encoding", 1); increment_type = tran_schedule_table.getInt("increment_type", 1); if (increment_type == PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_30_MINUTE.toInt()) { if (Power.minuteisInBitmap (minute_encoding, 1) != 0) // 1st half hour of a given hour { // There is delivery on the 1st half hour.... } if (Power.minuteisInBitmap (minute_encoding, 2) != 0) // 2nd half hour of a given hour { // There is delivery on the 2nd half hour.... } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { PWR_INCREMENT_TYPE_ENUM increment_type; int total_seconds; increment_type = PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_15_MINUTE; // determine how many seconds there are in 15 Minutes.... total_seconds = Power.gettotalSecondsFromIncrementType(increment_type); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, retval; Transaction tran_data = Util.NULL_TRAN; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } tran_num = 10000; retval = Power.regenerateScheduleDetails(tran_data); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // Error regenerating schedules... } else { retval = Power.dailyVolumeAdjustment(tran_data); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // Error updating profiles / parameter... } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, retval; Transaction tran_data = Util.NULL_TRAN; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException oerr) { OConsole.oprint("Failed to retrieve transaction " + tran_num + "\n"); Util.exitFail(); } try { Power.regeneratePriceBands(tran_data); } catch (OException oerr) { OConsole.oprint("Error regenerating price bands.\n"); Util.exitFail(); } OConsole.oprint("SUCCESS\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, retval; Transaction tran_data = Util.NULL_TRAN; try { tran_data = Transaction.retrieve(tran_num); } catch (OException oerr) { OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } tran_num = 10000; retval = Power.regenerateScheduleDetails(tran_data); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // Error regenerating schedules... } else { retval = Power.dailyVolumeAdjustment(tran_data); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // Error updating profiles / parameter... } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran = Util.NULL_TRAN; tran_num = 53430; try { tran = Transaction.retrieve(tran_num); } catch (OException oerr) { OConsole.oprint("Failed to retrieve transaction " + tran_num + "\n"); Util.exitFail(); } try { Power.regeneratePwrProfileAux(tran); } catch (OException oerr) { OConsole.oprint ("\nUnable to regenerate transaction: " + tran_num + "\n"); Util.exitFail(); } OConsole.oprint("SUCCESS\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, apply_diffs; Transaction tran = Util.NULL_TRAN; tran_num = 53430; apply_diffs = 1; try { tran = Transaction.retrieve(tran_num); } catch (OException oerr) { OConsole.oprint("Failed to retrieve transaction " + tran_num + "\n"); Util.exitFail(); } try { Power.regeneratePwrProfileAux(tran, apply_diffs); } catch (OException oerr) { OConsole.oprint ("\nUnable to regenerate transaction: " + tran_num + "\n"); Util.exitFail(); } OConsole.oprint("SUCCESS\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, apply_diffs, save_results; Transaction tran = Util.NULL_TRAN; tran_num = 53430; apply_diffs = 1; save_results = 1; try { tran = Transaction.retrieve(tran_num); } catch (OException oerr) { OConsole.oprint("Failed to retrieve transaction " + tran_num + "\n"); Util.exitFail(); } try { Power.regeneratePwrProfileAux(tran, apply_diffs,save_results); } catch (OException oerr) { OConsole.oprint ("\nUnable to regenerate transaction: " + tran_num + "\n"); Util.exitFail(); } OConsole.oprint("SUCCESS\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; tran_num = 12345; try { Power.regenerateProfileAuxGivenTranNum(tran_num); } catch (OException oerr) { OConsole.oprint ("\nUnable to regenerate transaction: " + tran_num + "\n"); Util.exitFail(); } OConsole.oprint("SUCCESS\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, apply_diffs; tran_num = 12345; apply_diffs = 1; try { Power.regenerateProfileAuxGivenTranNum(tran_num, apply_diffs); } catch (OException oerr) { OConsole.oprint ("\nUnable to regenerate transaction: " + tran_num + "\n"); Util.exitFail(); } OConsole.oprint("SUCCESS\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, apply_diffs, save_results; tran_num = 12345; apply_diffs = 1; save_results = 1; try { Power.regenerateProfileAuxGivenTranNum(tran_num, apply_diffs,save_results); } catch (OException oerr) { OConsole.oprint ("\nUnable to regenerate transaction: " + tran_num + "\n"); Util.exitFail(); } OConsole.oprint("SUCCESS\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, new_row; Transaction tran_data = Util.NULL_TRAN; Table external_schedule_table, tran_schedule_table; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num + "\n"); Util.exitFail(); } external_schedule_table = Table.tableNew(); external_schedule_table.addCol("price", COL_TYPE_ENUM.COL_DOUBLE); external_schedule_table.addCol("price_band", COL_TYPE_ENUM.COL_INT); new_row = external_schedule_table.addRow(); external_schedule_table.setDouble("price", new_row, 50.00); external_schedule_table.setInt("price_band", new_row, 20001); // Off-Peak tran_schedule_table = Power.createStandardTransactionSchedule(tran_data, external_schedule_table); try { tran_data.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception) { OConsole.oprint("Insert by status failed.\n"); tran_data.destroy(); external_schedule_table.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Math; import com.olf.openjvs.fnd.OCalendarBase; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, new_row; Transaction tran_data = Util.NULL_TRAN; Table external_schedule_table, tran_schedule_table; int date = OCalendar.today (); int weekday = OCalendarBase.getDayOfWeek(date); int date_encode = (int)Math.mathPower(2.0, (double)weekday); tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num + "\n"); Util.exitFail(); } int time_zone = tran_data.getFieldInt(TRANF_FIELD.TRANF_TIME_ZONE, 0); if(OCalendarBase.dateIsDaylightSavings (date, time_zone) == 0) { external_schedule_table = Table.tableNew(); external_schedule_table.addCol("start_date", COL_TYPE_ENUM.COL_INT); external_schedule_table.addCol("end_date", COL_TYPE_ENUM.COL_INT); external_schedule_table.addCol("price", COL_TYPE_ENUM.COL_DOUBLE); external_schedule_table.addCol("volume", COL_TYPE_ENUM.COL_DOUBLE); external_schedule_table.addCol("date_encode", COL_TYPE_ENUM.COL_INT); external_schedule_table.addCol("hour_encode", COL_TYPE_ENUM.COL_INT); external_schedule_table.addCol("price_band", COL_TYPE_ENUM.COL_INT); external_schedule_table.addCol("minute_encode", COL_TYPE_ENUM.COL_INT); external_schedule_table.addCol("increment_type", COL_TYPE_ENUM.COL_INT); new_row = external_schedule_table.addRow(); external_schedule_table.setInt("start_date", new_row, date); external_schedule_table.setInt("end_date", new_row, date); external_schedule_table.setDouble("price", new_row, 50.00); external_schedule_table.setDouble("volume", new_row, 100.00); external_schedule_table.setInt("price_band", new_row, 20001); // Off-Peak external_schedule_table.setInt("date_encode", new_row, date_encode); external_schedule_table.setInt("hour_encode", new_row, 1); // 00:00 - 01:00 external_schedule_table.setInt("increment_type", new_row, PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_60_MINUTE.toInt()); external_schedule_table.setInt("minute_encode", new_row, 1); // 1st hour of the hour } else { external_schedule_table = Table.tableNew(); external_schedule_table.addCol("loc_start_date_time", COL_TYPE_ENUM.COL_DATE_TIME); external_schedule_table.addCol("loc_end_date_time", COL_TYPE_ENUM.COL_DATE_TIME); external_schedule_table.addCol("gmt_start_date_time", COL_TYPE_ENUM.COL_DATE_TIME); external_schedule_table.addCol("gmt_end_date_time", COL_TYPE_ENUM.COL_DATE_TIME); external_schedule_table.addCol("price", COL_TYPE_ENUM.COL_DOUBLE); external_schedule_table.addCol("volume", COL_TYPE_ENUM.COL_DOUBLE); external_schedule_table.addCol("date_encode", COL_TYPE_ENUM.COL_INT); external_schedule_table.addCol("hour_encode", COL_TYPE_ENUM.COL_INT); external_schedule_table.addCol("price_band", COL_TYPE_ENUM.COL_INT); external_schedule_table.addCol("minute_encode", COL_TYPE_ENUM.COL_INT); external_schedule_table.addCol("increment_type", COL_TYPE_ENUM.COL_INT); ODateTime locStartDateTime = new ODateTime(date, 0); ODateTime locEndDateTime = new ODateTime(); ODateTime gmtDateTime = new ODateTime(); ODateTime gmtStartDateTime = new ODateTime(); ODateTime gmtEndDateTime = new ODateTime(); locStartDateTime.convertToGMT(gmtDateTime, time_zone); int hour_end, hour_encode; for (int hour = 1; hour <= 4; hour++) { gmtDateTime.addHoursToDateTime(gmtStartDateTime, hour-1); gmtDateTime.addHoursToDateTime(gmtEndDateTime, hour); gmtStartDateTime.convertFromGMT(locStartDateTime, time_zone, 0); gmtEndDateTime.convertFromGMT(locEndDateTime, time_zone, 1); hour_end = (locStartDateTime.getTime() / 3600) + 1; hour_encode = Power.stringToHourEncoding(Integer.toString(hour_end)); new_row = external_schedule_table.addRow(); external_schedule_table.setDateTime("loc_start_date_time", new_row, locStartDateTime); external_schedule_table.setDateTime("loc_end_date_time", new_row, locEndDateTime); external_schedule_table.setDateTime("gmt_start_date_time", new_row, gmtStartDateTime); external_schedule_table.setDateTime("gmt_end_date_time", new_row, gmtEndDateTime); external_schedule_table.setDouble("price", new_row, 50.00*hour); external_schedule_table.setDouble("volume", new_row, 100.00*hour); external_schedule_table.setInt("price_band", new_row, 20001); // Off-Peak external_schedule_table.setInt("date_encode", new_row, date_encode); external_schedule_table.setInt("hour_encode", new_row, hour_encode); external_schedule_table.setInt("increment_type", new_row, PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_60_MINUTE.toInt()); external_schedule_table.setInt("minute_encode", new_row, 1); // 1st hour of the hour } locStartDateTime.destroy(); locEndDateTime.destroy(); gmtDateTime.destroy(); gmtStartDateTime.destroy(); gmtEndDateTime.destroy(); } tran_schedule_table = Power.createCustomTransactionSchedule(tran_data, external_schedule_table); try { tran_data.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception) { OConsole.oprint("Insert by status failed.\n"); tran_data.destroy(); external_schedule_table.destroy(); } } }
```

```java
Function Not Supported. This is an Openlink internal function and should not be used by scripters.
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_encoding_str, hour_encoding_str, min_str; int date_encoding, hour_encoding, min_encode; date_encoding_str = Power.dateEncodingToString (15); OConsole.oprint(date_encoding_str); hour_encoding_str = Power.hourEncodingToString(15); OConsole.oprint (hour_encoding_str); min_str = Power.minuteEncodingToString(15,PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_10_MINUTE); OConsole.oprint(min_str); date_encoding = Power.stringToDateEncoding("SUN,MON,TUE,WED"); OConsole.oprint(date_encoding); hour_encoding = Power.stringToHourEncoding("1,3-4,6"); OConsole.oprint(hour_encoding); min_encode = Power.stringToMinuteEncoding("1-4",PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_10_MINUTE); OConsole.oprint(min_encode); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_encoding_str, hour_encoding_str, min_str; int date_encoding, hour_encoding, min_encode; date_encoding_str = Power.dateEncodingToString (15); OConsole.oprint(date_encoding_str); hour_encoding_str = Power.hourEncodingToString(15); OConsole.oprint(hour_encoding_str); min_str = Power.minuteEncodingToString(15,PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_10_MINUTE); OConsole.oprint(min_str); date_encoding = Power.stringToDateEncoding("SUN,MON,TUE,WED"); OConsole.oprint(date_encoding); hour_encoding = Power.stringToHourEncoding("1,3-4,6"); OConsole.oprint(hour_encoding); min_encode = Power.stringToMinuteEncoding("1-4",PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_10_MINUTE); OConsole.oprint(min_encode); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_encoding_str, hour_encoding_str, min_str; int date_encoding, hour_encoding, min_encode; date_encoding_str = Power.dateEncodingToString(15); OConsole.oprint(date_encoding_str); hour_encoding_str = Power.hourEncodingToString(15); OConsole.oprint (hour_encoding_str); min_str = Power.minuteEncodingToString(15, PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_10_MINUTE); OConsole.oprint(min_str); date_encoding = Power.stringToDateEncoding("SUN,MON,TUE,WED"); OConsole.oprint(date_encoding); hour_encoding = Power.stringToHourEncoding("1,3-4,6"); OConsole.oprint(hour_encoding); min_encode = Power.stringToMinuteEncoding("1-4", PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_10_MINUTE); OConsole.oprint(min_encode); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_encoding_str, hour_encoding_str, min_str; int date_encoding, hour_encoding, min_encode; date_encoding_str = Power.dateEncodingToString (15); OConsole.oprint(date_encoding_str); hour_encoding_str = Power.hourEncodingToString(15); OConsole.oprint(hour_encoding_str); min_str = Power.minuteEncodingToString(15, PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_10_MINUTE); OConsole.oprint(min_str); date_encoding = Power.stringToDateEncoding("SUN,MON,TUE,WED"); OConsole.oprint(date_encoding); hour_encoding = Power.stringToHourEncoding("1,3-4,6"); OConsole.oprint(hour_encoding); min_encode = Power.stringToMinuteEncoding("1-4", PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_10_MINUTE); OConsole.oprint(min_encode); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date_encoding_str, hour_encoding_str, min_str; int date_encoding, hour_encoding, min_encode; date_encoding_str = Power.dateEncodingToString(15); OConsole.oprint(date_encoding_str); hour_encoding_str = Power.hourEncodingToString(15); OConsole.oprint (hour_encoding_str); min_str = Power.minuteEncodingToString(15, PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_10_MINUTE); OConsole.oprint(min_str); date_encoding = Power.stringToDateEncoding("SUN,MON,TUE,WED"); OConsole.oprint(date_encoding); hour_encoding = Power.stringToHourEncoding("1,3-4,6"); OConsole.oprint(hour_encoding); min_encode = Power.stringToMinuteEncoding("1-4",PWR_INCREMENT_TYPE_ENUM.INCREMENT_TYPE_10_MINUTE); OConsole.oprint(min_encode); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, retval; Transaction tran_data = Util.NULL_TRAN; ODateTime start_date_time; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } start_date_time = ODateTime.dtNew(); retval = Power.getAbsoluteStartTime (tran_data, start_date_time); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // Process failed... } else { // We now have the actual starting date time of the deal... } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, retval; Transaction tran_data = Util.NULL_TRAN, tran = Util.NULL_TRAN; ODateTime stop_date_time; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } stop_date_time = ODateTime.dtNew(); retval = Power.getAbsoluteStopTime (tran, stop_date_time); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // Process failed... } else { // We now have the actual stopping date time of the deal... } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran_data = Util.NULL_TRAN, tran = Util.NULL_TRAN; Instrument ins_data; Table tran_schedule_table; ODateTime start_date_time; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num + "\n"); Util.exitFail(); } ins_data = tran_data.getInsFromTran(); start_date_time = ODateTime.dtNew(); tran_schedule_table = ins_data.tranScheduleToTable(); try { Power.getAbsoluteStartTimeForRow(tran, tran_schedule_table, 2, start_date_time); } catch (OException oerr) { OConsole.oprint("Process Failed: Unable to determine absolute start time for row\n"); Util.exitFail(); } OConsole.oprint("We now have the actual starting date time of the deal..."); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran_data = Util.NULL_TRAN, tran = Util.NULL_TRAN; ODateTime stop_date_time; Instrument ins_data; Table tran_schedule_table; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException oerr) { OConsole.oprint("Failed to retrieve transaction " + tran_num + "\n"); Util.exitFail(); } ins_data = tran_data.getInsFromTran(); stop_date_time = ODateTime.dtNew(); tran_schedule_table = ins_data.tranScheduleToTable(); try { Power.getAbsoluteStopTimeForRow(tran, tran_schedule_table, 2, stop_date_time); } catch (OException oerr) { OConsole.oprint("Process Failed: Unable to determine absolute stop time for row\n"); Util.exitFail(); } OConsole.oprint("We now have the actual stoping date time of the deal..."); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String importfile; int retval; importfile = "C://tmp//PowerGrid.csv"; retval = Power.exportPowerTables(importfile); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table exportTable; exportTable = Power.exportReferenceData(); exportTable.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; String importFile = "C:\\tmp\\PowerGrid.csv"; ret = Power.importPowerTables(importFile); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table importTable, importTable1, importTable2, importTable3, importTable4, importTable5, importTable6, importTable7, importTable8, importTable9; //create import table with 1 column and 9 rows to hold sub tables importTable = Table.tableNew("Power Import Table"); importTable.addCol("import_tables", COL_TYPE_ENUM.COL_TABLE); importTable.addNumRows(9); //create import sub tables 1-9 //copy the relevant database table structures to the sub tables importTable1 = Table.tableNew("pwr_regions"); DBUserTable.structure(importTable1); importTable1.addRow(); importTable1.setString("region_name", 1, "Southwest"); importTable.setTable(1, 1, importTable1); importTable2 = Table.tableNew("pwr_nerc_regions"); DBUserTable.structure(importTable2); importTable2.addRow(); importTable2.setString("name", 1, "NE-NERC"); importTable2.setString("long_name", 1, "Northeastern NERC"); importTable.setTable(1, 2, importTable2); importTable3 = Table.tableNew("pwr_control_area"); DBUserTable.structure(importTable3); importTable3.addRow(); importTable3.setString("ctl_area_name", 1, "NAME1"); importTable3.setInt("ctl_area_region", 1, 20004); importTable3.setString("control_area_info1", 1, ""); importTable3.setString("control_area_info2", 1, ""); importTable3.setString("control_area_info3", 1, ""); importTable3.setString("ctl_area_long_name", 1, "NAME1-South"); importTable.setTable(1, 3, importTable3); importTable4 = Table.tableNew("pwr_control_area_products"); DBUserTable.structure(importTable4); importTable4.addRow(); importTable4.setInt("ctl_area_id", 1, 20008); importTable4.setInt("product_id", 1, 20009); importTable.setTable(1, 4, importTable4); importTable5 = Table.tableNew("pwr_sub_ctl_area"); DBUserTable.structure(importTable5); importTable5.addRow(); importTable5.setString("name", 1, "NAME2"); importTable5.setInt("ctl_area", 1, 20002); importTable5.setString("info1", 1, ""); importTable5.setString("info2", 1, ""); importTable5.setString("info3", 1, ""); importTable5.setString("long_name", 1, "NAME2-New Business"); importTable.setTable(1, 5, importTable5); importTable6 = Table.tableNew("pwr_connections"); DBUserTable.structure(importTable6); importTable6.addRow(); importTable6.setString("connection_name", 1, "NAME3"); importTable.setTable(1, 6, importTable6); importTable7 = Table.tableNew("pwr_location_type"); DBUserTable.structure(importTable7); importTable7.addRow(); importTable7.setString("location_type_name", 1, "Round"); importTable.setTable(1, 7, importTable7); importTable8 = Table.tableNew("pwr_locations"); DBUserTable.structure(importTable8); importTable8.addRow(); importTable8.setInt("location_id", 1, 20001); importTable8.setString("location_name", 1, "NAME4"); importTable.setTable(1, 8, importTable8); importTable9 = Table.tableNew("pwr_transmissions"); DBUserTable.structure(importTable9); importTable9.addRow(); importTable9.setInt("src_pwr_location", 1, 20035); importTable9.setInt("dest_pwr_location", 1, 20034); importTable9.setInt("transmission_idx", 1, 1020883); importTable.setTable(1, 9, importTable9); importTable.viewTable(); Power.importReferenceData(importTable); importTable.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int intVolume, intIndexId, intProductId, intDay, intRunTotal; intIndexId = 1028127; intProductId = 20002; //baseload //intDay = 38436; //short day intDay = 38653; // long day OConsole.oprint("\n\n\nSTART\n"); intRunTotal = 0; for (int i = 1; i <= 24; i++) { intVolume = Power.computeDeliveryHoursInPeriod(intIndexId, 0, intProductId, intDay, (i-1)*60*60, intDay , i * 60 * 60); OConsole.oprint("\nHour Ending " + i + " : " + intVolume); intRunTotal = intRunTotal + intVolume; } OConsole.oprint("\n\nTotal Of Above = " + intRunTotal + "\n\n"); intVolume = Power.computeDeliveryHoursInPeriod(intIndexId, 0, intProductId, intDay, 0, intDay , 24*60*60); OConsole.oprint("\n\n\nTotal Via Function = " + intVolume + "\n"); OConsole.oprint("\n\nEND\n\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pTimeZones; Table pTimeZoneConverts; Table pTest; pTimeZones = Table.tableNew("pTimeZones"); pTimeZones.addCol("time_zone_id", COL_TYPE_ENUM.COL_INT); pTimeZones.addCol("time_zone_label", COL_TYPE_ENUM.COL_STRING); pTimeZones.addCol("description", COL_TYPE_ENUM.COL_STRING); pTimeZones.addCol("time_zone_cnvrt", COL_TYPE_ENUM.COL_TABLE); pTimeZones.addNumRows(4); pTimeZones.setString("time_zone_label", 1, "One"); pTimeZones.setString("description", 1, "Import Test"); pTimeZones.setString("time_zone_label", 2, "Two"); pTimeZones.setString("description", 2, "Import Test"); pTimeZones.setString("time_zone_label", 3, "Three"); pTimeZones.setString("description", 3, "Import Test"); pTimeZones.setString("time_zone_label", 4, "Four"); pTimeZones.setString("description", 4, "Import Test"); pTimeZoneConverts = Table.tableNew("pTimeZoneConverts"); pTimeZoneConverts.addCol("time_zone_id",COL_TYPE_ENUM.COL_INT); pTimeZoneConverts.addCol("start_gmt_time",COL_TYPE_ENUM.COL_DATE_TIME); pTimeZoneConverts.addCol("end_gmt_time",COL_TYPE_ENUM.COL_DATE_TIME); pTimeZoneConverts.addCol("offset",COL_TYPE_ENUM.COL_INT); pTimeZoneConverts.addNumRows(1); pTimeZoneConverts.setDateTimeByParts("start_gmt_time", 1, OCalendar.getServerDate(), Util.timeGetServerTime()); pTimeZoneConverts.setDateTimeByParts("end_gmt_time", 1, OCalendar.getServerDate() + 1, Util.timeGetServerTime()); pTimeZoneConverts.setInt("offset", 1, 5); pTimeZones.setTable("time_zone_cnvrt", 1, pTimeZoneConverts); pTimeZones.setTable("time_zone_cnvrt", 2, pTimeZoneConverts.copyTable()); pTimeZones.setTable("time_zone_cnvrt", 3, pTimeZoneConverts.copyTable()); pTimeZones.setTable("time_zone_cnvrt", 4, pTimeZoneConverts.copyTable()); pTimeZones.viewTable(); Power.importTimeZones(pTimeZones); pTimeZones.viewTable(); pTest = Power.exportTimeZones(); pTest.viewTable(); pTest.destroy(); pTimeZones.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pTest; pTest = Power.exportTimeZones(); pTest.viewTable(); pTest.destroy(); } }
```

```java
package com.customer.mikeg; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class mikegScript implements IScript { private Transaction tran_ptr = null; private int location, time_zone; private String str_Select; private String sDate; private Table tbl_TempSQL; private int deal_volume, deal_volume_type; private int jstartDate, jmatDate; public void execute(IContainerContext context) throws OException { OConsole.oprint( "\nIn test script!!!\n"); for (int i = 1; i <= OpService.retrieveNumTrans(); i++) { // Get a pointer to the Transaction tran_ptr = OpService.retrieveOriginalTran(i); location = tran_ptr.getFieldInt(TRANF_FIELD.TRANF_POR_LOCATION.toInt(), 0, ""); str_Select = " SELECT location_timezone from pwr_locations where location_id = " + location; tbl_TempSQL = Table.tableNew(); try { DBaseTable.execISql( tbl_TempSQL, str_Select ); } catch( OException oex ){ OConsole.oprint( "\nOException, unsuccessful database query, " + oex.getMessage() ); return; } if (tbl_TempSQL.getNumRows() <= 0) return; time_zone = tbl_TempSQL.getInt(1, 1); if (time_zone <= 0) { OConsole.oprint( "\n No time zone set up for this location\n"); return; } // get the start date and add 1 to it. Save it back. jstartDate = tran_ptr.getFieldInt( TRANF_FIELD.TRANF_START_DATE.toInt()); sDate = OCalendar.formatDateInt (jstartDate+1, DATE_FORMAT.DATE_FORMAT_MDY_SLASH); tran_ptr.setField(TRANF_FIELD.TRANF_START_DATE.toInt(), 0, "", sDate); // get the end (maturity date) and add 1 to it. Save it back. jmatDate = tran_ptr.getFieldInt( TRANF_FIELD.TRANF_MAT_DATE.toInt()); sDate = OCalendar.formatDateInt (jmatDate+1, DATE_FORMAT.DATE_FORMAT_MDY_SLASH); tran_ptr.setField(TRANF_FIELD.TRANF_MAT_DATE.toInt(), 0, "", sDate); // get the deal volume, add 5 MW and save it back deal_volume = tran_ptr.getFieldInt(TRANF_FIELD.TRANF_DEAL_VOLUME.toInt(), 0, ""); tran_ptr.setField(TRANF_FIELD.TRANF_DEAL_VOLUME.toInt(), 0, "", String.valueOf(deal_volume+5)); // get the deal volume_type, add toggle between Daily (1) and Hourly (0) deal_volume_type = tran_ptr.getFieldInt(TRANF_FIELD.TRANF_DEAL_VOLUME_TYPE.toInt(), 0, ""); if (deal_volume_type == 1) deal_volume_type = 0; // Hourly else deal_volume_type = 1; // Daily tran_ptr.setField(TRANF_FIELD.TRANF_DEAL_VOLUME_TYPE.toInt(), 0, "", deal_volume_type); // update the time zone to the time zone at the location of the deal. tran_ptr.setField(TRANF_FIELD.TRANF_TIME_ZONE.toInt(), 0, "", time_zone); try { Power.verifyPhysSchedules(tran_ptr); } catch (OException oerr) { OConsole.oprint("ERROR - unable to verify physical schedules....\n"); Util.exitFail(); } } OConsole.oprint("SUCCESS: physical schedules verified\n"); Util.exitSucceed(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class fixupTSDBlob implements IScript { public void execute(IContainerContext context) throws OException { int iTranNum, iReturnValue; iTranNum = 2367644; iReturnValue = Power.fixupTSDBlobAndSaveTran(iTranNum); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DEV_group_test implements IScript { private int mode; public void execute(IContainerContext context) throws OException { setMode (1); do_main(); } public void do_main () throws OException { int query_id = GetQueryID (); ODateTime starting_period = GetStartingPeriod (); ODateTime stopping_period = GetStoppingPeriod (); int time_zone = GetTimeZone (); int increment_type = GetIncrementType(); int date_sequence = GetDateSequence(); int valuation_product = GetValProduct(); int date_format = DATE_FORMAT.DATE_FORMAT_DEFAULT.toInt(); int date_locale = DATE_LOCALE.DATE_LOCALE_DEFAULT.toInt(); int time_format = TIME_FORMAT.TIME_FORMAT_HM24.toInt(); int do_losses = GetLosses(); int do_netting = GetNetting(); Table query_criteria_table= GetCriteriaTable(); Table timeframes_table = GetTimeFrameTable(); Table output; try { output = Power.generateTransmissionPositions(query_id, starting_period, stopping_period, time_zone, increment_type, date_sequence, query_criteria_table, timeframes_table, do_losses, do_netting); } }catch(OException oe) { OConsole.oprint("Error message: " + oe.getMessage() + "\n"); query_criteria_table.destroy(); timeframes_table.destroy(); CleanQueryID(query_id); return; } output.viewTable (); output.destroy(); query_criteria_table.destroy(); timeframes_table.destroy(); CleanQueryID(query_id); } int GetQueryID () throws OException { int query_id; Table t = Table.tableNew("tran_nums"); t.addCol("tran_num", COL_TYPE_ENUM.COL_INT); switch (getMode()) { case 0: t.addRow(); t.setInt(1,1,36311); break; case 1: t.addRow(); t.setInt(1,1,36311); t.addRow(); t.setInt(1,2,36312); t.addRow(); t.setInt(1,3,36520); t.addRow(); t.setInt(1,4,36521); t.addRow(); t.setInt(1,4,25255); break; } query_id = Query.tableQueryInsert(t, 1 ); t.destroy(); return query_id; } void CleanQueryID (int query_id) throws OException { Query.clear(query_id); return; } ODateTime GetStartingPeriod() throws OException { ODateTime starting_period; int jd = 40131; starting_period = ODateTime.dtNew(); starting_period.setDateTime(jd, 0); return starting_period; } ODateTime GetStoppingPeriod() throws OException { ODateTime stopping_period; int jd = 40132; stopping_period = ODateTime.dtNew(); stopping_period.setDateTime(jd, 0); return stopping_period; } int GetTimeZone () throws OException { return 1001; } int GetIncrementType() throws OException { return 5; } int GetDateSequence() throws OException { return 0; } int GetValProduct() throws OException { return 0; } int GetLosses () throws OException { return 1; } int GetNetting () throws OException { return 0; } Table GetCriteriaTable() throws OException { int row; Table query_criteria_table; query_criteria_table = Table.tableNew("Query Criteria Table"); query_criteria_table.addCol( "query_type", COL_TYPE_ENUM.COL_INT); query_criteria_table.addCol( "query_what_str", COL_TYPE_ENUM.COL_STRING); query_criteria_table.addCol( "query_from_str", COL_TYPE_ENUM.COL_STRING); query_criteria_table.addCol( "query_where_str", COL_TYPE_ENUM.COL_STRING); switch (getMode()) { case 0: case 1: row = query_criteria_table.addRow(); query_criteria_table.setInt( 1 , row, 0); query_criteria_table.setString( 2 , row, ""); query_criteria_table.setString( 3 , row, ""); query_criteria_table.setString( 4 , row, " and ins_parameter.fx_flt = 1 "); row = query_criteria_table.addRow(); query_criteria_table.setInt( 1 , row, 1); query_criteria_table.setString( 2 , row, ""); query_criteria_table.setString( 3 , row, ""); query_criteria_table.setString( 4 , row, ""); row = query_criteria_table.addRow(); query_criteria_table.setInt( 1 , row, 2); query_criteria_table.setString( 2 , row, ""); query_criteria_table.setString( 3 , row, ""); query_criteria_table.setString( 4 , row, ""); break; } return query_criteria_table; } Table GetTimeFrameTable() throws OException { Table timeframes_table; timeframes_table = Table.tableNew("Time Frames"); return timeframes_table; } public int getMode() { return mode; } public void setMode(int mode) { this.mode = mode; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DEV_group_test implements IScript { private int mode; public void execute(IContainerContext context) throws OException { setMode (1); do_main(); } public void do_main () throws OException { int query_id = GetQueryID (); ODateTime starting_period = GetStartingPeriod (); ODateTime stopping_period = GetStoppingPeriod (); int time_zone = GetTimeZone (); int increment_type = GetIncrementType(); int date_sequence = GetDateSequence(); int valuation_product = GetValProduct(); int date_format = DATE_FORMAT.DATE_FORMAT_DEFAULT.toInt(); int date_locale = DATE_LOCALE.DATE_LOCALE_DEFAULT.toInt(); int time_format = TIME_FORMAT.TIME_FORMAT_HM24.toInt(); int do_losses = GetLosses(); int do_netting = GetNetting(); Table query_criteria_table= GetCriteriaTable(); Table timeframes_table = GetTimeFrameTable(); Table output; int source_license_encoding = 1; // Configure result set to hold Oasis & eTag data. try { output = Power.generateTransmissionPositions(query_id, starting_period, stopping_period, time_zone, increment_type, date_sequence, query_criteria_table, timeframes_table, do_losses, do_netting, source_license_encoding); } }catch(OException oe) { OConsole.oprint("Error message: " + oe.getMessage() + "\n"); query_criteria_table.destroy(); timeframes_table.destroy(); CleanQueryID(query_id); return; } output.viewTable (); output.destroy(); query_criteria_table.destroy(); timeframes_table.destroy(); CleanQueryID(query_id); } int GetQueryID () throws OException { int query_id; Table t = Table.tableNew("tran_nums"); t.addCol("tran_num", COL_TYPE_ENUM.COL_INT); switch (getMode()) { case 0: t.addRow(); t.setInt(1,1,36311); break; case 1: t.addRow(); t.setInt(1,1,36311); t.addRow(); t.setInt(1,2,36312); t.addRow(); t.setInt(1,3,36520); t.addRow(); t.setInt(1,4,36521); t.addRow(); t.setInt(1,4,25255); break; } query_id = Query.tableQueryInsert(t, 1 ); t.destroy(); return query_id; } void CleanQueryID (int query_id) throws OException { Query.clear(query_id); return; } ODateTime GetStartingPeriod() throws OException { ODateTime starting_period; int jd = 40131; starting_period = ODateTime.dtNew(); starting_period.setDateTime(jd, 0); return starting_period; } ODateTime GetStoppingPeriod() throws OException { ODateTime stopping_period; int jd = 40132; stopping_period = ODateTime.dtNew(); stopping_period.setDateTime(jd, 0); return stopping_period; } int GetTimeZone () throws OException { return 1001; } int GetIncrementType() throws OException { return 5; } int GetDateSequence() throws OException { return 0; } int GetValProduct() throws OException { return 0; } int GetLosses () throws OException { return 1; } int GetNetting () throws OException { return 0; } Table GetCriteriaTable() throws OException { int row; Table query_criteria_table; query_criteria_table = Table.tableNew("Query Criteria Table"); query_criteria_table.addCol( "query_type", COL_TYPE_ENUM.COL_INT); query_criteria_table.addCol( "query_what_str", COL_TYPE_ENUM.COL_STRING); query_criteria_table.addCol( "query_from_str", COL_TYPE_ENUM.COL_STRING); query_criteria_table.addCol( "query_where_str", COL_TYPE_ENUM.COL_STRING); switch (getMode()) { case 0: case 1: row = query_criteria_table.addRow(); query_criteria_table.setInt( 1 , row, 0); query_criteria_table.setString( 2 , row, ""); query_criteria_table.setString( 3 , row, ""); query_criteria_table.setString( 4 , row, " and ins_parameter.fx_flt = 1 "); row = query_criteria_table.addRow(); query_criteria_table.setInt( 1 , row, 1); query_criteria_table.setString( 2 , row, ""); query_criteria_table.setString( 3 , row, ""); query_criteria_table.setString( 4 , row, ""); row = query_criteria_table.addRow(); query_criteria_table.setInt( 1 , row, 2); query_criteria_table.setString( 2 , row, ""); query_criteria_table.setString( 3 , row, ""); query_criteria_table.setString( 4 , row, ""); break; } return query_criteria_table; } Table GetTimeFrameTable() throws OException { Table timeframes_table; timeframes_table = Table.tableNew("Time Frames"); return timeframes_table; } public int getMode() { return mode; } public void setMode(int mode) { this.mode = mode; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int RC_COMMOD_START = 1000; int query_id, time_zone, new_row; int valuation_product, use_physical_location; int increment_type, date_sequence; int date_format, date_locale, time_format; String what_str, from_str, where_str; Table timeframes_table, positions_table, tran_table, query_criteria_table; ODateTime starting_period, stopping_period; // grab a bunch of power deals... tran_table = Table.tableNew("tran_num"); try { DBaseTable.execISql(tran_table, "select tran_num from ab_tran where toolset = 33 and tran_status = 3 and tran_num != 28001"); } catch (OException exception) { OConsole.oprint("ExecISql failed."); tran_table.destroy(); Util.exitFail(); } // insert into the query result table... try { query_id = Query.tableQueryInsert(tran_table, "tran_num"); } catch (OException exception) { OConsole.oprint("Table query insert failed."); tran_table.destroy(); Util.exitFail(); } time_zone = 1002; // EDT increment_type = Util.NOT_FOUND; date_sequence = RC_COMMOD_START + 30; // ROLL_CONV_ENUM.RC_EOM; date_format = DATE_FORMAT.DATE_FORMAT_ISO8601_EXTENDED.toInt(); date_locale = DATE_LOCALE.DATE_LOCALE_US.toInt(); time_format = TIME_FORMAT.TIME_FORMAT_HM24.toInt(); valuation_product = 0; use_physical_location = 1; what_str = null; from_str = null; where_str = null; starting_period = ODateTime.strToDateTime("28-Oct-2006 00:00"); stopping_period = ODateTime.strToDateTime("01-Nov-2006 00:00"); timeframes_table = Table.tableNew("timeframes"); query_criteria_table = Table.tableNew("query_criteria"); query_criteria_table.addCol("query_type", COL_TYPE_ENUM.COL_INT); query_criteria_table.addCol("query_what_str", COL_TYPE_ENUM.COL_STRING); query_criteria_table.addCol("query_from_str", COL_TYPE_ENUM.COL_STRING); query_criteria_table.addCol("query_where_str", COL_TYPE_ENUM.COL_STRING); new_row = query_criteria_table.addRow(); query_criteria_table.setInt(1 // query_type , new_row, 0); query_criteria_table.setString(2 // query_what_str , new_row, " ,ins_parameter.pymt_date_offset "); query_criteria_table.setString(3 // query_from_str , new_row, " "); query_criteria_table.setString(4 // query_where_str , new_row, " and ins_parameter.fx_flt = 1 "); new_row = query_criteria_table.addRow(); query_criteria_table.setInt(1 // query_type , new_row, 1); query_criteria_table.setString(2 // query_what_str , new_row, ", tsd.user_id "); query_criteria_table.setString(3 // query_from_str , new_row, " "); query_criteria_table.setString(4 // query_where_str , new_row, " "); positions_table = Power.generateVolumetricPositions (query_id, starting_period, stopping_period, time_zone, increment_type, date_sequence, valuation_product, 0, query_criteria_table, date_format, date_locale, time_format, use_physical_location, timeframes_table, 1); // the "1" will cause the Oasis/eTag fields to be included in the position table. positions_table.viewTable(); timeframes_table.viewTable(); tran_table.destroy(); positions_table.destroy(); } }
```

```java
package jvs.scripts; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class APM_UDSR_Pwr_Position implements IScript { private Table argt; private Table returnt; private Boolean isDebug; static private final int POWER_POSITION = 1; public APM_UDSR_Pwr_Position() throws OException { isDebug = true; } public void execute(IContainerContext context) throws OException { argt = context.getArgumentsTable(); returnt = context.getReturnTable(); USER_RESULT_OPERATIONS operation; operation = USER_RESULT_OPERATIONS.fromInt(argt.getInt("operation", 1)); switch (operation) { case USER_RES_OP_CALCULATE: Power.generatePwrPositions(argt, returnt, POWER_POSITION); returnt.viewTable(); break; default: logDebugMessage("Incorrect operation code"); argt.setString("error_msg", 1, "Incorrect operation code"); Util.exitFail(); } if (isDebug) { logDebugMessage("\n JVS script was used to generate this APM Power Pos\n\n"); } Util.exitSucceed(); } public void logDebugMessage(String sProcessingMessage) throws OException { String msg; msg = OCalendar.formatDateInt(OCalendar.getServerDate(), DATE_FORMAT.DATE_FORMAT_DMLY_NOSLASH) + " " + Util.timeGetServerTimeHMS() + " : " + sProcessingMessage + "\n"; OConsole.oprint(msg); } }
```

```java
package com.customer.volumetypeperinstrumenttype; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Power; public class VolumeTypePerInstrumentTypeScript implements IScript { public void execute(IContainerContext context) throws OException { INS_TYPE_ENUM instrumentType = INS_TYPE_ENUM.power_opt_call_monthly; Table volumeTable = com.olf.openjvs.Power.getPowerVolumeTypesForInsType(instrumentType.toInt()); volumeTable.insertRowBefore(1); volumeTable.setInt ("volume_type_id", 1, instrumentType.toInt()); volumeTable.setString ("volume_type", 1, instrumentType.toString()); volumeTable.viewTable(); volumeTable.destroy(); } }
```

```java
package com.customer.dsfilteredvolumetype; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Power; public class DataSeriesFilteredVolumeTypeScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Util.NULL_TRAN; tran_num = 10000; try { tran = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } Table volumeTable = com.olf.openjvs.Power.getDataSeriesFilteredVolumeTypeTable(tran); volumeTable.viewTable(); volumeTable.destroy(); } }
```

```java
package com.customer.testing; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestFor_powerFeeFormulaApplyFormula implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran_data = Util.NULL_TRAN; String sPriceTypeFormula = "Formula"; String sFormula = "price = 2.0;"; tran_num = 60989; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num + "\n"); Util.exitFail(); } try { double cashFlowData; // Insert fee for side 1 tran_data.feeInsertFee(1); // Get Cash Flow data for the fee cashFlowData = tran_data.getFieldDouble(TRANF_FIELD.TRANF_CFLOW_PAYMENT, 1, "", 0); OConsole.oprint("CashFlow = [" + cashFlowData + "]\n"); // Set Price Type to Formula on the first fee tran_data.setField(TRANF_FIELD.TRANF_FEE_PARM_PRICING_FUNCTION.toInt(), 1, "", sPriceTypeFormula, 0); // Apply fee formula to the 1st fee whose pricing type is Formula Power.powerFeeFormulaApplyFormula(tran_data, 1, 0, sFormula); // Get Cash Flow data for the fee cashFlowData = tran_data.getFieldDouble(TRANF_FIELD.TRANF_CFLOW_PAYMENT, 1, "", 0); OConsole.oprint("CashFlow = [" + cashFlowData + "]\n"); // Book the deal tran_data.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException exception) { OConsole.oprint("Insert by status failed.\n"); tran_data.destroy(); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestFor_powerFeeFormulaAddFormulaVariable implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran_data = Util.NULL_TRAN; String sPriceTypeFormula = "Formula"; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num + "\n"); Util.exitFail(); } Table variableTable = Table.tableNew(); try { double cashFlowData; // Insert fee for side 1 tran_data.feeInsertFee(1); // Get Cash Flow data for the fee cashFlowData = tran_data.getFieldDouble(TRANF_FIELD.TRANF_CFLOW_PAYMENT, 1, "", 0); OConsole.oprint("CashFlow = [" + cashFlowData + "]\n"); // Set Price Type to Formula on the first fee tran_data.setField(TRANF_FIELD.TRANF_FEE_PARM_PRICING_FUNCTION.toInt(), 1, "", sPriceTypeFormula, 0); // Load available formula variable name - double type String sql = "select type_name from pymt_fmla_variable_type where type_id > 20000 and data_type = 1 and associated_reset_id = 0 "; DBaseTable.execISql(variableTable, sql); if(variableTable.getNumRows() > 0) { // Add formula variable for the fee String variableName = variableTable.getString(1, 1); Power.powerFeeFormulaAddFormulaVariable(tran_data, 1, 0, variableName); Double variableValue = tran_data.getFieldDouble(TRANF_FIELD.TRANF_FEE_FMLA_VAR_CONSTANT_VALUE.toInt(), 1, "", 0, 1); OConsole.oprint("Variable [" + variableName + "] with the value [" + String.valueOf(variableValue) + "] was added to fee\n"); // Set the formula with using variable String sFormula = "price = " + variableName + ";"; // Apply fee formula to the 1st fee whose pricing type is Formula Power.powerFeeFormulaApplyFormula(tran_data, 1, 0, sFormula); OConsole.oprint("Fee formula, [" + sFormula + "] was applied\n"); // Get Cash Flow data for the fee cashFlowData = tran_data.getFieldDouble(TRANF_FIELD.TRANF_CFLOW_PAYMENT, 1, "", 0); OConsole.oprint("CashFlow = [" + cashFlowData + "]\n"); } // Book the deal tran_data.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException exception) { OConsole.oprint("Insert by status failed.\n"); tran_data.destroy(); } finally { variableTable.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ExamplePymtFormulaApplyFormula implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 444114, side1 = 1; Transaction tran = Util.NULL_TRAN; String formulaText = "price = 22.0; payment = 33.0;"; OConsole.oprint("ExamplePymtFormulaApplyFormula started.\n"); tran = Transaction.retrieve(tranNum); Power.pymtFormulaApplyFormula(tran, side1, formulaText); Instrument ins = tran.getInsFromTran(); Table profile = createProfileTable(); ins.loadProfileData(profile); profile.viewTable(); tran.destroy(); profile.destroy(); OConsole.oprint("ExamplePymtFormulaApplyFormula finished.\n"); } private Table createProfileTable() throws OException { int startDateCol = 4, endDateCol = 5, colWidth = 20; Table table = Table.tableNew("profile data"); table.addCols("I(ins_num) I(param_seq_num) I(profile_seq_num) I(start_date) I(end_date) F(notnl) F(rate) F(pymt)"); table.formatColDateTime(startDateCol, colWidth, COL_FORMAT_TYPE_ENUM.FMT_DATE.toInt(), "start_date"); table.formatColDateTime(endDateCol, colWidth, COL_FORMAT_TYPE_ENUM.FMT_DATE.toInt(), "end_date"); return table; } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Util.NULL_TRAN; int tran_num = 28132; // retrieve a tran pointer to the memory representation of transaction 12345 try { tran = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } Power.powerAddAdditionalFormulaSide(tran); // Add a new additional formula leg (In GUI add a new leg from the formula panels) } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DS_Unmap implements IScript { public void execute(IContainerContext context) throws OException { int dealNum, tranNum, retval; Table tranTable = Table.tableNew("tranTable"); Transaction tran = Util.NULL_TRAN; try { dealNum = 450757; String query = "Select tran_num from ab_tran where current_flag = 1 and deal_tracking_num = " + dealNum; DBaseTable.execISql(tranTable, query); if (tranTable.getNumRows() > 0) { tranNum = tranTable.getInt(1, 1); tran = Transaction.retrieve(tranNum); Power.unmapDSWithoutRemovingTSD(tran, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED); tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } else { OConsole.oprint("Deal number " + dealNum + " wasn't found.\n"); } } catch (OException ex) { OConsole.oprint(ex.getMessage() + "\n"); } finally { tran.destroy(); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.TRANF_FIELD; import com.olf.openjvs.enums.VOLUME_TYPE; import com.olf.openjvs.enums.TRANF_GROUP; import com.olf.openjvs.enums.TRANF_GROUP_ACTION; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; public class dataSeriesUpdateVolumes implements IScript { // Columns Names private static final String sDealSchedulingTranNumColName = "tran_num"; private static final String sDealSchedulingGmtStartColName = "gmt_start_period"; private static final String sDealSchedulingGmtStopColName = "gmt_stop_period"; private static final String sDealSchedulingScheduleRateColName = "schedule_rate"; private static final String sDealSchedulingPriceColName = "price"; private static final String sDealSchedulingOasisIdColName = "oasis_id"; private static final String sDealSchedulingPorLocationColName = "pt_of_receipt"; private static final String sDealSchedulingPodLocationColName = "pt_of_delivery"; private static final String sDealSchedulingLocStartColName = "loc_start_period"; private static final String sDealSchedulingLocStopColName = "loc_stop_period"; private static final String sDealSchedulingDeliveryIdColName = "delivery_id"; private static final String sDealSchedulingExtDeliveryIdColName = "extern_delivery_id"; private static final String sDealSchedulingSystemIndicatorColName = "system_indicator"; private static final String sDealSchedulingOwnershipPathColName = "ownership_path"; private static final String sDealSchedulingDeliveryPathColName = "delivery_path"; private static final String sDealSchedulingScheduleStatusColName = "schedule_status"; private static final String sDealSchedulingPriceBandColName = "price_band"; private static final String sDealSchedulingTransmissionPathColName = "transmission_path"; private static final String sDealSchedulingSourceCtrlAreaColName = "source_control_area"; private static final String sDealSchedulingSourceLocationColName = "source_location"; private static final String sDealSchedulingSinkCtrlAreaColName = "sink_control_area"; private static final String sDealSchedulingSinkLocationColName = "sink_location"; private static final String sDealSchedulingLossesPerMwColName = "losses_per_mw"; private static final String sDealSchedulingActionFlagColName = "action_flag"; private static final String sDealSchedulingNercPriorityColName = "nerc_priority"; public void execute(IContainerContext context) throws OException { Table tranTable = Table.tableNew("tranTable"); Transaction tran = Util.NULL_TRAN; int tranNum = 0; int side0 = 0; int seqNum2 = 0; int volType = -1; int mappedVolType = 8; // power Actual Table externalSchedulingTable = PowerSchedule.createNewPowerExternalSchedulingTable(); Table modified = Table.tableNew("Modified"); int dealNum = 451173; ODateTime locStartODateTime = ODateTime.dtNew(); ODateTime locEndODateTime = ODateTime.dtNew(); ODateTime gmtStartODateTime = ODateTime.dtNew(); ODateTime gmtEndODateTime = ODateTime.dtNew(); try { // get the tran number from the deal tracking number String query = "Select tran_num from ab_tran where current_flag = 1 and deal_tracking_num = " + dealNum; DBaseTable.execISql(tranTable, query); if (tranTable.getNumRows() > 0) { tranNum = tranTable.getInt(1, 1); } else { throw new OException("Can't find deal # " + Integer.toString(dealNum)); } tran = Transaction.retrieve(tranNum); // look for mapped volume type do { volType = tran.getFieldInt(TRANF_FIELD.TRANF_DS_VOLUME_TYPE.toInt(), side0, "", seqNum2); seqNum2++; } while (volType != mappedVolType && volType != 0); seqNum2--; if (seqNum2 < 0) { throw new OException("Can't find data series mapped to volume type" + Integer.toString(mappedVolType)); } // unmap data series tran.groupAdd(TRANF_GROUP.TRANF_GROUP_DATA_SERIES, side0, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_DELETE_EXACT, seqNum2); Power.dataSeriesUpdateVolumes(tran); // fill in externalSchedulingTable (only one row) int timeZone = tran.getFieldInt(TRANF_FIELD.TRANF_TIME_ZONE.toInt()); int startDate = tran.getFieldInt(TRANF_FIELD.TRANF_START_DATE.toInt()); locStartODateTime.setDateTime(startDate, 0); locEndODateTime.setDateTime(startDate, 3600); locStartODateTime.convertToGMT(gmtStartODateTime, timeZone); locEndODateTime.convertToGMT(gmtEndODateTime, timeZone); int newRow = externalSchedulingTable.addRow(); externalSchedulingTable.setInt(sDealSchedulingTranNumColName, newRow, tran.getTranNum()); externalSchedulingTable.setInt(sDealSchedulingDeliveryIdColName, newRow, 0); externalSchedulingTable.setDateTime(sDealSchedulingLocStartColName, newRow, locStartODateTime); externalSchedulingTable.setDateTime(sDealSchedulingLocStopColName, newRow, locEndODateTime); externalSchedulingTable.setDateTime(sDealSchedulingGmtStartColName, newRow, gmtStartODateTime); externalSchedulingTable.setDateTime(sDealSchedulingGmtStopColName, newRow, gmtEndODateTime); externalSchedulingTable.setString(sDealSchedulingOasisIdColName, newRow, ""); externalSchedulingTable.setInt(sDealSchedulingPorLocationColName, newRow, tran.getFieldInt(TRANF_FIELD.TRANF_POR_LOCATION.toInt())); externalSchedulingTable.setInt(sDealSchedulingPodLocationColName, newRow, tran.getFieldInt(TRANF_FIELD.TRANF_POD_LOCATION.toInt())); externalSchedulingTable.setString(sDealSchedulingExtDeliveryIdColName, newRow, ""); externalSchedulingTable.setInt(sDealSchedulingSystemIndicatorColName, newRow, 0); externalSchedulingTable.setString(sDealSchedulingOwnershipPathColName, newRow, ""); externalSchedulingTable.setString(sDealSchedulingDeliveryPathColName, newRow, ""); externalSchedulingTable.setInt(sDealSchedulingScheduleStatusColName, newRow, mappedVolType); externalSchedulingTable.setInt(sDealSchedulingPriceBandColName, newRow, -1); externalSchedulingTable.setInt(sDealSchedulingTransmissionPathColName, newRow, 0); externalSchedulingTable.setInt(sDealSchedulingSourceCtrlAreaColName, newRow, 0); externalSchedulingTable.setInt(sDealSchedulingSourceLocationColName, newRow, 0); externalSchedulingTable.setInt(sDealSchedulingSinkCtrlAreaColName, newRow, 0); externalSchedulingTable.setInt(sDealSchedulingSinkLocationColName, newRow, 0); externalSchedulingTable.setInt(sDealSchedulingActionFlagColName, newRow, 0); externalSchedulingTable.setInt(sDealSchedulingNercPriorityColName, newRow, tran.getFieldInt(TRANF_FIELD.TRANF_PWR_OASIS_NERC_CURTAILMENT_PRIORITY.toInt())); externalSchedulingTable.setDouble(sDealSchedulingPriceColName, newRow, 6.0); externalSchedulingTable.setDouble(sDealSchedulingScheduleRateColName, newRow, 25.0); externalSchedulingTable.setDouble(sDealSchedulingLossesPerMwColName, newRow, 0.0); // Import TSD using in Memory TSDs rather then TSDs from the DB // PowerSchedule.importTsdWithoutSave(tran, externalSchedulingTable, modified, etag_overscheduling_rules, in_memory); PowerSchedule.importTsdWithoutSave(tran, externalSchedulingTable, modified, 0, 1); // optionally Save Transaction // PowerSchedule.saveTsdForTransaction(tran, modified); } catch (OException ex) { OConsole.oprint(ex.getMessage() + "\n"); } finally { tran.destroy(); locStartODateTime.destroy(); locEndODateTime.destroy(); gmtStartODateTime.destroy(); gmtEndODateTime.destroy(); modified.destroy(); externalSchedulingTable.destroy(); tranTable.destroy(); } } }
```

## Provenance

Embedded pages: `Power.html`, `Power_1.html`
