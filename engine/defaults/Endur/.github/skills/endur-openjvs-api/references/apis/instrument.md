# Instrument

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Instrument extends OIntPtr implements java.lang.AutoCloseable`

This class provides functionality for dealing with trade instruments objects

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static Instrument wrapCPtr(long cPtr, boolean ownPtr)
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

Frees the memory allocated to the specified Instrument pointer. This function should be used to free the memory allocated to all Instrument pointers created in a script. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** TRAN_Destroy

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; try { ins = Instrument.retrieve(ins_num); ins.prepareForPricing(); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } finally } ins.destroy(); } } }

### `copy`

```java
public Instrument copy() throws OException
```

Copies the details of the given instrument pointer and returns a pointer to the copy. The table returned by this function can be destroyed by using destroy . MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_Copy

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ins_num = 3128; Instrument insDataCopy, insData = Util.NULL_INS_DATA; try { insData = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } insDataCopy = insData.copy(); insDataCopy.setDailyVolume(50000.0); insData.destroy(); insDataCopy.destroy(); } }

### `iasVrToTable`

```java
public Table iasVrToTable() throws OException
```

Returns a table of vr details pertaining to an Index Amortizing Swap instrument. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_IasVrToTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Various Instrument information int tran_num, ins_num, numSides; Table header_tbl, holiday_tbl, ias_tbl, vr_tbl; Transaction tran = Util.NULL_TRAN; Instrument ins = Util.NULL_INS_DATA; ins_num = 31896; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } tran_num = ins.getTranNum(); try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\n>Reference: " + ins.getReference()); header_tbl = ins.headerToTable() ; holiday_tbl = ins.holidayToTable(); ias_tbl = ins.iasDataToTable(); vr_tbl = ins.iasVrToTable(); if (header_tbl.getNumRows() > 0){ header_tbl.viewTable(); } else { OConsole.oprint("\nNo INS Header Data"); } if (holiday_tbl.getNumRows() > 0){ holiday_tbl.viewTable(); } else { OConsole.oprint("\nNo Holiday Data"); } if (ias_tbl.getNumRows() > 0){ ias_tbl.viewTable(); } else { OConsole.oprint("\nNo Index Amortizing Swap Details"); } if (vr_tbl.getNumRows() > 0){ vr_tbl.viewTable(); } else { OConsole.oprint("\nNo Index Amortizing Swap VR Details"); } header_tbl.destroy(); holiday_tbl.destroy(); ias_tbl.destroy(); vr_tbl.destroy(); tran.destroy(); } }

### `iasDataToTable`

```java
public Table iasDataToTable() throws OException
```

Returns a table of details pertaining to an Index Amortizing Swap instrument. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_IasDataToTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Various Instrument information int tran_num, ins_num, numSides; Table header_tbl, holiday_tbl, ias_tbl, vr_tbl; Transaction tran = Util.NULL_TRAN; Instrument ins = Util.NULL_INS_DATA; ins_num = 31896; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } tran_num = ins.getTranNum(); try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\n>Reference: " + ins.getReference()); header_tbl = ins.headerToTable() ; holiday_tbl = ins.holidayToTable(); ias_tbl = ins.iasDataToTable(); vr_tbl = ins.iasVrToTable(); if (header_tbl.getNumRows() > 0){ header_tbl.viewTable(); } else { OConsole.oprint("\nNo INS Header Data"); } if (holiday_tbl.getNumRows() > 0){ holiday_tbl.viewTable(); } else { OConsole.oprint("\nNo Holiday Data"); } if (ias_tbl.getNumRows() > 0){ ias_tbl.viewTable(); } else { OConsole.oprint("\nNo Index Amortizing Swap Details"); } if (vr_tbl.getNumRows() > 0){ vr_tbl.viewTable(); } else { OConsole.oprint("\nNo Index Amortizing Swap VR Details"); } header_tbl.destroy(); holiday_tbl.destroy(); ias_tbl.destroy(); vr_tbl.destroy(); tran.destroy(); } }

### `miscInsToTable`

```java
public Table miscInsToTable() throws OException
```

Gets data from the misc_ins database table for the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_MiscInsToTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num; Table resetHoliday, logCash, miscIns, option_tbl, param_tbl; ins_num = 31567; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.NULL_INS_DATA; } ins.prepareForPricing(); ins.computeResetCompoundedAmount(); resetHoliday = ins.resetToTable(); if (resetHoliday.getNumRows() > 0){ resetHoliday.viewTable(); } resetHoliday.destroy(); logCash = ins.logcashToTable(); if (logCash.getNumRows() > 0){ logCash.viewTable(); } logCash.destroy(); miscIns = ins.miscInsToTable(); if (miscIns.getNumRows() > 0){ miscIns.viewTable(); } miscIns.destroy(); option_tbl = ins.optionToTable(); if (option_tbl.getNumRows() > 0){ option_tbl.viewTable(); } option_tbl.destroy(); param_tbl = ins.miscInsToTable(); if (param_tbl.getNumRows() > 0){ param_tbl.viewTable(); } param_tbl.destroy(); } }

### `optionToTable`

```java
public Table optionToTable() throws OException
```

Gets option details for the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_OptionToTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num; Table resetHoliday, logCash, miscIns, option_tbl, param_tbl; ins_num = 31567; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); } ins.prepareForPricing(); ins.computeResetCompoundedAmount(); resetHoliday = ins.resetToTable(); if (resetHoliday.getNumRows() > 0){ resetHoliday.viewTable(); } resetHoliday.destroy(); logCash = ins.logcashToTable(); if (logCash.getNumRows() > 0){ logCash.viewTable(); } logCash.destroy(); miscIns = ins.miscInsToTable(); if (miscIns.getNumRows() > 0){ miscIns.viewTable(); } miscIns.destroy(); option_tbl = ins.optionToTable(); if (option_tbl.getNumRows() > 0){ option_tbl.viewTable(); } option_tbl.destroy(); param_tbl = ins.miscInsToTable(); if (param_tbl.getNumRows() > 0){ param_tbl.viewTable(); } param_tbl.destroy(); } }

### `logcashToTable`

```java
public Table logcashToTable() throws OException
```

Gets logical cash flow details for the given instrument pointer. For option instruments only. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_LogcashToTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num; Table resetHoliday, logCash, miscIns, option_tbl, param_tbl; ins_num = 31567; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } ins.prepareForPricing(); ins.computeResetCompoundedAmount(); resetHoliday = ins.resetToTable(); if (resetHoliday.getNumRows() > 0){ resetHoliday.viewTable(); } resetHoliday.destroy(); logCash = ins.logcashToTable(); if (logCash.getNumRows() > 0){ logCash.viewTable(); } logCash.destroy(); miscIns = ins.miscInsToTable(); if (miscIns.getNumRows() > 0){ miscIns.viewTable(); } miscIns.destroy(); option_tbl = ins.optionToTable(); if (option_tbl.getNumRows() > 0){ option_tbl.viewTable(); } option_tbl.destroy(); param_tbl = ins.miscInsToTable(); if (param_tbl.getNumRows() > 0){ param_tbl.viewTable(); } param_tbl.destroy(); } }

### `physcashToTable`

```java
public Table physcashToTable() throws OException
```

Gets physcash details (details about non-periodic payments) for the given instrument pointer. The table returned by this function should be destroyed using destroy . MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_PhyscashToTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_pointer; Instrument ins_pointer; Table the_profile_table, the_physcash_table, the_tran_table; tran_pointer = Transaction.defaultTranForUniqueToolset(TOOLSET_ENUM.SWAP_TOOLSET.toInt()); ins_pointer = tran_pointer.getInsFromTran(); // These functions are very memory intesive, which is bad. // They create tables, which then need to be destoyed. // The TRANF_GetField family of functions should be used instead. the_profile_table = ins_pointer.profileToTable(); the_physcash_table = ins_pointer.physcashToTable(); the_tran_table = ins_pointer.tranToTable(); the_profile_table.viewTable(); the_physcash_table.viewTable(); the_tran_table.viewTable(); the_profile_table.destroy(); the_physcash_table.destroy(); the_tran_table.destroy(); tran_pointer.destroy(); } }

### `resetToTable`

```java
public Table resetToTable() throws OException
```

Gets reset details for the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_ResetToTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num; Table resetHoliday, logCash, miscIns, option_tbl, param_tbl; ins_num = 31567; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } ins.prepareForPricing(); ins.computeResetCompoundedAmount(); resetHoliday = ins.resetToTable(); if (resetHoliday.getNumRows() > 0){ resetHoliday.viewTable(); } resetHoliday.destroy(); logCash = ins.logcashToTable(); if (logCash.getNumRows() > 0){ logCash.viewTable(); } logCash.destroy(); miscIns = ins.miscInsToTable(); if (miscIns.getNumRows() > 0){ miscIns.viewTable(); } miscIns.destroy(); option_tbl = ins.optionToTable(); if (option_tbl.getNumRows() > 0){ option_tbl.viewTable(); } option_tbl.destroy(); param_tbl = ins.miscInsToTable(); if (param_tbl.getNumRows() > 0){ param_tbl.viewTable(); } param_tbl.destroy(); ins.destroy(); } }

### `holidayToTable`

```java
public Table holidayToTable() throws OException
```

Returns a table with the list of holiday references pertaining to the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_HolidayToTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Various Instrument information int tran_num, ins_num, numSides; Table header_tbl, holiday_tbl, ias_tbl, vr_tbl; Transaction tran = Util.NULL_TRAN; Instrument ins = Util.NULL_INS_DATA; ins_num = 31896; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } tran_num = ins.getTranNum(); try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\n>Reference: " + ins.getReference()); header_tbl = ins.headerToTable() ; holiday_tbl = ins.holidayToTable(); ias_tbl = ins.iasDataToTable(); vr_tbl = ins.iasVrToTable(); if (header_tbl.getNumRows() > 0){ header_tbl.viewTable(); } else { OConsole.oprint("\nNo INS Header Data"); } if (holiday_tbl.getNumRows() > 0){ holiday_tbl.viewTable(); } else { OConsole.oprint("\nNo Holiday Data"); } if (ias_tbl.getNumRows() > 0){ ias_tbl.viewTable(); } else { OConsole.oprint("\nNo Index Amortizing Swap Details"); } if (vr_tbl.getNumRows() > 0){ vr_tbl.viewTable(); } else { OConsole.oprint("\nNo Index Amortizing Swap VR Details"); } header_tbl.destroy(); holiday_tbl.destroy(); ias_tbl.destroy(); vr_tbl.destroy(); tran.destroy(); } }

### `resetHolidayToTable`

```java
public Table resetHolidayToTable() throws OException
```

Gets reset holiday information for the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_ResetHolidayToTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num; Table resetHoliday; ins_num = 31567; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } resetHoliday = ins.resetHolidayToTable(); resetHoliday.viewTable(); resetHoliday.destroy(); ins.destroy(); } }

### `profileToTable`

```java
public Table profileToTable() throws OException
```

Takes the profile details of the given instrument pointer and copies them to a table in memory. This function returns a table having the appropriate structure for the profile_tbl argument of the tableToProfile function. See tableToProfile for information on copying profile details from a table in memory to an instrument pointer. The table returned by this function should be destroyed using destroy . MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_ProfileToTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_pointer; Instrument ins_pointer; Table the_profile_table, the_physcash_table, the_tran_table; tran_pointer = Transaction.defaultTranForUniqueToolset(TOOLSET_ENUM.SWAP_TOOLSET.toInt()); ins_pointer = tran_pointer.getInsFromTran(); // These functions are very memory intesive, which is bad. // They create tables, which then need to be destoyed. // The TRANF_GetField family of functions should be used instead. the_profile_table = ins_pointer.profileToTable(); the_physcash_table = ins_pointer.physcashToTable(); the_tran_table = ins_pointer.tranToTable(); the_profile_table.viewTable(); the_physcash_table.viewTable(); the_tran_table.viewTable(); the_profile_table.destroy(); the_physcash_table.destroy(); the_tran_table.destroy(); tran_pointer.destroy(); } }

### `paramToTable`

```java
public Table paramToTable() throws OException
```

Gets parameter details for the given instrument pointer. useful in rtpe and credit scripts. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_ParamToTable

### `headerToTable`

```java
public Table headerToTable() throws OException
```

Returns a table with instrument header details for the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_HeaderToTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Various Instrument information int tran_num, ins_num, numSides; Table header_tbl, holiday_tbl, ias_tbl, vr_tbl; Transaction tran = Util.NULL_TRAN; Instrument ins = Util.NULL_INS_DATA; ins_num = 31896; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } tran_num = ins.getTranNum(); try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\n>Reference: " + ins.getReference()); header_tbl = ins.headerToTable() ; holiday_tbl = ins.holidayToTable(); ias_tbl = ins.iasDataToTable(); vr_tbl = ins.iasVrToTable(); if (header_tbl.getNumRows() > 0){ header_tbl.viewTable(); } else { OConsole.oprint("\nNo INS Header Data"); } if (holiday_tbl.getNumRows() > 0){ holiday_tbl.viewTable(); } else { OConsole.oprint("\nNo Holiday Data"); } if (ias_tbl.getNumRows() > 0){ ias_tbl.viewTable(); } else { OConsole.oprint("\nNo Index Amortizing Swap Details"); } if (vr_tbl.getNumRows() > 0){ vr_tbl.viewTable(); } else { OConsole.oprint("\nNo Index Amortizing Swap VR Details"); } header_tbl.destroy(); holiday_tbl.destroy(); ias_tbl.destroy(); vr_tbl.destroy(); tran.destroy(); } }

### `tranToTable`

```java
public Table tranToTable() throws OException
```

Converts instrument transaction data (ab_tran records) to a table data structure. This function is useful in rtpe and credit scripts. The table returned by this function should be destroyed using destroy . MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_TranToTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_pointer; Instrument ins_pointer; Table the_profile_table, the_physcash_table, the_tran_table; tran_pointer = Transaction.defaultTranForUniqueToolset(TOOLSET_ENUM.SWAP_TOOLSET.toInt()); ins_pointer = tran_pointer.getInsFromTran(); // These functions are very memory intesive, which is bad. // They create tables, which then need to be destoyed. // The TRANF_GetField family of functions should be used instead. the_profile_table = ins_pointer.profileToTable(); the_physcash_table = ins_pointer.physcashToTable(); the_tran_table = ins_pointer.tranToTable(); the_profile_table.viewTable(); the_physcash_table.viewTable(); the_tran_table.viewTable(); the_profile_table.destroy(); the_physcash_table.destroy(); the_tran_table.destroy(); tran_pointer.destroy(); } }

### `insToTableRaw`

```java
public Table insToTableRaw() throws OException
```

Converts an instrument to a database style flat structure(i.e., the records for all legs of a trade are together). This function is provided for backward compatibility. Please do not use this function within new scripts. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_InsToTableRaw

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num, new_ins_num = 0; Table ins_tbl; ins_num = 31896; try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); Util.exitFail(); } if (Instrument.isNull(ins) == 0){ try { new_ins_num = ins.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_PENDING); // Create new ins w/ tran_status to pending } catch (OException exception){ OConsole.oprint("Failure to insert by status."); ins.destroy(); Util.exitFail(); } OConsole.oprint("\nRetrieved Instrument Copy, and creating new Instrument"); } else { OConsole.oprint("\nRetrieved Instrument Copy is null, no copy made"); } if (new_ins_num > 0){ OConsole.oprint("\nInstrument Num: " + new_ins_num); ins_tbl = ins.insToTableRaw(); // Make ins viewable as a table (ins.insToTable() should be used instead) ins_tbl.viewTable(); ins_tbl.destroy(); } else { OConsole.oprint("\nNew Instrument copy failed"); } } }

### `insToTable`

```java
public Table insToTable() throws OException
```

Converts instrument data to a table data structure separated by instrument leg. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_InsToTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num, new_ins_num = 0; Table ins_tbl; ins_num = 31896; try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); Util.exitFail(); } if (Instrument.isNull(ins) == 0){ new_ins_num = ins.insert(); // Create new ins w/ tran_status to new OConsole.oprint("\nRetrieved Instrument Copy, and creating new Instrument"); } else { OConsole.oprint("\nRetrieved Instrument Copy is null, no copy made"); } if (new_ins_num > 0){ OConsole.oprint("\nInstrument Num: " + new_ins_num); ins_tbl = ins.insToTable(); // Make ins viewable as a table ins_tbl.viewTable(); ins_tbl.destroy(); } else { OConsole.oprint("\nNew Instrument copy failed"); } } }

### `tranScheduleDetailToTable`

```java
public Table tranScheduleDetailToTable() throws OException
```

Returns the tran_schedule_details (reconciliation data) for the given instrument. This function can be used in pre and post processing scripts to access the tran_schedule_details values BEFORE the deal gets saved to the database. This function is supported by all Power Toolsets. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_TranScheduleDetailToTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran_data = Util.NULL_TRAN; Instrument ins_data; Table tran_schedule_details_table; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins_data = tran_data.getInsFromTran(); tran_schedule_details_table = ins_data.tranScheduleDetailToTable(); } }

### `tranScheduleDetailForProfileToTable`

```java
public Table tranScheduleDetailForProfileToTable(int profile_num) throws OException
```

Returns a copy of the tran_schedule_details (reconciliation data) for a specified profile for the given instrument. This function can be used in pre and post processing scripts to access the tran_schedule_details values BEFORE the deal gets saved to the database. This function is supported by all Power Toolsets. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- profile_num - Number of the profile whose Tran Schedule Detail records shall be returned.

**Throws**
- OException

**AvsFunction:** INS_TranScheduleDetailForProfileToTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Use argT for Op Service from deal Table argT = context.getArgumentsTable(); Table deals = argT.getTable(1, 1); int tran_num = deals.getInt(1, 1); // Or set tran_num directly for test deal Transaction tran_data = Util.NULL_TRAN; Instrument ins_data; Table tran_schedule_details_table; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins_data = tran_data.getInsFromTran(); // Set parameter to appropriate value tran_schedule_details_table = ins_data.tranScheduleDetailForProfileToTable(0); tran_schedule_details_table.viewTable(); tran_schedule_details_table.destroy(); } }

### `tranScheduleDetailForProfileToTable`

```java
public Table tranScheduleDetailForProfileToTable( ODateTime ref_date) throws OException
```

Returns a copy of the tran_schedule_details (reconciliation data) for a specified profile at a given day for the given instrument. This function can be used in pre and post processing scripts to access the tran_schedule_details values BEFORE the deal gets saved to the database. This function is supported by all Power Toolsets. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- ref_date - Date within the profile for which the Tran Schedule Detail is desired.

**Throws**
- OException

**AvsFunction:** INS_TranScheduleDetailForProfileByDateToTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Use argT for Op Service from deal Table argT = context.getArgumentsTable(); Table deals = argT.getTable(1, 1); int tran_num = deals.getInt(1, 1); // Or set tran_num directly for test deal Transaction tran_data = Util.NULL_TRAN; Instrument ins_data; Table tran_schedule_details_table; ODateTime ref_date = ODateTime.dtNew(); ref_date.setDate(39220); // Day in the profile desired - make appropriate value, 5/10/2007 ref_date.setTime(0); // midnight of the time zone of the deal try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins_data = tran_data.getInsFromTran(); tran_schedule_details_table = ins_data.tranScheduleDetailForProfileToTable(ref_date); tran_schedule_details_table.viewTable(); tran_schedule_details_table.destroy(); } }

### `tranScheduleToTable`

```java
public Table tranScheduleToTable() throws OException
```

Returns the tran_schedule (schedule data) for the given instrument. This function can be used in pre and post processing scripts to access the tran_schedule_details values BEFORE the deal gets saved to the database. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_TranScheduleToTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran_data = Util.NULL_TRAN; Instrument ins_data; Table tran_schedule_table; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins_data = tran_data.getInsFromTran(); tran_schedule_table = ins_data.tranScheduleToTable(); } }

### `priceBandToTable`

```java
public Table priceBandToTable() throws OException
```

Returns the price band table as seen on the input screen (price band, volume, price, etc) for the given instrument. Set the environment variable AB_LOAD_POWER_TABLES_BY_DEFAULT=TRUE in order to see values within the returned table in V5.3 and above. This variable tells the system to load tables specifically used by the Power Toolset to load when using this function or retrieve . Setting this to TRUE is required in 5.3 to get scripts to function properly. In 6.0, the tables are loaded by default. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_PriceBandToTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran_data = Util.NULL_TRAN; Instrument ins_data; Table price_band_table; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins_data = tran_data.getInsFromTran(); price_band_table = ins_data.priceBandToTable(); } }

### `pwrPhysParamToTable`

```java
public Table pwrPhysParamToTable() throws OException
```

Returns the deal specific attributes for the given instrument that pertains to power (e.g., control area, pt of receipt, etc). The data is the same as that found in pwr_tran_aux_data, but this function can be used in pre- and post- processing scripts to capture the information BEFORE the deal is actually saved to the database. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_PwrPhysParamToTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran_data = Util.NULL_TRAN; Instrument ins_data; Table pwr_phys_param_table; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins_data = tran_data.getInsFromTran(); pwr_phys_param_table = ins_data.pwrPhysParamToTable(); } }

### `pwrHourlyPricingDetailsToTable`

```java
public Table pwrHourlyPricingDetailsToTable() throws OException
```

Returns the hourly pricing values from the start of the deal until the current day for the given instrument. The values are broken down on a price band by price band level for each hour of delivery. The avg prices are weighted average prices from the floating side(s) of the deal. It is typically the physical valuation curve prices, but can also apply to the financial sides (index-based prices on the financial side for example). This function is typically used in conjunction with the function prepareForPricing . MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_PwrHourlyPricingDetailsToTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran_data = Util.NULL_TRAN; Instrument ins_data; Table my_table; tran_num = 26097; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins_data = tran_data.getInsFromTran(); ins_data.prepareForPricing(); my_table = ins_data.pwrHourlyPricingDetailsToTable(); my_table.viewTable(); my_table.destroy(); } }

### `pwrDailyPricingDetailsToTable`

```java
public Table pwrDailyPricingDetailsToTable() throws OException
```

Returns the daily pricing values from the current month to whatever AB_POWER_DAILY_RESET_TERM is set to for the given instrument. The typical data that this function returns is daily price band averages from tomorrow until the last day that is defined in AB_POWER_DAILY_RESET_TERM. If the variable is not defined, then it is usually until the end of the current month. The values are broken down on a price band by price band level for each day of delivery. The avg prices are weighted average prices from the floating side(s) of the deal. It is typically the physical valuation curve prices, but can also apply to the financial sides (For example: index-based prices on the financial side). This function is typically used in conjunction with the function prepareForPricing . MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_PwrDailyPricingDetailsToTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran_data = Util.NULL_TRAN; Instrument ins_data; Table my_table; tran_num = 26097; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins_data = tran_data.getInsFromTran(); ins_data.prepareForPricing(); my_table = ins_data.pwrDailyPricingDetailsToTable(); my_table.viewTable(); my_table.destroy(); } }

### `removeCflowData`

```java
public int removeCflowData(int leg) throws OException
```

Removes cash flow data from the specified side of the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- leg - The side number. Note that side 1 refers to the side where param_seq_num=0 and side 2 refers to the side where param_seq_num=1 etc.

**Throws**
- OException

**AvsFunction:** INS_RemoveCflowData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int intRet, side1 = 0, ins_num = 8312; Instrument insBond = Util.NULL_INS_DATA; try { insBond = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } intRet = insBond.removeCflowData(side1); insBond.destroy(); } }

### `amendValidated`

```java
public int amendValidated() throws OException
```

Amends and validates an instrument in the database. Using this function is similar to processing a deal with the 'To One Step Amend' action from an instrument process window. The instrument to be amended must have a Validated status to begin with. The id of the instrument to be amended and the changes for the amendment are taken from the given instrument pointer. The user running a script which contains this function is required to have trade validation (Priv.Id 500) privileges or other validation privileges. Go to the Admin Mgr -->Security Groups to check which privileges the user is missing. This function will not work (it will always fail) when called from an Operation Services Pre-Processing script. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_AmendValidated

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table test; Transaction tran = Util.NULL_TRAN; Instrument ins_data; int retval, tran_num = 23408; test = Table.tableNew(); try { tran = Transaction.retrieve(23408); } catch (OException exception){ OConsole.oprint(tran_num); test.destroy(); Util.exitFail(); } ins_data = tran.getInsFromTran(); test = ins_data.tranToTable(); test.viewTable(); retval = ins_data.amendValidated(); OConsole.oprint("\namended = " + retval); test.destroy(); } }

### `insert`

```java
public int insert() throws OException
```

Adds a transaction to the database with a status of New based on the given instrument pointer. This function will not work (it will always fail) when called from an Operation Services Pre-Processing script. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_Insert

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num, new_ins_num = 0; Table ins_tbl; ins_num = 31896; try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); Util.exitFail(); } if (Instrument.isNull(ins) == 0){ new_ins_num = ins.insert(); // Create new ins w/ tran_status to new OConsole.oprint("\nRetrieved Instrument Copy, and creating new Instrument"); } else { OConsole.oprint("\nRetrieved Instrument Copy is null, no copy made"); } if (new_ins_num > 0){ OConsole.oprint("\nInstrument Num: " + new_ins_num); ins_tbl = ins.insToTable(); // Make ins viewable as a table ins_tbl.viewTable(); ins_tbl.destroy(); } else { OConsole.oprint("\nNew Instrument copy failed"); } } }

### `insertByStatus`

```java
public int insertByStatus( TRAN_STATUS_ENUM status) throws OException
```

Adds a new transaction to the database based on the given instrument pointer. The transaction will be added with the specified status. This function may be used to book new deals and new shared instruments. It cannot be used to modify existing shared instruments. Use revalidateSharedIns to modify shared instruments. insertByStatus can NOT be used to reinsert existing deals, just book new ones. This function is superceded by TRAN_InsertbyStatus, which has all the capabilities of INS_InsertbyStatus and beyond. The instrument's profile, reset, cflow, and option details will be regenerated. Use insertByStatusNoRegen to insert a deal modification without regenerating these details. Note: The insertByStatus function cannot be used to reprocess any instruments. In versions V51 and above, this function may be used to insert transactions of Unique, Shared, and Perpetual instruments. In versionsV50 and below, only Unique instrument transactions may be inserted using this function. See the related function, insertByStatusNoRegen . See insertByStatus for details on inserting transactions based on a transaction pointer. See authorizeSharedIns for details on inserting holding and authorization records into the database. See transaction_status_enumerations. This function will not work (it will always fail) when called from an Operation Services Pre-Processing script. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- status - The enumeration for the status with which the transaction is to be saved. See transaction_status_enumerations for valid choices.

**Throws**
- OException

**AvsFunction:** INS_InsertByStatus

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num, new_ins_num = 0; Table ins_tbl; ins_num = 31896; try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); Util.exitFail(); } if (Instrument.isNull(ins) == 0){ try { new_ins_num = ins.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_PENDING); // Create new ins w/ tran_status to pending } catch (OException exception){ OConsole.oprint("Failure to insert by status."); ins.destroy(); Util.exitFail(); } OConsole.oprint("\nRetrieved Instrument Copy, and creating new Instrument"); } else { OConsole.oprint("\nRetrieved Instrument Copy is null, no copy made"); } if (new_ins_num > 0){ OConsole.oprint("\nInstrument Num: " + new_ins_num); ins_tbl = ins.insToTableRaw(); // Make ins viewable as a table (ins.insToTable() should be used instead) ins_tbl.viewTable(); ins_tbl.destroy(); } else { OConsole.oprint("\nNew Instrument copy failed"); } } }

### `insertByStatusNoRegen`

```java
public int insertByStatusNoRegen( TRAN_STATUS_ENUM status) throws OException
```

Adds a new transaction to the database based on the given instrument pointer. The transaction will be added with the specified status. This function may be used to book new deals and new shared instruments. It cannot be used to modify existing shared instruments. Use revalidateSharedIns to modify shared instruments. This function is typically used when the modifications made to a deal would not affect its profile, reset, cflow, or option details. Use insertByStatus to insert a deal modification that requires these details to be regenerated. Alternatively, the functions regen or regenPartial maybe used to regenerate these details prior to calling this function. Note: The insertByStatusNoRegen function does not regenerate the structure of the instrument prior to insertion. It was created for when deals need to be inserted with custom notional schedules and other structural changes that when the structure was regenerated, it would wipe everything out. In versions V5.1 and above, this function may be used to insert transactions of Unique, Shared, and Perpetual instruments. In versionsV5.0 and below, only Unique instrument transactions may be inserted using this function. See the related function, insertByStatus . See insertByStatus for details on inserting transactions based on a transaction pointer. See authorizeSharedIns for details on inserting holding and authorization records into the database. See transaction_status_enumerations. This function will not work (it will always fail) when called from an Operation Services Pre-Processing script. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- status - The enumeration representing the status with which the transaction is to be saved. See transaction_status_enumerations for valid choices.

**Throws**
- OException

**AvsFunction:** INS_InsertByStatusNoRegen

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num, new_ins_num = 0; Table ins_tbl; ins_num = 31896; try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of transaction " + ins_num); Util.exitFail(); } if (Instrument.isNull(ins) == 0){ ins.setReference("Pending Copy of Ins#31896"); try { new_ins_num = ins.insertByStatusNoRegen(TRAN_STATUS_ENUM.TRAN_STATUS_PENDING); // Create new ins w/ tran_status to new } catch (OException exception){ OConsole.oprint("Failure to insert by status."); Util.exitFail(); } OConsole.oprint("\nRetrieved Instrument Copy, and creating new Instrument"); } else { OConsole.oprint("\nRetrieved Instrument Copy is null, no copy made"); } if (new_ins_num > 0){ OConsole.oprint("\nInstrument Num: " + new_ins_num); ins_tbl = ins.insToTable(); // Make ins viewable as a table ins_tbl.viewTable(); ins_tbl.destroy(); } else { OConsole.oprint("\nNew Instrument copy failed"); } } }

### `setSettleDate`

```java
public int setSettleDate(int settle_date) throws OException
```

Sets the settle date on all sides of the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- settle_date - The Julian date with which to set the settle date.

**Throws**
- OException

**AvsFunction:** INS_SetSettleDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Settle date of the instrument in memory int retval, tran_num, new_settle_date, numOfSides; String settle_date; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 40725; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.NULL_TRAN; } ins = tran.getInsFromTran(); OConsole.oprint("\n\nTransaction Num: " + tran_num); numOfSides = tran.getNumParams(); for (int side = 0; side < numOfSides; side++){ OConsole.oprint("\nSide: " + (side + 1)); settle_date = tran.getField(TRANF_FIELD.TRANF_SETTLE_DATE.toInt(), side); OConsole.oprint("\n>Original Settle Date: " + settle_date); } OConsole.oprint("\n\n****Changing Settle Date...."); new_settle_date = 39860; retval = ins.setSettleDate(new_settle_date); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("SUCCESSFUL****"); } else { OConsole.oprint("FAILED****"); } for (int side = 0; side < numOfSides; side++){ OConsole.oprint("\nSide: " + (side + 1)); settle_date = tran.getField(TRANF_FIELD.TRANF_SETTLE_DATE.toInt(), side); OConsole.oprint("\n>New Current Settle Date: " + settle_date); } tran.destroy(); } }

### `setStartDate`

```java
public int setStartDate(int start_date) throws OException
```

Sets the start date on the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- start_date - The Julian date with which to set the start date.

**Throws**
- OException

**AvsFunction:** INS_SetStartDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the start of Instrument loaded in memory int numSides, tran_num, retval, ins_num, start_date, new_start_date; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 41312; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nOriginal Start Dates"); //Iterate through each side for (int x = 1; x <= numSides; x++){ OConsole.oprint("\nSide: " + x); start_date = ins.getStartDate(x); OConsole.oprint("\n>Start Date: " + OCalendar.formatJd(start_date)); } new_start_date = 39859; retval = ins.setStartDate(new_start_date); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\n\nSuccessfully Set Start Date on both sides to: " + OCalendar.formatJd(new_start_date)); OConsole.oprint("\nNew Current Start Dates"); //Iterate through each side for (int x = 1; x <= numSides; x++){ OConsole.oprint("\nSide: " + x); start_date = ins.getStartDate(x); OConsole.oprint("\n>Start Date: " + OCalendar.formatJd(start_date)); } } else { OConsole.oprint("\nUnsuccessful attempt to set the Start Date"); } //Cleanup tran.destroy(); } }

### `setFrontRollDate`

```java
public int setFrontRollDate(int froll_date) throws OException
```

Sets the front roll date on the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- froll_date - The Julian date with which to set the front roll date.

**Throws**
- OException

**AvsFunction:** INS_SetFrontRollDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Front Roll Date of the instrument in memory int retval, tran_num, new_roll_date; String roll_date; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 37549; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); OConsole.oprint("\n\nTransaction Num: " + tran_num); roll_date = tran.getField(TRANF_FIELD.TRANF_FROLL_DATE.toInt()); OConsole.oprint("\n>Original Front Roll Date: " + roll_date); OConsole.oprint("\nChanging Front Roll Date..."); new_roll_date = 39939; retval = ins.setFrontRollDate(new_roll_date); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("SUCCESSFUL"); } else { OConsole.oprint("FAILED"); } roll_date = tran.getField(TRANF_FIELD.TRANF_FROLL_DATE.toInt()); OConsole.oprint("\n>New Current Front Roll Date: " + roll_date); tran.destroy(); } }

### `setMatDate`

```java
public int setMatDate(int mat_date) throws OException
```

Sets the maturity date on the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- mat_date - The Julian date with which to set the maturity date.

**Throws**
- OException

**AvsFunction:** INS_SetMatDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the maturity of Instrument loaded in memory int numSides, tran_num, retval, ins_num, mat_date, new_mat_date; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 41312; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nOriginal Maturity Dates"); //Iterate through each side for (int x = 1; x <= numSides; x++){ OConsole.oprint("\nSide: " + x); mat_date = ins.getMatDate(x); OConsole.oprint("\n>Maturity Date: " + OCalendar.formatJd(mat_date)); } new_mat_date = 39859; retval = ins.setMatDate(new_mat_date); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\n\nSuccessfully Set Maturity Date on both sides to: " + OCalendar.formatJd(new_mat_date)); OConsole.oprint("\nNew Current Maturity Dates"); //Iterate through each side for (int x = 1; x <= numSides; x++){ OConsole.oprint("\nSide: " + x); mat_date = ins.getMatDate(x); OConsole.oprint("\n>Maturity Date: " + OCalendar.formatJd(mat_date)); } } else { OConsole.oprint("\nUnsuccessful attempt to set the Maturity Date"); } //Cleanup tran.destroy(); } }

### `setSymbolicSettleDate`

```java
public int setSymbolicSettleDate(java.lang.String settle_date_string) throws OException
```

Sets the symbolic settle date on the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- settle_date_string - The symbolic date with which to set the settle date (e.g. 1d, 2d).

**Throws**
- OException

**AvsFunction:** INS_SetSymbolicSettleDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Settle date of the instrument in memory int retval, tran_num, numOfSides; String settle_date, new_settle_date; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 40725; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); OConsole.oprint("\n\nTransaction Num: " + tran_num); numOfSides = tran.getNumParams(); for (int side = 0; side < numOfSides; side++){ OConsole.oprint("\nSide: " + (side + 1)); settle_date = tran.getField(TRANF_FIELD.TRANF_SETTLE_DATE.toInt(), side); OConsole.oprint("\n>Original Settle Date: " + settle_date); } OConsole.oprint("\n\nChanging Settle Date..."); new_settle_date = "3m"; retval = ins.setSymbolicSettleDate(new_settle_date); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("SUCCESSFUL"); } else { OConsole.oprint("FAILED"); } for (int side = 0; side < numOfSides; side++){ OConsole.oprint("\nSide: " + (side +1)); settle_date = tran.getField(TRANF_FIELD.TRANF_SETTLE_DATE.toInt(), side); OConsole.oprint("\n>New Current Settle Date: " + settle_date); } tran.destroy(); } }

### `setSymbolicStartDate`

```java
public int setSymbolicStartDate(java.lang.String start_date_string) throws OException
```

Sets the symbolic start date on the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- start_date_string - The symbolic date with which to set the start date(e.g. 0d, 1d).

**Throws**
- OException

**AvsFunction:** INS_SetSymbolicStartDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the start date of Instrument loaded in memory int numSides, tran_num, retval, ins_num, start_date; String new_start_date; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 41312; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nTrade Date: " + tran.getField(TRANF_FIELD.TRANF_TRADE_DATE.toInt())); OConsole.oprint("\nOriginal Start Dates"); //Iterate through each side for (int x = 1; x <= numSides; x++){ OConsole.oprint("\nSide: " + x); start_date = ins.getStartDate(x); OConsole.oprint("\n>Start Date: " + OCalendar.formatJd(start_date)); } new_start_date = "6m"; //Based on Trade Date retval = ins.setSymbolicStartDate(new_start_date); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\n\nSuccessfully Set Start Date on both sides to: " + new_start_date); OConsole.oprint("\nNew Current Start Dates"); //Iterate through each side for (int x = 1; x <= numSides; x++){ OConsole.oprint("\nSide: " + x); start_date = ins.getStartDate(x); OConsole.oprint("\n>Start Date: " + OCalendar.formatJd(start_date)); } } else { OConsole.oprint("\nUnsuccessful attempt to set the Start Date"); } //Cleanup tran.destroy(); } }

### `setSymbolicMatDate`

```java
public int setSymbolicMatDate(java.lang.String mat_date_string) throws OException
```

Sets the symbolic maturity date on the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- mat_date_string - The symbolic date with which to set the maturity date (e.g. 1d, 1w, 2y).

**Throws**
- OException

**AvsFunction:** INS_SetSymbolicMatDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the maturity date of Instrument loaded in memory int numSides, tran_num, retval, ins_num, trade_date; String smat_date, new_smat_date; Transaction tran = Util.NULL_TRAN; Instrument ins = Util.NULL_INS_DATA; tran_num = 41312; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); //Retrieve Copy for Insertion try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); Util.exitFail(); } numSides = tran.getNumParams(); trade_date = tran.getFieldInt(TRANF_FIELD.TRANF_TRADE_DATE.toInt()); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nTrade Date: " + OCalendar.formatJd(trade_date)); OConsole.oprint("\nOriginal Symbolic Maturity Dates"); //Iterate through each side for (int x = 0; x < numSides; x++){ OConsole.oprint("\nSide: " + (x + 1)); smat_date = Instrument.retrieveSymbolicMaturityDate(ins_num, x); OConsole.oprint("\n>Symbolic Maturity Date: " + smat_date); } new_smat_date = "6m"; retval = ins.setSymbolicMatDate(new_smat_date); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\n\nSuccessfully Set Symbolic Maturity Date on both sides to: " + new_smat_date); //Create new instrument with same deal properties and new symbolic dates try { ins_num = ins.insertByStatusNoRegen(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } OConsole.oprint("\nNew Ins Number: " + ins_num); OConsole.oprint("\nNew Current Symbolic Maturity Dates"); //Iterate through each side for (int x = 0; x < numSides; x++){ OConsole.oprint("\nSide: " + (x + 1)); smat_date = Instrument.retrieveSymbolicMaturityDate(ins_num, x); OConsole.oprint("\n>Symbolic Maturity Date: " + smat_date); } } else { OConsole.oprint("\nUnsuccessful attempt to set the Maturity Date"); } //Cleanup tran.destroy(); } }

### `setDefaultSymbolicDates`

```java
public int setDefaultSymbolicDates() throws OException
```

Uses defaults to set the symbolic dates on the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_SetDefaultSymbolicDates

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int NUM_DEALS, today, date, ins_num, notional; double rate; String log_file, reference, msg; Table ins_tbl; Instrument ins_data = Util.NULL_INS_DATA; today = OCalendar.today(); log_file = "Unique_stress_error_LOG"; Util.errorInitLog(log_file); Util.errorWriteString(log_file, "START : SUB -> Deal Insert <-"); // Get the Loan Template from the database ins_tbl = Table.tableNew(); try { DBaseTable.loadFromDbWithSQL(ins_tbl, "ins_num", "ab_tran", "reference = 'Loan Sample'"); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ins.destroy(); Util.exitFail(); } if (ins_tbl.getNumRows() < 1){ Util.errorWriteString(log_file, "bad reference, no template found"); Util.exitFail(); } ins_num = ins_tbl.getInt("ins_num", 1); ins_tbl.destroy(); date = today + 10; rate = .05; NUM_DEALS = 2; for (int i = 1; i < NUM_DEALS; i++){ try { ins_data = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); Util.exitFail(); } if (Instrument.isNull(ins_data) == 1){ msg = "ERROR : FATAL -> Unable to Retrieve Template Instrument for Ins Num = " + ins_num + " <-"; Util.errorWriteString(log_file, msg); Util.exitFail(); } reference = "StressLoan-" + i; ins_data.setReference(reference); notional = 1000000 + i; ins_data.setNotnl(notional); ins_data.setDefaultSymbolicDates(); ins_data.setMatDate(date); if (date > today + (3 * 360)){ date = today + 10; } else { date = date + 5; } ins_data.setFixedRate(rate); if (rate > .09){ rate = .06; } else { rate = rate +.001; } try { ins_num = ins_data.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException exception){ OConsole.oprint("Insert by status failed."); ins_data.destroy(); Util.exitFail(); } ins_data.destroy(); } } }

### `setFirstResetOnSide`

```java
public int setFirstResetOnSide(int side, double first_reset) throws OException
```

Sets the value of the rate for the first reset period on the indicated side of the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- side - The number of the side for which the first reset rate will beset. Note that side 1 refers to the side where param_seq_num=0 and side 2refers to the side where param_seq_num=1 etc.
- first_reset - The rate to be set for the first reset period.

**Throws**
- OException

**AvsFunction:** INS_SetFirstResetOnSide

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the First Reset of the instrument in memory int retval, tran_num, side; double new_first_reset; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 31321; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); OConsole.oprint("\n\nTransaction Num: " + tran_num); side = 2; OConsole.oprint("\nSide: " + side); OConsole.oprint("\n Changing First Reset...."); new_first_reset = 8.01; retval = ins.setFirstResetOnSide(side, new_first_reset); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("SUCCESSFUL"); } else { OConsole.oprint("FAILED"); } tran.destroy(); } }

### `setFixedRate`

```java
public int setFixedRate(double fixed_rate) throws OException
```

Sets the fixed rate on all fixed sides of the given instrument pointer. This function is not supported. It has been included for backward compatibility only. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- fixed_rate - The value of the fixed rate to be set.

**Throws**
- OException

**AvsFunction:** INS_SetFixedRate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double fixed_rate_set, fixed_rate_retrieved; int ins_num = 20648; Instrument ins_pointer = Util.NULL_INS_DATA; fixed_rate_set = 7.65432; try { ins_pointer = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); Util.exitFail(); } ins_pointer.setFixedRate(fixed_rate_set); fixed_rate_retrieved = ins_pointer.getFixedRate(); OConsole.oprint("\n" + "Retrieved fixed rate: " + fixed_rate_retrieved); ins_pointer.destroy(); } }

### `setRateOnSide`

```java
public int setRateOnSide(int side, double value) throws OException
```

Sets the rate on the given instrument pointer for the specified side. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- side - The side number. Note that side 1 refers to the side where param_seq_num=0 and side 2 refers to the side where param_seq_num=1 etc.
- value - The value to set the rate to.

**Throws**
- OException

**AvsFunction:** INS_SetRateOnSide

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Rates of the instrument in memory int retval, tran_num, numOfSides; double rate, new_rate; Instrument ins; Transaction tran = Util.NULL_TRAN; tran_num = 29484; try { tran = Transaction.retrieveCopy(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); OConsole.oprint("\n\nTransaction Num: " + tran_num); rate = 0.0; new_rate = 5.0; numOfSides = tran.getNumParams(); for (int side = 1; side <= numOfSides; side++){ OConsole.oprint("\n\nSide: " + side); rate = ins.getRateForSide(side); OConsole.oprint("\n>Original Rate: " + rate); OConsole.oprint("\n Changing Rate...."); retval= ins.setRateOnSide(side, new_rate); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("SUCCESSFUL"); } else { OConsole.oprint("FAILED"); } rate = ins.getRateForSide(side); OConsole.oprint("\n>New Current Rate: " + rate); } tran.destroy(); } }

### `setNotnl`

```java
public int setNotnl(double notnl) throws OException
```

Sets the notional amount on the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- notnl - The notional amount to set.

**Throws**
- OException

**AvsFunction:** INS_SetNotnl

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve Instrument Information int numSides, tran_num, retval, ins_num; double notnl, new_notnl; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 41312; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nOriginal Notnl"); //Iterate through each side for (int x = 1; x <= numSides; x++){ OConsole.oprint("\nSide: " + x); notnl = ins.getNotnlForSide(numSides); OConsole.oprint("\n>Notional: " + notnl); } new_notnl = 50.00; retval = ins.setNotnl(new_notnl); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\n\nSuccessfully Set Notional on both sides to: " + new_notnl); OConsole.oprint("\nNew Current Notional"); //Iterate through each side for (int x = 1; x <= numSides; x++){ OConsole.oprint("\nSide: " + x); notnl = ins.getNotnlForSide(numSides); OConsole.oprint("\n>Notional: " + notnl); } } else { OConsole.oprint("\nUnsuccessful attempt to set the Notional"); } //Cleanup tran.destroy(); } }

### `setPeriodVolume`

```java
public int setPeriodVolume(double notnl) throws OException
```

Sets the period volume on all sides of the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- notnl - The amount to set as the period volume.

**Throws**
- OException

**AvsFunction:** INS_SetPeriodVolume

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Period Volume of the instrument in memory int retval, tran_num; Transaction tran = Util.NULL_TRAN; Instrument ins; String period_volume; double new_period_volume; //Deal from parameter table where notnl isn't 0 and //daily volume flag set to 1(notnl is period volume) tran_num = 37549; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); OConsole.oprint("\n\nTransaction Num: " + tran_num); period_volume = tran.getField(TRANF_FIELD.TRANF_NOTNL.toInt()); OConsole.oprint("\n>Original Period Volume: " + period_volume); OConsole.oprint("\nChanging Period Volume..."); new_period_volume = 20000000.0; retval = ins.setPeriodVolume(new_period_volume); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("SUCCESSFUL"); } else { OConsole.oprint("FAILED"); } period_volume = tran.getField(TRANF_FIELD.TRANF_NOTNL.toInt()); OConsole.oprint("\n>New Current Period Volume: " + period_volume); tran.destroy(); } }

### `setDailyVolume`

```java
public int setDailyVolume(double notnl) throws OException
```

Sets the daily volume on the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- notnl - The amount of the daily volume to set.

**Throws**
- OException

**AvsFunction:** INS_SetDailyVolume

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Daily Volume of the transaction in memory int numOfSides, tran_num; Transaction tran = Util.NULL_TRAN; Instrument ins = Util.NULL_INS_DATA; String dVol; tran_num = 34738; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins.setDailyVolume(50000.0); numOfSides = tran.getNumParams(); for (int side = 0; side < numOfSides; side++){ OConsole.oprint("\nSide: " + side); dVol = tran.getField(TRANF_FIELD.TRANF_DAILY_VOLUME.toInt(), side); if (Str.iEqual(dVol, "") == 1){ dVol = "N/A"; } OConsole.oprint("\n>Daily Volume: " + dVol); } tran.destroy(); } }

### `setYldBasis`

```java
public int setYldBasis(int yld_basis) throws OException
```

Sets the yield basis on all sides of the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- yld_basis - The yield basis number.

**Throws**
- OException

**AvsFunction:** INS_SetYldBasis

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Yld Basis of Instrument loaded in memory int numSides, tran_num, retval, ins_num, yld_basis, new_yld_basis; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 29775; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nTrade Date: " + tran.getField(TRANF_FIELD.TRANF_TRADE_DATE.toInt())); OConsole.oprint("\nOriginal Yield Basis"); //Iterate through each side for (int x = 0; x < numSides; x++){ OConsole.oprint("\nSide: " + (x + 1)); yld_basis = tran.getFieldInt(TRANF_FIELD.TRANF_YIELD_BASIS.toInt(), x); OConsole.oprint("\n>Yield Basis: " + yld_basis + "(" + Ref.getName(SHM_USR_TABLES_ENUM.YIELD_BASIS_TABLE, yld_basis) + ")"); } new_yld_basis = 34; //Based on yield_basis table retval = ins.setYldBasis(new_yld_basis); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\n\nSuccessfully Set Yielld Basis on all sides to: " + new_yld_basis + "(" + Ref.getName(SHM_USR_TABLES_ENUM.YIELD_BASIS_TABLE, new_yld_basis) + ")"); OConsole.oprint("\nNew Current Yield Basis"); //Iterate through each side for (int x = 0; x < numSides; x++){ OConsole.oprint("\nSide: " + (x + 1)); yld_basis = tran.getFieldInt(TRANF_FIELD.TRANF_YIELD_BASIS.toInt(), x); OConsole.oprint("\n>Yield Basis: " + yld_basis + "(" + Ref.getName(SHM_USR_TABLES_ENUM.YIELD_BASIS_TABLE, yld_basis) + ")"); } } else { OConsole.oprint("\nUnsuccessful attempt to set the Yield Basis"); } //Cleanup tran.destroy(); } }

### `setPymtPeriod`

```java
public int setPymtPeriod(int pymt_period) throws OException
```

Sets the payment period on all sides of the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pymt_period - The payment period in days (e.g. 30, 90, 180).

**Throws**
- OException

**AvsFunction:** INS_SetPymtPeriod

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ins_num; Instrument ins_data = Util.NULL_INS_DATA; ins_num = 22703; try { ins_data = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } ins_data.setReference("INS TEST"); ins_data.setFirstResetOnSide(2, 0.005); ins_data.setFloatSpd(0.0001); ins_data.setPeriodVolume(15000); ins_data.setPymtDateOffset("1d") ; ins_data.setPymtDateOffsetOnSide(2, "2d"); ins_data.setDefaultSymbolicDates(); ins_data.setSymbolicSettleDate("1m"); ins_data.setSymbolicStartDate("1d"); ins_data.setSymbolicMatDate("1y"); ins_data.setYldBasis(1); ins_data.setPymtPeriod(90); ins_data.setRateOnSide(1, 0.005); //retval = ins_data.setCompAndPymtPeriod(comp_period, pymt_period); ins_data.regen(); try { ins_num = ins_data.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } } }

### `setFloatSpd`

```java
public int setFloatSpd(double float_spd) throws OException
```

Sets the float spread on all floating sides of the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- float_spd - The value of the float spread to be set.

**Throws**
- OException

**AvsFunction:** INS_SetFloatSpd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve Instrument information int numSides, tran_num, retval, ins_num; Transaction tran = Util.NULL_TRAN; Instrument ins; double dFloatSpread, new_flt_spd; tran_num = 41312; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\n\nOriginal Float Side"); //Iterate through each side for (int x = 1; x <= numSides; x++){ //Only get the Float Spread if the Side is Float if (Str.iEqual(tran.getField(TRANF_FIELD.TRANF_FX_FLT.toInt(), x), "Float") == 1){ dFloatSpread = ins.getFloatSpread(x); OConsole.oprint("\nSide " + x + ": " + dFloatSpread); } else { OConsole.oprint("\nNot a Float Side"); } } new_flt_spd = 2.0; retval = ins.setFloatSpd(new_flt_spd); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\n\nSuccessfully Set Float Spread on both sides to: " + new_flt_spd); OConsole.oprint("\nNew Current Float Side"); //Iterate through each side for (int x = 1; x <= numSides; x++){ //Only get the Float Spread if the Side is Float if (Str.iEqual(tran.getField(TRANF_FIELD.TRANF_FX_FLT.toInt(), x), "Float") == 1){ dFloatSpread = ins.getFloatSpread(x); OConsole.oprint("\nSide "+x+": "+dFloatSpread); } else { OConsole.oprint("\nNot a Float Side"); } } } else { OConsole.oprint("\nUnsuccessful attempt to set the Float Spread"); } //Cleanup tran.destroy(); } }

### `setCompAndPymtPeriod`

```java
public int setCompAndPymtPeriod(int comp_period, int pymt_period) throws OException
```

Sets the compounding and payment periods on all sides of the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- comp_period - The compounding period to set.
- pymt_period - The payment period to set.

**Throws**
- OException

**AvsFunction:** INS_SetCompAndPymtPeriod

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Instrument information int tran_num, ins_num, retval, numOfSides; Transaction tran = Util.NULL_TRAN; Instrument ins = Util.NULL_INS_DATA; tran_num = 37658; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); numOfSides = tran.getNumParams(); for (int x = 1; x <= numOfSides; x++){ OConsole.oprint("\nSide: " + x); OConsole.oprint("\n>Payment Period: " + ins.getPymtPeriod(x)); OConsole.oprint("\n>Compounding Period: " + ins.getCompOnlyPeriod(x)); } try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); tran.destroy(); } retval = ins.setCompAndPymtPeriod(2, 60); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\n\nCompounding and Payments Periods Set Successfully "); try { ins.insertByStatusNoRegen(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException exception){ OConsole.oprint("Failed to insert by status."); tran.destroy(); ins.destroy(); Util.exitFail(); } ins_num = ins.getInsNum(); OConsole.oprint("\nNew Deal Number: " + ins.getDealNum()); OConsole.oprint("\nNew Instrument Number: " + ins_num); numOfSides = tran.getNumParams(); for (int x = 1; x <= numOfSides; x++){ OConsole.oprint("\nSide: " + x); OConsole.oprint("\n>Payment Period: " + ins.getPymtPeriod(x)); OConsole.oprint("\n>Compounding Period: " + ins.getCompOnlyPeriod(x)); } } else { OConsole.oprint("\nUnsuccessful in setting Compounding and Payments Periods"); } //Destroy new deal's instrument pointer ins.destroy(); //Destroy original deal's instrument pointer tran.destroy(); } }

### `setAmortizationTerm`

```java
public int setAmortizationTerm(int amortization_term) throws OException
```

Sets the amortization term on the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- amortization_term - The amortization term to set.

**Throws**
- OException

**AvsFunction:** INS_SetAmortizationTerm

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Instrument information int tran_num, ins_num, retval, newTerm; Transaction tran = Util.NULL_TRAN; Instrument ins; String amortPeriod; tran_num = 29011; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); amortPeriod = tran.getField(TRANF_FIELD.TRANF_AMORTIZATION_TERM.toInt()); OConsole.oprint("\nAmortization Period: " + amortPeriod); newTerm = 3600; //10 year Amortization based on 360 days per year retval = ins.setAmortizationTerm(newTerm); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nFailed to Set the Amortization Term to: " + newTerm + " days"); } else { OConsole.oprint("\nSuccessfully Set the Amortization Term to :" + newTerm + " days"); } amortPeriod = tran.getField(TRANF_FIELD.TRANF_AMORTIZATION_TERM.toInt()); OConsole.oprint("\nNew Current Amortization Period: " + amortPeriod); tran.destroy(); } }

### `setPymtDateOffsetOnSide`

```java
public int setPymtDateOffsetOnSide(int side, java.lang.String pymt_date_offset) throws OException
```

Sets the payment date offset on the given instrument pointer for the specified side. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- side - The side number. Note that side 1 refers to the side where param_seq_num=0 and side 2 refers to the side where param_seq_num=1 etc.
- pymt_date_offset - The symbolic date for the payment date offset (e.g.1d, 2d, 1c).

**Throws**
- OException

**AvsFunction:** INS_SetPymtDateOffsetOnSide

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Pymt Offset of the instrument in memory int retval, tran_num, numSides; Transaction tran = Util.NULL_TRAN; Instrument ins; String pymt_offset, new_pymt_offset; tran_num = 37549; try { tran = Transaction.retrieveCopy(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); OConsole.oprint("\n\nTransaction Num: " + tran_num); numSides = tran.getNumParams(); for (int x = 0; x < numSides; x++){ OConsole.oprint("\nSide: " + (x + 1)); pymt_offset = tran.getField(TRANF_FIELD.TRANF_PYMT_DATE_OFFSET.toInt()); OConsole.oprint("\n>Original Payment Offset: " + pymt_offset); OConsole.oprint("\nChanging Payment Offset..."); new_pymt_offset = "3m"; retval = ins.setPymtDateOffsetOnSide((x + 1), new_pymt_offset); if (Str.iEqual(new_pymt_offset, tran.getField(TRANF_FIELD.TRANF_PYMT_DATE_OFFSET.toInt(), x)) == 1){ OConsole.oprint("SUCCESSFUL"); OConsole.oprint("\n>New Current Payment Offset: " + tran.getField(TRANF_FIELD.TRANF_PYMT_DATE_OFFSET.toInt(), x)); } else { OConsole.oprint("FAILED"); } } tran.destroy(); } }

### `setPymtDateOffset`

```java
public int setPymtDateOffset(java.lang.String pymt_date_offset) throws OException
```

Sets the payment date offset on all sides of the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pymt_date_offset - The symbolic date for the payment date offset (e.g.1d, 2d, 1c).

**Throws**
- OException

**AvsFunction:** INS_SetPymtDateOffset

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Pymt Offset of the instrument in memory int retval, tran_num; Transaction tran = Util.exitFail(); Instrument ins; String pymt_offset, new_pymt_offset; tran_num = 37549; try { tran = Transaction.retrieveCopy(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); OConsole.oprint("\n\nTransaction Num: " + tran_num); pymt_offset = tran.getField(TRANF_FIELD.TRANF_PYMT_DATE_OFFSET.toInt()); OConsole.oprint("\n>Original Payment Offset: " + pymt_offset); OConsole.oprint("\nChanging Payment Offset..."); new_pymt_offset = "3m"; retval = ins.setPymtDateOffset(new_pymt_offset); if (Str.iEqual(new_pymt_offset, tran.getField(TRANF_FIELD.TRANF_PYMT_DATE_OFFSET.toInt())) == 1){ OConsole.oprint("SUCCESSFUL"); OConsole.oprint("\n>New Current Payment Offset: " + tran.getField(TRANF_FIELD.TRANF_PYMT_DATE_OFFSET.toInt())); } else { OConsole.oprint("FAILED"); } tran.destroy(); } }

### `setHeaderTicker`

```java
public int setHeaderTicker(java.lang.String ticker) throws OException
```

Sets the value of the ticker field on the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ticker - The value with which to set the ticker field.

**Throws**
- OException

**AvsFunction:** INS_SetHeaderTicker

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Ticker of the instrument in memory int retval, tran_num; Transaction tran = Util.NULL_TRAN; Instrument ins; Table tblHeader; String current_ticker, new_ticker; tran_num = 25530; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); tblHeader = ins.headerToTable(); current_ticker = tblHeader.getString("ticker", 1); OConsole.oprint("\nCurrent Header Ticker: " + current_ticker); current_ticker = ""; //Clear Current Ticker Holder new_ticker = "New Test Ticker"; retval = ins.setHeaderTicker(new_ticker); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSet Header Ticker Successfully"); tblHeader.destroy(); //Get updated Header table tblHeader = ins.headerToTable(); current_ticker = tblHeader.getString("ticker", 1); OConsole.oprint("\nCurrent Header Ticker: " + current_ticker); } else { OConsole.oprint("\nSetting Header Ticker FAILED"); } tblHeader.destroy(); tran.destroy(); } }

### `regen`

```java
public int regen() throws OException
```

Regenerates parameter, profile, reset, option, and cflow details in memory for the specified instrument pointer. This is similar to selecting the File -> Regenerate option from the Reset or Profile View screen of a transaction maintenance window. See the related function, regenPartial . Use the function " prepareForPricing " instead of " regen " when preparing a script to regenerate resets. F3: is equivalent to prepareForPricing F6: is equivalent to fixPriorResets Menu: File/egenerate is equivalent to INS_Regenerate MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_Regen

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int deal_num, ins_num; Table temp; Instrument ins_data = Util.NULL_INS_DATA; OConsole.oprint("\n START "); deal_num = 169855; // test deal num temp = Table.tableNew(); try { DBaseTable.execISql(temp, "select ins_num from ab_tran where deal_tracking_num = " + deal_num + " and current_flag = 1"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); temp.destroy(); Util.exitFail(); } ins_num = temp.getInt(1, 1); // get associated ins_num temp.destroy(); try { ins_data = Instrument.retrieve(ins_num); ///get ins pointer } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); temp.destroy(); Util.exitFail(); } // ins_data.regen(); // OpenJvs glossary description > Regenerates parameter, profile, reset, option, and cflow details in memory for the specified instrument pointer. // This is similar to selecting the File -> Regenerate option from the Reset or Profile View screen of a transaction maintenance window // fix prior resets before current date to know ins_data.prepareForPricing(); ins_data.fixPriorResets(); // validate instrument ins_data.amendValidated();// amend trade temp.destroy(); ins_data.destroy(); OConsole.oprint("\n END "); } }

### `fixPriorResets`

```java
public int fixPriorResets() throws OException
```

For the given instrument pointer, sets the status to known for resets occurring before the Current Date. In V7.0R1 and above, fixPriorResets should not be called for commodity toolsets. You should only call prepareForPricing for commodity toolset deals. This will fix any prior resets if there are historical prices available for those resets. Thus there is no need to make the additional call to fixPriorResets for those types of deals. F3: is equivalent to prepareForPricing F6: is equivalent to fixPriorResets Menu: File/egenerate is equivalent to INS_Regenerate MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_FixPriorResets

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins_data = Util.NULL_INS_DATA; int ins_num; ins_data.regen(); // fix prior resets before current date to know ins_data.fixPriorResets(); // validate instrument try { ins_num = ins_data.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception){ OConsole.oprint("Failure to insert by status."); Util.exitFail(); } } }

### `updateBondFutWithCheapestToDeliver`

```java
public int updateBondFutWithCheapestToDeliver(int ctd_calc_method, int ctd_bond_tran_num, double ctd_bond_conversion_factor) throws OException
```

The intention of the updateBondFutWithCheapestToDeliver script function is to provide an OpenJVS script with the functionality of the [Save] push button that is located on the BondFut instrument input window. The function will set the Cheapest To Deliver (CTD) underlying bond for a specified BondFut instrument by calculating the CTD, or, setting it to the specified bond holding instrument. Once the CTD is determined, the underlying transaction for the BondFut will be updated in memory and in the database, to refer to this CTD Bond Holding instrument. Prerequisites: The Bond Future should have at least one underlying deliverable bond associated with it. GUI: Save [Save] button BondFut input window enables update to specified (BONDFUT_CTD_CALC_METHOD.BONDFUT_CTD_AS_SPECIFIED) functionality. Note: OpenLink recommends that this function should be used in EOD processing when dynamic CTD is enabled (i.e. environment variable AB_BONDFUT_CTD_CALC_METHOD = IMPLIED_REPO_RATE) so that the CTD in the database matches what is shown by the application. MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Modify BondFut Deliverables - Security Privilege 47000 is required to run the function

**Parameters**
- ctd_calc_method - int , BONDFUT_CTD_CALC_METHOD.BONDFUT_CTD_AS_SPECIFIED (1) - BONDFUT_CTD_CALC_METHOD.BONDFUT_CTD_IMPLIED_REPO_RATE (2)
- ctd_bond_tran_num - tran_num of underlying bond to set as CTD. Note: this field is only applicable if ctd_calc_method = BONDFUT_CTD_CALC_METHOD.BONDFUT_CTD_AS_SPECIFIED
- ctd_bond_conversion_factor - conversion factor to use for CTD. Note: this field is only applicable if ctd_calc_method = BONDFUT_CTD_CALC_METHOD.BONDFUT_CTD_AS_SPECIFIED

**Throws**
- OException

**AvsFunction:** INS_UpdateBondFutWithCheapestToDeliver

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_ptr = Util.NULL_TRAN; int tran_num = 3128; Instrument ins_ptr; try { tran_ptr = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } if (Transaction.isNull(tran_ptr) == 0){ ins_ptr = tran_ptr.getInsFromTran(); if (ins_ptr.updateBondFutWithCheapestToDeliver(BONDFUT_CTD_CALC_METHOD.BONDFUT_CTD_IMPLIED_REPO_RATE.toInt(), -1, -1) == 1){ OConsole.oprint("Updated CTD for BondFut!\n"); } } } }

### `fixupInsForReval`

```java
public void fixupInsForReval() throws OException
```

For perpetual instruments, fixes the instrument for revaluation. For instruments in the EngyPhys toolset, prepares cash flows for the profile table. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** fixup_ins_for_reval

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table built_profile; Transaction tran_data; Instrument ins_data; int tran_num = 3128; built_profile = Table.tableNew(); built_profile.addCol("ins_num", COL_TYPE_ENUM.COL_INT); built_profile.addCol("param_seq_num", COL_TYPE_ENUM.COL_INT); built_profile.addCol("profile_seq_num", COL_TYPE_ENUM.COL_INT); built_profile.addCol("start_date", COL_TYPE_ENUM.COL_INT); built_profile.addCol("end_date", COL_TYPE_ENUM.COL_INT); built_profile.addCol("rate_dtmn_date", COL_TYPE_ENUM.COL_INT); built_profile.addCol("dcf", COL_TYPE_ENUM.COL_DOUBLE); built_profile.addCol("notnl", COL_TYPE_ENUM.COL_DOUBLE); built_profile.addCol("notnl_status", COL_TYPE_ENUM.COL_INT); built_profile.addCol("rate", COL_TYPE_ENUM.COL_DOUBLE); built_profile.addCol("rate_status", COL_TYPE_ENUM.COL_INT); built_profile.addCol("pymt", COL_TYPE_ENUM.COL_DOUBLE); built_profile.addCol("pymt_date", COL_TYPE_ENUM.COL_INT); tran_data = Transaction.retrieve(tran_num); ins_data = tran_data.getInsFromTran(); ins_data.fixupInsForReval(); ins_data.loadProfileData(built_profile); } }

### `getInternalBunit`

```java
public int getInternalBunit() throws OException
```

Gets the party id of the internal business unit on the transaction pointer associated with the given instrument pointer. For Shared and Perpetual instruments, the associated transaction has a tran type of Holding and an internal business unit is not meaningful on a holding transaction. Therefore, this function is meaningful only for Unique instruments for which the associated transaction represents a trade. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_GetInternalBunit

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Unique Instrument information int tran_num, bunit, lentity, portfolio, matDate = 0, loc_id, numTiers, tran_type, ins_num, numSides; double notnlAmt; Table tblLocations, tblDaysAcc; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 41806; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); tran_type = tran.getTranType(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nTran Type: " + Ref.getName(SHM_USR_TABLES_ENUM.INS_CLASS_TABLE, tran_type)); if (tran_type == INS_CLASS_ENUM.INS_UNIQUE.toInt()){ //UNIQUE TRAN TYPE ONLY bunit = ins.getInternalBunit(); lentity = ins.getInternalLentity(); portfolio = ins.getInternalPortfolio(); OConsole.oprint("\nInternal Business Unit: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, bunit)); OConsole.oprint("\nInternal Legal Entity: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE,lentity)); OConsole.oprint("\nInternal Portfolio: " + Ref.getName(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE,portfolio)); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()){ OConsole.oprint("\nCommodity Toolset\nLocations Table:"); tblLocations = ins.getLocations(); loc_id = tblLocations.getInt("loc_num", 1); numTiers = ins.getNumTiersForLocation(loc_id); OConsole.oprint("\nLocation " + loc_id + " has " + numTiers + " tier(s)"); tblLocations.destroy(); } for (int x = 1; x < numSides; x++){ OConsole.oprint("\n\nSide " + x + ":"); matDate = ins.getMatDate(x); OConsole.oprint("\n>Maturity Date: " + OCalendar.formatJd(matDate)); notnlAmt = ins.getNotnlForSide(x); OConsole.oprint("\n>Notnl Amount: "+notnlAmt); } OConsole.oprint("\n\nAccrued Interest and Payment Information up to Maturity Date"); OConsole.oprint("\n-----------------------------------\n"); tblDaysAcc = ins.getNumDaysAccrued(matDate); tblDaysAcc.printTable(); tblDaysAcc.destroy(); OConsole.oprint("\n-----------------------------------\n"); } //Cleanup tran.destroy(); } }

### `setInternalBunit`

```java
public int setInternalBunit(int internal_bunit) throws OException
```

Sets the value of the internal business unit id on the transaction pointer associated with the specified instrument pointer. For Shared or Perpetual instruments, the associated transaction has a tran type of Holding and an internal business unit is not meaningful on a holding transaction. Therefore, this function is meaningful only for Unique instruments for which the associated transaction represents a trade. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- internal_bunit - The party id of the business unit with which to set the value of the instrument's internal business unit id.

**Throws**
- OException

**AvsFunction:** INS_SetInternalBunit

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Internal Business Unit of the instrument in memory int retval, int_bunit, new_int_bunit, tran_num; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 40725; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); //party_id from party table where int_ext=0(internal) and party_class = 0(business unit) OConsole.oprint("\n\nTransaction Num: " + tran_num); int_bunit = ins.getInternalBunit(); OConsole.oprint("\nCurrent Internal Business Unit: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, int_bunit)); new_int_bunit = 20109; retval = ins.setInternalBunit(new_int_bunit); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSet Internal Business Unit Successfully"); int_bunit = ins.getInternalBunit(); OConsole.oprint("\nRetrieved Internal Business Unit: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, int_bunit)); } else { OConsole.oprint("\nSetting Internal Business Unit FAILED"); } tran.destroy(); } }

### `getInternalLentity`

```java
public int getInternalLentity() throws OException
```

Gets the party id of the internal legal entity on the transaction pointer associated with the given instrument pointer. For Shared and Perpetual instruments, the associated transaction has a tran type of Holding and an internal legal entity is not meaningful on a holding transaction. Therefore, this function is meaningful only for Unique instruments for which the associated transaction represents a trade. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_GetInternalLentity

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Unique Instrument information int tran_num, bunit, lentity, portfolio, matDate = 0, loc_id, numTiers, tran_type, ins_num, numSides; double notnlAmt; Table tblLocations, tblDaysAcc; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 41806; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); tran_type = tran.getTranType(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nTran Type: " + Ref.getName(SHM_USR_TABLES_ENUM.INS_CLASS_TABLE, tran_type)); if (tran_type == INS_CLASS_ENUM.INS_UNIQUE.toInt()){ //UNIQUE TRAN TYPE ONLY bunit = ins.getInternalBunit(); lentity = ins.getInternalLentity(); portfolio = ins.getInternalPortfolio(); OConsole.oprint("\nInternal Business Unit: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, bunit)); OConsole.oprint("\nInternal Legal Entity: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE,lentity)); OConsole.oprint("\nInternal Portfolio: " + Ref.getName(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE,portfolio)); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()){ OConsole.oprint("\nCommodity Toolset\nLocations Table:"); tblLocations = ins.getLocations(); loc_id = tblLocations.getInt("loc_num", 1); numTiers = ins.getNumTiersForLocation(loc_id); OConsole.oprint("\nLocation " + loc_id + " has " + numTiers + " tier(s)"); tblLocations.destroy(); } for (int x = 1; x < numSides; x++){ OConsole.oprint("\n\nSide " + x + ":"); matDate = ins.getMatDate(x); OConsole.oprint("\n>Maturity Date: " + OCalendar.formatJd(matDate)); notnlAmt = ins.getNotnlForSide(x); OConsole.oprint("\n>Notnl Amount: "+notnlAmt); } OConsole.oprint("\n\nAccrued Interest and Payment Information up to Maturity Date"); OConsole.oprint("\n-----------------------------------\n"); tblDaysAcc = ins.getNumDaysAccrued(matDate); tblDaysAcc.printTable(); tblDaysAcc.destroy(); OConsole.oprint("\n-----------------------------------\n"); } //Cleanup tran.destroy(); } }

### `setInternalLentity`

```java
public int setInternalLentity(int internal_lentity) throws OException
```

Sets the value of the internal legal entity id on the transaction pointer associated with the specified instrument pointer. For Shared or Perpetual instruments, the associated transaction has a tran type of Holding and an internal legal entity is not meaningful on a holding transaction. Therefore, this function is meaningful only for Unique instruments for which the associated transaction represents a trade. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- internal_lentity - The party id of the legal entity with which to set the value of the instrument's internal legal entity id.

**Throws**
- OException

**AvsFunction:** INS_SetInternalLentity

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Internal Legal Entity of the instrument in memory int retval, int_lentity, new_int_lentity, tran_num; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 40725; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); //party_id from party table where int_ext=0(internal) and party_class = 0(legal entity) OConsole.oprint("\n\nTransaction Num: " + tran_num); int_lentity = ins.getInternalLentity(); OConsole.oprint("\nCurrent Internal Legal Entity: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, int_lentity)); new_int_lentity = 20112; retval = ins.setInternalLentity(new_int_lentity); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSet Internal Legal Entity Successfully"); int_lentity = ins.getInternalLentity(); OConsole.oprint("\nRetrieved Internal Legal Entity: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, int_lentity)); } else { OConsole.oprint("\nSetting Internal Legal Entity FAILED"); } tran.destroy(); } }

### `getInternalPortfolio`

```java
public int getInternalPortfolio() throws OException
```

Gets the id of the internal portfolio assigned to the transaction pointer associated with the given instrument pointer. For Shared and Perpetual instruments, the associated transaction has a tran type of Holding and an internal portfolio is not meaningful to a holding transaction. Therefore, this function is meaningful only for Unique instruments for which the associated transaction represents a trade. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_GetInternalPortfolio

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Unique Instrument information int tran_num, bunit, lentity, portfolio, matDate = 0, loc_id, numTiers, tran_type, ins_num, numSides; double notnlAmt; Table tblLocations, tblDaysAcc; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 41806; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); tran_type = tran.getTranType(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nTran Type: " + Ref.getName(SHM_USR_TABLES_ENUM.INS_CLASS_TABLE, tran_type)); if (tran_type == INS_CLASS_ENUM.INS_UNIQUE.toInt()){ //UNIQUE TRAN TYPE ONLY bunit = ins.getInternalBunit(); lentity = ins.getInternalLentity(); portfolio = ins.getInternalPortfolio(); OConsole.oprint("\nInternal Business Unit: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, bunit)); OConsole.oprint("\nInternal Legal Entity: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE,lentity)); OConsole.oprint("\nInternal Portfolio: " + Ref.getName(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE,portfolio)); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()){ OConsole.oprint("\nCommodity Toolset\nLocations Table:"); tblLocations = ins.getLocations(); loc_id = tblLocations.getInt("loc_num", 1); numTiers = ins.getNumTiersForLocation(loc_id); OConsole.oprint("\nLocation " + loc_id + " has " + numTiers + " tier(s)"); tblLocations.destroy(); } for (int x = 1; x < numSides; x++){ OConsole.oprint("\n\nSide " + x + ":"); matDate = ins.getMatDate(x); OConsole.oprint("\n>Maturity Date: " + OCalendar.formatJd(matDate)); notnlAmt = ins.getNotnlForSide(x); OConsole.oprint("\n>Notnl Amount: "+notnlAmt); } OConsole.oprint("\n\nAccrued Interest and Payment Information up to Maturity Date"); OConsole.oprint("\n-----------------------------------\n"); tblDaysAcc = ins.getNumDaysAccrued(matDate); tblDaysAcc.printTable(); tblDaysAcc.destroy(); OConsole.oprint("\n-----------------------------------\n"); } //Cleanup tran.destroy(); } }

### `setInternalPortfolio`

```java
public int setInternalPortfolio(int internal_portfolio) throws OException
```

Sets the value of the internal portfolio id on the transaction pointer associated with the specified instrument pointer. For Shared and Perpetual instruments, the associated transaction has a tran type of Holding and an internal portfolio is not meaningful to a holding transaction. Therefore, this function is meaningful only for Unique instruments for which the associated transaction represents a trade. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- internal_portfolio - The id of the portfolio with which to set the value of the instrument's internal portfolio id.

**Throws**
- OException

**AvsFunction:** INS_SetInternalPortfolio

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Internal Portfolio of the UNIQUE instrument in memory int retval, tran_num, int_pfolio; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 40705; try { tran = Transaction.retrieveCopy(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); //id from portfolio table int new_int_pfolio = 20019; OConsole.oprint("\n\nTransaction Num: " + tran_num); int_pfolio = ins.getInternalPortfolio(); OConsole.oprint("\nCurrent Internal Portfolio: " + Ref.getName(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, int_pfolio)); retval = ins.setInternalPortfolio(new_int_pfolio); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSet Internal Portfolio Successfully"); int_pfolio = ins.getInternalPortfolio(); OConsole.oprint("\nRetrieved Internal Portfolio: " + Ref.getName(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, int_pfolio)); } else { OConsole.oprint("\nSetting Internal Portfolio FAILED"); int_pfolio = ins.getInternalPortfolio(); OConsole.oprint("\nRetrieved Internal Portfolio: " + Ref.getName(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, int_pfolio)); } tran.destroy(); } }

### `getExternalBunit`

```java
public int getExternalBunit() throws OException
```

Gets the party id of the external business unit on the transaction pointer associated with the given instrument pointer. For Shared instruments, the external business unit represents an exchange pit or issuing agent. For Unique instruments, it represents the counter party of the trade. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_GetExternalBunit

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num = 20626, ext_BU; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } ext_BU = ins.getExternalBunit(); OConsole.oprint("\n" + ext_BU); ins.destroy(); } }

### `setExternalBunit`

```java
public int setExternalBunit(int external_bunit) throws OException
```

Sets the value of the external business unit id on the transaction pointer associated with the given instrument pointer. For Shared instruments, the associated transaction has a tran type of Holding and the external business unit represents an exchange pit or issuing agent. For Unique instruments, the associated transaction represents a trade and the external business unit represents the counter party of the trade. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- external_bunit - The party id of the business unit with which to set the value of the instrument's external business unit id.

**Throws**
- OException

**AvsFunction:** INS_SetExternalBunit

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the External Business Unit of the instrument in memory int tran_num, retval, ext_bunit, new_ext_bunit; Transaction tran = Util.NULL_TRAN; Instrument ins = Util.NULL_INS_DATA; tran_num = 40725; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } OConsole.oprint("\n\nTransaction Num: " + tran_num); ins = tran.getInsFromTran(); ext_bunit = ins.getExternalBunit(); OConsole.oprint("\nCurrent External Business Unit: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, ext_bunit)); new_ext_bunit = 20109; retval = ins.setExternalBunit(new_ext_bunit); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSet External Business Unit Successfully"); ext_bunit = ins.getExternalBunit(); OConsole.oprint("\nRetrieved External Business Unit: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, ext_bunit)); } else { OConsole.oprint("\nSetting External Business Unit FAILED"); } tran.destroy(); } }

### `getExternalLentity`

```java
public int getExternalLentity() throws OException
```

Gets the party id of the external legal entity on the transaction pointer associated with the given instrument pointer. For Shared instruments, the external legal entity represents an exchange pit or issuing agent. For Unique instruments, it represents the counter party of the trade. This function is no longer supported. It has been included only for the purposes of backward compatibility. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_GetExternalLentity

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, ExtEntity2; Transaction tran_pointer = Util.NULL_TRAN; Instrument ins_pointer; String ExtEntity, ExtEntity3; tran_num = 24938; try { tran_pointer = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ExtEntity = tran_pointer.getField(TRANF_FIELD.TRANF_EXTERNAL_LENTITY.toInt(), 0, ""); OConsole.oprint("\nExternal Legal Entity 1 = "); OConsole.oprint(ExtEntity); ins_pointer = tran_pointer.getInsFromTran(); ExtEntity2 = ins_pointer.getExternalLentity(); OConsole.oprint("\nExternal Legal Entity 2 = "); OConsole.oprint(ExtEntity2); ExtEntity3 = Transaction.getTranFromIns(ins_pointer).getField(TRANF_FIELD.TRANF_EXTERNAL_LENTITY.toInt(), 0, ""); OConsole.oprint("\nExternal Legal Entity 3 = "); OConsole.oprint(ExtEntity3); } }

### `setExternalLentity`

```java
public int setExternalLentity(int external_lentity) throws OException
```

Sets the value of the external legal entity id on the transaction pointer associated with the given instrument pointer. For Shared instruments, the associated transaction has a tran type of Holding and the external legal entity represents an exchange pit or issuing agent. For Unique instruments, the associated transaction represents a trade and the external legal entity represents the counter party of the trade. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- external_lentity - The party id of the legal entity with which to set the value of the instrument's external legal entity id.

**Throws**
- OException

**AvsFunction:** INS_SetExternalLentity

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the External Legal Entity of the instrument in memory int tran_num, retval, ext_lentity, new_ext_lentity; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 40725; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } OConsole.oprint("\n\nTransaction Num: " + tran_num); ins = tran.getInsFromTran(); ext_lentity = ins.getExternalLentity(); OConsole.oprint("\nCurrent External Legal Entity: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, ext_lentity)); new_ext_lentity = 20112; retval = ins.setExternalLentity(new_ext_lentity); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSet External Legal Entity Successfully"); ext_lentity = ins.getExternalLentity(); OConsole.oprint("\nRetrieved External Legal Entity: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, ext_lentity)); } else { OConsole.oprint("\nSetting External Legal Entity FAILED"); } tran.destroy(); } }

### `getExternalPortfolio`

```java
public int getExternalPortfolio() throws OException
```

Gets the id of the external portfolio assigned to the transaction pointer associated with the given instrument pointer. For Shared and Perpetual instruments, the associated transaction has a tran type of Holding and an external portfolio is not meaningful to a holding transaction. Therefore, this function is meaningful only for Unique instruments for which the associated transaction represents a trade. This function is no longer supported. It has been included only for the purposes of backward compatibility. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_GetExternalPortfolio

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, ExtEntity2; Transaction tran_pointer = Util.NULL_TRAN; Instrument ins_pointer; String ExtEntity, ExtEntity3; tran_num = 24938; try { tran_pointer = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ExtEntity = tran_pointer.getField(TRANF_FIELD.TRANF_EXTERNAL_LENTITY.toInt(), 0, ""); OConsole.oprint("\nExternal Legal Entity 1 = "); OConsole.oprint(ExtEntity); ins_pointer = tran_pointer.getInsFromTran(); ExtEntity2 = ins_pointer.getExternalLentity(); OConsole.oprint("\nExternal Legal Entity 2 = "); OConsole.oprint(ExtEntity2); ExtEntity3 = Transaction.getTranFromIns(ins_pointer).getField(TRANF_FIELD.TRANF_EXTERNAL_LENTITY.toInt(), 0, ""); OConsole.oprint("\nExternal Legal Entity 3 = "); OConsole.oprint(ExtEntity3); } }

### `setExternalPortfolio`

```java
public int setExternalPortfolio(int external_portfolio) throws OException
```

Sets the value of the external portfolio id on the transaction pointer associated with the given instrument pointer. For Shared and Perpetual instruments, the associated transaction has a tran type of Holding and the external portfolio is not meaningful. For Unique instruments, the associated transaction represents a trade and the external portfolio represents the counter party's portfolio. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- external_portfolio - The portfolio id of the portfolio with which to set the value of the instrument's external portfolio id.

**Throws**
- OException

**AvsFunction:** INS_SetExternalPortfolio

### `getNotnlForSide`

```java
public double getNotnlForSide(int side) throws OException
```

Gets the notional amount for the indicated side of the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- side - The number of the side for which the notional amount will be retrieved. Note that side 1 refers to the side where param_seq_num=0 and side2 refers to the side where param_seq_num=1 etc.

**Throws**
- OException

**AvsFunction:** INS_GetNotnlForSide

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Unique Instrument information int tran_num, bunit, lentity, portfolio, matDate = 0, loc_id, numTiers, tran_type, ins_num, numSides; double notnlAmt; Table tblLocations, tblDaysAcc; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 41806; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); tran_type = tran.getTranType(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nTran Type: " + Ref.getName(SHM_USR_TABLES_ENUM.INS_CLASS_TABLE, tran_type)); if (tran_type == INS_CLASS_ENUM.INS_UNIQUE.toInt()){ //UNIQUE TRAN TYPE ONLY bunit = ins.getInternalBunit(); lentity = ins.getInternalLentity(); portfolio = ins.getInternalPortfolio(); OConsole.oprint("\nInternal Business Unit: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, bunit)); OConsole.oprint("\nInternal Legal Entity: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE,lentity)); OConsole.oprint("\nInternal Portfolio: " + Ref.getName(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE,portfolio)); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()){ OConsole.oprint("\nCommodity Toolset\nLocations Table:"); tblLocations = ins.getLocations(); loc_id = tblLocations.getInt("loc_num", 1); numTiers = ins.getNumTiersForLocation(loc_id); OConsole.oprint("\nLocation " + loc_id + " has " + numTiers + " tier(s)"); tblLocations.destroy(); } for (int x = 1; x < numSides; x++){ OConsole.oprint("\n\nSide " + x + ":"); matDate = ins.getMatDate(x); OConsole.oprint("\n>Maturity Date: " + OCalendar.formatJd(matDate)); notnlAmt = ins.getNotnlForSide(x); OConsole.oprint("\n>Notnl Amount: "+notnlAmt); } OConsole.oprint("\n\nAccrued Interest and Payment Information up to Maturity Date"); OConsole.oprint("\n-----------------------------------\n"); tblDaysAcc = ins.getNumDaysAccrued(matDate); tblDaysAcc.printTable(); tblDaysAcc.destroy(); OConsole.oprint("\n-----------------------------------\n"); } //Cleanup tran.destroy(); } }

### `setCallNoticeSpecifiedDateBalance`

```java
public int setCallNoticeSpecifiedDateBalance(int date, double balance) throws OException
```

Sets the balance on the given Call Notice account in memory for the given date. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- date - The Julian date on which to set the balance.
- balance - The balance amount to set.

**Throws**
- OException

**AvsFunction:** INS_SetCallNoticeSpecifiedDateBalance

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Instrument information int tran_num, ins_num, date, retval; double currentDateBal, newDateBal; Transaction tran = Util.NULL_TRAN; Instrument ins = Util.NULL_INS_DATA; tran_num = 22207; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); tran.destroy(); Util.exitFail(); } OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); date = 39235; currentDateBal = 0.0; currentDateBal = Instrument.retrieveCallNoticeSpecifiedDateBalance(ins_num, date); OConsole.oprint("\nDate Balance: " + currentDateBal); newDateBal = 2000.0; OConsole.oprint("\nAttempting to set the Date Balance to " + newDateBal); retval = ins.setCallNoticeSpecifiedDateBalance(date, newDateBal); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nFailed to Set the Date Balance to: " + newDateBal); } else { try { ins.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED);] } catch (OException exception){ OConsole.oprint("Insert by status failed."); tran.destroy(); ins.destroy(); Util.exitFail(); } OConsole.oprint("\nDeal Num: " + ins.getDealNum()); currentDateBal = Instrument.retrieveCallNoticeSpecifiedDateBalance(ins_num, date); OConsole.oprint("\nDate Balance is now " + currentDateBal); } ins.destroy(); tran.destroy(); } }

### `generateHistoricalCallNoticeReport`

```java
public double generateHistoricalCallNoticeReport() throws OException
```

Calculates present value (MTM) for a Call Notice instruments after setting specifying a date balance. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_GenerateHistoricalCallNoticeReport

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int cflow_date, cn_ins_num, ccy, ret; double balance, pv; Table cflow_table; Instrument ins_data; cflow_table = Table.tableNew(); cflow_date = OCalendar.today(); cn_ins_num = cflow_table.getInt("cn_ins_num", 1); ccy = cflow_table.getInt("ccy", 1); balance = cflow_table.getDouble("amount", 1); ins_data = Instrument.createCallNoticeFromInsAndCashFlowDate(cn_ins_num, cflow_date); if (Instrument.isNull(ins_data) != 0){ OConsole.oprint("\nERROR: couldn't create Instrument for cn_ins_num = " + cn_ins_num + ", cflow_date = " + cflow_date + "\n"); Util.exitFail(); } ret = ins_data.setCallNoticeSpecifiedDateBalance(cflow_date, balance); if (ret == 0){ ins_data.destroy(); OConsole.oprint("\nERROR: couldn't set CallNotice balance for cn_ins_num = " + cn_ins_num + ", cflow_date = " + cflow_date + "\n"); Util.exitFail(); } pv = ins_data.generateHistoricalCallNoticeReport(); cflow_table.setDouble("pv", 1, pv); ins_data.destroy(); } }

### `avgRateForAccounting`

```java
public double avgRateForAccounting(int param_seq_num, int reset_seq_num) throws OException
```

Calculates an average reset rate for accounting as follows: Strip daily rates from curve and average deals. If reset date is past the last day of the month then use last known rate for all unknown resets. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- param_seq_num - The parameter number.
- reset_seq_num - The reset number.

**Throws**
- OException

**AvsFunction:** INS_AvgRateForAccounting

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; Table overwrite_results_table = Util.NULL_TABLE; int ins_num = 3128, reset_rate_method = 1, num_rows, param_seq_num = 0, reset_seq_num = 0; double rate, ai = 0; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } if (reset_rate_method == RESET_RATE_METHOD.RESET_RATE_METHOD_AVG.toInt()){ ins.prepareForPricing(); rate = ins.avgRateForAccounting(param_seq_num, reset_seq_num); num_rows = overwrite_results_table.addRow(); overwrite_results_table.setInt("ins_num", num_rows, ins_num); overwrite_results_table.setInt("param_seq_num", num_rows, param_seq_num); overwrite_results_table.setDouble("ai", num_rows, ai); } } }

### `accruedInterestForAvgRate`

```java
public double accruedInterestForAvgRate(int param_seq_num, int reset_seq_num, int accrual_date) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- param_seq_num -
- reset_seq_num -
- accrual_date -

**Throws**
- OException

**AvsFunction:** INS_AccruedInterestForAvgRate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int current_period, currency_id = 0, today, accrual_date, ins_num = 3333; double accrued_interest; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } current_period = 2; today = OCalendar.today(); accrual_date = OCalendar.getNgbdForCurrency(today, currency_id); accrued_interest = ins.accruedInterestForAvgRate(0, current_period, accrual_date); } }

### `accruedInterestForAvgRate`

```java
public double accruedInterestForAvgRate(int param_seq_num, int reset_seq_num, int accrual_date, int special_account) throws OException
```

Calculates the accrued interest for deals with daily_averaging reset_rate_method (French deals). MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- param_seq_num - parameter number
- reset_seq_num - reset number
- accrual_date - a Julian date
- special_account - 1 - this will repeat the prior rate for delayed resets. (special item). It defaults to 1.

**Throws**
- OException

**AvsFunction:** INS_AccruedInterestForAvgRate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int current_period, currency_id = 0, today, accrual_date, ins_num = 3333; double accrued_interest; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } current_period = 2; today = OCalendar.today(); accrual_date = OCalendar.getNgbdForCurrency(today, currency_id); accrued_interest = ins.accruedInterestForAvgRate(0, current_period, accrual_date, 1); } }

### `setReference`

```java
public void setReference(java.lang.String ref) throws OException
```

Sets the reference text on the transaction pointer associated with the given instrument pointer. For Shared and Perpetual instruments, the reference text of the holding transaction pointer associated with the instrument is set. For Unique instruments, the reference text of the trading transaction pointer associated with the instrument is set. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ref - The text string with which to set the reference field.

**Throws**
- OException

**AvsFunction:** INS_SetReference

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num, new_ins_num = 0; Table ins_tbl; ins_num = 31896; try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); Util.exitFail(); } if (Instrument.isNull(ins) == 0){ ins.setReference("Pending Copy of Ins#31896"); try { new_ins_num = ins.insertByStatusNoRegen(TRAN_STATUS_ENUM.TRAN_STATUS_PENDING); // Create new ins w/ tran_status to new } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } OConsole.oprint("\nRetrieved Instrument Copy, and creating new Instrument"); } else { OConsole.oprint("\nRetrieved Instrument Copy is null, no copy made"); } if (new_ins_num > 0){ OConsole.oprint("\nInstrument Num: " + new_ins_num); ins_tbl = ins.insToTable(); // Make ins viewable as a table ins_tbl.viewTable(); ins_tbl.destroy(); } else { OConsole.oprint("\nNew Instrument copy failed"); } } }

### `getReference`

```java
public java.lang.String getReference() throws OException
```

Gets the reference text of the transaction pointer associated with the given instrument pointer. For Shared and Perpetual instruments, the reference text of the holding transaction pointer associated with the instrument is returned. For Unique instruments, the reference text of the trading transaction pointer associated with the instrument is returned. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_GetReference

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Various Instrument information int tran_num, ins_num, projIndex, numSides, priceInputFMT, pymtPeriod; double rate; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 41923; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\n>Reference: " + ins.getReference()); //Iterate through each side for (int x = 1; x <= numSides; x++){ OConsole.oprint("\n\nSide: " + x); OConsole.oprint("\nStart Date: " + OCalendar.formatJd(ins.getStartDate(x))); //Only get the Float Spread if the Side is Float if (Str.iEqual(tran.getField(TRANF_FIELD.TRANF_FX_FLT.toInt(), x), "Float") == 1){ projIndex = ins.getProjIndex(x); OConsole.oprint("\n>Projection Index: " + projIndex); } pymtPeriod = ins.getPymtPeriod(x); OConsole.oprint("\n>Payment Period: " + pymtPeriod); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.BOND_TOOLSET.toInt()){ priceInputFMT = ins.getPriceInputFormat(x); OConsole.oprint("\n>Price Input Format: " + priceInputFMT); } rate = ins.getRateForSide(x); if (rate > 0.0){ OConsole.oprint("\n>Rate: " + rate); } } tran.destroy(); } }

### `getBook`

```java
public java.lang.String getBook() throws OException
```

Gets the book field text of the transaction pointer associated with the given instrument pointer. For Shared and Perpetual instruments, the book field text of a holding transaction is returned. For Unique instruments, the book field text of a trading transaction is returned. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_GetBook

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Instrument information int tran_num, ins_num; String book = "TEST BOOK ENTRY"; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 31452; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); ins.setBook(book); //Verify Change Occured book = ""; book = ins.getBook(); OConsole.oprint("\nCurent Book Field Value: " + book); tran.destroy(); } }

### `setBook`

```java
public void setBook(java.lang.String book) throws OException
```

Sets the book field text on the transaction pointer associated with the specified instrument pointer. For Shared and Perpetual instruments, the book field text of the holding transaction pointer associated with the instrument is set. For Unique instruments, the book field text of the trading transaction pointer associated with the instrument is set. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- book - The text string with which to set the book field.

**Throws**
- OException

**AvsFunction:** INS_SetBook

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Instrument information int tran_num, ins_num; String book = "TEST BOOK ENTRY"; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 31452; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); ins.setBook(book); //Verify Change Occured book = ""; book = ins.getBook(); OConsole.oprint("\nCurent Book Field Value: " + book); tran.destroy(); } }

### `loadPhyCfc`

```java
public void loadPhyCfc( Table table) throws OException
```

Gets cash flow amount, date, and type from the physcash table for the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to a table with the following columns: ins_num(COL_TYPE_ENUM.COL_INT), cflow_type (COL_TYPE_ENUM.COL_INT), cflow_date (COL_TYPE_ENUM.COL_INT), and cflow(COL_TYPE_ENUM.COL_DOUBLE).

**Throws**
- OException

**AvsFunction:** INS_LoadPhyCfc

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num; Table tmp_phys_cash; ins_num = 31893; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } tmp_phys_cash = Table.tableNew(); tmp_phys_cash.addCol("ins_num", COL_TYPE_ENUM.COL_INT); tmp_phys_cash.addCol("cflow_type", COL_TYPE_ENUM.COL_INT); tmp_phys_cash.addCol("cflow_date", COL_TYPE_ENUM.COL_INT); tmp_phys_cash.addCol("cflow", COL_TYPE_ENUM.COL_DOUBLE); ins.loadPhyCfc(tmp_phys_cash); tmp_phys_cash.viewTable(); tmp_phys_cash.destroy(); } }

### `getTranNum`

```java
public int getTranNum() throws OException
```

Gets the tran num of the transaction pointer associated with the given instrument pointer. For Shared or Perpetual instruments, the associated transaction will have a tran type of holding. For Unique instruments, the associated transaction represents a trade. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_GetTranNum

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Various Instrument information int tran_num, ins_num, numSides; Table header_tbl, holiday_tbl, ias_tbl, vr_tbl; Transaction tran = Util.NULL_TRAN; Instrument ins = Util.NULL_INS_DATA; ins_num = 31896; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } tran_num = ins.getTranNum(); try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\n>Reference: " + ins.getReference()); header_tbl = ins.headerToTable() ; holiday_tbl = ins.holidayToTable(); ias_tbl = ins.iasDataToTable(); vr_tbl = ins.iasVrToTable(); if (header_tbl.getNumRows() > 0){ header_tbl.viewTable(); } else { OConsole.oprint("\nNo INS Header Data"); } if (holiday_tbl.getNumRows() > 0){ holiday_tbl.viewTable(); } else { OConsole.oprint("\nNo Holiday Data"); } if (ias_tbl.getNumRows() > 0){ ias_tbl.viewTable(); } else { OConsole.oprint("\nNo Index Amortizing Swap Details"); } if (vr_tbl.getNumRows() > 0){ vr_tbl.viewTable(); } else { OConsole.oprint("\nNo Index Amortizing Swap VR Details"); } header_tbl.destroy(); holiday_tbl.destroy(); ias_tbl.destroy(); vr_tbl.destroy(); tran.destroy(); } }

### `getDealNum`

```java
public int getDealNum() throws OException
```

Gets the deal tracking number of the transaction pointer associated with the given instrument pointer. For Shared or Perpetual instruments, the deal number references a holding transaction. For Unique instruments, the deal number references a trade. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_GetDealNum

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, results, sim_results, tran_results, returnt, ab_tran; String base_pv_col, what, where; int today, deal_num, ins_class, maturity_date, diff, bucket, row; Instrument instrument_pointer; argt = context.getArgumentsTable(); // Check to see that this Script was run correctly if (argt.getNumRows() == 0){ OConsole.oprint("\nThis script: CREDIT_MTM_and_MATURITY_calc.mls #10288 is a process script and" + "\ncan not be run manually. Read this script's header for more information."); Util.exitFail(); } // ********************** Determine Exposure (Base MTM) for each deal *************************** // Compute the BASE MTM for each deal (every deal passed to this script). Get the base currency from argt results = Sim.createResultListForSim(); //OtkHelpers.RESULT_AddResultForSim(results, PFOLIO_RESULT_TYPE.BASE_PV_RESULT); sim_results = Sim.runLocalByDealFixed(argt, results, argt.getInt("reporting_currency", 1)); // Create a pointer to child tables of 'sim_results' tran_results = SimResult.getTranResults(sim_results); // Create returnt table returnt = Table.tableNew(); returnt.addCol("deal_num", COL_TYPE_ENUM.COL_INT); returnt.addCol("deal_exposure", COL_TYPE_ENUM.COL_DOUBLE); returnt.addCol("exposure_driven_value", COL_TYPE_ENUM.COL_INT); returnt.addCol("return_status", COL_TYPE_ENUM.COL_INT); // Add one row to the returnt table for each deal_tracking_number tran_results.copyColDistinct("deal_num", returnt, "deal_num"); // Set the exposure equal to the sum of the Base MTMs base_pv_col = SimResult.resultColName(PFOLIO_RESULT_TYPE.BASE_PV_RESULT.toInt()); what = "SUM, " + base_pv_col + "(deal_exposure)"; where = "deal_num EQ $deal_num"; returnt.select(tran_results, what, where); // Deallocate Memory sim_results.destroy(); results.destroy(); // ********************** Determine Maturity Bucket for each deal ********************************* // Get the date from the current date today = OCalendar.today(); // TABLE_FindIntN(used in loop below) needs a sorted table returnt.sortCol("deal_num"); // Loop one time for each deal for (int i = 1; i <= CreditRiskUtil.retrieveNumIns(argt); i++){ // Get a pointer to the Instrument instrument_pointer = CreditRiskUtil.retrieveIns(argt, i); // Get the deal number and maturity date for side 1 of the deal deal_num = instrument_pointer.getDealNum(); ab_tran = instrument_pointer.tranToTable(); ins_class = ab_tran.getInt("ins_class", 1); // If the deal is PERPETUAL then get the Maturity Date from table * // * ab_tran field Settle Date else (the deal is UNIQUE * // * or SHARED get the Maturity Date from Side One of the deal if (ins_class == 2){ // PERPETUAL maturity_date = ab_tran.getInt("settle_date", 1); } else {// UNIQUE or SHARED maturity_date = instrument_pointer.getMatDate(1); } // Deallocate Memory ab_tran.destroy(); // Determine settlement bucket diff = maturity_date - today; if (diff <= 730){ // 2 years bucket = 1; } else { bucket = 2; } // Find the deal in return table and fill in bucket row = returnt.findInt("deal_num", deal_num, SEARCH_ENUM.FIRST_IN_GROUP); // If row is negative then it couldn't find the deal number so don't set the Maturity Bucket if (row <= 0){ continue; } returnt.setInt("exposure_driven_value", row, bucket); } // Set the return status in row 1 of returnt table if (returnt.getNumRows() == 0){ // If no results returnt.addRow(); // add row to hold the return status returnt.setInt("return_status", 1, 0); // return_status of 0 = "Calculation Failure" } else { returnt.setInt("return_status", 1, 1); // return_status of 1 = no error } } }

### `getInputDate`

```java
public int getInputDate() throws OException
```

Gets the Julian date representation of the input date of the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_GetInputDate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve Instrument information int inputDate, tran_num, ins_num; Transaction tran = Util.exitFail(); Instrument ins; tran_num = 41312; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); inputDate = ins.getInputDate(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nInput Date: " + OCalendar.formatJd(inputDate)); //Cleanup tran.destroy(); } }

### `getInsNum`

```java
public int getInsNum() throws OException
```

Gets the ins num of the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_GetInsNum

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Unique Instrument information int tran_num, bunit, lentity, portfolio, matDate = 0, loc_id, numTiers, tran_type, ins_num, numSides; double notnlAmt; Table tblLocations, tblDaysAcc; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 41806; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); tran_type = tran.getTranType(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nTran Type: " + Ref.getName(SHM_USR_TABLES_ENUM.INS_CLASS_TABLE, tran_type)); if (tran_type == INS_CLASS_ENUM.INS_UNIQUE.toInt()){ //UNIQUE TRAN TYPE ONLY bunit = ins.getInternalBunit(); lentity = ins.getInternalLentity(); portfolio = ins.getInternalPortfolio(); OConsole.oprint("\nInternal Business Unit: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, bunit)); OConsole.oprint("\nInternal Legal Entity: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE,lentity)); OConsole.oprint("\nInternal Portfolio: " + Ref.getName(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE,portfolio)); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()){ OConsole.oprint("\nCommodity Toolset\nLocations Table:"); tblLocations = ins.getLocations(); loc_id = tblLocations.getInt("loc_num", 1); numTiers = ins.getNumTiersForLocation(loc_id); OConsole.oprint("\nLocation " + loc_id + " has " + numTiers + " tier(s)"); tblLocations.destroy(); } for (int x = 1; x < numSides; x++){ OConsole.oprint("\n\nSide " + x + ":"); matDate = ins.getMatDate(x); OConsole.oprint("\n>Maturity Date: " + OCalendar.formatJd(matDate)); notnlAmt = ins.getNotnlForSide(x); OConsole.oprint("\n>Notnl Amount: "+notnlAmt); } OConsole.oprint("\n\nAccrued Interest and Payment Information up to Maturity Date"); OConsole.oprint("\n-----------------------------------\n"); tblDaysAcc = ins.getNumDaysAccrued(matDate); tblDaysAcc.printTable(); tblDaysAcc.destroy(); OConsole.oprint("\n-----------------------------------\n"); } //Cleanup tran.destroy(); } }

### `getProjIndex`

```java
public int getProjIndex(int side) throws OException
```

Gets the id of the projection index associated with the indicated side of the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- side - The number of the side for which the projection index will be retrieved. Note that side 1 refers to the side where param_seq_num=0 and side2 refers to the side where param_seq_num=1 etc.

**Throws**
- OException

**AvsFunction:** INS_GetProjIndex

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Various Instrument information int tran_num, ins_num, projIndex, numSides, priceInputFMT, pymtPeriod; double rate; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 41923; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\n>Reference: " + ins.getReference()); //Iterate through each side for (int x = 1; x <= numSides; x++){ OConsole.oprint("\n\nSide: " + x); OConsole.oprint("\nStart Date: " + OCalendar.formatJd(ins.getStartDate(x))); //Only get the Float Spread if the Side is Float if (Str.iEqual(tran.getField(TRANF_FIELD.TRANF_FX_FLT.toInt(), x), "Float") == 1){ projIndex = ins.getProjIndex(x); OConsole.oprint("\n>Projection Index: " + projIndex); } pymtPeriod = ins.getPymtPeriod(x); OConsole.oprint("\n>Payment Period: " + pymtPeriod); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.BOND_TOOLSET.toInt()){ priceInputFMT = ins.getPriceInputFormat(x); OConsole.oprint("\n>Price Input Format: " + priceInputFMT); } rate = ins.getRateForSide(x); if (rate > 0.0){ OConsole.oprint("\n>Rate: " + rate); } } tran.destroy(); } }

### `getDiscIndex`

```java
public int getDiscIndex(int side) throws OException
```

Gets the id of the discounting index associated with the indicated side of the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- side - The number of the side for which the discounting index will be retrieved. Note that side 1 refers to the side where param_seq_num=0 and side2 refers to the side where param_seq_num=1 etc.

**Throws**
- OException

**AvsFunction:** INS_GetDiscIndex

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num = 20626, disc_idx; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } disc_idx = ins.getDiscIndex(2); OConsole.oprint("\n" + disc_idx); ins.destroy(); } }

### `setProjIndex`

```java
public void setProjIndex(int side, int index) throws OException
```

Sets the value of the projection index id on the indicated side of the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- side - The number of the side for which the projection index will beset. Note that side 1 refers to the side where param_seq_num=0 and side 2refers to the side where param_seq_num=1 etc.
- index - The id of the market index with which to set the value of the instrument's projection index id.

**Throws**
- OException

**AvsFunction:** INS_SetProjIndex

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Period Volume of the instrument in memory int retval, tran_num; Transaction tran = Util.NULL_TRAN; Instrument ins; String period_volume; double new_period_volume; //Deal from parameter table where notnl isn't 0 and //daily volume flag set to 1(notnl is period volume) tran_num = 37549; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); OConsole.oprint("\n\nTransaction Num: " + tran_num); period_volume = tran.getField(TRANF_FIELD.TRANF_NOTNL.toInt()); OConsole.oprint("\n>Original Period Volume: " + period_volume); OConsole.oprint("\nChanging Period Volume..."); new_period_volume = 20000000.0; retval = ins.setPeriodVolume(new_period_volume); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("SUCCESSFUL"); } else { OConsole.oprint("FAILED"); } period_volume = tran.getField(TRANF_FIELD.TRANF_NOTNL.toInt()); OConsole.oprint("\n>New Current Period Volume: " + period_volume); tran.destroy(); } }

### `setDiscIndex`

```java
public void setDiscIndex(int side, int index) throws OException
```

Sets the value of the discounting index id on the indicated side of the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- side - The number of the side for which the discounting index will beset. Note that side 1 refers to the side where param_seq_num=0 and side 2refers to the side where param_seq_num=1 etc.
- index - The id of the market index with which to set the value of the instrument's discounting index id.

**Throws**
- OException

**AvsFunction:** INS_SetDiscIndex

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Discounting Index of the instrument in memory int tran_num, discIndex, new_disc_index, numOfSides; Transaction tran; Instrument ins; tran_num = 40725; tran = Transaction.retrieve(tran_num); OConsole.oprint("\n\nTransaction Num: " + tran_num); ins = tran.getInsFromTran(); numOfSides = tran.getNumParams(); for (int side = 1; side <= numOfSides; side++){ OConsole.oprint("\n\nSide: " + side); discIndex = ins.getDiscIndex(side); OConsole.oprint("\n>Original Disc Index: " + Ref.getName(SHM_USR_TABLES_ENUM.INDEX_TABLE, discIndex)); OConsole.oprint("\n Changing DISC Index...."); new_disc_index = 1020021; //LIBOR.DEM ins.setDiscIndex(side, new_disc_index); //Verify Change, since no function return code discIndex = ins.getDiscIndex(side); if (new_disc_index == discIndex){ OConsole.oprint("SUCCESSFUL"); } else { OConsole.oprint("FAILED"); } OConsole.oprint("\n>Retrieved Disc Index: " + Ref.getName(SHM_USR_TABLES_ENUM.INDEX_TABLE, discIndex)); } tran.destroy(); } }

### `adjustForDefaults`

```java
public void adjustForDefaults( Table table) throws OException
```

This function simulates a credit default on an instrument. The information detailing the credit default is specified in the defaultTable. After executing adjustForDefaults () the instrument structure will be modified as if a credit event has been processed. As a result of the credit default, the deal default table may have been modified and additional cash flows may have been added to the instrument. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - pointer to a table structure containing detailed default information. defaultTable columns are as follows: integer column containing the julian date of the credit default double column containing the recovery rate of the defaulting entity. integer column containing the defaulting reference entity id

**Throws**
- OException

**AvsFunction:** INS_AdjustForDefaults

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int PARTY_ID = 20109; int DEFAULT_DATE = 38777; // March 3 2006 double RECOVERY_RATE = 0.30; int row; int ins_num = 3128; Table new_default; Instrument insData, insDataCopy; insData = Instrument.retrieve(ins_num); new_default = Table.tableNew(); new_default.addCol("party_id", COL_TYPE_ENUM.COL_INT); new_default.addCol("exercise_date", COL_TYPE_ENUM.COL_INT); new_default.addCol("recovery_rate", COL_TYPE_ENUM.COL_DOUBLE); row = new_default.addRow(); new_default.setInt("party_id", row, PARTY_ID); new_default.setInt("exercise_date", row, DEFAULT_DATE); new_default.setDouble("recovery_rate", row, RECOVERY_RATE); insDataCopy = insData.copy(); insDataCopy.adjustForDefaults(new_default); new_default.destroy(); // //. //. //User Code //. //. insDataCopy.destroy(); } }

### `setPriceAndSave`

```java
public int setPriceAndSave(double price) throws OException
```

For use only in end of day process for rolling trades of a futures contract. This will set each reset and profile to the given price and set the status as known. Supports versions 70R5 and 80R2+ For use only with ComFut instruments that are not fowards. Context: This is designed to be called during the EOD before STD_EOD_ComFut_Roll_Trades is called. GUI: This is similar to manually entering the price in the Reset window and setting the status to known and then amending the holding transaction. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- price - double , the price to be set to

**Throws**
- OException

**AvsFunction:** INS_SetPriceAndSave

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Util.NULL_TRAN; Instrument ins; double rate; int retval, tran_num; tran_num = 20238; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); rate = ins.getRateForSide(1); retval = ins.setPriceAndSave(rate); } }

### `getPriceInputFormat`

```java
public int getPriceInputFormat(int side) throws OException
```

For an instrument in the Bond or a futures toolset, gets the price input format for the given side. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- side - The side number. Note that side 1 refers to the side where param_seq_num=0 and side 2 refers to the side where param_seq_num=1 etc.

**Throws**
- OException

**AvsFunction:** INS_GetPriceInputFormat

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Various Instrument information int tran_num, ins_num, projIndex, numSides, priceInputFMT, pymtPeriod; double rate; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 41923; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\n>Reference: " + ins.getReference()); //Iterate through each side for (int x = 1; x <= numSides; x++){ OConsole.oprint("\n\nSide: " + x); OConsole.oprint("\nStart Date: " + OCalendar.formatJd(ins.getStartDate(x))); //Only get the Float Spread if the Side is Float if (Str.iEqual(tran.getField(TRANF_FIELD.TRANF_FX_FLT.toInt(), x), "Float") == 1){ projIndex = ins.getProjIndex(x); OConsole.oprint("\n>Projection Index: " + projIndex); } pymtPeriod = ins.getPymtPeriod(x); OConsole.oprint("\n>Payment Period: " + pymtPeriod); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.BOND_TOOLSET.toInt()){ priceInputFMT = ins.getPriceInputFormat(x); OConsole.oprint("\n>Price Input Format: " + priceInputFMT); } rate = ins.getRateForSide(x); if (rate > 0.0){ OConsole.oprint("\n>Rate: " + rate); } } tran.destroy(); } }

### `getMatDate`

```java
public int getMatDate(int side) throws OException
```

Gets the Julian date representation of the maturity date of the indicated side of the given instrument pointer. None. A pointer to the instrument in memory for which the maturity date will be retrieved. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- side - The number of the side for which the maturity date will be retrieved. Note that side 1 refers to the side where param_seq_num=0 and side2 refers to the side where param_seq_num=1 etc.

**Throws**
- OException

**AvsFunction:** INS_GetMatDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Unique Instrument information int tran_num, bunit, lentity, portfolio, matDate = 0, loc_id, numTiers, tran_type, ins_num, numSides; double notnlAmt; Table tblLocations, tblDaysAcc; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 41806; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); tran_type = tran.getTranType(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nTran Type: " + Ref.getName(SHM_USR_TABLES_ENUM.INS_CLASS_TABLE, tran_type)); if (tran_type == INS_CLASS_ENUM.INS_UNIQUE.toInt()){ //UNIQUE TRAN TYPE ONLY bunit = ins.getInternalBunit(); lentity = ins.getInternalLentity(); portfolio = ins.getInternalPortfolio(); OConsole.oprint("\nInternal Business Unit: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, bunit)); OConsole.oprint("\nInternal Legal Entity: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE,lentity)); OConsole.oprint("\nInternal Portfolio: " + Ref.getName(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE,portfolio)); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()){ OConsole.oprint("\nCommodity Toolset\nLocations Table:"); tblLocations = ins.getLocations(); loc_id = tblLocations.getInt("loc_num", 1); numTiers = ins.getNumTiersForLocation(loc_id); OConsole.oprint("\nLocation " + loc_id + " has " + numTiers + " tier(s)"); tblLocations.destroy(); } for (int x = 1; x < numSides; x++){ OConsole.oprint("\n\nSide " + x + ":"); matDate = ins.getMatDate(x); OConsole.oprint("\n>Maturity Date: " + OCalendar.formatJd(matDate)); notnlAmt = ins.getNotnlForSide(x); OConsole.oprint("\n>Notnl Amount: "+notnlAmt); } OConsole.oprint("\n\nAccrued Interest and Payment Information up to Maturity Date"); OConsole.oprint("\n-----------------------------------\n"); tblDaysAcc = ins.getNumDaysAccrued(matDate); tblDaysAcc.printTable(); tblDaysAcc.destroy(); OConsole.oprint("\n-----------------------------------\n"); } //Cleanup tran.destroy(); } }

### `getStartDate`

```java
public int getStartDate(int side) throws OException
```

Gets the Julian date representation of the start date of the indicated side of the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- side - The number of the side for which the start date will be retrieved. Note that side 1 refers to the side where param_seq_num=0 and side2 refers to the side where param_seq_num=1 etc.

**Throws**
- OException

**AvsFunction:** INS_GetStartDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Various Instrument information int tran_num, ins_num, projIndex, numSides, priceInputFMT, pymtPeriod; double rate; Transaction tran = Util.exitFail(); Instrument ins; tran_num = 41923; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\n>Reference: " + ins.getReference()); //Iterate through each side for (int x = 1; x <= numSides; x++){ OConsole.oprint("\n\nSide: " + x); OConsole.oprint("\nStart Date: " + OCalendar.formatJd(ins.getStartDate(x))); //Only get the Float Spread if the Side is Float if (Str.iEqual(tran.getField(TRANF_FIELD.TRANF_FX_FLT.toInt(), x), "Float") == 1){ projIndex = ins.getProjIndex(x); OConsole.oprint("\n>Projection Index: " + projIndex); } pymtPeriod = ins.getPymtPeriod(x); OConsole.oprint("\n>Payment Period: " + pymtPeriod); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.BOND_TOOLSET.toInt()){ priceInputFMT = ins.getPriceInputFormat(x); OConsole.oprint("\n>Price Input Format: " + priceInputFMT); } rate = ins.getRateForSide(x); if (rate > 0.0){ OConsole.oprint("\n>Rate: " + rate); } } tran.destroy(); } }

### `regenPartial`

```java
public int regenPartial(int regen) throws OException
```

Regenerates selected parameter, profile, reset, cflow, or option details in memory for the specified instrument pointer. This is similar to selecting the File -> Regenerate option from the Reset or Profile View screen of a transaction maintenance window. The details to be regenerated are specified by the regen_option argument. This function may be used to regenerate some of an instrument's details before using insertByStatusNoRegen . See the related function, regen . See Partial RegenEnumerations. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- regen - The enumeration representing the type of instrument details that are to be regenerated. See Partial RegenEnumerations for valid choices.

**Throws**
- OException

**AvsFunction:** INS_RegenPartial

### `saveProfileNotnlAtDate`

```java
public int saveProfileNotnlAtDate(double notnl, int date, int side) throws OException
```

Saves a notional amount in the given instrument pointer for the specified side and date. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- notnl - The notional amount to be set.
- date - The date on which to set the notional amount.
- side - The side on which to set the notional amount.

**Throws**
- OException

**AvsFunction:** INS_SaveProfileNotnlAtDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Retrieve and Display Instrument information int tran_num, ins_num, retval, pymtDate; double newNotnl; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 29837; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); newNotnl = 5000001.00; pymtDate = 39327; retval = ins.saveProfileNotnlAtDate(newNotnl, pymtDate, 1); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nFailed to Change Notnl on Side 1"); } else { OConsole.oprint("\nChanged Notnl on Side 1 to " + newNotnl); ins.profileToTable().viewTable(); } tran.destroy() } }

### `changeLoanDepCurrency`

```java
public int changeLoanDepCurrency(int currency) throws OException
```

For loans and deposits only. Changes the currency to the currency specified. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- currency - The id of the new currency.

**Throws**
- OException

**AvsFunction:** INS_ChangeLoanDepCurrency

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retvalue, ccy1 = 0, ins_num = 3128; Table param_table; Instrument ins = Util.NULL_INS_DATA; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } retvalue = ins.changeLoanDepCurrency(ccy1); // Change Currency on second side of deal param_table = Table.tableNew(); param_table = ins.paramToTable(); param_table.setInt("currency", 2, ccy1); Instrument.tableToParam(param_table, ins); param_table.destroy(); // Set Discount and Projection Index for Both sides of deal // Discount Index for side 1 set by function INS_ChangeLoanDepCurrency ins.setDiscIndex(2, ins.getDiscIndex(1)); ins.setProjIndex(1, ins.getDiscIndex(1)); ins.setProjIndex(2, ins.getDiscIndex(1)); } }

### `changeLoanDepInsType`

```java
public int changeLoanDepInsType(int ins_type) throws OException
```

For loans and deposits only. Changes the instrument type to the type specified. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ins_type - The id of the new instrument type.

**Throws**
- OException

**AvsFunction:** INS_ChangeLoanDepInsType

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve LOAN type deal and make copy //Set new instrument type to LOAN-ABS int tran_num, ins_num, new_ins_num, new_ins_type; Transaction tran = Util.NULL_TRAN; Instrument ins = Util.NULL_INS_DATA; tran_num = 35844; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nCurrent Instrument Type: " + tran.getInsType()); tran.destroy(); try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); tran.destroy(); Util.exitFail(); } tran = Transaction.getTranFromIns(ins); new_ins_type = 12045; // LOAN-ABS ins.changeLoanDepInsType(new_ins_type); ins.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); new_ins_num = ins.getInsNum(); OConsole.oprint("\nNew Deal Number: " + ins.getDealNum()); OConsole.oprint("\nNew Instrument Number: " + new_ins_num); OConsole.oprint("\nNew Instrument Type: " + tran.getInsType()); // Destroy the Instrument, as this instance owns the memory ins.destroy(); } }

### `changeLoanDepBuySell`

```java
public int changeLoanDepBuySell(int buy_sell) throws OException
```

For Loans and deposits only. Changes the buy/sell indicator to the indicator specified. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- buy_sell - buy , 0=buy, 1=or sell

**Throws**
- OException

**AvsFunction:** INS_ChangeLoanDepBuySell

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins_data = Util.NULL_INS_DATA; int ins_num = 3128, buy_sell, currency, ins_type, retval; try { ins_data = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } buy_sell = 0; // borrowing currency = 0; // USD ins_type = 12001; // Loan retval = ins_data.changeLoanDepBuySell(buy_sell); retval = ins_data.changeLoanDepCurrency(currency); retval = ins_data.changeLoanDepInsType(ins_type); // validate instrument retval = ins_data.amendValidated(); } }

### `loadNotnlFromProfile`

```java
public void loadNotnlFromProfile( Table table) throws OException
```

Gets notional amounts and payment dates from the profile table for the given instrument pointer. None. An instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to a table with columns, pymt_date (COL_TYPE_ENUM.COL_INT), and notnl (COL_TYPE_ENUM.COL_DOUBLE).

**Throws**
- OException

**AvsFunction:** INS_LoadNotnlFromProfile

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num; Table tmp_notnl; ins_num = 22603; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } tmp_notnl = Table.tableNew(); tmp_notnl.addCol("pymt_date", COL_TYPE_ENUM.COL_INT); tmp_notnl.addCol("notnl", COL_TYPE_ENUM.COL_DOUBLE); ins.loadNotnlFromProfile(tmp_notnl); tmp_notnl.viewTable(); tmp_notnl.destroy(); } }

### `loadPymtsFromProfile`

```java
public void loadPymtsFromProfile( Table table) throws OException
```

Gets payment dates and amounts for the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A table to hold the returned data.

**Throws**
- OException

**AvsFunction:** INS_LoadPymtsFromProfile

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num; Table profilePymts; ins_num = 22603; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } profilePymts = Table.tableNew(); profilePymts.addCols("I(pymt_date) F(pymt)"); ins.loadPymtsFromProfile(profilePymts); profilePymts.viewTable(); profilePymts.destroy(); } }

### `loadProfileData`

```java
public void loadProfileData( Table table) throws OException
```

Gets profile details for the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to a table with the following columns: ins_num(COL_TYPE_ENUM.COL_INT), param_seq_num (COL_TYPE_ENUM.COL_INT), profile_seq_num (COL_TYPE_ENUM.COL_INT), start_date(COL_TYPE_ENUM.COL_INT), end_date (COL_TYPE_ENUM.COL_INT), rate_dtmn_date (COL_TYPE_ENUM.COL_INT), dcf_date(COL_TYPE_ENUM.COL_DOUBLE), notnl (COL_TYPE_ENUM.COL_DOUBLE), notnl_status (COL_TYPE_ENUM.COL_INT), rate (COL_TYPE_ENUM.COL_DOUBLE),rate_status (COL_TYPE_ENUM.COL_INT), pymt_date (COL_TYPE_ENUM.COL_INT), pymt (COL_TYPE_ENUM.COL_DOUBLE), float_spd(COL_TYPE_ENUM.COL_DOUBLE), float_spd_status (COL_TYPE_ENUM.COL_INT), df (COL_TYPE_ENUM.COL_DOUBLE).

**Throws**
- OException

**AvsFunction:** INS_LoadProfileData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num; Table profile; ins_num = 31893; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } profile = Table.tableNew(); profile.addCol("ins_num", COL_TYPE_ENUM.COL_INT); profile.addCol("param_seq_num", COL_TYPE_ENUM.COL_INT); profile.addCol("profile_seq_num", COL_TYPE_ENUM.COL_INT); profile.addCol("start_date", COL_TYPE_ENUM.COL_INT); profile.addCol("end_date", COL_TYPE_ENUM.COL_INT); profile.addCol("rate_dtmn_date", COL_TYPE_ENUM.COL_INT); profile.addCol("dcf_date", COL_TYPE_ENUM.COL_DOUBLE); profile.addCol("notnl", COL_TYPE_ENUM.COL_DOUBLE); profile.addCol("notnl_status", COL_TYPE_ENUM.COL_INT); profile.addCol("rate", COL_TYPE_ENUM.COL_DOUBLE); profile.addCol("rate_status", COL_TYPE_ENUM.COL_INT); profile.addCol("pymt_date", COL_TYPE_ENUM.COL_INT); profile.addCol("pymt", COL_TYPE_ENUM.COL_DOUBLE); profile.addCol("float_spd", COL_TYPE_ENUM.COL_DOUBLE); profile.addCol("float_spd_status", COL_TYPE_ENUM.COL_INT); profile.addCol("df", COL_TYPE_ENUM.COL_DOUBLE); ins.loadProfileData(profile); profile.viewTable(); profile.destroy(); } }

### `offsetUniqueInstrument`

```java
public Instrument offsetUniqueInstrument() throws OException
```

Creates an offsetting deal in memory based on the given instrument pointer. For unique instruments only. Typically used for creating hedges for deals having a unique instrument. The table returned by this function can be destroyed by using destroy . MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_OffsetUniqueInstrument

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument tmp_hedge_ins_data = Util.NULL_INS_DATA, hedge_ins_data = Util.NULL_INS_DATA, mtge_ins_data = Util.NULL_INS_DATA; int hedge_ins_num = 0, ext_bunit, int_bunit, int_pfolio, ext_mtge_pfolio = 0, start_date = 0, mat_date_int = 0, tran_num = 0, pymt_date, offset_val, retval; String log_file = "", mat_date = "", tran_num_str, write_err_string; double position = 0, fixed_rate, pymt, first_rate; Table argt, mtge_profile, tmp_profile; argt = context.getArgumentsTable(); // Load a clean copy of the instrument from the DB try { tmp_hedge_ins_data = Instrument.retrieveCopy(hedge_ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of transaction " + hedge_ins_num); Util.exitFail(); } if (Instrument.isNull(tmp_hedge_ins_data) == 1){ Util.errorWriteString(log_file, "ERROR : > Couldn't Load Notnl Mtge Hedge Template from DB <-"); } // Reverse the parties if the position is negative if (position < 0.0){ ext_bunit = tmp_hedge_ins_data.getExternalBunit(); int_bunit = tmp_hedge_ins_data.getInternalBunit(); int_pfolio = tmp_hedge_ins_data.getInternalPortfolio(); tmp_hedge_ins_data.setInternalBunit(ext_bunit); tmp_hedge_ins_data.setExternalBunit(int_bunit); tmp_hedge_ins_data.setInternalPortfolio(ext_mtge_pfolio); tmp_hedge_ins_data.setExternalPortfolio(int_pfolio); hedge_ins_data = tmp_hedge_ins_data.offsetUniqueInstrument(); } else { hedge_ins_data = tmp_hedge_ins_data; } hedge_ins_data.setStartDate(start_date); if (argt.getColType("maturity_date") == COL_TYPE_ENUM.COL_STRING.toInt()){ hedge_ins_data.setSymbolicMatDate(mat_date); } else { hedge_ins_data.setMatDate(mat_date_int); } // Get the Outstanding Balance, pymt_date and // rate from the Notnl Mortgage mtge_profile = Table.tableNew(); mtge_profile.addCol("pymt_date", COL_TYPE_ENUM.COL_INT); mtge_profile.addCol("notnl", COL_TYPE_ENUM.COL_DOUBLE); mtge_profile.addCol("rate", COL_TYPE_ENUM.COL_DOUBLE); mtge_ins_data.loadProfileData(mtge_profile); fixed_rate = mtge_profile.getDouble("rate", 1); hedge_ins_data.setFixedRate(fixed_rate); tran_num_str = Str.intToStr(tran_num); hedge_ins_data.setReference(tran_num_str); hedge_ins_data.regen(); // Fill in the Profile table for each side of the swap for (int y = 1; y <= mtge_profile.getNumRows(); y++){ pymt_date = mtge_profile.getInt("pymt_date",y); pymt = mtge_profile.getDouble("notnl", y); hedge_ins_data.saveProfileNotnlAtDate(pymt, pymt_date, 1); hedge_ins_data.saveProfileNotnlAtDate(pymt, pymt_date, 2); } hedge_ins_data.regenPartial(REGEN_TYPE.REGEN_PDC_NOTNL_SIGN.toInt()); hedge_ins_data.solveFloatSpd(0.0); // Get the first rate from the curve and use it as the first reset tmp_profile = Table.tableNew(); tmp_profile.addCol("param_seq_num", COL_TYPE_ENUM.COL_INT); tmp_profile.addCol("pymt_date", COL_TYPE_ENUM.COL_INT); tmp_profile.addCol("rate", COL_TYPE_ENUM.COL_DOUBLE); hedge_ins_data.loadProfileData(tmp_profile); tmp_profile.addGroupBy("param_seq_num"); tmp_profile.addGroupBy("pymt_date"); tmp_profile.groupBy(); if (position < 0.0){ offset_val = tmp_profile.findInt("param_seq_num", 0, SEARCH_ENUM.FIRST_IN_GROUP); first_rate = tmp_profile.getDouble("rate", offset_val); hedge_ins_data.setFirstResetOnSide(1, first_rate); } else { offset_val = tmp_profile.findInt("param_seq_num", 1, SEARCH_ENUM.FIRST_IN_GROUP); first_rate = tmp_profile.getDouble("rate", offset_val); hedge_ins_data.setFirstResetOnSide(2, first_rate); } hedge_ins_data.regenPartial(REGEN_TYPE.REGEN_RRDC.toInt()); tmp_profile.destroy(); retval = hedge_ins_data.insertByStatusNoRegen(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); hedge_ins_data.destroy(); mtge_profile.destroy(); if (retval <= 0){ // Error occurred during database write. write_err_string = "ERROR : FATAL > DB write failure - DB Error !! <-"; Util.errorWriteString(log_file, write_err_string); // Clean-up memory Util.exitFail(); } // Clean Up the memory if it wasn't freed if (Instrument.isNull(mtge_ins_data) == 0){ mtge_ins_data.destroy(); } Util.errorWriteString(log_file, "END : SUB > Insert_Notnl_Mortgage_Hedge - No fatal errors <-"); // Notify calling script that there were no errors encountered. Util.exitSucceed(); } }

### `getFixedFloat`

```java
public int getFixedFloat(int side) throws OException
```

Gets the value of the fixed/float indicator pertaining to the indicated side of the given instrument pointer. This function is not supported. It has been included for backward compatibility only. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- side - The number of the side for which the fixed/float indicator will be retrieved. Note that side 1 refers to the side where param_seq_num=0 and side 2 refers to the side where param_seq_num=1 etc.

**Throws**
- OException

**AvsFunction:** INS_GetFixedFloat

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int fix_float_side_1, fix_float_side_2, ins_num = 20646; Instrument ins_pointer = Util.NULL_INS_DATA; try { ins_pointer = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); Util.exitFail(); } fix_float_side_1 = ins_pointer.getFixedFloat(1); //side one fix_float_side_2 = ins_pointer.getFixedFloat(2); //side two OConsole.oprint("\n" + fix_float_side_1); OConsole.oprint("\n" + fix_float_side_2); ins_pointer.destroy(); } }

### `getFixedRate`

```java
public double getFixedRate() throws OException
```

Gets the fixed rate from the first fixed rate side of the given instrument pointer. This function is not supported. It has been included for backward compatibility only. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_GetFixedRate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ins_num = 20648; double first_fixed_rate; Instrument ins_pointer = Util.NULL_INS_DATA; try { ins_pointer = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); Util.exitFail(); } first_fixed_rate = ins_pointer.getFixedRate(); OConsole.oprint("\n" + "First fixed rate: " + first_fixed_rate); ins_pointer.destroy(); } }

### `getRateForSide`

```java
public double getRateForSide(int side) throws OException
```

Gets the rate for the indicated side of the specified instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- side - The side number. Note that side 1 refers to the side where param_seq_num=0 and side 2 refers to the side where param_seq_num=1 etc.

**Throws**
- OException

**AvsFunction:** INS_GetRateForSide

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Various Instrument information int tran_num, ins_num, projIndex, numSides, priceInputFMT, pymtPeriod; double rate; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 41923; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\n>Reference: " + ins.getReference()); //Iterate through each side for (int x = 1; x <= numSides; x++){ OConsole.oprint("\n\nSide: " + x); OConsole.oprint("\nStart Date: " + OCalendar.formatJd(ins.getStartDate(x))); //Only get the Float Spread if the Side is Float if (Str.iEqual(tran.getField(TRANF_FIELD.TRANF_FX_FLT.toInt(), x), "Float") == 1){ projIndex = ins.getProjIndex(x); OConsole.oprint("\n>Projection Index: " + projIndex); } pymtPeriod = ins.getPymtPeriod(x); OConsole.oprint("\n>Payment Period: " + pymtPeriod); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.BOND_TOOLSET.toInt()){ priceInputFMT = ins.getPriceInputFormat(x); OConsole.oprint("\n>Price Input Format: " + priceInputFMT); } rate = ins.getRateForSide(x); if (rate > 0.0){ OConsole.oprint("\n>Rate: " + rate); } } tran.destroy(); } }

### `getMarketPrice`

```java
public double getMarketPrice() throws OException
```

For the given instrument, this function returns the spot price. PREREQUISITES: INS_PrepareForPricing must be called before calling INS_GetMarketPrice otherwise it will return a DOUBLE_ERROR. MINIMUM_SYSTEM_VERSION: V91R2

**Returns:** The market price on success, or DOUBLE_ERROR on failure.

**Throws**
- OException

**AvsFunction:** INS_GetMarketPrice

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; double market_price; int ins_num = 20648; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } ins.prepareForPricing(); market_price = ins.getMarketPrice(); OConsole.oprint("\n" + "Retrieved market price: " + market_price); ins.destroy(); } }

### `getPymtPeriod`

```java
public int getPymtPeriod(int side) throws OException
```

Gets the integer code representing the payment periodicity for the indicated side of the given instrument pointer. For example, if the payment period is "1y" this function will return the integer 360.360 is the integer code that represents a payment period of one year. See the setColFormatAsPymtPeriod functions for details on formatting a payment period integer code to its symbolic date equivalent. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- side - The number of the side for which the payment period integer code will be retrieved. Note that side 1 refers to the side where param_seq_num=0 and side 2 refers to the side where param_seq_num=1 etc.

**Throws**
- OException

**AvsFunction:** INS_GetPymtPeriod

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Instrument information int tran_num, ins_num, retval, numOfSides;\ Transaction tran = Util.NULL_TRAN; Instrument ins = Util.NULL_INS_DATA; tran_num = 37658; try { Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); numOfSides = tran.getNumParams(); for (int x = 1; x <= numOfSides; x++){ OConsole.oprint("\nSide: " + x); OConsole.oprint("\n>Payment Period: " + ins.getPymtPeriod(x)); OConsole.oprint("\n>Compounding Period: " + ins.getCompOnlyPeriod(x)); } try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); Util.exitFail(); } retval = ins.setCompAndPymtPeriod(2, 60); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\n\nCompounding and Payments Periods Set Successfully "); ins.insertByStatusNoRegen(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); ins_num = ins.getInsNum(); OConsole.oprint("\nNew Deal Number: " + ins.getDealNum()); OConsole.oprint("\nNew Instrument Number: " + ins_num); numOfSides = tran.getNumParams(); for (int x = 1; x <= numOfSides; x++){ OConsole.oprint("\nSide: " + x); OConsole.oprint("\n>Payment Period: " + ins.getPymtPeriod(x)); OConsole.oprint("\n>Compounding Period: " + ins.getCompOnlyPeriod(x)); } } else { OConsole.oprint("\nUnsuccessful in setting Compounding and Payments Periods"); } //Destroy new deal's instrument pointer ins.destroy(); //Destroy original deal's instrument pointer tran.destroy(); } }

### `getCompOnlyPeriod`

```java
public int getCompOnlyPeriod(int side) throws OException
```

Gets the compounding period for the specified side of the given instrument pointer. For instruments in the Mortgage toolset only. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- side - The side for which a compounding period is to be returned.

**Throws**
- OException

**AvsFunction:** INS_GetCompOnlyPeriod

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Instrument information int tran_num, ins_num, retval, numOfSides; Transaction tran = Util.NULL_TRAN; Instrument ins = Util.NULL_INS_DATA; tran_num = 37658; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); numOfSides = tran.getNumParams(); for (int x = 1; x <= numOfSides; x++){ OConsole.oprint("\nSide: " + x); OConsole.oprint("\n>Payment Period: " + ins.getPymtPeriod(x)); OConsole.oprint("\n>Compounding Period: " + ins.getCompOnlyPeriod(x)); } try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); } retval = ins.setCompAndPymtPeriod(2, 60); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\n\nCompounding and Payments Periods Set Successfully "); ins.insertByStatusNoRegen(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); ins_num = ins.getInsNum(); OConsole.oprint("\nNew Deal Number: " + ins.getDealNum()); OConsole.oprint("\nNew Instrument Number: " + ins_num); numOfSides = tran.getNumParams(); for (int x = 1; x <= numOfSides; x++){ OConsole.oprint("\nSide: " + x); OConsole.oprint("\n>Payment Period: " + ins.getPymtPeriod(x)); OConsole.oprint("\n>Compounding Period: " + ins.getCompOnlyPeriod(x)); } } else { OConsole.oprint("\nUnsuccessful in setting Compounding and Payments Periods"); } //Destroy new deal's instrument pointer ins.destroy(); //Destroy original deal's instrument pointer tran.destroy(); } }

### `getAmortPeriod`

```java
public int getAmortPeriod(int side) throws OException
```

Gets the amortization period of the specified side of the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- side - The side for which to get the amortization period.

**Throws**
- OException

**AvsFunction:** INS_GetAmortPeriod

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins_data; Transaction tran_data; int tran_num = 3128, amort_period, comp_period; double fixed_rate, spread; tran_data = Transaction.retrieve(tran_num); ins_data = tran_data.getInsFromTran(); amort_period = ins_data.getAmortPeriod(1); // side 1 comp_period = ins_data.getCompOnlyPeriod(1); // side 1 fixed_rate = ins_data.getFixedRate(); spread = ins_data.getFloatSpread(2); //side 2 } }

### `getFloatSpread`

```java
public double getFloatSpread(int side) throws OException
```

Gets the float spread of the specified side for the given instrument pointer. This function is not supported. It has been included for backward compatibility only. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- side - The side from which to get the float spread.

**Throws**
- OException

**AvsFunction:** INS_GetFloatSpread

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve Instrument information int numSides, tran_num, ins_num; double dFloatSpread; Transaction tran; Instrument ins; tran_num = 41312; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); //Iterate through each side for (int x = 1; x <= numSides; x++){ //Only get the Float Spread if the Side is Float if (Str.iEqual(tran.getField(TRANF_FIELD.TRANF_FX_FLT.toInt(), 1), "Float") == 1){ dFloatSpread = ins.getFloatSpread(x); OConsole.oprint("\nSide " + x + ": " + dFloatSpread); } else { OConsole.oprint("\nNot a Float Side"); } } //Cleanup tran.destroy(); } }

### `prepareForPricing`

```java
public int prepareForPricing() throws OException
```

Prepares the given instrument pointer for pricing (loads rates into memory). Use this function instead of " regen " when preparing a script to regenerate resets. F3: is equivalent to prepareForPricing F6: is equivalent to fixPriorResets Menu: File/egenerate is equivalent to INS_Regenerate MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_PrepareForPricing

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; Table reset; int ins_num = 22044; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } ins.prepareForPricing(); ins.computeResetCompoundedAmount(); reset = ins.resetToTable(); reset.viewTable(); reset.destroy(); ins.destroy(); } }

### `solveRate`

```java
public int solveRate(int side, double target_pv) throws OException
```

Calculates the rate for the specified side on the given instrument pointer based on the specified target PV. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- side - The side on which to solve for the rate.
- target_pv - The target PV.

**Throws**
- OException

**AvsFunction:** INS_SolveRate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int currency = 0, actual_days_in_period = 0, one_days_interest = 0, x = 1, month_end_process = 0, ins_num = 0; double period_end_bv, avg_bv, final_bv, book_yield; Table book_values = Util.NULL_TABLE, curr_asset_info = Util.NULL_TABLE; Instrument ins_data = Util.NULL_INS_DATA; try { ins_data = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } // Adjust the period end book value for Feb. for US Currency only. if (currency == Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD")){ period_end_bv = book_values.getDouble("bv", book_values.getNumRows()); // Check to see if this is not a maturity if (period_end_bv != 0.0){ if (actual_days_in_period < 30){ // Add one or two days of interest to bring February up to 30 days. period_end_bv = period_end_bv + (one_days_interest * (30 - actual_days_in_period)); book_values.setDouble("bv", book_values.getNumRows(), period_end_bv); } } } book_values.sum(); avg_bv = book_values.getDouble("bv", book_values.getNumRows())/actual_days_in_period; curr_asset_info.setDouble("avg_bv", x, avg_bv); final_bv = book_values.getDouble("bv", book_values.getNumRows() - 1); curr_asset_info.setDouble("bv", x, final_bv); if (month_end_process == 0){ // Solve for the book yield - Back solve for the rate given the book value. // If book value is zero, possible maturity set the rate to zero. // orig_rate = ins_data.getRateForSide(1); // OConsole.oprint ("\nOriginal Rate = "); OConsole.oprint(orig_rate); // OConsole.oprint ("\nFinal BV = "); OConsole.oprint(final_bv); if (final_bv != 0.0){ ins_data.solveRate(0, final_bv); book_yield = ins_data.getRateForSide(1); } else { book_yield = 0.0; } // OConsole.oprint ("\nBook Yield = "); OConsole.oprint(book_yield); curr_asset_info.setDouble("book_yield", x, book_yield); } book_values.clearRows(); } }

### `solveRateForDeal`

```java
public int solveRateForDeal(int side, double target_pv) throws OException
```

Calculates the rate for the specified side on the given instrument pointer based on the specified target PV. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- side - The side on which to solve for the rate.
- target_pv - The target PV.

**Throws**
- OException

**AvsFunction:** INS_SolveRateForDeal

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.TRANF_FIELD; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Solve Rate of Instrument loaded in memory int numSides, tran_num, retval, ins_num; Instrument ins; Transaction tran = Util.NULL_TRAN; double intended_pv, rate; String sidetype; tran_num = 36610; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nTrade Date: " + tran.getField(TRANF_FIELD.TRANF_TRADE_DATE.toInt())); OConsole.oprint("\n\nOriginal Rate"); //Iterate through each side for (int x = 0; x < numSides; x++){ sidetype = tran.getField(TRANF_FIELD.TRANF_FX_FLT.toInt(), x); if (Str.iEqual(sidetype, "Float") == 1){ rate = ins.getRateForSide(x + 1); OConsole.oprint("\nSide: " + (x + 1)); OConsole.oprint("\nRate: " + rate); } } intended_pv = 4.0; retval = ins.solveRateForDeal(1, intended_pv); if (retval != 0){ OConsole.oprint("\n\nSuccessfully Solved the Rate"); OConsole.oprint("\nNew Current Rate"); //Iterate through each side for (int x = 0; x < numSides; x++){ sidetype = tran.getField(TRANF_FIELD.TRANF_FX_FLT.toInt(), x); if (Str.iEqual(sidetype, "Float") == 1){ rate = ins.getRateForSide(x + 1); OConsole.oprint("\nSide: " + (x + 1)); OConsole.oprint("\nRate: " + rate); } } } else { OConsole.oprint("\nUnsuccessful attempt to set the Yield Basis"); } //Cleanup tran.destroy(); } }

### `loadResetRollConv`

```java
public int loadResetRollConv() throws OException
```

Typically used after setProjIndex for loading the new projection index rest roll convention and recalculating. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_LoadResetRollConv

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tod_str, where_str, err_str, index_name, title, filename; Table template_ins, id_list = Util.NULL_TABLE, argt, vol_table; Instrument ins_data = Util.NULL_INS_DATA; int ins_num, index; argt = context.getArgumentsTable(); tod_str = OCalendar.formatDateInt(OCalendar.today(), DATE_FORMAT.DATE_FORMAT_DMY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US); where_str = "tran_status = 15 and tran_type = 0 and toolset = " + TOOLSET_ENUM.COM_OPT_TOOLSET + " and reference = 'Volatility Dump' and book = 'Volatility Dump'"; template_ins = Table.tableNew(); template_ins.addCol("ins_num", COL_TYPE_ENUM.COL_INT); try { DBaseTable.loadFromDbWithWhere(template_ins, "ab_tran", id_list, where_str); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); template_ins.destroy(); Util.exitFail(); } if (template_ins.getNumRows() <= 0){ err_str = "Error: Unable to Find Template for Volatility Dump\n"; OConsole.oprint(err_str); template_ins.destroy(); Util.exitFail(); } ins_num = template_ins.getInt("ins_num", 1); try { ins_data = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); template_ins.destroy(); Util.exitFail(); } if (Instrument.isNull(ins_data) == 1){ err_str = "Error: Unable to Load Instrument Number " + ins_num + "\n"; OConsole.oprint(err_str); template_ins.destroy(); Util.exitFail(); } for (int x = 1; x <= argt.getNumRows(); x++){ index = argt.getInt("index", x); index_name = Table.formatRefInt(index, SHM_USR_TABLES_ENUM.INDEX_TABLE); // I have gotten a copy of the instrument from the // database. Regenerate the instrument and call // the pricing function. ins_data.setProjIndex(1, index); ins_data.loadResetRollConv(); ins_data.regen(); ins_data.prepareForPricing(); vol_table = ins_data.loadVolFromOption(1); title = "Projected Volatility for Index " + index_name; filename = index_name + "." + tod_str + ".vol.mkt"; vol_table.setTableTitle(title); vol_table.colHide("option_seq_num"); vol_table.setColTitle("proj_vol", "Proj.\nVol"); vol_table.setColTitle("start_date", " \nDate"); vol_table.setColFormatAsDate("start_date", DATE_FORMAT.DATE_FORMAT_DMY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US); vol_table.showTitleBreaks(); vol_table.setRowHeaderWidth(1); Report.reportStart(filename, title); Report.printTableToReport(vol_table, REPORT_ADD_ENUM.FIRST_PAGE); Report.reportEnd(); vol_table.destroy(); } ins_data.destroy(); template_ins.destroy(); } }

### `loadVolFromOption`

```java
public Table loadVolFromOption(int side) throws OException
```

Gets Projection Volatility by specific side for options. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- side - The side number. Note that side 1 refers to the side where param_seq_num=0 and side 2 refers to the side where param_seq_num=1 etc.

**Throws**
- OException

**AvsFunction:** INS_LoadVolFromOption

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, ins_num = 0; Table tblVolatility; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 36747; // PO-CALL-* Deal try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); tblVolatility = ins.loadVolFromOption(1); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nProjection Volatility\n"); tblVolatility.printTable(); OConsole.oprint("\n\n"); tran.destroy(); } }

### `revalidateSharedIns`

```java
public int revalidateSharedIns() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_RevalidateSharedIns

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, ins_num, retval; Transaction tran = Util.NULL_TRAN; Instrument ins = Util.NULL_INS_DATA; tran_num = 40688; // Shared Ins try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); tran.destroy(); Util.exitFail(); } retval = ins.revalidateSharedIns(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessfully Revalidated the Shared Instrument"); } else { OConsole.oprint("\nUnsuccessful in attempt to revalidate the Shared Instrument"); } tran.destroy(); ins.destroy(); } }

### `revalidateSharedIns`

```java
public int revalidateSharedIns(int add_gridpoint) throws OException
```

Creates a duplicate of the holding instrument with the same instrument number. Security privilege 520 (Re-Authorize Shared Instrument) is required to run this function. This function will not work (it will always fail) when called from an Operation Services Pre-Processing script. retrieveCopy shouldn't be used with revalidateSharedIns when updating a holding instrument. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- add_gridpoint -

**Throws**
- OException

**AvsFunction:** INS_RevalidateSharedIns

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, ins_num, retval; Transaction tran = Util.NULL_TRAN; Instrument ins = Util.NULL_INS_DATA; tran_num = 40688; // Shared Ins try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); tran.destroy(); Util.exitFail(); } retval = ins.revalidateSharedIns(0); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessfully Revalidated the Shared Instrument"); } else { OConsole.oprint("\nUnsuccessful in attempt to revalidate the Shared Instrument"); } tran.destroy(); ins.destroy(); } }

### `getNumDaysAccrued`

```java
public Table getNumDaysAccrued(int date) throws OException
```

Returns a table that contains accrued interest or payment information for the given instrument pointer and date. In versions V53+, this function can handle multi-sided deals. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- date - A Julian date.

**Throws**
- OException

**AvsFunction:** INS_GetNumDaysAccrued

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Unique Instrument information int tran_num, bunit, lentity, portfolio, matDate = 0, loc_id, numTiers, tran_type, ins_num, numSides; double notnlAmt; Table tblLocations, tblDaysAcc; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 41806; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); tran_type = tran.getTranType(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nTran Type: " + Ref.getName(SHM_USR_TABLES_ENUM.INS_CLASS_TABLE, tran_type)); if (tran_type == INS_CLASS_ENUM.INS_UNIQUE.toInt()){ //UNIQUE TRAN TYPE ONLY bunit = ins.getInternalBunit(); lentity = ins.getInternalLentity(); portfolio = ins.getInternalPortfolio(); OConsole.oprint("\nInternal Business Unit: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, bunit)); OConsole.oprint("\nInternal Legal Entity: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE,lentity)); OConsole.oprint("\nInternal Portfolio: " + Ref.getName(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE,portfolio)); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()){ OConsole.oprint("\nCommodity Toolset\nLocations Table:"); tblLocations = ins.getLocations(); loc_id = tblLocations.getInt("loc_num", 1); numTiers = ins.getNumTiersForLocation(loc_id); OConsole.oprint("\nLocation " + loc_id + " has " + numTiers + " tier(s)"); tblLocations.destroy(); } for (int x = 1; x < numSides; x++){ OConsole.oprint("\n\nSide " + x + ":"); matDate = ins.getMatDate(x); OConsole.oprint("\n>Maturity Date: " + OCalendar.formatJd(matDate)); notnlAmt = ins.getNotnlForSide(x); OConsole.oprint("\n>Notnl Amount: "+notnlAmt); } OConsole.oprint("\n\nAccrued Interest and Payment Information up to Maturity Date"); OConsole.oprint("\n-----------------------------------\n"); tblDaysAcc = ins.getNumDaysAccrued(matDate); tblDaysAcc.printTable(); tblDaysAcc.destroy(); OConsole.oprint("\n-----------------------------------\n"); } //Cleanup tran.destroy(); } }

### `computeResetCompoundedAmount`

```java
public int computeResetCompoundedAmount() throws OException
```

Populates the compounded_amt field in the reset structure. Must call prepareForPricing first to populate rates. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_ComputeResetCompoundedAmount

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; Table reset; int ins_num = 22044; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } ins.prepareForPricing(); ins.computeResetCompoundedAmount(); reset = ins.resetToTable(); reset.viewTable(); reset.destroy(); ins.destroy(); } }

### `calcOtcPaperYieldToRate`

```java
public double calcOtcPaperYieldToRate(double yield) throws OException
```

Calculates OTC Paper rate from yield (equivalent discount rate), day count factor, and yield basis. Mimics the operation of the OTC paper toolset fields for 'Fix Rate' and 'Equiv. Disc Rate'. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- yield - The yield.

**Throws**
- OException

**AvsFunction:** INS_CalcOtcPaperYieldToRate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins; double rate, yield; int ins_num = 21407; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } // calculate the rate based on a yield of 7% rate = ins.calcOtcPaperYieldToRate(.07); // calculate the equivalent disc rate for the rate on the trade yield = ins.calcOtcPaperRateToYield(); OConsole.oprint(rate); OConsole.oprint("\n"); OConsole.oprint(yield); } }

### `calcOtcPaperRateToYield`

```java
public double calcOtcPaperRateToYield() throws OException
```

Calculates OTC paper yield (equivalent discount rate) from rate, day count factor, and yield basis. Mimics the operation of the OTC paper toolset fields for 'Fix Rate' and 'Equiv. Disc Rate'. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_CalcOtcPaperRateToYield

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins; double rate, yield; int ins_num = 21407; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } // calculate the rate based on a yield of 7% rate = ins.calcOtcPaperYieldToRate(.07); // calculate the equivalent disc rate for the rate on the trade yield = ins.calcOtcPaperRateToYield(); OConsole.oprint(rate); OConsole.oprint("\n"); OConsole.oprint(yield); } }

### `computeResults`

```java
public Table computeResults( Table result_list) throws OException
```

Computes results for the given instrument pointer based on the given result list. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- result_list - A result list table created with createResultListForSim and populated using addResultForSim .

**Returns:** A table cotaining the simulation results.

**Throws**
- OException - An OException is thrown on error.

**AvsFunction:** INS_ComputeResults

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table resultList, sim_results; Instrument ins_data; int ins_num = 3128; ins_data = Instrument.retrieve(ins_num); // create a table with required results types resultList = Sim.createResultListForSim(); SimResult.addResultForSim(resultList, SimResultType.create("CFLOW_FUTURE_BY_DEAL_RESULT")); SimResult.addResultForSim(resultList, SimResultType.create("CFLOW_PROJECTED_BY_DEAL_RESULT")); // run the simulation and get project cash and known cash results and copy the results to results_table sim_results = ins_data.computeResults(resultList); sim_results.viewTable(); sim_results.dispose(); resultList.dispose(); return; } }

### `computeResultsByParam`

```java
public Table computeResultsByParam( Table sim_def) throws OException
```

Computes results for the given instrument pointer based on the parameters of the given simulation definition. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sim_def - A simulation definition table created with createSimDefTable .

**Throws**
- OException

**AvsFunction:** INS_ComputeResultsByParam

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reval_param, sim_def_table, sim_result, tran_results; Instrument ins_data = Util.NULL_INS_DATA; int ins_num = 3128; sim_def_table = Table.tableNew(); try { ins_data = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); sim_def_table.destroy(); Util.exitFail(); } // Perform a reval to get the accrued of the repos. reval_param = Table.tableNew(); Sim.createRevalTable(reval_param); reval_param.setTable("SimulationDef", 1, sim_def_table); sim_result = ins_data.computeResultsByParam(sim_def_table); tran_results = SimResult.getTranResults(sim_result); NotesDoc.setField("accrued_interest", tran_results.getDouble( tran_results.getNumCols(), 1)); //tran_results.viewTable(); sim_result.destroy(); sim_def_table.destroy(); } }

### `getNumTiersForLocation`

```java
public int getNumTiersForLocation(int loc_id) throws OException
```

Gets the number of tiers (i.e. rows in the ins_pricetable) for the given instrument pointer and location. For Commodity deals where pricing level is Deal, loc_num is n/a. For Commodity deals where pricing level is Location, the loc_num is the number for the physical or financial or side. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- loc_id - The location id.

**Throws**
- OException

**AvsFunction:** INS_GetNumTiersForLocation

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Unique Instrument information int tran_num, bunit, lentity, portfolio, matDate = 0, loc_id, numTiers, tran_type, ins_num, numSides; double notnlAmt; Table tblLocations, tblDaysAcc; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 41806; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); tran_type = tran.getTranType(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nTran Type: " + Ref.getName(SHM_USR_TABLES_ENUM.INS_CLASS_TABLE, tran_type)); if (tran_type == INS_CLASS_ENUM.INS_UNIQUE.toInt()){ //UNIQUE TRAN TYPE ONLY bunit = ins.getInternalBunit(); lentity = ins.getInternalLentity(); portfolio = ins.getInternalPortfolio(); OConsole.oprint("\nInternal Business Unit: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, bunit)); OConsole.oprint("\nInternal Legal Entity: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE,lentity)); OConsole.oprint("\nInternal Portfolio: " + Ref.getName(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE,portfolio)); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()){ OConsole.oprint("\nCommodity Toolset\nLocations Table:"); tblLocations = ins.getLocations(); loc_id = tblLocations.getInt("loc_num", 1); numTiers = ins.getNumTiersForLocation(loc_id); OConsole.oprint("\nLocation " + loc_id + " has " + numTiers + " tier(s)"); tblLocations.destroy(); } for (int x = 1; x < numSides; x++){ OConsole.oprint("\n\nSide " + x + ":"); matDate = ins.getMatDate(x); OConsole.oprint("\n>Maturity Date: " + OCalendar.formatJd(matDate)); notnlAmt = ins.getNotnlForSide(x); OConsole.oprint("\n>Notnl Amount: "+notnlAmt); } OConsole.oprint("\n\nAccrued Interest and Payment Information up to Maturity Date"); OConsole.oprint("\n-----------------------------------\n"); tblDaysAcc = ins.getNumDaysAccrued(matDate); tblDaysAcc.printTable(); tblDaysAcc.destroy(); OConsole.oprint("\n-----------------------------------\n"); } //Cleanup tran.destroy(); } }

### `getLocations`

```java
public Table getLocations() throws OException
```

Gets the locations for the given instrument pointer. For instruments in the Commodity toolset only. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_GetLocations

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Unique Instrument information int tran_num, bunit, lentity, portfolio, matDate = 0, loc_id, numTiers, tran_type, ins_num, numSides; double notnlAmt; Table tblLocations, tblDaysAcc; Transaction tran; Instrument ins; tran_num = 41806; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); tran_type = tran.getTranType(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nTran Type: " + Ref.getName(SHM_USR_TABLES_ENUM.INS_CLASS_TABLE, tran_type)); if (tran_type == INS_CLASS_ENUM.INS_UNIQUE.toInt()){ //UNIQUE TRAN TYPE ONLY bunit = ins.getInternalBunit(); lentity = ins.getInternalLentity(); portfolio = ins.getInternalPortfolio(); OConsole.oprint("\nInternal Business Unit: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, bunit)); OConsole.oprint("\nInternal Legal Entity: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE,lentity)); OConsole.oprint("\nInternal Portfolio: " + Ref.getName(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE,portfolio)); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()){ OConsole.oprint("\nCommodity Toolset\nLocations Table:"); tblLocations = ins.getLocations(); loc_id = tblLocations.getInt("loc_num", 1); numTiers = ins.getNumTiersForLocation(loc_id); OConsole.oprint("\nLocation " + loc_id + " has " + numTiers + " tier(s)"); tblLocations.destroy(); } for (int x = 1; x < numSides; x++){ OConsole.oprint("\n\nSide " + x + ":"); matDate = ins.getMatDate(x); OConsole.oprint("\n>Maturity Date: " + OCalendar.formatJd(matDate)); notnlAmt = ins.getNotnlForSide(x); OConsole.oprint("\n>Notnl Amount: "+notnlAmt); } OConsole.oprint("\n\nAccrued Interest and Payment Information up to Maturity Date"); OConsole.oprint("\n-----------------------------------\n"); tblDaysAcc = ins.getNumDaysAccrued(matDate); tblDaysAcc.printTable(); tblDaysAcc.destroy(); OConsole.oprint("\n-----------------------------------\n"); } //Cleanup tran.destroy(); } }

### `isolateLocationTier`

```java
public void isolateLocationTier(int loc_num, int tier_num) throws OException
```

Isolates the specified tier and location on the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- loc_num - Location number.
- tier_num - Tier number.

**Throws**
- OException

**AvsFunction:** INS_IsolateLocationTier

### `updateBondFutAddUnderlying`

```java
public int updateBondFutAddUnderlying( Table underlyings) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- underlyings -

**Throws**
- OException

**AvsFunction:** INS_UpdateBondFutAddUnderlying

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Util.NULL_TRAN; Instrument ins; Table table; int tran_num = 28539, ret; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } if (Transaction.isNull(tran) == 1){ ins = tran.getInsFromTran(); table = Table.tableNew("Bond Table"); table.addCols("I(tran_num) F(conversion_factor)"); table.addRowsWithValues("28384, 2.0, 24796, 1.1, 0, 1.0, 28477, 1.0"); if (ret = ins.updateBondFutAddUnderlying(table) == 1){ OConsole.oprint("\nAdded Underlying for BondFut!\n"); } else { OConsole.oprint("\nError INS_UpdateBondFutAddUnderlying Failed with code: " + ret); } if (ret = ins.updateBondFutWithCheapestToDeliver( BONDFUT_CTD_CALC_METHOD.BONDFUT_CTD_AS_SPECIFIED.toInt(), 24796, 1.1) == 1){ OConsole.oprint("\nUpdated CTD for BondFut!\n"); } else { OConsole.oprint("\nError:INS_UpdateBondFutWithCheapestToDeliver Failed with code: "+ret); } OConsole.oprint("\nAuthorizing Instument..."); tran.authorizeSharedIns(); table.destroy(); } } }

### `updateBondFutAddUnderlying`

```java
public int updateBondFutAddUnderlying( Table underlyings, int replace) throws OException
```

This function will allow a basket of Bonds to be assigned to a BondFut Instrument. This is similar to the query button on the BondFut Input Screen. This function will set the underlying Bonds provided a table of Bond Holding Instrument transaction numbers and associated conversion factors. The BondFut will be updated in memory, but not in the database. This function does not set the Cheapest to Deliver (CTD). updateBondFutWithCheapestToDeliver must be called after this function. It also does not Authorize the Holding Instrument after is it modified. authorizeSharedIns must be called after this function. Any transaction numbers that do not link to a Bond Holding Instrument will be ignored. Prerequisites: A Table must be created with the two columns "tran_num" and "conversion_factor". Security: Modify BondFut Deliverables - Security Privilege 47000 is required to run the function GUI: The Query button on the BondFut input window which sets the underlying bonds that are returned from the query. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- underlyings - Table , A table consisting of the bond tran numbers to be set as underlyings and their conversion factors. The table must have atleast two columns named "tran_num" and "conversion_factor".
- replace - int , Optional flag that will allow the underlying bonds to be overridden. 1 for replace 0 for do not replace. The default behavior is do not replace (0). This means the Bonds in the underlyings table will be added to the BondFut and will not replace the existing ones.

**Throws**
- OException

**AvsFunction:** INS_UpdateBondFutAddUnderlying

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Util.NULL_TRAN; Instrument ins; Table table; int tran_num = 28539, ret; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } if (Transaction.isNull(tran) == 1){ ins = tran.getInsFromTran(); table = Table.tableNew("Bond Table"); table.addCols("I(tran_num) F(conversion_factor)"); table.addRowsWithValues("28384, 2.0, 24796, 1.1, 0, 1.0, 28477, 1.0"); if (ret = ins.updateBondFutAddUnderlying(table, 0) == 1){ OConsole.oprint("\nAdded Underlying for BondFut!\n"); } else { OConsole.oprint("\nError INS_UpdateBondFutAddUnderlying Failed with code: " + ret); } if (ret = ins.updateBondFutWithCheapestToDeliver( BONDFUT_CTD_CALC_METHOD.BONDFUT_CTD_AS_SPECIFIED.toInt(), 24796, 1.1) == 1){ OConsole.oprint("\nUpdated CTD for BondFut!\n"); } else { OConsole.oprint("\nError:INS_UpdateBondFutWithCheapestToDeliver Failed with code: "+ret); } OConsole.oprint("\nAuthorizing Instument..."); tran.authorizeSharedIns(); table.destroy(); } } }

### `tableToTranScheduleDetail`

```java
public int tableToTranScheduleDetail( Table external_scheduling_table) throws OException
```

This function takes the external_scheduling_table (same format as defined in the scheduleTransaction and importSchedule ) and replaces the existing tran_schedule_details in the deal with the one passed. It can only be used in a pre-processing script and is limited to the Power toolset. Care must be taken to insure that no other modifications to the deal is done after this function inside the script as any changes afterwards might override your schedule table. Context: Can only be run inside a pre-processing script MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- external_scheduling_table - Table , the new scheduling table (format similar to importSchedule )

**Throws**
- OException

**AvsFunction:** INS_TableToTranScheduleDetail

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int i, new_row, num_trans, tran_num; int detail_row, header_row; Table table, external_schedule, header_table, detail_table; Transaction tran = Util.NULL_TRAN; Instrument ins; num_trans = OpService.retrieveNumTrans(); for (i = 1; i <= num_trans; i++){ try { tran = OpService.retrieveOriginalTran(i); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + i); Util.exitFail(); } ins = tran.getInsFromTran(); tran_num = tran.getTranNum(); header_table = ins.tranScheduleDetailToTable(); external_schedule = Table.tableNew(); for (header_row = 1; header_row <= header_table.getNumRows(); header_row++){ detail_table = header_table.getTable(28, // tsd_table header_row); for (detail_row = 1; detail_row <= detail_table.getNumRows(); detail_row++){ new_row = external_schedule.addRow(); external_schedule.setInt(1, // tran_num new_row, header_table.getInt(2, // tran_num header_row)); external_schedule.setDateTime(2, // gmt_start_period new_row, detail_table.getDateTime(2, // gmt_start_period detail_row)); external_schedule.setDateTime(3, // gmt_stop_period new_row, detail_table.getDateTime(3, // gmt_stop_period detail_row)); external_schedule.setDouble(4, // schedule_rate new_row, 25 * detail_table.getDouble(9, // schedule_rate detail_row)); external_schedule.setDouble(5, // price new_row, 20 * detail_table.getDouble(8, // price detail_row)); external_schedule.setString(6, // oasis_id new_row, header_table.getString(12, // oasis_id header_row)); external_schedule.setInt(7, // por_location new_row, header_table.getInt(10, // por_location header_row)); external_schedule.setInt(8, // pod_location new_row, header_table.getInt(11, // pod_location header_row)); external_schedule.setDateTime(9, // loc_start_period new_row, detail_table.getDateTime(4, // loc_start_period detail_row)); external_schedule.setDateTime(10, // loc_stop_period new_row, detail_table.getDateTime(5, // loc_stop_period detail_row)); external_schedule.setInt(11, // delivery_id new_row, header_table.getInt(17, // delivery_id header_row)); external_schedule.setString(12, // extern_delivery new_row, header_table.getString(29, // extern_delivery header_row)); external_schedule.setInt(13, // system_indicator new_row, header_table.getInt(30, // system_indicator header_row)); external_schedule.setString(14, // ownership_path new_row, header_table.getString(18, // ownership_path header_row)); external_schedule.setString(15, // delivery_path new_row, header_table.getString(31, // delivery_path header_row)); external_schedule.setInt(16, // schedule_status new_row, header_table.getInt(5, // schedule_status header_row)); external_schedule.setInt(17, // price_band new_row, header_table.getInt(19, // price_band header_row)); external_schedule.setInt(18, // transmission_path new_row, 0); external_schedule.setInt(19, // src_control_area new_row, header_table.getInt(20, // src_control_area header_row)); external_schedule.setInt(20, // src_location new_row, header_table.getInt(21, // src_location header_row)); external_schedule.setInt(21, // sink_control_area new_row, header_table.getInt(22, // sink_control_area header_row)); external_schedule.setInt(22, // sink_location new_row, header_table.getInt(23, // sink_location header_row)); external_schedule.setDouble(23, // losses new_row, detail_table.getDouble(6, // losses detail_row)); external_schedule.setInt(24, // action_flag new_row, 0); } } ins.tableToTranScheduleDetail(external_schedule); } } }

### `getHourlyVolumePricingDetails`

```java
public Table getHourlyVolumePricingDetails() throws OException
```

Get the hourly volume pricing details for the instrument. The volumes come from the instrument. The prices come from the index and are adjusted for index shaping. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INS_GetHourlyVolumePricingDetails

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve Instrument information Table tblPricingDetails; int tran_num, ins_num; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 41312; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); tblPricingDetails = ins.getHourlyVolumePricingDetails(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); tblPricingDetails.viewTable(); //Cleanup tran.destroy(); tblPricingDetails.destroy(); } }

### `convertPriceToYield`

```java
public double convertPriceToYield(double trade_px) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_px -

**Throws**
- OException

**AvsFunction:** INS_ConvertPriceToYield

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; double price1, yield; int settle_date, ins_num = 22536; price1 = .98; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } yield = ins.convertPriceToYield(price1); OConsole.oprint("Converting the price " + price1 + " to yield " + yield + ".\n"); } }

### `convertPriceToYield`

```java
public double convertPriceToYield(double trade_px, int settle_date) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_px -
- settle_date -

**Throws**
- OException

**AvsFunction:** INS_ConvertPriceToYield

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; double price1, yield; int settle_date, ins_num = 22536; settle_date = 38612; price1 = .98; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } yield = ins.convertPriceToYield(price1, settle_date); OConsole.oprint("Converting the price " + price1 + " to yield " + yield + ".\n"); } }

### `convertPriceToYield`

```java
public double convertPriceToYield(double trade_px, int settle_date, int is_decimal) throws OException
```

This function is used to convert a price to a yield. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_px - the trade price.
- settle_date - Optional: (1) Pass in a Settle Date (2) Not specifying an argument ( or passing in 0 ) uses the Spot Date
- is_decimal - Optional: (1) Passing in 0 interprets Trade Price as a value such as 98.23 (2) Not specifying an argument ( or passing in 1 ) interprets Trade Price as a value such as 0.9823

**Throws**
- OException

**AvsFunction:** INS_ConvertPriceToYield

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; double price1, yield; int settle_date, ins_num = 22536; settle_date = 38612; price1 = .98; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } yield = ins.convertPriceToYield(price1, settle_date, 1); OConsole.oprint("Converting the price " + price1 + " to yield " + yield + ".\n"); } }

### `convertYieldToPrice`

```java
public double convertYieldToPrice(double trade_yld) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_yld -

**Throws**
- OException

**AvsFunction:** INS_ConvertYieldToPrice

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; double price, yield1; int settle_date, ins_num = 22536; settle_date = 38612; yield1 = 5.851236; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } price = ins.convertYieldToPrice(yield1); OConsole.oprint("Converting the yield1 " + yield1 + " to price " + price + ".\n"); } }

### `convertYieldToPrice`

```java
public double convertYieldToPrice(double trade_yld, int settle_date) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_yld -
- settle_date -

**Throws**
- OException

**AvsFunction:** INS_ConvertYieldToPrice

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; double price, yield1; int settle_date, ins_num = 22536; settle_date = 38612; yield1 = 5.851236; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } price = ins.convertYieldToPrice(yield1, settle_date); OConsole.oprint("Converting the yield1 " + yield1 + " to price " + price + ".\n"); } }

### `convertYieldToPrice`

```java
public double convertYieldToPrice(double trade_yld, int settle_date, int is_decimal) throws OException
```

This function is used to convert a yield to a price. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_yld - the trade yield.
- settle_date - Optional: (1) Pass in a Settle Date (2) Not specifying an argument ( or passing in 0 ) uses the Spot Date
- is_decimal - Optional: (1) Passing in 0 interprets Trade Yield as a value such as 5.2982 (2) Not specifying an argument ( or passing in 1 ) interprets Trade Yield as a value such as 0.052982

**Throws**
- OException

**AvsFunction:** INS_ConvertYieldToPrice

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; double price, yield1; int settle_date, ins_num = 22536; settle_date = 38612; yield1 = 5.851236; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } price = ins.convertYieldToPrice(yield1, settle_date, 0); OConsole.oprint("Converting the yield1 " + yield1 + " to price " + price + ".\n"); } }

### `priceToYield`

```java
public double priceToYield(double trade_px) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_px -

**Throws**
- OException

**AvsFunction:** INS_PriceToYield

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dRetVal; Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.priceToYield(97.09); } }

### `priceToYield`

```java
public double priceToYield(double trade_px, int settle_date) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_px -
- settle_date -

**Throws**
- OException

**AvsFunction:** INS_PriceToYield

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dRetVal; Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.priceToYield(97.09, 0); } }

### `priceToYield`

```java
public double priceToYield(double trade_px, int settle_date, int is_decimal) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_px -
- settle_date -
- is_decimal -

**Throws**
- OException

**AvsFunction:** INS_PriceToYield

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dRetVal; Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.priceToYield(97.09, 0, 0); } }

### `priceToYield`

```java
public double priceToYield(double trade_px, int settle_date, int is_decimal, int ycb) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_px -
- settle_date -
- is_decimal -
- ycb -

**Throws**
- OException

**AvsFunction:** INS_PriceToYield

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dRetVal; Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.priceToYield(97.09, 0, 0, YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED.toInt()); } }

### `priceToYield`

```java
public double priceToYield(double trade_px, int settle_date, int is_decimal, int ycb, int ycm) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_px -
- settle_date -
- is_decimal -
- ycb -
- ycm -

**Throws**
- OException

**AvsFunction:** INS_PriceToYield

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dRetVal; Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.priceToYield(97.09, 0, 0, YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED.toInt(), YIELD_CALC_METHOD.YCM_STANDARD.toInt()); } }

### `priceToYield`

```java
public double priceToYield(double trade_px, int settle_date, int is_decimal, int ycb, int ycm, int ycf) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_px -
- settle_date -
- is_decimal -
- ycb -
- ycm -
- ycf -

**Throws**
- OException

**AvsFunction:** INS_PriceToYield

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dRetVal; Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.priceToYield(97.09, 0, 0, YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED.toInt(), YIELD_CALC_METHOD.YCM_STANDARD.toInt(), YIELD_COMP_FREQ.YCF_NONE.toInt()); } }

### `priceToYield`

```java
public double priceToYield(double trade_px, int settle_date, int is_decimal, int ycb, int ycm, int ycf, int fcym) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_px -
- settle_date -
- is_decimal -
- ycb -
- ycm -
- ycf -
- fcym -

**Throws**
- OException

**AvsFunction:** INS_PriceToYield

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dRetVal; Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.priceToYield(97.09, 0, 0, YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED.toInt(), YIELD_CALC_METHOD.YCM_STANDARD.toInt(), YIELD_COMP_FREQ.YCF_NONE.toInt(), FC_SIMPLE_YIELD_ENUM.FC_SIMPLE_YIELD_SIMPLE.toInt()); } }

### `priceToYield`

```java
public double priceToYield(double trade_px, int settle_date, int is_decimal, int ycb, int ycm, int ycf, int fcym, int cd) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_px -
- settle_date -
- is_decimal -
- ycb -
- ycm -
- ycf -
- fcym -
- cd -

**Throws**
- OException

**AvsFunction:** INS_PriceToYield

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dRetVal; Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.priceToYield(97.09, 0, 0, YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED.toInt(), YIELD_CALC_METHOD.YCM_STANDARD.toInt(), YIELD_COMP_FREQ.YCF_NONE.toInt(), FC_SIMPLE_YIELD_ENUM.FC_SIMPLE_YIELD_SIMPLE.toInt(), SHARED_PRICE_TYPE_ENUM.SHARED_PRICE_TYPE_ALL_IN.toInt()); } }

### `priceToYield`

```java
public double priceToYield(double trade_px, int settle_date, int is_decimal, int ycb, int ycm, int ycf, int fcym, int cd, int yld2) throws OException
```

Calculate Price from Yield given the rest of the arguments as input parameters for the calculation. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_px - trade price
- settle_date - Default (0) (1) Pass in a Settle Date (2) Not specifying an argument ( or passing in 0 ) uses the Spot Date
- is_decimal - Default (1) (1) Passing in 0 interprets Trade Price as a value such as 98.23 (2) Not specifying an argument ( or passing in 1 ) interprets Trade Price as a value such as 0.9823
- ycb - Yield Calc Basis, Default (YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED) YIELD_BASIS_ENUM.YB_ACT_ACT_ISDA YIELD_BASIS_ENUM.YB_ACT_360 YIELD_BASIS_ENUM.YB_ACT_365_FIXED YIELD_BASIS_ENUM.YB_30_360 YIELD_BASIS_ENUM.YB_30_360_FIXED YIELD_BASIS_ENUM.YB_30_360_EURO YIELD_BASIS_ENUM.YB_DISC_360 YIELD_BASIS_ENUM.YB_NONE YIELD_BASIS_ENUM.YB_DISC_365 YIELD_BASIS_ENUM.YB_30_360_EURO_PLUS YIELD_BASIS_ENUM.YB_ACT_360_UNADJUSTED YIELD_BASIS_ENUM.YB_ACT_365_UNADJUSTED YIELD_BASIS_ENUM.YB_DISC_360_EURO YIELD_BASIS_ENUM.YB_DISC_365_EURO YIELD_BASIS_ENUM.YB_366_UST YIELD_BASIS_ENUM.YB_AZR_ACT_365 YIELD_BASIS_ENUM.YB_CDN_UP YIELD_BASIS_ENUM.YB_AZR_30_360 YIELD_BASIS_ENUM.YB_ACT_ACT_BOND YIELD_BASIS_ENUM.YB_AZR_ACT_ACT_ISDA YIELD_BASIS_ENUM.YB_ACT_ACT_MONETARY YIELD_BASIS_ENUM.YB_AZR_ACT_ACT_MONETARY YIELD_BASIS_ENUM.YB_ACT_ACT_ISDA_UNADJUSTED YIELD_BASIS_ENUM.YB_ACT_ACT_MONETARY_UNADJUSTED YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED YIELD_BASIS_ENUM.YB_AZR_MON_YR YIELD_BASIS_ENUM.YB_ACT_ACT_BOND_UNADJUSTED YIELD_BASIS_ENUM.YB_FEE_CDAY YIELD_BASIS_ENUM.YB_FEE_GBD YIELD_BASIS_ENUM.YB_FEE_WEEK
- ycm - Yield Calc Method, Default (YIELD_CALC_METHOD.YCM_STANDARD) YIELD_CALC_METHOD.YCM_STANDARD YIELD_CALC_METHOD.YCM_JPY_SIMPLE YIELD_CALC_METHOD.YCM_TRUE YIELD_CALC_METHOD.YCM_BTPS_TRUE YIELD_CALC_METHOD.YCM_FINAL_TRUE
- ycf - Yield Comp Frequency, Default (YIELD_COMP_FREQ.YCF_NONE) YIELD_COMP_FREQ.YCF_NONE YIELD_COMP_FREQ.YCF_ANNUAL YIELD_COMP_FREQ.YCF_SEMI_ANNUAL YIELD_COMP_FREQ.YCF_QUARTERLY YIELD_COMP_FREQ.YCF_MONTHLY YIELD_COMP_FREQ.NUM_YCF
- fcym - Final Coupon Yield Method, Default (FC_SIMPLE_YIELD_ENUM.FC_SIMPLE_YIELD_SIMPLE) FC_SIMPLE_YIELD_ENUM.FC_SIMPLE_YIELD_NORMAL FC_SIMPLE_YIELD_ENUM.FC_SIMPLE_YIELD_SIMPLE FC_SIMPLE_YIELD_ENUM.FC_SIMPLE_YIELD_SIMPLE_MAT
- cd - Clean or Dirty Flag, Default (1) (0) Dirty (1) Clean
- yld2 - convert Yield to, Default (YIELD_TO_METHOD.YIELD_TO_MATURITY) YIELD_TO_METHOD.YIELD_TO_MATURITY YIELD_TO_METHOD.YIELD_TO_NEXT YIELD_TO_METHOD.YIELD_TO_CALL YIELD_TO_METHOD.YIELD_TO_WORST

**Throws**
- OException

**AvsFunction:** INS_PriceToYield

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dRetVal; Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.priceToYield(97.09, 0, 0, YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED.toInt(), YIELD_CALC_METHOD.YCM_STANDARD.toInt(), YIELD_COMP_FREQ.YCF_NONE.toInt(), FC_SIMPLE_YIELD_ENUM.FC_SIMPLE_YIELD_SIMPLE.toInt(), SHARED_PRICE_TYPE_ENUM.SHARED_PRICE_TYPE_ALL_IN.toInt(), YIELD_TO_METHOD.YIELD_TO_CALL.toInt()); } }

### `yieldToPrice`

```java
public double yieldToPrice(double trade_yld) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_yld -

**Throws**
- OException

**AvsFunction:** INS_YieldToPrice

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; double dRetVal; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.yieldToPrice(182.687857); } }

### `yieldToPrice`

```java
public double yieldToPrice(double trade_yld, int settle_date) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_yld -
- settle_date -

**Throws**
- OException

**AvsFunction:** INS_YieldToPrice

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; double dRetVal; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.yieldToPrice(182.687857, 0); } }

### `yieldToPrice`

```java
public double yieldToPrice(double trade_yld, int settle_date, int is_decimal) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_yld -
- settle_date -
- is_decimal -

**Throws**
- OException

**AvsFunction:** INS_YieldToPrice

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; double dRetVal; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.yieldToPrice(182.687857, 0, 0); } }

### `yieldToPrice`

```java
public double yieldToPrice(double trade_yld, int settle_date, int is_decimal, int ycb) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_yld -
- settle_date -
- is_decimal -
- ycb -

**Throws**
- OException

**AvsFunction:** INS_YieldToPrice

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; double dRetVal; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.yieldToPrice(182.687857, 0, 0, YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED.toInt()); } }

### `yieldToPrice`

```java
public double yieldToPrice(double trade_yld, int settle_date, int is_decimal, int ycb, int ycm) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_yld -
- settle_date -
- is_decimal -
- ycb -
- ycm -

**Throws**
- OException

**AvsFunction:** INS_YieldToPrice

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; double dRetVal; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.yieldToPrice(182.687857, 0, 0, YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED.toInt(), YIELD_CALC_METHOD.YCM_STANDARD.toInt()); } }

### `yieldToPrice`

```java
public double yieldToPrice(double trade_yld, int settle_date, int is_decimal, int ycb, int ycm, int ycf) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_yld -
- settle_date -
- is_decimal -
- ycb -
- ycm -
- ycf -

**Throws**
- OException

**AvsFunction:** INS_YieldToPrice

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; double dRetVal; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.yieldToPrice(182.687857, 0, 0, YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED.toInt(), YIELD_CALC_METHOD.YCM_STANDARD.toInt(), YIELD_COMP_FREQ.YCF_NONE.toInt()); } }

### `yieldToPrice`

```java
public double yieldToPrice(double trade_yld, int settle_date, int is_decimal, int ycb, int ycm, int ycf, int fcym) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_yld -
- settle_date -
- is_decimal -
- ycb -
- ycm -
- ycf -
- fcym -

**Throws**
- OException

**AvsFunction:** INS_YieldToPrice

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; double dRetVal; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.yieldToPrice(182.687857, 0, 0, YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED.toInt(), YIELD_CALC_METHOD.YCM_STANDARD.toInt(), YIELD_COMP_FREQ.YCF_NONE.toInt(), FC_SIMPLE_YIELD_ENUM.FC_SIMPLE_YIELD_SIMPLE.toInt()); } }

### `yieldToPrice`

```java
public double yieldToPrice(double trade_yld, int settle_date, int is_decimal, int ycb, int ycm, int ycf, int fcym, int cd) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_yld -
- settle_date -
- is_decimal -
- ycb -
- ycm -
- ycf -
- fcym -
- cd -

**Throws**
- OException

**AvsFunction:** INS_YieldToPrice

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; double dRetVal; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.yieldToPrice(182.687857, 0, 0, YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED.toInt(), YIELD_CALC_METHOD.YCM_STANDARD.toInt(), YIELD_COMP_FREQ.YCF_NONE.toInt(), FC_SIMPLE_YIELD_ENUM.FC_SIMPLE_YIELD_SIMPLE.toInt(), SHARED_PRICE_TYPE_ENUM.SHARED_PRICE_TYPE_ALL_IN.toInt()); } }

### `yieldToPrice`

```java
public double yieldToPrice(double trade_yld, int settle_date, int is_decimal, int ycb, int ycm, int ycf, int fcym, int cd, int yld2) throws OException
```

Calculate Yield from PRICE given the rest of the arguments as input parameters for the calculation. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_yld - trade yield
- settle_date - Default (0) (1) Pass in a Settle Date (2) Not specifying an argument ( or passing in 0 ) uses the Spot Date
- is_decimal - Default (1) (1) Passing in 0 interprets Trade Price as a value such as 98.23 (2) Not specifying an argument ( or passing in 1 ) interprets Trade Price as a value such as 0.9823
- ycb - Yield Calc Basis, Default (YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED) YIELD_BASIS_ENUM.YB_ACT_ACT_ISDA YIELD_BASIS_ENUM.YB_ACT_360 YIELD_BASIS_ENUM.YB_ACT_365_FIXED YIELD_BASIS_ENUM.YB_30_360 YIELD_BASIS_ENUM.YB_30_360_FIXED YIELD_BASIS_ENUM.YB_30_360_EURO YIELD_BASIS_ENUM.YB_DISC_360 YIELD_BASIS_ENUM.YB_NONE YIELD_BASIS_ENUM.YB_DISC_365 YIELD_BASIS_ENUM.YB_30_360_EURO_PLUS YIELD_BASIS_ENUM.YB_ACT_360_UNADJUSTED YIELD_BASIS_ENUM.YB_ACT_365_UNADJUSTED YIELD_BASIS_ENUM.YB_DISC_360_EURO YIELD_BASIS_ENUM.YB_DISC_365_EURO YIELD_BASIS_ENUM.YB_366_UST YIELD_BASIS_ENUM.YB_AZR_ACT_365 YIELD_BASIS_ENUM.YB_CDN_UP YIELD_BASIS_ENUM.YB_AZR_30_360 YIELD_BASIS_ENUM.YB_ACT_ACT_BOND YIELD_BASIS_ENUM.YB_AZR_ACT_ACT_ISDA YIELD_BASIS_ENUM.YB_ACT_ACT_MONETARY YIELD_BASIS_ENUM.YB_AZR_ACT_ACT_MONETARY YIELD_BASIS_ENUM.YB_ACT_ACT_ISDA_UNADJUSTED YIELD_BASIS_ENUM.YB_ACT_ACT_MONETARY_UNADJUSTED YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED YIELD_BASIS_ENUM.YB_AZR_MON_YR YIELD_BASIS_ENUM.YB_ACT_ACT_BOND_UNADJUSTED YIELD_BASIS_ENUM.YB_FEE_CDAY YIELD_BASIS_ENUM.YB_FEE_GBD YIELD_BASIS_ENUM.YB_FEE_WEEK
- ycm - Yield Calc Method, Default (YIELD_CALC_METHOD.YCM_STANDARD) YIELD_CALC_METHOD.YCM_STANDARD YIELD_CALC_METHOD.YCM_JPY_SIMPLE YIELD_CALC_METHOD.YCM_TRUE YIELD_CALC_METHOD.YCM_BTPS_TRUE YIELD_CALC_METHOD.YCM_FINAL_TRUE
- ycf - Yield Comp Frequency, Default (YIELD_COMP_FREQ.YCF_NONE) YIELD_COMP_FREQ.YCF_NONE YIELD_COMP_FREQ.YCF_ANNUAL YIELD_COMP_FREQ.YCF_SEMI_ANNUAL YIELD_COMP_FREQ.YCF_QUARTERLY YIELD_COMP_FREQ.YCF_MONTHLY YIELD_COMP_FREQ.NUM_YCF
- fcym - Final Coupon Yield Method, Default (FC_SIMPLE_YIELD_ENUM.FC_SIMPLE_YIELD_SIMPLE) FC_SIMPLE_YIELD_ENUM.FC_SIMPLE_YIELD_NORMAL FC_SIMPLE_YIELD_ENUM.FC_SIMPLE_YIELD_SIMPLE FC_SIMPLE_YIELD_ENUM.FC_SIMPLE_YIELD_SIMPLE_MAT
- cd - Clean or Dirty Flag, Default (1) (0) Dirty (1) Clean
- yld2 - convert Yield to, Default (YIELD_TO_METHOD.YIELD_TO_MATURITY) YIELD_TO_METHOD.YIELD_TO_MATURITY YIELD_TO_METHOD.YIELD_TO_NEXT YIELD_TO_METHOD.YIELD_TO_CALL YIELD_TO_METHOD.YIELD_TO_WORST

**Throws**
- OException

**AvsFunction:** INS_YieldToPrice

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; double dRetVal; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.yieldToPrice(182.687857, 0, 0, YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED.toInt(), YIELD_CALC_METHOD.YCM_STANDARD.toInt(), YIELD_COMP_FREQ.YCF_NONE.toInt(), FC_SIMPLE_YIELD_ENUM.FC_SIMPLE_YIELD_SIMPLE.toInt(), SHARED_PRICE_TYPE_ENUM.SHARED_PRICE_TYPE_ALL_IN.toInt(), YIELD_TO_METHOD.YIELD_TO_CALL.toInt()); } }

### `solveFloatSpd`

```java
public int solveFloatSpd(double target_pv) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- target_pv -

**Throws**
- OException

**AvsFunction:** INS_SolveFloatSpd_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the start of Instrument loaded in memory int numSides, tran_num, retval, insnum; Transaction tran = Util.NULL_TRAN; Instrument ins; double intended_pv = 4.0, flt_spread; String sidetype; tran_num = 36610; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); insnum = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + insnum); OConsole.oprint("\nTrade Date: " + tran.getField(TRANF_FIELD.TRANF_TRADE_DATE.toInt())); OConsole.oprint("\n\nOriginal Float Spread"); //Iterate through each side for (int x = 0; x < numSides; x++){ sidetype = tran.getField(TRANF_FIELD.TRANF_FX_FLT.toInt(), x); if (Str.iEqual(sidetype, "Float") == 1){ flt_spread = ins.getFloatSpread(x + 1); OConsole.oprint("\nSide: " + (x + 1)); OConsole.oprint("\nFloat Spread: " + flt_spread); } } retval = ins.solveFloatSpd(intended_pv); if (retval != 0){ OConsole.oprint("\n\nSuccessfully Solved the Float Spread"); OConsole.oprint("\nNew Current Float Spread"); //Iterate through each side for (int x = 0; x < numSides; x++){ sidetype = tran.getField(TRANF_FIELD.TRANF_FX_FLT.toInt(), x); if (Str.iEqual(sidetype, "Float") == 1){ flt_spread = ins.getFloatSpread(x + 1); OConsole.oprint("\nSide: " + (x + 1)); OConsole.oprint("\nFloat Spread: " + flt_spread); } } } else { OConsole.oprint("\nUnsuccessful attempt to solve the Float Spread"); } //Cleanup tran.destroy(); } }

### `solveFloatSpd`

```java
public int solveFloatSpd(double target_pv, int side) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- target_pv -
- side -

**Throws**
- OException

**AvsFunction:** INS_SolveFloatSpd_DefaultArgs_Wrap

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the start of Instrument loaded in memory int numSides, tran_num, retval, insnum; Transaction tran = Util.NULL_TRAN; Instrument ins; double intended_pv = 4.0, flt_spread; String sidetype; tran_num = 36610; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); insnum = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + insnum); OConsole.oprint("\nTrade Date: " + tran.getField(TRANF_FIELD.TRANF_TRADE_DATE.toInt())); OConsole.oprint("\n\nOriginal Float Spread"); //Iterate through each side for (int x = 0; x < numSides; x++){ sidetype = tran.getField(TRANF_FIELD.TRANF_FX_FLT.toInt(), x); if (Str.iEqual(sidetype, "Float") == 1){ flt_spread = ins.getFloatSpread(x + 1); OConsole.oprint("\nSide: " + (x + 1)); OConsole.oprint("\nFloat Spread: " + flt_spread); } } retval = ins.solveFloatSpd(intended_pv, -1); if (retval != 0){ OConsole.oprint("\n\nSuccessfully Solved the Float Spread"); OConsole.oprint("\nNew Current Float Spread"); //Iterate through each side for (int x = 0; x < numSides; x++){ sidetype = tran.getField(TRANF_FIELD.TRANF_FX_FLT.toInt(), x); if (Str.iEqual(sidetype, "Float") == 1){ flt_spread = ins.getFloatSpread(x + 1); OConsole.oprint("\nSide: " + (x + 1)); OConsole.oprint("\nFloat Spread: " + flt_spread); } } } else { OConsole.oprint("\nUnsuccessful attempt to solve the Float Spread"); } //Cleanup tran.destroy(); } }

### `getCorpActionsInsGroup`

```java
public CorpActionsInsGroup getCorpActionsInsGroup() throws OException
```

Creates a New Corporate Actions Instrument Group on this Instrument. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** Success: The Pointer of the CorpActionsInsGroup on this Instrument. NULL if Does Not Exist.

**Throws**
- OException

**AvsFunction:** INS_CORPAG_GetCorpAgPtr

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // These Should be Retrieved from the Corporate Action int insNum = 0, childInsNum = 0, corporateActionId = 0; double childMultiplier = 0; Instrument ins = Util.NULL_INS_DATA; try { ins = Instrument.retrieve(insNum); CorpActionsInsGroup cag = ins.getCorpActionsInsGroup(); // NOTE: Normally you would not destroy the list, but instead empty it. // i.e. - // if ( cag == null ) // cag = ins.newCorpActionsInsGroup(); // cag.empty(); if (cag != null){ cag.destroy(); } // This will be destroyed with 'ins' cag = ins.newCorpActionsInsGroup(); cag.empty(); // This will validate and add the child to the Group // NOTE: validateUniqueness() and validateInsType() are actually called during addChild() and are shown here for completeness. cag.validateUniqueness(childInsNum); cag.validateInsType(childInsNum); cag.addChild(childInsNum, childMultiplier, corporateActionId); // This will be destroyed with 'cag' Instrument childIns = cag.getChildIns(childInsNum); childIns.prepareForPricing(); // More Dummy Data to show removal of child from the Group // NOTE: childInsNum should be Updated from the Corporate Action cag.removeChild(childInsNum); // Save the Changes to the Database cag.save(); } catch (OException e){ OConsole.oprint("SampleScript Failed:\n" + e.getMessage() + "\n"); } // Clean Up Memory if (Instrument.isNull(ins) == 0){ ins.destroy(); } } }

### `newCorpActionsInsGroup`

```java
public CorpActionsInsGroup newCorpActionsInsGroup() throws OException
```

Creates a New Corporate Actions Instrument Group on this Instrument. If one exists already, an exception will be thrown. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** Success: The Newly Created Pointer to the CorpActionsInsGroup on this Instrument Failure: NULL

**Throws**
- OException

**AvsFunction:** INS_CORPAG_New

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // These Should be Retrieved from the Corporate Action int insNum = 0, childInsNum = 0, corporateActionId = 0; double childMultiplier = 0; Instrument ins = Util.NULL_INS_DATA; try { ins = Instrument.retrieve(insNum); CorpActionsInsGroup cag = ins.getCorpActionsInsGroup(); // NOTE: Normally you would not destroy the list, but instead empty it. // i.e. - // if ( cag == null ) // cag = ins.newCorpActionsInsGroup(); // cag.empty(); if (cag != null){ cag.destroy(); } // This will be destroyed with 'ins' cag = ins.newCorpActionsInsGroup(); cag.empty(); // This will validate and add the child to the Group // NOTE: validateUniqueness() and validateInsType() are actually called during addChild() and are shown here for completeness. cag.validateUniqueness(childInsNum); cag.validateInsType(childInsNum); cag.addChild(childInsNum, childMultiplier, corporateActionId); // This will be destroyed with 'cag' Instrument childIns = cag.getChildIns(childInsNum); childIns.prepareForPricing(); // More Dummy Data to show removal of child from the Group // NOTE: childInsNum should be Updated from the Corporate Action cag.removeChild(childInsNum); // Save the Changes to the Database cag.save(); } catch (OException e){ OConsole.oprint("SampleScript Failed:\n" + e.getMessage() + "\n"); } // Clean Up Memory if (ins != null){ ins.destroy(); } } }

### `priceToTable`

```java
public Table priceToTable() throws OException
```

Loads price data for the given instrument from the ins_price table for each leg of the instrument. MINIMUM_SYSTEM_VERSION: V91R2

**Returns:** Returns a price table with data on all price records on all legs

**Throws**
- OException

**AvsFunction:** INS_PriceToTable

**Example:** package com.customer.ExposedMethodsTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ExposedMethodsTest implements IScript { public void execute(IContainerContext context) throws OException { Table price, priceIdx, idxUsage, gasPhysParam, swingConstraints, dailyStorageBalance; Transaction tran; Instrument ins; tran = Transaction.defaultTranForUniqueToolset(TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()); ins = tran.getInsFromTran(); price = ins.priceToTable(); priceIdx = ins.priceIdxToTable(); idxUsage = ins.indexUsageToTable(); gasPhysParam = ins.gasPhysParamToTable(); swingConstraints = ins.swingConstraintsToTable(); dailyStorageBalance = ins.dailyStorageBalanceToTable(); price.viewTable(); priceIdx.viewTable(); idxUsage.viewTable(); gasPhysParam.viewTable(); swingConstraints.viewTable(); dailyStorageBalance.viewTable(); price.destroy(); priceIdx.destroy(); idxUsage.destroy(); gasPhysParam.destroy(); swingConstraints.destroy(); dailyStorageBalance.destroy(); tran.destroy(); } }

### `priceIdxToTable`

```java
public Table priceIdxToTable() throws OException
```

Loads price index data for the given instrument from the ins_price_idx table for each leg of the instrument. MINIMUM_SYSTEM_VERSION: V91R2

**Returns:** Returns a price_idx table with data on all price_idx records from all price records from all legs.

**Throws**
- OException

**AvsFunction:** INS_PriceIdxToTable

**Example:** package com.customer.ExposedMethodsTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ExposedMethodsTest implements IScript { public void execute(IContainerContext context) throws OException { Table price, priceIdx, idxUsage, gasPhysParam, swingConstraints, dailyStorageBalance; Transaction tran; Instrument ins; tran = Transaction.defaultTranForUniqueToolset(TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()); ins = tran.getInsFromTran(); price = ins.priceToTable(); priceIdx = ins.priceIdxToTable(); idxUsage = ins.indexUsageToTable(); gasPhysParam = ins.gasPhysParamToTable(); swingConstraints = ins.swingConstraintsToTable(); dailyStorageBalance = ins.dailyStorageBalanceToTable(); price.viewTable(); priceIdx.viewTable(); idxUsage.viewTable(); gasPhysParam.viewTable(); swingConstraints.viewTable(); dailyStorageBalance.viewTable(); price.destroy(); priceIdx.destroy(); idxUsage.destroy(); gasPhysParam.destroy(); swingConstraints.destroy(); dailyStorageBalance.destroy(); tran.destroy(); } }

### `indexUsageToTable`

```java
public Table indexUsageToTable() throws OException
```

Loads index usage data for the given instrument from the param reset header table for each leg of the instrument. MINIMUM_SYSTEM_VERSION: V91R2

**Returns:** Returns a prh table with data on all prh records from all legs.

**Throws**
- OException

**AvsFunction:** INS_IndexUsageToTable

**Example:** package com.customer.ExposedMethodsTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ExposedMethodsTest implements IScript { public void execute(IContainerContext context) throws OException { Table price, priceIdx, idxUsage, gasPhysParam, swingConstraints, dailyStorageBalance; Transaction tran; Instrument ins; tran = Transaction.defaultTranForUniqueToolset(TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()); ins = tran.getInsFromTran(); price = ins.priceToTable(); priceIdx = ins.priceIdxToTable(); idxUsage = ins.indexUsageToTable(); gasPhysParam = ins.gasPhysParamToTable(); swingConstraints = ins.swingConstraintsToTable(); dailyStorageBalance = ins.dailyStorageBalanceToTable(); price.viewTable(); priceIdx.viewTable(); idxUsage.viewTable(); gasPhysParam.viewTable(); swingConstraints.viewTable(); dailyStorageBalance.viewTable(); price.destroy(); priceIdx.destroy(); idxUsage.destroy(); gasPhysParam.destroy(); swingConstraints.destroy(); dailyStorageBalance.destroy(); tran.destroy(); } }

### `gasPhysParamToTable`

```java
public Table gasPhysParamToTable() throws OException
```

Loads gas phy param data for the given instrument from the gas_phys_param table for each leg of the instrument. MINIMUM_SYSTEM_VERSION: V91R2

**Returns:** Returns a gas_phys_param table with data on all gas_phys_param records from all legs.

**Throws**
- OException

**AvsFunction:** INS_GasPhysParamToTable

**Example:** package com.customer.ExposedMethodsTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ExposedMethodsTest implements IScript { public void execute(IContainerContext context) throws OException { Table price, priceIdx, idxUsage, gasPhysParam, swingConstraints, dailyStorageBalance; Transaction tran; Instrument ins; tran = Transaction.defaultTranForUniqueToolset(TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()); ins = tran.getInsFromTran(); price = ins.priceToTable(); priceIdx = ins.priceIdxToTable(); idxUsage = ins.indexUsageToTable(); gasPhysParam = ins.gasPhysParamToTable(); swingConstraints = ins.swingConstraintsToTable(); dailyStorageBalance = ins.dailyStorageBalanceToTable(); price.viewTable(); priceIdx.viewTable(); idxUsage.viewTable(); gasPhysParam.viewTable(); swingConstraints.viewTable(); dailyStorageBalance.viewTable(); price.destroy(); priceIdx.destroy(); idxUsage.destroy(); gasPhysParam.destroy(); swingConstraints.destroy(); dailyStorageBalance.destroy(); tran.destroy(); } }

### `swingConstraintsToTable`

```java
public Table swingConstraintsToTable() throws OException
```

Loads swing constraints data for the given instrument from the swing_constraints table for each leg of the instrument. MINIMUM_SYSTEM_VERSION: V91R2

**Returns:** Returns a swing_constraints table with data on all swing_constraints records from all legs.

**Throws**
- OException

**AvsFunction:** INS_SwingConstraintsToTable

**Example:** package com.customer.ExposedMethodsTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ExposedMethodsTest implements IScript { public void execute(IContainerContext context) throws OException { Table price, priceIdx, idxUsage, gasPhysParam, swingConstraints, dailyStorageBalance; Transaction tran; Instrument ins; tran = Transaction.defaultTranForUniqueToolset(TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()); ins = tran.getInsFromTran(); price = ins.priceToTable(); priceIdx = ins.priceIdxToTable(); idxUsage = ins.indexUsageToTable(); gasPhysParam = ins.gasPhysParamToTable(); swingConstraints = ins.swingConstraintsToTable(); dailyStorageBalance = ins.dailyStorageBalanceToTable(); price.viewTable(); priceIdx.viewTable(); idxUsage.viewTable(); gasPhysParam.viewTable(); swingConstraints.viewTable(); dailyStorageBalance.viewTable(); price.destroy(); priceIdx.destroy(); idxUsage.destroy(); gasPhysParam.destroy(); swingConstraints.destroy(); dailyStorageBalance.destroy(); tran.destroy(); } }

### `dailyStorageBalanceToTable`

```java
public Table dailyStorageBalanceToTable() throws OException
```

Loads daily storage balance data for the given instrument from the daily_storage_balance table for each leg of the instrument. MINIMUM_SYSTEM_VERSION: V11

**Returns:** Returns a daily_storage_balance table with data on all daily storage balance records from all legs.

**Throws**
- OException

**AvsFunction:** INS_DailyStorageBalanceToTable

**Example:** package com.customer.ExposedMethodsTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ExposedMethodsTest implements IScript { public void execute(IContainerContext context) throws OException { Table price, priceIdx, idxUsage, gasPhysParam, swingConstraints, dailyStorageBalance; Transaction tran; Instrument ins; tran = Transaction.defaultTranForUniqueToolset(TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()); ins = tran.getInsFromTran(); price = ins.priceToTable(); priceIdx = ins.priceIdxToTable(); idxUsage = ins.indexUsageToTable(); gasPhysParam = ins.gasPhysParamToTable(); swingConstraints = ins.swingConstraintsToTable(); dailyStorageBalance = ins.dailyStorageBalanceToTable(); price.viewTable(); priceIdx.viewTable(); idxUsage.viewTable(); gasPhysParam.viewTable(); swingConstraints.viewTable(); dailyStorageBalance.viewTable(); price.destroy(); priceIdx.destroy(); idxUsage.destroy(); gasPhysParam.destroy(); swingConstraints.destroy(); dailyStorageBalance.destroy(); tran.destroy(); } }

### `dailyStorageBalanceToTable`

```java
public Table dailyStorageBalanceToTable(int load_dsb) throws OException
```

Loads daily storage balance data for the given instrument from the daily_storage_balance table for each leg of the instrument. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- load_dsb - If 1, retrieves the daily storage balances. If 0, updates the daily storage balances.

**Returns:** Returns a daily_storage_balance table with data on all daily storage balance records from all legs.

**Throws**
- OException

**AvsFunction:** INS_DailyStorageBalanceToTable

**Example:** package com.customer.ExposedMethodsTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ExposedMethodsTest implements IScript { public void execute(IContainerContext context) throws OException { Table price, priceIdx, idxUsage, gasPhysParam, swingConstraints, dailyStorageBalance; Transaction tran; Instrument ins; tran = Transaction.defaultTranForUniqueToolset(TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()); ins = tran.getInsFromTran(); price = ins.priceToTable(); priceIdx = ins.priceIdxToTable(); idxUsage = ins.indexUsageToTable(); gasPhysParam = ins.gasPhysParamToTable(); swingConstraints = ins.swingConstraintsToTable(); dailyStorageBalance = ins.dailyStorageBalanceToTable(); price.viewTable(); priceIdx.viewTable(); idxUsage.viewTable(); gasPhysParam.viewTable(); swingConstraints.viewTable(); dailyStorageBalance.viewTable(); price.destroy(); priceIdx.destroy(); idxUsage.destroy(); gasPhysParam.destroy(); swingConstraints.destroy(); dailyStorageBalance.destroy(); tran.destroy(); } }

### `convertPriceToDiscountMargin`

```java
public double convertPriceToDiscountMargin(double trade_price) throws OException
```

A discount margin is calculated for the given price and settle date. If no settle date is given, the spot date is used.

**Parameters**
- trade_price - the trade price

**Returns:** Upon success, the calculated discount margin is returned. Otherwise, an exception is thrown.

**Throws**
- OException - An exception is returned if the instrument does not support a discount margin or if the settle date is invalid.

**AvsFunction:** SCRIPT_INS_ConvertPriceToDiscountMargin

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; double price1, calcMargin; int settleDate, insNum = 22536; settleDate = 38612; price1 = .98; try { ins = Instrument.retrieve(insNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + insNum); Util.exitFail(); } discMargin = ins.convertPriceToDiscountMargin(price1, settleDate); OConsole.oprint("Converting the price " + price1 + " to discount margin " + discMargin + ".\n"); } }

### `convertPriceToDiscountMargin`

```java
public double convertPriceToDiscountMargin(double trade_price, int settle_date) throws OException
```

A discount margin is calculated for the given price and settle date. If no settle date is given, the spot date is used. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- trade_price - the trade price
- settle_date - the settle date of the deal (0 indicates using hte pot price)

**Returns:** Upon success, the calculated discount margin is returned. Otherwise, an exception is thrown.

**Throws**
- OException - An exception is returned if the instrument does not support a discount margin or if the settle date is invalid.

**AvsFunction:** SCRIPT_INS_ConvertPriceToDiscountMargin

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; double price1, calcMargin; int settleDate, insNum = 22536; settleDate = 38612; price1 = .98; try { ins = Instrument.retrieve(insNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + insNum); Util.exitFail(); } discMargin = ins.convertPriceToDiscountMargin(price1, settleDate); OConsole.oprint("Converting the price " + price1 + " to discount margin " + discMargin + ".\n"); } }

### `convertDiscountMarginToPrice`

```java
public double convertDiscountMarginToPrice(double disc_margin) throws OException
```

A price is caculated based on the given discount margin and settle date. If no settle date is entered, the spot date is used.

**Parameters**
- disc_margin - the discount margin

**Returns:** Upon success, the calculated price is returned. Otherwise, an exception is thrown.

**Throws**
- OException - An exception is thrown if the instrument does not support a discount margin or if the settle date is invalid.

**AvsFunction:** SCRIPT_INS_ConvertDiscountMarginToPrice

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; double price, discMargin1; int settleDate, insNum = 22536; settleDate = 38612; discMargin1 = 5.851236; try { ins = Instrument.retrieve(insNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + insNum); Util.exitFail(); } price = ins.convertDiscountMarginToPrice(discMargin1, settleDate); OConsole.oprint("Converting the discMargin1 " + discMargin1 + " to price " + price + ".\n"); } }

### `convertDiscountMarginToPrice`

```java
public double convertDiscountMarginToPrice(double disc_margin, int settle_date) throws OException
```

A price is caculated based on the given discount margin and settle date. If no settle date is entered, the spot date is used. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- disc_margin - the discount margin
- settle_date - the settle date (0 indicates using the spot date)

**Returns:** Upon success, the calculated price is returned. Otherwise, an exception is thrown.

**Throws**
- OException - An exception is thrown if the instrument does not support a discount margin or if the settle date is invalid.

**AvsFunction:** SCRIPT_INS_ConvertDiscountMarginToPrice

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; double price, discMargin1; int settleDate, insNum = 22536; settleDate = 38612; discMargin1 = 5.851236; try { ins = Instrument.retrieve(insNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + insNum); Util.exitFail(); } price = ins.convertDiscountMarginToPrice(discMargin1, settleDate); OConsole.oprint("Converting the discMargin1 " + discMargin1 + " to price " + price + ".\n"); } }

### `profileResetToTable`

```java
public Table profileResetToTable() throws OException
```

Converts the Profile Reset Date to a Table. This Table is for viewing purpose only. Any modification to the profile reset data of the Instrument should use TRANF_SetField. MINIMUM_SYSTEM_VERSION: V14

**Returns:** The Table representation of the Profile Reset Structure.

**Throws**
- OException

**AvsFunction:** INS_ProfileResetToTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_pointer; Instrument ins_pointer; Table the_profile_table, the_physcash_table, the_tran_table, the_profile_reset_table; tran_pointer = Transaction.defaultTranForUniqueToolset(TOOLSET_ENUM.SWAP_TOOLSET.toInt()); ins_pointer = tran_pointer.getInsFromTran(); // These functions are very memory intesive, which is bad. // They create tables, which then need to be destoyed. // The TRANF_GetField family of functions should be used instead. the_profile_table = ins_pointer.profileToTable(); the_physcash_table = ins_pointer.physcashToTable(); the_tran_table = ins_pointer.tranToTable(); the_profile_reset_table = ins_pointer.profileResetToTable(); the_profile_table.viewTable(); the_physcash_table.viewTable(); the_tran_table.viewTable(); the_profile_reset_table.viewTable(); the_profile_table.destroy(); the_physcash_table.destroy(); the_tran_table.destroy(); the_profile_reset_table.destroy(); tran_pointer.destroy(); } }

### `profileNotnlResetToTable`

```java
public Table profileNotnlResetToTable() throws OException
```

Converts the Profile Notional Reset Data to a Table. Any modification to the profile notional reset data of the Instrument should use TRANF_SetField. MINIMUM_SYSTEM_VERSION: V14

**Returns:** The Table representation of the Profile Notional Reset Structure.

**Throws**
- OException

**AvsFunction:** INS_ProfileNotnlResetToTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_pointer; Instrument ins_pointer; Table the_profile_table, the_physcash_table, the_tran_table, the_profile_reset_table; tran_pointer = Transaction.defaultTranForUniqueToolset(TOOLSET_ENUM.SWAP_TOOLSET.toInt()); ins_pointer = tran_pointer.getInsFromTran(); // These functions are very memory intesive, which is bad. // They create tables, which then need to be destoyed. // The TRANF_GetField family of functions should be used instead. the_profile_table = ins_pointer.profileToTable(); the_physcash_table = ins_pointer.physcashToTable(); the_tran_table = ins_pointer.tranToTable(); the_profile_notnl_reset_table = ins_pointer.profileNotnlResetToTable(); the_profile_table.viewTable(); the_physcash_table.viewTable(); the_tran_table.viewTable(); the_profile_notnl_reset_table.viewTable(); the_profile_table.destroy(); the_physcash_table.destroy(); the_tran_table.destroy(); the_profile_notnl_reset_table.destroy(); tran_pointer.destroy(); } }

### `physcashResetToTable`

```java
public Table physcashResetToTable() throws OException
```

Converts the Physcash Reset Data to a Table. This Table is for viewing purpose only. Any modification to the Physcash Reset Data of the Instrument should use TRANF_SetField. MINIMUM_SYSTEM_VERSION: V14

**Returns:** The Table representation of the Physcash Reset Structure.

**Throws**
- OException

**AvsFunction:** INS_CflowResetToTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_pointer; Instrument ins_pointer; Table the_profile_table, the_physcash_table, the_tran_table, the_profile_reset_table; tran_pointer = Transaction.defaultTranForUniqueToolset(TOOLSET_ENUM.SWAP_TOOLSET.toInt()); ins_pointer = tran_pointer.getInsFromTran(); // These functions are very memory intesive, which is bad. // They create tables, which then need to be destoyed. // The TRANF_GetField family of functions should be used instead. the_profile_table = ins_pointer.profileToTable(); the_physcash_table = ins_pointer.physcashToTable(); the_tran_table = ins_pointer.tranToTable(); the_physcash_reset_table = ins_pointer.physcashResetToTable(); the_profile_table.viewTable(); the_physcash_table.viewTable(); the_tran_table.viewTable(); the_physcash_reset_table.viewTable(); the_profile_table.destroy(); the_physcash_table.destroy(); the_tran_table.destroy(); the_physcash_reset_table.destroy(); tran_pointer.destroy(); } }

### `getConstituentUnderlyingTran`

```java
public Transaction getConstituentUnderlyingTran(int param_seq_num, int constituent_seq_num) throws OException
```

This method returns a constituent underlying transaction pointer given param seq number and constituent seq number. MINIMUM_SYSTEM_VERSION: V16_1

**Parameters**
- param_seq_num - parameter seq number
- constituent_seq_num - constituent seq number

**Returns:** This method returns a constituent underlying transaction pointer on success and NULL on failure.

**Throws**
- OException

**AvsFunction:** INS_GetConstituentUnderlyingTran

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction orderTran = null; Table tbl = Table.tableNew(); public final int num_constituents = 2; public final Constituents [] constituents = { new Constituents ("Sell", UtBrazilianFutures.UT_DDI_1, 2.0, 99900.0), new Constituents ("Buy", UtBrazilianFutures.UT_DDI_1, 3.0, 88800.0) }; try { int side = 0; int i; orderTran = Transaction.defaultTranForToolset (TOOLSET_ENUM.PROVISIONAL_TOOLSET.toInt()); // set internal and external business unit validateTranfSetAndGet (orderTran, TRANF_FIELD.TRANF_INTERNAL_PORTFOLIO, side, 0, "OLF - Pac"); validateTranfSetAndGet (orderTran, TRANF_FIELD.TRANF_EXTERNAL_BUNIT, side, 0, "A BROKER - BU"); // add constituents for (i = 0; i < num_constituents; i++ ) { addConstituent (orderTran, side, i, constituents[i]); } // validate the deal orderTran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); // call breakdown orderTran.breakdown (TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); // get order transaction number int tranNum = orderTran.getTranNum(); String sqlCmd = "select para_tran_num from ab_tran_event where tran_num=" + tranNum + " and event_type in (" + EVENT_TYPE_ENUM.EVENT_TYPE_BREAKDOWN_SECURITY_DELIVERY.toInt() + "," + EVENT_TYPE_ENUM.EVENT_TYPE_BREAKDOWN_CASH_DELIVERY.toInt() + ") "; DBaseTable.execISql(tbl, sqlCmd); Transaction breakdownTran = null; Transaction underlyingTran = null; Instrument ins = orderTran.getInsFromTran(); int num_rows = tbl.getNumRows(); int underlyingInsNum = 0; int breakdownInsNum = 0; for (i = 0; i < num_rows; i++) { // get the breakdown transaction number from event table tranNum = tbl.getInt("para_tran_num", i+1); // get breakdown instrument number breakdownTran = Transaction.retrieve(tranNum); if (breakdownTran != null) { breakdownInsNum = breakdownTran.getFieldInt(TRANF_FIELD.TRANF_INS_NUM, side); } else { throw new OException ("Breakdown Transaction " + i + " is null."); } // get constituent underlying instrument number underlyingTran = ins.getConstituentUnderlyingTran(side, i); if (underlyingTran != null) { underlyingInsNum = underlyingTran. getFieldInt(TRANF_FIELD.TRANF_INS_NUM, side); } else { throw new OException ("Underlying Transaction " + i + " is null."); } if (underlyingInsNum != breakdownInsNum) { throw new OException ("Underlying Transaction " + i +": Underlying instrument number: " + underlyingInsNum + " does not match breakdown instrument number: " + breakdownInsNum); } } } catch (OException e) { OConsole.oprint("Error: Failed to get constituent underlying transaction:" + e.getMessage() + "\n"); } finally { if (tbl != null) { tbl.destroy(); } if (orderTran != null) { orderTran.destroy(); } } } }

### `getDividendExDate`

```java
public int getDividendExDate(int param_seq_num, int cflow_seq_num) throws OException
```

No description documented.

**Throws**
- OException

### `getBondCashExDate`

```java
public int getBondCashExDate(int param_seq_num, int cflow_seq_num) throws OException
```

No description documented.

**Throws**
- OException

### `getCouponExDate`

```java
public int getCouponExDate(int param_seq_num, int profile_seq_num) throws OException
```

No description documented.

**Throws**
- OException

### `profileAuxToTable`

```java
public Table profileAuxToTable() throws OException
```

This method is intended for use in external pricing models Returns a table of profile aux (price band) data for the instrument. profile aux table columns ins_num integer (ignored by tableToProfileAux) param_seq_num integer (side) profile_seq_num integer profile_aux_seq_num integer price_band integer (ignored by tableToProfileAux) notnl double (notional volume) price double (per unit) total_hours double (ignored by tableToProfileAux) rfis_date integer (ignored by tableToProfileAux) MINIMUM_SYSTEM_VERSION: V23

**Returns:** Always returns a table.

**Throws**
- OException - OException

**AvsFunction:** INS_ProfileAuxToTable

**Example:** package extPricing; import com.olf.embedded.application.EnumScriptCategory; import com.olf.embedded.application.ScriptCategory; import com.olf.embedded.generic.ExtensionAttributes; import com.olf.embedded.valuation.AbstractInstrumentModel; import com.olf.openjvs.OException; import com.olf.openjvs.Transaction; import com.olf.openrisk.application.Session; import com.olf.openrisk.trading.EnumInsType; import com.olf.openrisk.trading.Instrument; import com.olf.openrisk.trading.Profiles; @ScriptCategory(EnumScriptCategory.InstrumentModel) public class doublePrice extends AbstractInstrumentModel { Session sess; Instrument ins; @Override public void initialize(Session session, ExtensionAttributes attributes, Instrument instrument) { super.initialize(session, attributes, instrument); sess = session; ins = instrument; } @Override public int[] getApplicableInstrumentTypes(Session session) { int[] tempModelIds = new int[] { EnumInsType.PowerPhys.getValue() }; return tempModelIds; } @Override public double[] calcPayments(Profiles profiles, int numKnown, boolean calcKnown, boolean forceRecalc) { double[] pmts; pmts = super.calcPayments(profiles, numKnown, calcKnown, forceRecalc); Transaction tran = sess.getTradingFactory().toOpenJvs(ins.getTransaction()); try { com.olf.openjvs.Table profileAuxTable = tran.getInsFromTran().profileAuxToTable(); profileAuxTable.setDouble("notnl", 6, 6.0); // side 0, profile 2, profile aux 1 profileAuxTable.setDouble("price", 6, 7.0); profileAuxTable.setDouble("notnl", 10, 20.0); // side 1, profile 1, profile aux 1 profileAuxTable.setDouble("price", 10, 10.0); profileAuxTable.setDouble("notnl", 11, 22.0); // side 1, profile 2, profile aux 0 profileAuxTable.setDouble("price", 11, 11.0); profileAuxTable.setDouble("notnl", 12, 24.0); // side 1, profile 2, profile aux 1 profileAuxTable.setDouble("price", 12, 12.0); tran.getInsFromTran().tableToProfileAux(profileAuxTable); } catch (OException oe) { } for (int i = 0; i < pmts.length; i++) { pmts[i] *= 2; } return pmts; } }

### `tableToProfileAux`

```java
public int tableToProfileAux( Table profile_aux_table) throws OException
```

This function is intended for use in external pricing models Sets profile_aux (price band) values on a Power deal This function DOES NOT update profile level values. profile aux table columns profile_seq_num integer profile_aux_seq_num integer price_band integer (ignored by tableToProfileAux) notnl double (notional volume) price double (per unit) total_hours double (ignored by tableToProfileAux) rfis_date integer (ignored by tableToProfileAux) MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- profile_aux_table - table containing integer columns "param_seq_num", "profile_seq_num", "profile_aux_seq_num" and double columns "nontl", "price"

**Returns:** on Success OLF_RETURN_SUCCEED

**Throws**
- OException - OException

**AvsFunction:** INS_TableToProfileAux

**Example:** package extPricing; import com.olf.embedded.application.EnumScriptCategory; import com.olf.embedded.application.ScriptCategory; import com.olf.embedded.generic.ExtensionAttributes; import com.olf.embedded.valuation.AbstractInstrumentModel; import com.olf.openjvs.OException; import com.olf.openjvs.Transaction; import com.olf.openrisk.application.Session; import com.olf.openrisk.trading.EnumInsType; import com.olf.openrisk.trading.Instrument; import com.olf.openrisk.trading.Profiles; @ScriptCategory(EnumScriptCategory.InstrumentModel) public class doublePrice extends AbstractInstrumentModel { Session sess; Instrument ins; @Override public void initialize(Session session, ExtensionAttributes attributes, Instrument instrument) { super.initialize(session, attributes, instrument); sess = session; ins = instrument; } @Override public int[] getApplicableInstrumentTypes(Session session) { int[] tempModelIds = new int[] { EnumInsType.PowerPhys.getValue() }; return tempModelIds; } @Override public double[] calcPayments(Profiles profiles, int numKnown, boolean calcKnown, boolean forceRecalc) { double[] pmts; pmts = super.calcPayments(profiles, numKnown, calcKnown, forceRecalc); Transaction tran = sess.getTradingFactory().toOpenJvs(ins.getTransaction()); try { com.olf.openjvs.Table profileAuxTable = tran.getInsFromTran().profileAuxToTable(); profileAuxTable.setDouble("notnl", 6, 6.0); // side 0, profile 2, profile aux 1 profileAuxTable.setDouble("price", 6, 7.0); profileAuxTable.setDouble("notnl", 10, 20.0); // side 1, profile 1, profile aux 1 profileAuxTable.setDouble("price", 10, 10.0); profileAuxTable.setDouble("notnl", 11, 22.0); // side 1, profile 2, profile aux 0 profileAuxTable.setDouble("price", 11, 11.0); profileAuxTable.setDouble("notnl", 12, 24.0); // side 1, profile 2, profile aux 1 profileAuxTable.setDouble("price", 12, 12.0); tran.getInsFromTran().tableToProfileAux(profileAuxTable); } catch (OException oe) { } for (int i = 0; i < pmts.length; i++) { pmts[i] *= 2; } return pmts; } }

### `isNull`

```java
public static int isNull( Instrument ins_data) throws OException
```

Determines if ins_ptr is NULL. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ins_data -

**Throws**
- OException

**AvsFunction:** INS_IsNull

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num, new_ins_num = 0; Table ins_tbl; ins_num = 31896; try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); Util.exitFail(); } if (Instrument.isNull(ins) == 0){ try { new_ins_num = ins.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_PENDING); // Create new ins w/ tran_status to pending } catch (OException exception){ OConsole.oprint("Failure to insert by status."); ins.destroy(); Util.exitFail(); } OConsole.oprint("\nRetrieved Instrument Copy, and creating new Instrument"); } else { OConsole.oprint("\nRetrieved Instrument Copy is null, no copy made"); } if (new_ins_num > 0){ OConsole.oprint("\nInstrument Num: " + new_ins_num); ins_tbl = ins.insToTableRaw(); // Make ins viewable as a table (ins.insToTable() should be used instead) ins_tbl.viewTable(); ins_tbl.destroy(); } else { OConsole.oprint("\nNew Instrument copy failed"); } } }

### `retrieve`

```java
public static Instrument retrieve(int ins_num) throws OException
```

Gets the details of the specified instrument, including the instrument id, from the database, copies the details into local memory, and returns a pointer to the instrument data. Using this function is similar to viewing the details of a transaction in a deal input window. The value returned is called an instrument pointer. The INS_Get* and INS_Set* functions can be used on the instrument pointer to read and modify the instrument details, or the details of its associated transaction, in memory. This function is typically used when the details of an existing instrument, or its associated transaction, are to be modified. See retrieveCopy for information on copying the details, excluding the instrument id, of an existing instrument into local memory. Memory allocated to instrument pointers must be freed using destroy when the instrument data is no longer needed in a script. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ins_num - The id of the instrument for which an instrument pointer is to be returned.

**Throws**
- OException

**AvsFunction:** INS_Retrieve

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Various Instrument information int tran_num, ins_num, numSides; Table header_tbl, holiday_tbl, ias_tbl, vr_tbl; Transaction tran; Instrument ins; ins_num = 31896; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } tran_num = ins.getTranNum(); try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\n>Reference: " + ins.getReference()); header_tbl = ins.headerToTable() ; holiday_tbl = ins.holidayToTable(); ias_tbl = ins.iasDataToTable(); vr_tbl = ins.iasVrToTable(); if (header_tbl.getNumRows() > 0){ header_tbl.viewTable(); } else { OConsole.oprint("\nNo INS Header Data"); } if (holiday_tbl.getNumRows() > 0){ holiday_tbl.viewTable(); } else { OConsole.oprint("\nNo Holiday Data"); } if (ias_tbl.getNumRows() > 0){ ias_tbl.viewTable(); } else { OConsole.oprint("\nNo Index Amortizing Swap Details"); } if (vr_tbl.getNumRows() > 0){ vr_tbl.viewTable(); } else { OConsole.oprint("\nNo Index Amortizing Swap VR Details"); } header_tbl.destroy(); holiday_tbl.destroy(); ias_tbl.destroy(); vr_tbl.destroy(); tran.destroy(); ins.destroy(); } }

### `retrieveCopy`

```java
public static Instrument retrieveCopy(int ins_num) throws OException
```

Gets the details of the specified instrument, excluding the instrument id, from the database, copies the details into local memory, and returns a pointer to the instrument data. Using this function is similar to selecting the Instrument -> Clear -> Instrument Number option from a deal input window. The value returned is called an instrument pointer. The INS_Get* and INS_Set* functions can be used on the instrument pointer to read and modify the instrument details, or the details of its associated transaction, in memory. This function is typically used when a new instrument that are similar to the one being copied is to be added to the database. See retrieve for information on copying the details, including the instrument id, of an existing instrument into local memory. Memory allocated to instrument pointers must be freed using destroy when the instrument data is no longer needed in a script. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ins_num - The id of the instrument that is to be used as a template for the returned instrument pointer.

**Throws**
- OException

**AvsFunction:** INS_RetrieveCopy

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num, new_ins_num = 0; Table ins_tbl; ins_num = 31896; try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); Util.exitFail(); } if (Instrument.isNull(ins) == 0){ new_ins_num = ins.insert(); // Create new ins w/ tran_status to new OConsole.oprint("\nRetrieved Instrument Copy, and creating new Instrument"); } else { OConsole.oprint("\nRetrieved Instrument Copy is null, no copy made"); } if (new_ins_num > 0){ OConsole.oprint("\nInstrument Num: " + new_ins_num); ins_tbl = ins.insToTable(); // Make ins viewable as a table ins_tbl.viewTable(); ins_tbl.destroy(); } else { OConsole.oprint("\nNew Instrument copy failed"); } } }

### `addManyCflowFromTable`

```java
public static int addManyCflowFromTable( Table table, Instrument ins, int leg) throws OException
```

Adds cash flows from the given table to the specified instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to a table with the following columns: cflow_type (COL_TYPE_ENUM.COL_INT), cflow_date (COL_TYPE_ENUM.COL_INT), and cflow(COL_TYPE_ENUM.COL_DOUBLE).
- ins -
- leg - The side to which the cash flows are to be added.

**Throws**
- OException

**AvsFunction:** INS_AddManyCflowFromTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table cflow_table; Instrument ins = Util.NULL_INS_DATA; Transaction tran; int ins_num = 21079; cflow_table = Table.tableNew(); cflow_table.addCol("cflow_type", COL_TYPE_ENUM.COL_INT); cflow_table.addCol("cflow_date", COL_TYPE_ENUM.COL_INT); cflow_table.addCol("cflow", COL_TYPE_ENUM.COL_DOUBLE); cflow_table.addRow(); cflow_table.setInt("cflow_type", 1, CFLOW_TYPE.PREMIUM_CFLOW.toInt()); cflow_table.setInt("cflow_date", 1, OCalendar.today()); cflow_table.setDouble("cflow", 1, 1000.000); try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); cflow_table.destroy(); Util.exitFail(); } Instrument.addManyCflowFromTable(cflow_table, ins, 1); tran = Transaction.getTranFromIns(ins); try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception){ OConsole.oprint("Insert by status failed."); cflow_table.destroy(); ins.destroy(); Util.exitFail(); } ins.destroy(); cflow_table.destroy(); Util.exitSucceed(); } }

### `blobInstruments`

```java
public static int blobInstruments(int query_id) throws OException
```

This function is for Openlink internal use only. Puts un-blobbed instrument data into a BLOB. Typically this function is used after a system upgrade to ensure that the database runs more efficiently. New, Validated and Template deals are "blobbed" using the first menu item. Matured is added for the "including matured" item. blobInstruments does not discriminate. It will create a blob for any status and even if a blob already exists. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- query_id - passes the query id number

**Throws**
- OException

**AvsFunction:** INS_BlobInstruments

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, output_table; int query_id; String what, from, where, username, title, filename, reportname; argt = context.getArgumentsTable(); query_id = argt.getInt("QueryId", 1); // Check to see that this Script was run with a Param Script if (argt.getNumRows() == 0){ OConsole.oprint("\nThis script: requires a Param Script (STD_Adhoc_Parameter.mls)."); Util.exitFail(); } if (query_id == 0){ OConsole.oprint("\nThere are no trades loaded on the browser. Query for some trades and then rerun this Script\n"); Util.exitFail(); } // Create report output_table = Table.tableNew(); what = "deal_tracking_num, tran_num, version_number, tran_status"; from = "ab_tran, query_result"; where = "ab_tran.tran_num = query_result.query_result " + "and query_result.unique_id = " + query_id; DBaseTable.loadFromDbWithSQL(output_table, what, from, where); OConsole.oprint("\nThe number of transaction to process is " + output_table.getNumRows()); // ******* set column titles ******** output_table.setColTitle("deal_tracking_num", "Deal Number"); output_table.setColTitle("tran_num", "Tran Number"); output_table.setColTitle("version_number", "Version Number"); output_table.setColTitle("tran_status", "Tran Status"); output_table.setColFormatAsRef("tran_status", SHM_USR_TABLES_ENUM.TRANS_STATUS_TABLE); output_table.formatSetWidth("deal_tracking_num", 12); output_table.formatSetWidth("tran_num", 12); output_table.formatSetWidth("version_number", 12); output_table.formatSetWidth("tran_status", 12); output_table.setRowHeaderWidth(2); // ******* OConsole.oprint the table ******** username = Ref.getUserName() + "."; title = "Adhoc Blob Trades"; filename = username + "Transactions_Blobbed.txt"; reportname = title; output_table.setTableTitle(reportname); Report.reportStart(filename, title); Report.printTableToReport(output_table, REPORT_ADD_ENUM.FIRST_PAGE); Report.reportEnd(); Instrument.blobInstruments(query_id); // **** purge tables created for this report ***** output_table.destroy(); } }

### `updateOptionOpenEvent`

```java
public static int updateOptionOpenEvent(int deal_tracking_num, int option_tran_num) throws OException
```

Modifies, if necessary, the Open event on a deal to mark it as coming from the specified option transaction. The deal must have a Validated status for the function to work. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- deal_tracking_num - The deal tracking number of the deal to be modified.
- option_tran_num - The tran number of the option.

**Throws**
- OException

**AvsFunction:** INS_UpdateOptionOpenEvent

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Update the open event with an option in memory int retval, tran_num, deal_num, option_tran; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 38543; //Option Deal try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); //Option Deal to attach to other options' open event OConsole.oprint("\n\nTransaction Num: " + tran_num); deal_num = ins.getDealNum(); option_tran = 38470; retval = Instrument.updateOptionOpenEvent(deal_num, option_tran); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nUpdated deal's open event with an option tran"); } else { OConsole.oprint("\nUnsuccessful updating deal's open event"); } tran.destroy(); } }

### `retrieveSymbolicMaturityDate`

```java
public static java.lang.String retrieveSymbolicMaturityDate(int ins_num, int side) throws OException
```

Retrieves the date string or symbolic date string that was used to set the maturity date for the specified instrument and side. For example, if an explicit date was used to set the maturity date, this function will retrieve that date as a text string. If a symbolic date, like "2y," was used to set the maturity date, this function will retrieve the text string "2y". MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ins_num - The id of the instrument for which the symbolic maturity date will be retrieved.
- side - The parameter sequence number of the side for which the symbolic maturity date will be retrieved.

**Throws**
- OException

**AvsFunction:** INS_RetrieveSymbolicMaturityDate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Instrument information int tran_num, ins_num, numSides; String symbDate; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 31505; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); //Iterate through each side for (int x = 0; x < numSides; x++){ OConsole.oprint("\n\nSide: " + (x + 1)); symbDate = Instrument.retrieveSymbolicMaturityDate(ins_num, x); if (Str.iEqual(symbDate, "-1") != 1){ OConsole.oprint("\nMaturity Date(Symbolic): " + symbDate); } } tran.destroy(); } }

### `retrieveIssueProceeds`

```java
public static double retrieveIssueProceeds(int ins_num, int side) throws OException
```

Calculates the OTC Paper issue proceeds (net proceeds) for the given instrument. Used for Loan/Depo instruments. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ins_num - The instrument id number.
- side - The side number. Note that side 1 refers to the side where param_seq_num=0 and side 2 refers to the side where param_seq_num=1 etc.

**Throws**
- OException

**AvsFunction:** INS_RetrieveIssueProceeds

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display LoanDep Option Instrument information int tran_num, ins_num, numSides, toolset; double issueProceeds; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 36203; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); //Iterate through each side for (int x = 1; x <= numSides; x++){ OConsole.oprint("\n\nSide: " + x); toolset = tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()); //Check if toolset is a LoanDep or LoanDepOpt if ((toolset == TOOLSET_ENUM.LOANDEP_TOOLSET.toInt()) || (toolset == 47)){ issueProceeds = Instrument.retrieveIssueProceeds(ins_num, x); if (issueProceeds != 0.0){ OConsole.oprint("\nIssue Proceeds: " + issueProceeds); } else { OConsole.oprint("\nReturned invalid Issue Proceeds"); } } else { OConsole.oprint("\nNot a Loan Dep Toolset\nToolset ID: " + toolset); } } tran.destroy(); } }

### `retrieveCallNoticeNoticeDateBalance`

```java
public static double retrieveCallNoticeNoticeDateBalance(int ins_num) throws OException
```

Calculates the balance of a Call Notice account for the notice date. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ins_num - The instrument id number.

**Throws**
- OException

**AvsFunction:** INS_RetrieveCallNoticeNoticeDateBalance

### `retrieveCallNoticeSpecifiedDateBalance`

```java
public static double retrieveCallNoticeSpecifiedDateBalance(int ins_num, int balance_date) throws OException
```

Gets the balance for a Call Notice account for a specified date. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ins_num - The Call Notice instrument number.
- balance_date - The Julian date for which an account balance is to be returned.

**Throws**
- OException

**AvsFunction:** INS_RetrieveCallNoticeSpecifiedDateBalance

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Find out the Util.runScriptot account balance for today int tran_num, ins_num; Transaction tran = Util.NULL_TRAN; Instrument ins; double dateBalance, accountRate, settleBalance, settleAccountRate; tran_num = 28349; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.CALL_NOTICE_TOOLSET.toInt()){ settleBalance = Instrument.retrieveCallNoticeSettleDateBalance(ins_num); OConsole.oprint("\nSettle Balance: " + settleBalance); settleAccountRate = Instrument.retrieveCallNoticeSettleDateAccountRate(ins_num); OConsole.oprint("\nSettle Account Rate: " + settleAccountRate); OConsole.oprint("\n\nDate Specified: " + OCalendar.formatJd(OCalendar.today())); dateBalance = Instrument.retrieveCallNoticeSpecifiedDateBalance(ins_num, OCalendar.today()); OConsole.oprint("\nDate Balance: " + dateBalance); accountRate = Instrument.retrieveCallNoticeSpecifiedDateAccountRate(ins_num, OCalendar.today()); OConsole.oprint("\nDate Account Rate: " + accountRate); } //Cleanup tran.destroy(); } }

### `retrieveCallNoticeSpecifiedDateAccountRate`

```java
public static double retrieveCallNoticeSpecifiedDateAccountRate(int ins_num, int date) throws OException
```

Gets the account rate for a Call Notice account for the given date. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ins_num - The Call Notice instrument number.
- date - The Julian date for which a rate is to be returned.

**Throws**
- OException

**AvsFunction:** INS_RetrieveCallNoticeSpecifiedDateAccountRate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Find out the Util.runScriptot account balance for today int tran_num, ins_num; Transaction tran = Util.NULL_TRAN; Instrument ins; double dateBalance, accountRate, settleBalance, settleAccountRate; tran_num = 28349; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.CALL_NOTICE_TOOLSET.toInt()){ settleBalance = Instrument.retrieveCallNoticeSettleDateBalance(ins_num); OConsole.oprint("\nSettle Balance: " + settleBalance); settleAccountRate = Instrument.retrieveCallNoticeSettleDateAccountRate(ins_num); OConsole.oprint("\nSettle Account Rate: " + settleAccountRate); OConsole.oprint("\n\nDate Specified: " + OCalendar.formatJd(OCalendar.today())); dateBalance = Instrument.retrieveCallNoticeSpecifiedDateBalance(ins_num, OCalendar.today()); OConsole.oprint("\nDate Balance: " + dateBalance); accountRate = Instrument.retrieveCallNoticeSpecifiedDateAccountRate(ins_num, OCalendar.today()); OConsole.oprint("\nDate Account Rate: " + accountRate); } //Cleanup tran.destroy(); } }

### `createCallNoticeFromInsAndCashFlowDate`

```java
public static Instrument createCallNoticeFromInsAndCashFlowDate(int ins_num, int cashflow_date) throws OException
```

Creates a cash flow date for a Call Notice instrument. The table returned by this function can be destroyed by using destroy . MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ins_num - The instrument number.
- cashflow_date - The Julian date for the new cash flow.

**Throws**
- OException

**AvsFunction:** INS_CreateCallNoticeFromInsAndCashFlowDate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int cflow_date, cn_ins_num, ccy, ret; double balance, pv; Table cflow_table; Instrument ins_data; cflow_table = Table.tableNew(); cflow_date = OCalendar.today(); cn_ins_num = cflow_table.getInt("cn_ins_num", 1); ccy = cflow_table.getInt("ccy", 1); balance = cflow_table.getDouble("amount", 1); ins_data = Instrument.createCallNoticeFromInsAndCashFlowDate(cn_ins_num, cflow_date); if (Instrument.isNull(ins_data) != 0){ OConsole.oprint("\nERROR: couldn't create Instrument for cn_ins_num = " + cn_ins_num + ", cflow_date = " + cflow_date + "\n"); Util.exitFail(); } ret = ins_data.setCallNoticeSpecifiedDateBalance(cflow_date, balance); if (ret == 0){ ins_data.destroy(); OConsole.oprint("\nERROR: couldn't set CallNotice balance for cn_ins_num = " + cn_ins_num + ", cflow_date = " + cflow_date + "\n"); Util.exitFail(); } pv = ins_data.generateHistoricalCallNoticeReport(); cflow_table.setDouble("pv", 1, pv); ins_data.destroy(); } }

### `retrieveCallNoticeSettleDateAccountRate`

```java
@Deprecated public static double retrieveCallNoticeSettleDateAccountRate(int event_num) throws OException
```

Deprecated.

**Parameters**
- event_num - An event number.

**Throws**
- OException

**AvsFunction:** INS_RetrieveCallNoticeSettleDateAccountRate_Deprecated

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Find out the Util.runScriptot account balance for today int tran_num; int event_num = 122500; Transaction tran = Util.NULL_TRAN; Instrument ins; double dateBalance, accountRate, settleBalance, settleAccountRate; tran_num = 28349; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); } ins = tran.getInsFromTran(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nEvent Number: " + event_num); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.CALL_NOTICE_TOOLSET.toInt()){ settleAccountRate = Instrument.retrieveCallNoticeSettleDateAccountRate(event_num); OConsole.oprint("\nSettle Account Rate: " + settleAccountRate); OConsole.oprint("\n\nDate Specified: " + OCalendar.formatJd(OCalendar.today())); } //Cleanup tran.destroy(); } }

### `retrieveCallNoticeSettleDateBalance`

```java
@Deprecated public static double retrieveCallNoticeSettleDateBalance(int event_num) throws OException
```

Deprecated.

**Parameters**
- event_num - An event number.

**Throws**
- OException

**AvsFunction:** INS_RetrieveCallNoticeSettleDateBalance_Deprecated

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Find out the Util.runScriptot account balance for today int tran_num, ins_num; int event_num = 225500; Transaction tran = Util.NULL_TRAN; Instrument ins; double dateBalance, accountRate, settleBalance, settleAccountRate; tran_num = 28349; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.CALL_NOTICE_TOOLSET.toInt()){ settleBalance = Instrument.retrieveCallNoticeSettleDateBalance(event_num); OConsole.oprint("\nSettle Balance: " + settleBalance); settleAccountRate = Instrument.retrieveCallNoticeSettleDateAccountRate(event_num); OConsole.oprint("\nSettle Account Rate: " + settleAccountRate); OConsole.oprint("\n\nDate Specified: " + OCalendar.formatJd(OCalendar.today())); dateBalance = Instrument.retrieveCallNoticeSpecifiedDateBalance(ins_num, OCalendar.today()); OConsole.oprint("\nDate Balance: " + dateBalance); accountRate = Instrument.retrieveCallNoticeSpecifiedDateAccountRate(ins_num, OCalendar.today()); OConsole.oprint("\nDate Account Rate: " + accountRate); } //Cleanup tran.destroy(); } }

### `generateCallNoticeMovementReport`

```java
public static Table generateCallNoticeMovementReport(int ins_num, int statement_begin_date) throws OException
```

Reports on movements for Call Notice accounts with a statement begin date. If false(0) is set for the non-aggregate flag the function acts as the original implementation. If true(1) is set the function will report balances per call notice portfolio. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- ins_num - An instrument pointer.
- statement_begin_date - A Julian date.

**Throws**
- OException

**AvsFunction:** INS_GenerateCallNoticeMovementReport

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ins_num, last_rpt_date; Table rpt_tbl; ins_num = 481718; last_rpt_date = 36701; // June 26 2000 rpt_tbl = Instrument.generateCallNoticeMovementReport(ins_num, last_rpt_date, 1); } }

### `generateCallNoticeMovementReport`

```java
public static Table generateCallNoticeMovementReport(int ins_num, int statement_begin_date, int non_aggregate_flag) throws OException
```

Reports on movements for Call Notice vostro accounts with a statement begin date. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ins_num - An instrument pointer.
- statement_begin_date - A Julian date.
- non_aggregate_flag -

**Throws**
- OException

**AvsFunction:** INS_GenerateCallNoticeMovementReport

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ins_num, last_rpt_date; Table rpt_tbl; ins_num = 481718; last_rpt_date = 36701; // June 26 2000 rpt_tbl = Instrument.generateCallNoticeMovementReport(ins_num, last_rpt_date); } }

### `callNoticeRetrieveGlobalRateMatrix`

```java
@Deprecated public static Table callNoticeRetrieveGlobalRateMatrix(java.lang.String reference) throws OException
```

Deprecated.

**Parameters**
- reference - This is the text reference for call notice rate matrix.

**Throws**
- OException

**AvsFunction:** INS_CallNoticeRetrieveGlobalRateMatrix

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String ref; Table table; ref = "Vostro"; table = Instrument.callNoticeRetrieveGlobalRateMatrix(ref); if (Table.isTableValid(table) != 0){ table.viewTable(); } table.destroy(); } }

### `callNoticeAddRowToGlobalRateMatrix`

```java
@Deprecated public static int callNoticeAddRowToGlobalRateMatrix(java.lang.String reference, int effective_date, double rate) throws OException
```

Deprecated.

**Parameters**
- reference - Text reference for call notice global rate matrix.
- effective_date - julian date for when the rate should take effect.
- rate - the rate the should be applied

**Throws**
- OException

**AvsFunction:** INS_CallNoticeAddRowToGlobalRateMatrix

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String ref; Table table, table2; int date1, retval; ref = "Vostro"; table = Instrument.callNoticeRetrieveGlobalRateMatrix(ref); if (Table.isTableValid(table) != 0){ table.viewTable(); } date1 = OCalendar.mdyToDate(7, 23, 2002); retval = Instrument.callNoticeAddRowToGlobalRateMatrix(ref, date1, 4.44); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ table2 = Instrument.callNoticeRetrieveGlobalRateMatrix(ref); if (Table.isTableValid(table2) != 0){ table2.setTableTitle("After Row Add"); table2.viewTable(); } } } }

### `callNoticeDeleteFromGlobalRateMatrix`

```java
@Deprecated public static int callNoticeDeleteFromGlobalRateMatrix(java.lang.String reference, int effective_date) throws OException
```

Deprecated.

**Parameters**
- reference - text reference for the call notice global rate matrix.
- effective_date - julian date specifying which entries to delete in the matrix.

**Throws**
- OException

**AvsFunction:** INS_CallNoticeDeleteFromGlobalRateMatrix

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String ref; Table table, table2, table3; int date1, retval; table = Table.tableNew(); table2 = Table.tableNew(); table3 = Table.tableNew(); ref = "Vostro USD"; table = Instrument.callNoticeRetrieveGlobalRateMatrix(ref); if (Table.isTableValid(table) > 0){ table.viewTable(); } date1 = OCalendar.mdyToDate(12, 29, 1998); retval = Instrument.callNoticeAddRowToGlobalRateMatrix(ref, date1, 6.551); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ table2 = Instrument.callNoticeRetrieveGlobalRateMatrix(ref); if (Table.isTableValid(table2) > 0){ table2.setTableTitle("After Row Add"); table2.viewTable(); } Instrument.callNoticeDeleteFromGlobalRateMatrix(ref, date1); table3 = Instrument.callNoticeRetrieveGlobalRateMatrix(ref); if (Table.isTableValid(table3) > 0){ table3.setTableTitle("After Row Delete"); table3.viewTable(); } } } }

### `callNoticeRetrieveLinkedAccounts`

```java
@Deprecated public static Table callNoticeRetrieveLinkedAccounts(java.lang.String reference, int effective_date) throws OException
```

Deprecated.

**Parameters**
- reference - text reference for the call notice global rate matrix
- effective_date - julian date, used to calculate the rate changes that would occur for the linked accounts for an authorization.

**Throws**
- OException

**AvsFunction:** INS_CallNoticeRetrieveLinkedAccounts

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String ref; Table table, table2, table3, table4; int date1, retval; table = Table.tableNew(); table2 = Table.tableNew(); table3 = Table.tableNew(); table4 = Table.tableNew(); ref = "Vostro"; table = Instrument.callNoticeRetrieveGlobalRateMatrix(ref); if (Table.isTableValid(table) != 0){ table.viewTable(); } date1 = OCalendar.mdyToDate(7, 25, 2002); retval = Instrument.callNoticeAddRowToGlobalRateMatrix(ref, date1, 3.34); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ table2 = Instrument.callNoticeRetrieveGlobalRateMatrix(ref); if (Table.isTableValid(table2) != 0){ table2.setTableTitle("After Row Add"); table2.viewTable(); } table3 = Instrument.callNoticeRetrieveLinkedAccounts(ref, date1); if (Table.isTableValid(table3) != 0){ table3.viewTable(); } table4 = Instrument.callNoticeAuthorizeGlobalRateMatrix(ref, date1, table3); if (Table.isTableValid(table4) != 0){ table4.viewTable(); } } table.destroy(); table2.destroy(); table3.destroy(); table4.destroy(); } }

### `callNoticeAuthorizeGlobalRateMatrix`

```java
@Deprecated public static Table callNoticeAuthorizeGlobalRateMatrix(java.lang.String reference, int effective_date, Table linked_accounts) throws OException
```

Deprecated.

**Parameters**
- reference - text reference for the call notice global rate matrix
- effective_date - julian date specifying which entry to authorize.
- linked_accounts - table containing selected linked accounts that should receive the rate propagation.

**Throws**
- OException

**AvsFunction:** INS_CallNoticeAuthorizeGlobalRateMatrix

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String ref; Table table, table2, table3, table4; int date1, retval; table = Table.tableNew(); table2 = Table.tableNew(); table3 = Table.tableNew(); table4 = Table.tableNew(); ref = "Vostro"; table = Instrument.callNoticeRetrieveGlobalRateMatrix(ref); if (Table.isTableValid(table) != 0){ table.viewTable(); } date1 = OCalendar.mdyToDate(7, 29, 2002); retval = Instrument.callNoticeAddRowToGlobalRateMatrix(ref, date1, 2.223); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ table2 = Instrument.callNoticeRetrieveGlobalRateMatrix(ref); if (Table.isTableValid(table2) != 0){ table2.setTableTitle("After Row Add"); table2.viewTable(); } table3 = Instrument.callNoticeRetrieveLinkedAccounts(ref, date1); if (Table.isTableValid(table3) != 0){ table3.viewTable(); } if (table3.getNumRows() > 1){ // set Select (column 1) = 0 for row 2 so second linked account doesn't receive rate propagation table3.setInt(1, 2, 0); } if (table3.getNumRows() > 2){ // remove third linked account from rate propagation table3.delRow(3); } table4 = Instrument.callNoticeAuthorizeGlobalRateMatrix(ref, date1, table3); if (Table.isTableValid(table4) != 0){ table4.viewTable(); } } table.destroy(); table2.destroy(); table3.destroy(); table4.destroy(); } }

### `insertComponentData`

```java
public static int insertComponentData(java.lang.String ins_ref, Table component_table) throws OException
```

Inserts component data into the given instrument. For LTP instruments only. This function will not work (it will always fail) when called from an Operation Services Pre-Processing script. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ins_ref - character used for reference
- component_table - the name of the component table

**Throws**
- OException

**AvsFunction:** INS_InsertComponentData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table all_cdata, cdata; String filename = "", last_ref, this_ref, component_name; int num_rows, row; IDX_COMPONENT_ENUM component; all_cdata = Table.tableNew(); all_cdata.addCol("reference", COL_TYPE_ENUM.COL_STRING); all_cdata.addCol("phys_side", COL_TYPE_ENUM.COL_INT); all_cdata.addCol("component_name", COL_TYPE_ENUM.COL_STRING); all_cdata.addCol("price", COL_TYPE_ENUM.COL_DOUBLE); if (all_cdata.inputFromFile(filename) < 1){ OConsole.oprint("Error loading file " + filename + "\n"); Util.exitFail(); } all_cdata.addCol("component", COL_TYPE_ENUM.COL_INT); num_rows = all_cdata.getNumRows(); cdata = all_cdata.cloneTable(); row = 0; last_ref = ""; for (int all_row = 1; all_row <= num_rows + 1; all_row++){ if (all_row <= num_rows){ this_ref = all_cdata.getString("reference", all_row); } else { this_ref = ""; } if (Str.equal(this_ref, last_ref) == 0){ if (row > 0){ if (Instrument.insertComponentData(last_ref, cdata) == 0){ OConsole.oprint("Failed to insert component data for " + last_ref + "\n"); } cdata.clearRows(); row = 0; } last_ref = this_ref; if (all_row > num_rows){ break; } } cdata.addRow(); row++; all_cdata.copyRow(all_row, cdata, row); component_name = cdata.getString("component_name", row); if (Str.equal(component_name, "Fixed Price") != 0){ component = IDX_COMPONENT_ENUM.IDX_COMPONENT_FIXED_PX; } else if (Str.equal(component_name, "Basis") != 0){ component = IDX_COMPONENT_ENUM.IDX_COMPONENT_BASIS; } else if (Str.equal(component_name, "Phys Prem") != 0){ component = IDX_COMPONENT_ENUM.IDX_COMPONENT_PHYS_PREM; } else if(Str.equal(component_name, "Loc Diff") != 0){ component = IDX_COMPONENT_ENUM.IDX_COMPONENT_LOC_DIFF; } else if(Str.equal(component_name, "Transport") != 0){ component = IDX_COMPONENT_ENUM.IDX_COMPONENT_TRANSPORT; } else if(Str.equal(component_name, "Margin") != 0){ component = IDX_COMPONENT_ENUM.IDX_COMPONENT_MARGIN; } else if(Str.equal(component_name, "Other") != 0){ component = IDX_COMPONENT_ENUM.IDX_COMPONENT_OTHER; } else { OConsole.oprint("Invalid component at row " + all_row + ": " + component_name + "\n"); component = IDX_COMPONENT_ENUM.fromInt(-1); } cdata.setInt("component", row, component.toInt()); } Util.exitSucceed(); } }

### `allocResetForTable`

```java
public static int allocResetForTable( Table reset, Instrument ins) throws OException
```

Reallocates memory for the reset table of the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- reset - A pointer to the reset table to be reallocated.
- ins -

**Throws**
- OException

**AvsFunction:** INS_AllocResetForTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num = 3128; int param_seq_num = 1; int reset_seq_num = 1; int ret; double average_rate; Transaction tran = Util.NULL_TRAN; Instrument ins; Table tran_table, param_table, profile_table, reset_table; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); tran_table = ins.tranToTable(); param_table = ins.paramToTable(); profile_table = ins.profileToTable(); reset_table = ins.resetToTable(); // add code to add more rows to reset table // Re-allocate memory to reset table Instrument.allocResetForTable(reset_table, ins); // Because number of reset records have changed // Set reset_table to instrument Instrument.tableToReset(reset_table, ins); ins.prepareForPricing(); // This should fill in prior resets with the historical price and make it known // calculate average rate for accounting average_rate = ins.avgRateForAccounting(param_seq_num, reset_seq_num); // validate instrument ret = ins.amendValidated(); } }

### `tableToParam`

```java
public static int tableToParam( Table param, Instrument ins) throws OException
```

Applies the given parameter details to the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- param - A pointer to a table of parameter details typically created with paramToTable .
- ins -

**Throws**
- OException

**AvsFunction:** INS_TableToParam

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table parameter_tbl; Instrument ins_data = Util.NULL_INS_DATA; int retval, ins_num = 3128; try { ins_data = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } parameter_tbl = ins_data.paramToTable(); // Change parameter data parameter_tbl.setInt("pymt_period", 1, 30); parameter_tbl.setDouble("float_spd", 1, 0.00002); retval = Instrument.tableToParam(parameter_tbl, ins_data); ins_data.regen(); try { ins_num = ins_data.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception){ OConsole.oprint("Failed to insert by status."); ins_data.destroy(); Util.exitFail(); } ins_data.destroy(); } }

### `tableToProfile`

```java
public static int tableToProfile( Table profile, Instrument ins) throws OException
```

Replaces the existing profile details of the given instrument pointer with the profile details given in profile_tbl. The structure of the profile_tbl argument must match the structure of the table returned by the profileToTable function. See profileToTable for information on copying profile details from an instrument pointer to a table in memory. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- profile - A table in memory containing the profile details to be given to the specified instrument pointer.
- ins -

**Throws**
- OException

**AvsFunction:** INS_TableToProfile

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table profile_tbl; Instrument ins_data = Util.NULL_INS_DATA; int retval, ins_num = 0; profile_tbl = ins_data.profileToTable(); // Change profile data profile_tbl.setDouble("rate", 2, 0.0055); retval = Instrument.tableToProfile(profile_tbl, ins_data); ins_data.regen(); try { ins_num = ins_data.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception){ OConsole.oprint("Insert by status failed."); ins_data.destroy(); Util.exitFail(); } } }

### `tableToReset`

```java
public static int tableToReset( Table reset, Instrument ins) throws OException
```

Applies the given reset period details to the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- reset - A pointer to a table of reset period details typically created with resetToTable .
- ins -

**Throws**
- OException

**AvsFunction:** INS_TableToReset

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reset_tbl; Instrument ins_data = Util.NULL_INS_DATA; int retval, ins_num; reset_tbl = ins_data.resetToTable(); // Change reset data reset_tbl.setDouble("value", 2, 0.0055); retval = Instrument.tableToReset(reset_tbl, ins_data); ins_data.regen(); try { ins_num = ins_data.insertByStatus( TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception){ OConsole.oprint("Failed to insert by status"); Util.exitFail(); } } }

### `tableToPhyscash`

```java
public static int tableToPhyscash( Table cflow, Instrument ins) throws OException
```

Applies the given details related to non-periodic cash flows to the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cflow - A pointer to a table of non-periodic cash flow details typically created with INS_PhysCashToTable.
- ins -

**Throws**
- OException

**AvsFunction:** INS_TableToPhyscash

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins_data = Util.NULL_INS_DATA; int ins_num = 21086, intRetval1, intRetval2; Transaction tran_pointer; Table physcash_tbl; try { ins_data = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } physcash_tbl = ins_data.physcashToTable(); // Change physcash data physcash_tbl.setDouble("cflow", 1, 15670.00); intRetval1 = Instrument.tableToPhyscash(physcash_tbl, ins_data); intRetval2 = ins_data.regen(); tran_pointer = Transaction.getTranFromIns(ins_data); try { tran_pointer.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception){ OConsole.oprint("Failed to insert by status."); ins_data.destroy(); tran_pointer.destroy(); Util.exitFail(); } // //If transaction is at validated, these are valid // TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED (must have security for one step amendment, 656) // TRAN_STATUS_ENUM.TRAN_STATUS_AMENDED_NEW //but not // TRAN_STATUS_ENUM.TRAN_STATUS_AMENDED // // //If transaction is at "Amended New" this is valid // TRAN_STATUS_ENUM.TRAN_STATUS_AMENDED //but not // TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED // TRAN_STATUS_ENUM.TRAN_STATUS_AMENDED_NEW } }

### `tableToOption`

```java
public static int tableToOption( Table option, Instrument ins) throws OException
```

Applies the given option details to the given instrument pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- option - A pointer to a table of option details typically created with optionToTable .
- ins -

**Throws**
- OException

**AvsFunction:** INS_TableToOption

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table option_tbl; Instrument ins_data = Util.NULL_INS_DATA; int ins_num = 3128, retval; try { ins_data = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } option_tbl = ins_data.optionToTable(); // Change option data option_tbl.setDouble("strike", 1, 20.5); retval = Instrument.tableToOption(option_tbl, ins_data); ins_data.regen(); try { ins_num = ins_data.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception){ OConsole.oprint("Insert by status failed."); ins_data.destroy(); Util.exitFail(); } ins_data.destroy(); } }

### `checkVolumeConstraint`

```java
public static int checkVolumeConstraint( Transaction tran, int volume_type, Table opservice_exercise_table) throws OException
```

This function is used in the Pre-Processing Script in Operation Services for exercising deals. This function checks the volume constraints when the options (Power Deals only) are exercised. For transactions that have volume constraints implemented on the deal, this script function will run all checks on the volumes to make sure no constraint has been violated. This can be used on any transactions that has volume constraints or can be used in a pre-process script during option exercise to prevent options from being exercised if a constraint has been violated. You can use the opservice table to via the corresponding oplets that are currently being exercised. The prototype for this function has changed for VersionsV7.0R2 and up. The following prototypes are used: Prior to V70R2: int checkVolumeConstraint (Table exercise_table) V70R2 and up: int checkVolumeConstraint (Transaction *tran, int volume_type, Table exercise_table) Context: This function works only as part of a preprocessing script. This function has changed from previous versions. Prior versions of this function was only callable for options and only inside a pre-process option exercise script. Also, it ran through for ALL oplets/transactions during option exercise. Now, this is selectable on an tran-by-tran basis and can be used for non-option power deals as well. GUI: For option exercise, this can automatically be done if the security OPS_EXERCISE_CHECK_VOLUME_CONSTRAINTS (31040) is turned on. Hence, there is no need to write an opservice script to handle this situation. However, if custom control is required, then a script is needed and this security must be turned off. Prior to the exercising of each physical settling deal in the Option Exercise screen, the pre-process script will be executed and the tran array table will contain a column named "exercise_table" of type COL_TYPE_ENUM.COL_TABLE. The exercise table is thus accessible in the script as follows: getTable (argt, "process_info", 1); if running pre-process script on option exercise, this is the opservice table. getTable (tran_array_table, "exercise_table", 1); The rows from the table that appear in the Option Exercise screen are passed as the "exercise_table". There is an added column called "current" - it is set to 1 for the current row being processed, and 0 for the others. PREREQUISITES: Specify either volume_type or opservice_exercise_table, but NOT both. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran - transaction that is being checked.
- volume_type - the volume type to check (SCHEDULED, UNSCHEDULED, etc)
- opservice_exercise_table -

**Throws**
- OException

**AvsFunction:** INS_CheckVolumeConstraint

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tran_array_table, argt, opservice_exercise_table; Transaction transaction_ptr; int retval; argt = context.getArgumentsTable(); // retrieve the opservice_exercise_table tran_array_table = argt.getTable("process_info", 1); opservice_exercise_table = tran_array_table.getTable( "exercise_table", 1); for (int i = 1; i <= OpService.retrieveNumTrans(); i++){ transaction_ptr = OpService.retrieveTran(i); retval = Instrument.checkVolumeConstraint(transaction_ptr, VOLUME_TYPE.VOLUME_TYPE_EXERCISED.toInt(), opservice_exercise_table); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OpService.serviceFail("ERROR: Volume Constraint Check failed for transaction", 0); } } } }

### `getBaseInsType`

```java
public static int getBaseInsType(int ins_type) throws OException
```

getBaseInsType (int ins_type) returns the base instrument type for a user-defined instrument type. This function applies to versions 70R4+ MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ins_type - int , user defined instrument type id.

**Throws**
- OException

**AvsFunction:** INS_GetBaseInsType

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl; int ins_type; tbl = Table.tableNew(); try { DBaseTable.execISql(tbl,"select deal_tracking_num, ins_type from ab_tran where deal_tracking_num > 21460"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); Util.exitFail(); } for (int row = 1; row <= tbl.getNumRows(); row++){ ins_type = tbl.getInt("ins_type", row); if (Instrument.getBaseInsType(ins_type) == INS_TYPE_ENUM.comm_physical.toInt()){ // do stuff for comm-phys deals } else if (Instrument.getBaseInsType(ins_type) == INS_TYPE_ENUM.comm_transport.toInt()){ //COMM_TRANS // do stuff for comm-transport deals } else { //All others // process other ins_types... } } } }

### `loadIIMFromDb`

```java
public static Table loadIIMFromDb(int curve, java.lang.String product, int term, int alim_type) throws OException
```

Retrieves Investment Instruction Matrix values from the data base. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- curve - The index id.
- product - The product name.
- term - The number of days.
- alim_type - 0=investment, 1=divestment.

**Throws**
- OException

**AvsFunction:** TABLE_LoadIIMFromDbByProductCurveTerm

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table output = Util.NULL_TABLE, alim_matrix; int curve, term; String val_str, prediction_str; // fill out Amount Allocated to Bond, Mtg and/or Notes for (int row = 1; row <= output.getNumRows(); row++){ curve = output.getInt("liab_curve", row); term = output.getInt("term", row); val_str = output.getString("value",row); prediction_str = output.getString("prediction_value", row); // Added 3/27/97 if (val_str != ""){ if (val_str.equals("4")){ output.delRow(row); row--; continue; } if (val_str.equals("9")){ alim_matrix = Instrument.loadIIMFromDbByCurveTerm(curve, term, 0); } else { alim_matrix = Instrument.loadIIMFromDbByCurveTerm(curve, term, 1); } } else { OConsole.oprint("Error: Feed Type NOT Saved in Transaction\n"); } } } }

### `loadIIMFromDbByCurveTerm`

```java
public static Table loadIIMFromDbByCurveTerm(int curve, int term, int alim_type) throws OException
```

Retrieves Investment Instruction Matrix values from the database. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- curve - The index id.
- term - The number of days.
- alim_type - 0=investment, 1=divestment.

**Throws**
- OException

**AvsFunction:** TABLE_LoadIIMFromDbByCurveTerm

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int row, curve, term; double bond_total, mtg_total, note_total; String val_str, prediction_str; Table output = Util.NULL_TABLE, alim_matrix, ab_tran_assets = Util.NULL_TABLE; // fill out Amount Allocated to Bond, Mtg and/or Notes for (row = 1; row <= output.getNumRows(); row++){ curve = output.getInt("liab_curve", row); term = output.getInt("term", row); val_str = output.getString("value", row); prediction_str = output.getString("prediction_value", row); // Added 3/27/97 if (val_str != ""){ if (val_str.equals("4")){ output.delRow(row); row--; continue; } if (val_str.equals("9")){ alim_matrix = Instrument.loadIIMFromDbByCurveTerm(curve, term, 0); } else { alim_matrix = Instrument.loadIIMFromDbByCurveTerm(curve, term, 1); } } else { OConsole.oprint("Error: Feed Type NOT Saved in Transaction\n"); } alim_matrix = Table.tableNew(); alim_matrix.addCol("ins_type", COL_TYPE_ENUM.COL_INT); alim_matrix.fillClear(); alim_matrix.fillSetSourceTable(ab_tran_assets); alim_matrix.fillAddMatch("template_ins_num", "ins_num"); alim_matrix.fillAddData("ins_type", "ins_type"); alim_matrix.fill(); bond_total = 0.0; mtg_total = 0.0; note_total = 0.0; } } }

### `loadEventFromDbByType`

```java
public static int loadEventFromDbByType( Table table, Table id_list, Table type) throws OException
```

Loads transaction event information from the database into dest_table. Data will be loaded only for event types represented in event_type_table. The select_where_table is used to supply additional selection criteria. None. See event_type_enumerations. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table to receive data retrieved from the database.
- id_list - A list of values to be used as selection criteria. The name of the first column must match the name of a column in the ab_tran_event database table. An ab_tran_event record is selected only if the value in the specified column matches a value in the select_where_table.
- type - A table containing the id numbers of the event types for which event information will be retrieved. See event_type_enumerations for valid event type id numbers and descriptions.

**Throws**
- OException

**AvsFunction:** TABLE_LoadEventFromDbByType

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table events; Table tran_nums = Util.NULL_TABLE; // Table with tran_nums list Table event_types; // Table with event_types event_types = Table.tableNew(); event_types.addCol("event_type", COL_TYPE_ENUM.COL_INT); event_types.addNumRows(3); event_types.setInt(1, 1, EVENT_TYPE_ENUM.EVENT_TYPE_BUYOUT.toInt()); event_types.setInt(1, 2, EVENT_TYPE_ENUM.EVENT_TYPE_CLOSE.toInt()); event_types.setInt(1, 3, EVENT_TYPE_ENUM.EVENT_TYPE_EXERCISED.toInt()); events = Table.tableNew(); events.addCol("tran_num", COL_TYPE_ENUM.COL_INT); events.addCol("event_type", COL_TYPE_ENUM.COL_INT); events.addCol("event_date", COL_TYPE_ENUM.COL_INT); events.addCol("internal_conf_status", COL_TYPE_ENUM.COL_INT); Instrument.loadEventFromDbByType(events, tran_nums, event_types); } }

### `loadProfileFromDbByDate`

```java
public static int loadProfileFromDbByDate( Table table, Table id_list, int date) throws OException
```

Loads profile information from the database into dest_table. Data will be loaded only from profile records where profile.start_date <= julian_date <= profile.end_date. The select_where_table is used to supply additional selection criteria. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table to receive data retrieved from the database.
- id_list - A list of values to be used as selection criteria. The name of the first column must match the name of a column in the profile database table. A profile record is selected only if the value in the specified column matches a value in the select_where_table.
- date - The Julian date used to control which profile records are selected for data retrieval. Profile records are selected only if profile.start_date <= julian_date <= profile.end_date.

**Throws**
- OException

**AvsFunction:** TABLE_LoadProfileFromDbByDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tProfile, tSelect; int iDate, retVal; //Select Table Setup tSelect = Table.tableNew("Select-Where Table"); tSelect.addCols("I(ins_num)"); tSelect.addRow(); tSelect.setInt("ins_num", 1, 20137); tSelect.addRow(); tSelect.setInt("ins_num", 2, 20038); tSelect.viewTable(); //Julian Date iDate = 35955; //Setup Data Table tProfile = Table.tableNew("Profile Table"); tProfile.addCols("I(ins_num) I(param_seq_num) I(profile_seq_num)"); //Retrieve Data retVal = Instrument.loadProfileFromDbByDate(tProfile, tSelect, iDate); if (retVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nLoad Portfolio List Failed\n"); tProfile.destroy(); tSelect.destroy(); } else { OConsole.oprint("\nLoad Portfolio List Successful\n"); tProfile.viewTable(); tProfile.destroy(); tSelect.destroy(); } } }

### `loadResetFromDbByDate`

```java
public static int loadResetFromDbByDate( Table table, Table id_list, int date) throws OException
```

Loads reset information from the database into dest_table. Data will be loaded only from reset records where reset.start_date <=julian_date <= reset.end_date. The select_where_table is used to supply additional selection criteria. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table to receive data retrieved from the database.
- id_list - A list of values to be used as selection criteria. The name of the first column must match the name of a column in the reset database table. A reset record is selected only if the value in the specified column matches a value in the select_where_table.
- date - The Julian date used to control which reset records are selected for data retrieval. Reset records are selected only ifreset.start_date <= julian_date <= reset.end_date.

**Throws**
- OException

**AvsFunction:** TABLE_LoadResetFromDbByDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tReset, tSelect; int iDate, retVal; //Select Table Setup tSelect = Table.tableNew("Select-Where Table"); tSelect.addCols("I(ins_num)"); tSelect.addRow(); tSelect.setInt("ins_num", 1, 20137); tSelect.addRow(); tSelect.setInt("ins_num", 2, 20038); tSelect.viewTable(); //Julian Date iDate = 35955; //Setup Data Table tReset = Table.tableNew("Reset Table"); tReset.addCols("I(ins_num) I(param_seq_num) I(profile_seq_num) I(reset_date) F(value)"); //Retrieve Data retVal = Instrument.loadResetFromDbByDate(tReset, tSelect, iDate); if (retVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nLoad Reset List Failed\n"); tReset.destroy(); tSelect.destroy(); } else { OConsole.oprint("\nLoad Reset List Successful\n"); tReset.viewTable(); tReset.destroy(); tSelect.destroy(); } } }

### `loadCashFromDbByType`

```java
public static int loadCashFromDbByType( Table table, Table id_list, Table type) throws OException
```

Loads physical cash flow information from the database into dest_table. Data will be loaded only for cash flows having a cash flow type represented in cflow_type_table. The select_where_table is used to supply additional selection criteria. See cflow_type_enumerations MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table to receive data retrieved from the database.
- id_list - A list of values to be used as selection criteria. The name of the first column must match the name of a column in the physcash database table. A physcash record is selected only if the value in the specified column matches a value in the select_where_table.
- type - A table containing the id numbers of the cash flow types for which information will be retrieved. See cflow_type_enumerations for valid cash flow type id numbers and descriptions.

**Throws**
- OException

**AvsFunction:** TABLE_LoadCashFromDbByType

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table work, ins_nums, BunitTbl = Util.NULL_TABLE, cflow_type, physcash; work = Table.tableNew(); // Get the Bunit country code into the work table. // work.insertCol("country", "internal_bunit", COL_TYPE_ENUM.COL_INT); work.fillClear(); work.fillSetSourceTable(BunitTbl); work.fillAddMatch("internal_bunit", "id"); work.fillAddData("country", "country"); work.fill(); ins_nums = Table.tableNew(); ins_nums.addCol("ins_num", COL_TYPE_ENUM.COL_INT); work.copyColDistinct("ins_num",ins_nums, "ins_num"); cflow_type = Table.tableNew(); cflow_type.addCol("cflow_type", COL_TYPE_ENUM.COL_INT); cflow_type.addNumRows(1); cflow_type.setInt(1, 1, CFLOW_TYPE.FINAL_PRINCIPAL_CFLOW.toInt()); physcash = Table.tableNew(); physcash.addCol("ins_num", COL_TYPE_ENUM.COL_INT); physcash.addCol("cflow_date", COL_TYPE_ENUM.COL_INT); physcash.addCol("cflow", COL_TYPE_ENUM.COL_DOUBLE); physcash.addCol("currency", COL_TYPE_ENUM.COL_INT); Instrument.loadCashFromDbByType(physcash, ins_nums, cflow_type); } }

### `optionOnInsType`

```java
public static int optionOnInsType(int ins_type) throws OException
```

Determines if the given instrument type is a callable option. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ins_type - The instrument type id number(instruments.id_number).

**Throws**
- OException

**AvsFunction:** ins_type_is_callable_option

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int instrument_type, callable_return; String is_callable, is_not_callable; is_callable = "This instrument type is an option that can be called."; is_not_callable = "This instrument type is not a callable option."; instrument_type = 30002; //Instrument type 5001 is an ENGY-EXCH-FUT callable_return = Instrument.optionOnInsType(instrument_type); if (callable_return == 1){ OConsole.oprint("\n" + is_callable); } else { OConsole.oprint("\n" + is_not_callable); } } }

### `dayCountFactor`

```java
public static double dayCountFactor(int start_date, int end_date, YIELD_BASIS_ENUM yield_basis) throws OException
```

Given two julian dates and a yield basis id, this function returns the day count factor between the two dates. It returns -1.0 if the yield_basis is invalid. The function does not manipulate its arguments. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- start_date - the first date, in julian date form
- end_date - the second date, in julian date form
- yield_basis - the yield_basis id, from the yield_basis enumeration. The yield_basis must be a valid enumeration number.

**Throws**
- OException

**AvsFunction:** DATE_DayCountFactor

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dcf; int sd = OCalendar.getSOM(OCalendar.today()); int ed = OCalendar.getEOM(OCalendar.today()); dcf = Instrument.dayCountFactor(sd, ed, YIELD_BASIS_ENUM.YB_30_360); } }

### `createCallNoticeCashMovement`

```java
public static int createCallNoticeCashMovement( Transaction t, int int_pfolio, int ccy, int unit, double amount, int int_bunit, int int_settleId, int ext_settleId, java.lang.String when) throws OException
```

The method will allow the ability to add cash instruments to a call notice account through a script. It has the same effect as adding a cash through the call notice blotter. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- t - The Call Notice Transaction used as a basis for the movement.
- int_pfolio - The internal portfolio of the new cash transaction.
- ccy - The currency for the new cash transaction
- unit - The unit for the new cash transaction.
- amount - The amount for the new cash transactions.
- int_bunit - The internal business unit for the new transaction.
- int_settleId - The internal settement Instruction to use.
- ext_settleId - The external settlement instruction to use.
- when - The date for the cash movememnt

**Returns:** OLF_RETURN_SUCCEED on success and OLF_RETURN_FAILURE on failure

**Throws**
- OException

**AvsFunction:** INS_createCallNoticeCashMovement

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class callNoticeSampleCash implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_ptr; int retval = 0; int vostro; int int_pfolio; int int_bunit; int ccy; int unit; double amount; int int_settleId; int ext_settleId; String when; vostro = 1; if( vostro == 1 ) { tran_ptr = Transaction.retrieve(22927); int_pfolio = 20018; int_bunit = 20006; ccy = 0; unit = 0; amount = 116.0; int_settleId = 20002; ext_settleId = 20060; when = "2/1/2007"; } else { tran_ptr = Transaction.retrieve(22081); int_pfolio = 20015; int_bunit = 20002; ccy = 0; unit = 0; amount = 777.0; int_settleId = 20047; ext_settleId = 20059; when = "2/1/2007"; } retval = Instrument.createCallNoticeCashMovement(tran_ptr, int_pfolio, ccy, unit, amount, int_bunit, int_settleId, ext_settleId, when); }

### `createCallNoticeCashMovement`

```java
public static int createCallNoticeCashMovement( Transaction t, int int_pfolio, int ccy, int unit, double amount, int int_bunit, int int_settleId, int ext_settleId, java.lang.String when, int status) throws OException
```

The method will allow the ability to add cash instruments to a call notice account through a script. It has the same effect as adding a cash through the call notice blotter. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- t - The Call Notice Transaction used as a basis for the movement.
- int_pfolio - The internal portfolio of the new cash transaction.
- ccy - The currency for the new cash transaction
- unit - The unit for the new cash transaction.
- amount - The amount for the new cash transactions.
- int_bunit - The internal business unit for the new transaction.
- int_settleId - The internal settement Instruction to use.
- ext_settleId - The external settlement instruction to use.
- when - The date for the cash movememnt
- status - The transaction status of the newly created cash transaction.

**Returns:** OLF_RETURN_SUCCEED on success and OLF_RETURN_FAILURE on failure

**Throws**
- OException

**AvsFunction:** INS_createCallNoticeCashMovement

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class callNoticeSampleCash implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_ptr; int retval = 0; int vostro; int int_pfolio; int int_bunit; int ccy; int unit; double amount; int int_settleId; int ext_settleId; String when; int status; vostro = 1; if( vostro == 1 ) { tran_ptr = Transaction.retrieve(22927); int_pfolio = 20018; int_bunit = 20006; ccy = 0; unit = 0; amount = 116.0; int_settleId = 20002; ext_settleId = 20060; when = "2/1/2007"; status = TRAN_STATUS_ENUM.TRAN_STATUS_NEW.toInt(); } else { tran_ptr = Transaction.retrieve(22081); int_pfolio = 20015; int_bunit = 20002; ccy = 0; unit = 0; amount = 777.0; int_settleId = 20047; ext_settleId = 20059; when = "2/1/2007"; status = TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); } retval = Instrument.createCallNoticeCashMovement(tran_ptr, int_pfolio, ccy, unit, amount, int_bunit, int_settleId, ext_settleId, when, status); }

### `createCallNoticeCashMovement`

```java
public static int createCallNoticeCashMovement( Transaction t, double amount, java.lang.String when) throws OException
```

The method will allow the ability to add cash instruments to a call notice account through a script. It has the same effect as adding a cash through the call notice blotter.

**Parameters**
- t - The call notice transction to base the cash transaction on.
- amount - The amount for the cash transaction.
- when - The settlement date of the cash transaction.

**Returns:** OLF_RETURN_SUCCEED on success and OLF_RETURN_APP_FAILURE when it failes

**Throws**
- OException

**AvsFunction:** INS_createCallNoticeCashMovementDefault

**Example:** package jvs.scripts; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class callNoticeSampleCash implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_ptr; int retval = 0; int vostro; double amount; String when; vostro = 1; if( vostro == 1 ) { tran_ptr = Transaction.retrieve(22927); amount = 116.0; when = "2/1/2007"; } else { tran_ptr = Transaction.retrieve(22081); amount = 777.0; when = "2/1/2007"; } retval = Instrument.createCallNoticeCashMovement(tran_ptr, amount, when); }

### `createCallNoticeCashMovement`

```java
public static int createCallNoticeCashMovement( Transaction t, double amount, java.lang.String when, int status) throws OException
```

The method will allow the ability to add cash instruments to a call notice account through a script. It has the same effect as adding a cash through the call notice blotter. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- t - The call notice transction to base the cash transaction on.
- amount - The amount for the cash transaction.
- when - The settlement date of the cash transaction.
- status - The status of the newly created cash transaction.

**Returns:** OLF_RETURN_SUCCEED on success and OLF_RETURN_APP_FAILURE when it failes

**Throws**
- OException

**AvsFunction:** INS_createCallNoticeCashMovementDefault

**Example:** package jvs.scripts; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class callNoticeSampleCash implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_ptr; int retval = 0; int vostro; double amount; String when; int status; vostro = 1; if( vostro == 1 ) { tran_ptr = Transaction.retrieve(22927); amount = 116.0; when = "2/1/2007"; status = TRAN_STATUS_ENUM.TRAN_STATUS_NEW.toInt(); } else { tran_ptr = Transaction.retrieve(22081); amount = 777.0; when = "2/1/2007"; status = TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); } retval = Instrument.createCallNoticeCashMovement(tran_ptr, amount, when, status); }

### `retrieveCallNoticeSettleDateAccountRate`

```java
public static double retrieveCallNoticeSettleDateAccountRate(long event_num) throws OException
```

Gets the settle date account rate for a Call Notice account based on a transaction event number. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- event_num - An event number

**Returns:** 0.0 on failure.

**Throws**
- OException

**AvsFunction:** INS_RetrieveCallNoticeSettleDateAccountRate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Find out the Util.runScriptot account balance for today int tran_num; long event_num = 122500; Transaction tran = Util.NULL_TRAN; Instrument ins; double dateBalance, accountRate, settleBalance, settleAccountRate; tran_num = 28349; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); } ins = tran.getInsFromTran(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nEvent Number: " + event_num); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.CALL_NOTICE_TOOLSET.toInt()){ settleAccountRate = Instrument.retrieveCallNoticeSettleDateAccountRate(event_num); OConsole.oprint("\nSettle Account Rate: " + settleAccountRate); OConsole.oprint("\n\nDate Specified: " + OCalendar.formatJd(OCalendar.today())); } //Cleanup tran.destroy(); } }

### `retrieveCallNoticeSettleDateBalance`

```java
public static double retrieveCallNoticeSettleDateBalance(long event_num) throws OException
```

Gets the settle date balance for a Call Notice account based on a transaction event number. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- event_num - An event number

**Returns:** 0.0 on failure.

**Throws**
- OException

**AvsFunction:** INS_RetrieveCallNoticeSettleDateBalance

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Find out the Util.runScriptot account balance for today int tran_num, ins_num; long event_num = 225500; Transaction tran = Util.NULL_TRAN; Instrument ins; double dateBalance, accountRate, settleBalance, settleAccountRate; tran_num = 28349; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.CALL_NOTICE_TOOLSET.toInt()){ settleBalance = Instrument.retrieveCallNoticeSettleDateBalance(event_num); OConsole.oprint("\nSettle Balance: " + settleBalance); settleAccountRate = Instrument.retrieveCallNoticeSettleDateAccountRate(event_num); OConsole.oprint("\nSettle Account Rate: " + settleAccountRate); OConsole.oprint("\n\nDate Specified: " + OCalendar.formatJd(OCalendar.today())); dateBalance = Instrument.retrieveCallNoticeSpecifiedDateBalance(ins_num, OCalendar.today()); OConsole.oprint("\nDate Balance: " + dateBalance); accountRate = Instrument.retrieveCallNoticeSpecifiedDateAccountRate(ins_num, OCalendar.today()); OConsole.oprint("\nDate Account Rate: " + accountRate); } //Cleanup tran.destroy(); } }

### `generateCallNoticeInterestPayment`

```java
public static Table generateCallNoticeInterestPayment(int ins_num) throws OException
```

Generates a Call Notice interest payment table for the given call notice instrument and generates the interest. ASSOCIATED_GUI_PROCESS: This method performs the process interest payment action from the Call Notice input screen. MINIMUM_SYSTEM_VERSION: V101R1 SECURITY: No Security Privileges. SPECIFIC_CONTEXT: This method only works on Call Notice Instruments.

**Parameters**
- ins_num - Instrument number for the Call Notice instrument.

**Returns:** Returns a table of the processed interest payments on success. A NULL table on failure.

**Throws**
- OException - An exception is thrown if the generated payments cannot be successfully saved to the database.

**AvsFunction:** SCRIPT_INS_GenerateCallNoticeInterestPayment

**Example:** import com.olf.openjvs.*; public class testScript implements IScript { public void execute(IContainerContext context) throws OException { int ins_num = 26124; Table processedPayments = null; try { processedPayments = Instrument.generateCallNoticeInterestPayment(ins_num); if (processedPayments != null) { processedPayments.viewTable(); } } catch (OException x) { OConsole.print("\nScript Failed: " + x.toString() + "\n"); } finally { if (processedPayments != null) processedPayments.destroy(); } } }

### `generateCallNoticeInterestPayment`

```java
public static Table generateCallNoticeInterestPayment(int ins_num, int underlying_ins_num) throws OException
```

Generates a Call Notice interest payment table for the given call notice instrument and generates the interest. ASSOCIATED_GUI_PROCESS: This method performs the process interest payment action from the Call Notice input screen. MINIMUM_SYSTEM_VERSION: V101R1 SECURITY: No Security Privileges. SPECIFIC_CONTEXT: This method only works on Call Notice Instruments.

**Parameters**
- ins_num - Instrument number for the Call Notice instrument.
- underlying_ins_num - The ins num for the cash holding instrument used for a CN multileg deal.

**Returns:** Returns a table of the processed interest payments on success. A NULL table on failure.

**Throws**
- OException - An exception is thrown if the generated payments cannot be successfully saved to the database.

**AvsFunction:** SCRIPT_INS_GenerateCallNoticeInterestPayment

**Example:** import com.olf.openjvs.*; public class testScript implements IScript { public void execute(IContainerContext context) throws OException { int ins_num = 26124; Table processedPayments = null; try { processedPayments = Instrument.generateCallNoticeInterestPayment(ins_num, 0); if (processedPayments != null) { processedPayments.viewTable(); } } catch (OException x) { OConsole.print("\nScript Failed: " + x.toString() + "\n"); } finally { if (processedPayments != null) processedPayments.destroy(); } } }

### `generateCallNoticeInterestPayment`

```java
public static Table generateCallNoticeInterestPayment(int ins_num, int underlying_ins_num, int allow_early_interest) throws OException
```

Generates a Call Notice interest payment table for the given call notice instrument and generates the interest. ASSOCIATED_GUI_PROCESS: This method performs the process interest payment action from the Call Notice input screen. MINIMUM_SYSTEM_VERSION: V101R1 SECURITY: No Security Privileges. SPECIFIC_CONTEXT: This method only works on Call Notice Instruments.

**Parameters**
- ins_num - Instrument number for the Call Notice instrument.
- underlying_ins_num - The ins num for the cash holding instrument used for a CN multileg deal.
- allow_early_interest - Flag to allow for the processing of interest prior to the payment date.

**Returns:** Returns a table of the processed interest payments on success. A NULL table on failure.

**Throws**
- OException - An exception is thrown if the generated payments cannot be successfully saved to the database.

**AvsFunction:** SCRIPT_INS_GenerateCallNoticeInterestPayment

**Example:** import com.olf.openjvs.*; public class testScript implements IScript { public void execute(IContainerContext context) throws OException { int ins_num = 26124; Table processedPayments = null; try { processedPayments = Instrument.generateCallNoticeInterestPayment(ins_num, 0, 1); if (processedPayments != null) { processedPayments.viewTable(); } } catch (OException x) { OConsole.print("\nScript Failed: " + x.toString() + "\n"); } finally { if (processedPayments != null) processedPayments.destroy(); } } }

### `ins_type_is_commodity_financial`

```java
public static boolean ins_type_is_commodity_financial(int base_ins_type) throws OException
```

This determines if an instrument type is a commodity financial instrument type. Note: You must pass it a base instrument type in order to work. MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- base_ins_type - The base ins type to determine if it is a commodity financial type.

**Returns:** This method returns true if the instrument type it receives is a commodity financial type, false otherwise.

**Throws**
- OException

**AvsFunction:** is_commodity_financial_ins_type

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num = 48009; Transaction tran = Transaction.retrieve(tran_num); int ins_type = tran.getInsType(); int base_ins_type = Instrument.getBaseInsType(ins_type); bool isFinancialInsType = Instrument.ins_type_is_commodity_financial(base_ins_type); if (isFinancialInsType) OConsole.oprint("Transaction " + tran_num + " is a Commodity Financial Instrument\n"); else OConsole.oprint("Transaction " + tran_num + " is NOT a Commodity Financial Instrument\n"); tran.destroy(); } }

### `ins_type_is_comm_fee`

```java
public static boolean ins_type_is_comm_fee(int ins_type) throws OException
```

This determines if an instrument type is a commodity fee instrument type. MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- ins_type - The ins type to determine if it is a commodity fee type.

**Returns:** This method returns true if the instrument type it receives is a commodity fee type, false otherwise.

**Throws**
- OException

**AvsFunction:** ins_type_is_comm_fee

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num = 48009; Transaction tran = Transaction.retrieve(tran_num); int ins_type = tran.getInsType(); bool isFeeInsType = Instrument.ins_type_is_comm_fee(ins_type); if (isFeeInsType) OConsole.oprint("Transaction " + tran_num + " is a Commodity Fee Instrument\n"); else OConsole.oprint("Transaction " + tran_num + " is NOT a Commodity Fee Instrument\n"); tran.destroy(); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; try { ins = Instrument.retrieve(ins_num); ins.prepareForPricing(); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } finally } ins.destroy(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ins_num = 3128; Instrument insDataCopy, insData = Util.NULL_INS_DATA; try { insData = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } insDataCopy = insData.copy(); insDataCopy.setDailyVolume(50000.0); insData.destroy(); insDataCopy.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Various Instrument information int tran_num, ins_num, numSides; Table header_tbl, holiday_tbl, ias_tbl, vr_tbl; Transaction tran = Util.NULL_TRAN; Instrument ins = Util.NULL_INS_DATA; ins_num = 31896; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } tran_num = ins.getTranNum(); try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\n>Reference: " + ins.getReference()); header_tbl = ins.headerToTable() ; holiday_tbl = ins.holidayToTable(); ias_tbl = ins.iasDataToTable(); vr_tbl = ins.iasVrToTable(); if (header_tbl.getNumRows() > 0){ header_tbl.viewTable(); } else { OConsole.oprint("\nNo INS Header Data"); } if (holiday_tbl.getNumRows() > 0){ holiday_tbl.viewTable(); } else { OConsole.oprint("\nNo Holiday Data"); } if (ias_tbl.getNumRows() > 0){ ias_tbl.viewTable(); } else { OConsole.oprint("\nNo Index Amortizing Swap Details"); } if (vr_tbl.getNumRows() > 0){ vr_tbl.viewTable(); } else { OConsole.oprint("\nNo Index Amortizing Swap VR Details"); } header_tbl.destroy(); holiday_tbl.destroy(); ias_tbl.destroy(); vr_tbl.destroy(); tran.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num; Table resetHoliday, logCash, miscIns, option_tbl, param_tbl; ins_num = 31567; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.NULL_INS_DATA; } ins.prepareForPricing(); ins.computeResetCompoundedAmount(); resetHoliday = ins.resetToTable(); if (resetHoliday.getNumRows() > 0){ resetHoliday.viewTable(); } resetHoliday.destroy(); logCash = ins.logcashToTable(); if (logCash.getNumRows() > 0){ logCash.viewTable(); } logCash.destroy(); miscIns = ins.miscInsToTable(); if (miscIns.getNumRows() > 0){ miscIns.viewTable(); } miscIns.destroy(); option_tbl = ins.optionToTable(); if (option_tbl.getNumRows() > 0){ option_tbl.viewTable(); } option_tbl.destroy(); param_tbl = ins.miscInsToTable(); if (param_tbl.getNumRows() > 0){ param_tbl.viewTable(); } param_tbl.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num; Table resetHoliday, logCash, miscIns, option_tbl, param_tbl; ins_num = 31567; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); } ins.prepareForPricing(); ins.computeResetCompoundedAmount(); resetHoliday = ins.resetToTable(); if (resetHoliday.getNumRows() > 0){ resetHoliday.viewTable(); } resetHoliday.destroy(); logCash = ins.logcashToTable(); if (logCash.getNumRows() > 0){ logCash.viewTable(); } logCash.destroy(); miscIns = ins.miscInsToTable(); if (miscIns.getNumRows() > 0){ miscIns.viewTable(); } miscIns.destroy(); option_tbl = ins.optionToTable(); if (option_tbl.getNumRows() > 0){ option_tbl.viewTable(); } option_tbl.destroy(); param_tbl = ins.miscInsToTable(); if (param_tbl.getNumRows() > 0){ param_tbl.viewTable(); } param_tbl.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num; Table resetHoliday, logCash, miscIns, option_tbl, param_tbl; ins_num = 31567; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } ins.prepareForPricing(); ins.computeResetCompoundedAmount(); resetHoliday = ins.resetToTable(); if (resetHoliday.getNumRows() > 0){ resetHoliday.viewTable(); } resetHoliday.destroy(); logCash = ins.logcashToTable(); if (logCash.getNumRows() > 0){ logCash.viewTable(); } logCash.destroy(); miscIns = ins.miscInsToTable(); if (miscIns.getNumRows() > 0){ miscIns.viewTable(); } miscIns.destroy(); option_tbl = ins.optionToTable(); if (option_tbl.getNumRows() > 0){ option_tbl.viewTable(); } option_tbl.destroy(); param_tbl = ins.miscInsToTable(); if (param_tbl.getNumRows() > 0){ param_tbl.viewTable(); } param_tbl.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_pointer; Instrument ins_pointer; Table the_profile_table, the_physcash_table, the_tran_table; tran_pointer = Transaction.defaultTranForUniqueToolset(TOOLSET_ENUM.SWAP_TOOLSET.toInt()); ins_pointer = tran_pointer.getInsFromTran(); // These functions are very memory intesive, which is bad. // They create tables, which then need to be destoyed. // The TRANF_GetField family of functions should be used instead. the_profile_table = ins_pointer.profileToTable(); the_physcash_table = ins_pointer.physcashToTable(); the_tran_table = ins_pointer.tranToTable(); the_profile_table.viewTable(); the_physcash_table.viewTable(); the_tran_table.viewTable(); the_profile_table.destroy(); the_physcash_table.destroy(); the_tran_table.destroy(); tran_pointer.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num; Table resetHoliday, logCash, miscIns, option_tbl, param_tbl; ins_num = 31567; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } ins.prepareForPricing(); ins.computeResetCompoundedAmount(); resetHoliday = ins.resetToTable(); if (resetHoliday.getNumRows() > 0){ resetHoliday.viewTable(); } resetHoliday.destroy(); logCash = ins.logcashToTable(); if (logCash.getNumRows() > 0){ logCash.viewTable(); } logCash.destroy(); miscIns = ins.miscInsToTable(); if (miscIns.getNumRows() > 0){ miscIns.viewTable(); } miscIns.destroy(); option_tbl = ins.optionToTable(); if (option_tbl.getNumRows() > 0){ option_tbl.viewTable(); } option_tbl.destroy(); param_tbl = ins.miscInsToTable(); if (param_tbl.getNumRows() > 0){ param_tbl.viewTable(); } param_tbl.destroy(); ins.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num; Table resetHoliday; ins_num = 31567; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } resetHoliday = ins.resetHolidayToTable(); resetHoliday.viewTable(); resetHoliday.destroy(); ins.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num, new_ins_num = 0; Table ins_tbl; ins_num = 31896; try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); Util.exitFail(); } if (Instrument.isNull(ins) == 0){ try { new_ins_num = ins.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_PENDING); // Create new ins w/ tran_status to pending } catch (OException exception){ OConsole.oprint("Failure to insert by status."); ins.destroy(); Util.exitFail(); } OConsole.oprint("\nRetrieved Instrument Copy, and creating new Instrument"); } else { OConsole.oprint("\nRetrieved Instrument Copy is null, no copy made"); } if (new_ins_num > 0){ OConsole.oprint("\nInstrument Num: " + new_ins_num); ins_tbl = ins.insToTableRaw(); // Make ins viewable as a table (ins.insToTable() should be used instead) ins_tbl.viewTable(); ins_tbl.destroy(); } else { OConsole.oprint("\nNew Instrument copy failed"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num, new_ins_num = 0; Table ins_tbl; ins_num = 31896; try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); Util.exitFail(); } if (Instrument.isNull(ins) == 0){ new_ins_num = ins.insert(); // Create new ins w/ tran_status to new OConsole.oprint("\nRetrieved Instrument Copy, and creating new Instrument"); } else { OConsole.oprint("\nRetrieved Instrument Copy is null, no copy made"); } if (new_ins_num > 0){ OConsole.oprint("\nInstrument Num: " + new_ins_num); ins_tbl = ins.insToTable(); // Make ins viewable as a table ins_tbl.viewTable(); ins_tbl.destroy(); } else { OConsole.oprint("\nNew Instrument copy failed"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran_data = Util.NULL_TRAN; Instrument ins_data; Table tran_schedule_details_table; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins_data = tran_data.getInsFromTran(); tran_schedule_details_table = ins_data.tranScheduleDetailToTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Use argT for Op Service from deal Table argT = context.getArgumentsTable(); Table deals = argT.getTable(1, 1); int tran_num = deals.getInt(1, 1); // Or set tran_num directly for test deal Transaction tran_data = Util.NULL_TRAN; Instrument ins_data; Table tran_schedule_details_table; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins_data = tran_data.getInsFromTran(); // Set parameter to appropriate value tran_schedule_details_table = ins_data.tranScheduleDetailForProfileToTable(0); tran_schedule_details_table.viewTable(); tran_schedule_details_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Use argT for Op Service from deal Table argT = context.getArgumentsTable(); Table deals = argT.getTable(1, 1); int tran_num = deals.getInt(1, 1); // Or set tran_num directly for test deal Transaction tran_data = Util.NULL_TRAN; Instrument ins_data; Table tran_schedule_details_table; ODateTime ref_date = ODateTime.dtNew(); ref_date.setDate(39220); // Day in the profile desired - make appropriate value, 5/10/2007 ref_date.setTime(0); // midnight of the time zone of the deal try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins_data = tran_data.getInsFromTran(); tran_schedule_details_table = ins_data.tranScheduleDetailForProfileToTable(ref_date); tran_schedule_details_table.viewTable(); tran_schedule_details_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran_data = Util.NULL_TRAN; Instrument ins_data; Table tran_schedule_table; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins_data = tran_data.getInsFromTran(); tran_schedule_table = ins_data.tranScheduleToTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran_data = Util.NULL_TRAN; Instrument ins_data; Table price_band_table; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins_data = tran_data.getInsFromTran(); price_band_table = ins_data.priceBandToTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran_data = Util.NULL_TRAN; Instrument ins_data; Table pwr_phys_param_table; tran_num = 10000; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins_data = tran_data.getInsFromTran(); pwr_phys_param_table = ins_data.pwrPhysParamToTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran_data = Util.NULL_TRAN; Instrument ins_data; Table my_table; tran_num = 26097; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins_data = tran_data.getInsFromTran(); ins_data.prepareForPricing(); my_table = ins_data.pwrHourlyPricingDetailsToTable(); my_table.viewTable(); my_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; Transaction tran_data = Util.NULL_TRAN; Instrument ins_data; Table my_table; tran_num = 26097; try { tran_data = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins_data = tran_data.getInsFromTran(); ins_data.prepareForPricing(); my_table = ins_data.pwrDailyPricingDetailsToTable(); my_table.viewTable(); my_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int intRet, side1 = 0, ins_num = 8312; Instrument insBond = Util.NULL_INS_DATA; try { insBond = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } intRet = insBond.removeCflowData(side1); insBond.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table test; Transaction tran = Util.NULL_TRAN; Instrument ins_data; int retval, tran_num = 23408; test = Table.tableNew(); try { tran = Transaction.retrieve(23408); } catch (OException exception){ OConsole.oprint(tran_num); test.destroy(); Util.exitFail(); } ins_data = tran.getInsFromTran(); test = ins_data.tranToTable(); test.viewTable(); retval = ins_data.amendValidated(); OConsole.oprint("\namended = " + retval); test.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num, new_ins_num = 0; Table ins_tbl; ins_num = 31896; try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of transaction " + ins_num); Util.exitFail(); } if (Instrument.isNull(ins) == 0){ ins.setReference("Pending Copy of Ins#31896"); try { new_ins_num = ins.insertByStatusNoRegen(TRAN_STATUS_ENUM.TRAN_STATUS_PENDING); // Create new ins w/ tran_status to new } catch (OException exception){ OConsole.oprint("Failure to insert by status."); Util.exitFail(); } OConsole.oprint("\nRetrieved Instrument Copy, and creating new Instrument"); } else { OConsole.oprint("\nRetrieved Instrument Copy is null, no copy made"); } if (new_ins_num > 0){ OConsole.oprint("\nInstrument Num: " + new_ins_num); ins_tbl = ins.insToTable(); // Make ins viewable as a table ins_tbl.viewTable(); ins_tbl.destroy(); } else { OConsole.oprint("\nNew Instrument copy failed"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Settle date of the instrument in memory int retval, tran_num, new_settle_date, numOfSides; String settle_date; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 40725; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.NULL_TRAN; } ins = tran.getInsFromTran(); OConsole.oprint("\n\nTransaction Num: " + tran_num); numOfSides = tran.getNumParams(); for (int side = 0; side < numOfSides; side++){ OConsole.oprint("\nSide: " + (side + 1)); settle_date = tran.getField(TRANF_FIELD.TRANF_SETTLE_DATE.toInt(), side); OConsole.oprint("\n>Original Settle Date: " + settle_date); } OConsole.oprint("\n\n****Changing Settle Date...."); new_settle_date = 39860; retval = ins.setSettleDate(new_settle_date); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("SUCCESSFUL****"); } else { OConsole.oprint("FAILED****"); } for (int side = 0; side < numOfSides; side++){ OConsole.oprint("\nSide: " + (side + 1)); settle_date = tran.getField(TRANF_FIELD.TRANF_SETTLE_DATE.toInt(), side); OConsole.oprint("\n>New Current Settle Date: " + settle_date); } tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the start of Instrument loaded in memory int numSides, tran_num, retval, ins_num, start_date, new_start_date; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 41312; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nOriginal Start Dates"); //Iterate through each side for (int x = 1; x <= numSides; x++){ OConsole.oprint("\nSide: " + x); start_date = ins.getStartDate(x); OConsole.oprint("\n>Start Date: " + OCalendar.formatJd(start_date)); } new_start_date = 39859; retval = ins.setStartDate(new_start_date); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\n\nSuccessfully Set Start Date on both sides to: " + OCalendar.formatJd(new_start_date)); OConsole.oprint("\nNew Current Start Dates"); //Iterate through each side for (int x = 1; x <= numSides; x++){ OConsole.oprint("\nSide: " + x); start_date = ins.getStartDate(x); OConsole.oprint("\n>Start Date: " + OCalendar.formatJd(start_date)); } } else { OConsole.oprint("\nUnsuccessful attempt to set the Start Date"); } //Cleanup tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Front Roll Date of the instrument in memory int retval, tran_num, new_roll_date; String roll_date; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 37549; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); OConsole.oprint("\n\nTransaction Num: " + tran_num); roll_date = tran.getField(TRANF_FIELD.TRANF_FROLL_DATE.toInt()); OConsole.oprint("\n>Original Front Roll Date: " + roll_date); OConsole.oprint("\nChanging Front Roll Date..."); new_roll_date = 39939; retval = ins.setFrontRollDate(new_roll_date); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("SUCCESSFUL"); } else { OConsole.oprint("FAILED"); } roll_date = tran.getField(TRANF_FIELD.TRANF_FROLL_DATE.toInt()); OConsole.oprint("\n>New Current Front Roll Date: " + roll_date); tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the maturity of Instrument loaded in memory int numSides, tran_num, retval, ins_num, mat_date, new_mat_date; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 41312; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nOriginal Maturity Dates"); //Iterate through each side for (int x = 1; x <= numSides; x++){ OConsole.oprint("\nSide: " + x); mat_date = ins.getMatDate(x); OConsole.oprint("\n>Maturity Date: " + OCalendar.formatJd(mat_date)); } new_mat_date = 39859; retval = ins.setMatDate(new_mat_date); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\n\nSuccessfully Set Maturity Date on both sides to: " + OCalendar.formatJd(new_mat_date)); OConsole.oprint("\nNew Current Maturity Dates"); //Iterate through each side for (int x = 1; x <= numSides; x++){ OConsole.oprint("\nSide: " + x); mat_date = ins.getMatDate(x); OConsole.oprint("\n>Maturity Date: " + OCalendar.formatJd(mat_date)); } } else { OConsole.oprint("\nUnsuccessful attempt to set the Maturity Date"); } //Cleanup tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Settle date of the instrument in memory int retval, tran_num, numOfSides; String settle_date, new_settle_date; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 40725; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); OConsole.oprint("\n\nTransaction Num: " + tran_num); numOfSides = tran.getNumParams(); for (int side = 0; side < numOfSides; side++){ OConsole.oprint("\nSide: " + (side + 1)); settle_date = tran.getField(TRANF_FIELD.TRANF_SETTLE_DATE.toInt(), side); OConsole.oprint("\n>Original Settle Date: " + settle_date); } OConsole.oprint("\n\nChanging Settle Date..."); new_settle_date = "3m"; retval = ins.setSymbolicSettleDate(new_settle_date); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("SUCCESSFUL"); } else { OConsole.oprint("FAILED"); } for (int side = 0; side < numOfSides; side++){ OConsole.oprint("\nSide: " + (side +1)); settle_date = tran.getField(TRANF_FIELD.TRANF_SETTLE_DATE.toInt(), side); OConsole.oprint("\n>New Current Settle Date: " + settle_date); } tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the start date of Instrument loaded in memory int numSides, tran_num, retval, ins_num, start_date; String new_start_date; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 41312; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nTrade Date: " + tran.getField(TRANF_FIELD.TRANF_TRADE_DATE.toInt())); OConsole.oprint("\nOriginal Start Dates"); //Iterate through each side for (int x = 1; x <= numSides; x++){ OConsole.oprint("\nSide: " + x); start_date = ins.getStartDate(x); OConsole.oprint("\n>Start Date: " + OCalendar.formatJd(start_date)); } new_start_date = "6m"; //Based on Trade Date retval = ins.setSymbolicStartDate(new_start_date); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\n\nSuccessfully Set Start Date on both sides to: " + new_start_date); OConsole.oprint("\nNew Current Start Dates"); //Iterate through each side for (int x = 1; x <= numSides; x++){ OConsole.oprint("\nSide: " + x); start_date = ins.getStartDate(x); OConsole.oprint("\n>Start Date: " + OCalendar.formatJd(start_date)); } } else { OConsole.oprint("\nUnsuccessful attempt to set the Start Date"); } //Cleanup tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the maturity date of Instrument loaded in memory int numSides, tran_num, retval, ins_num, trade_date; String smat_date, new_smat_date; Transaction tran = Util.NULL_TRAN; Instrument ins = Util.NULL_INS_DATA; tran_num = 41312; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); //Retrieve Copy for Insertion try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); Util.exitFail(); } numSides = tran.getNumParams(); trade_date = tran.getFieldInt(TRANF_FIELD.TRANF_TRADE_DATE.toInt()); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nTrade Date: " + OCalendar.formatJd(trade_date)); OConsole.oprint("\nOriginal Symbolic Maturity Dates"); //Iterate through each side for (int x = 0; x < numSides; x++){ OConsole.oprint("\nSide: " + (x + 1)); smat_date = Instrument.retrieveSymbolicMaturityDate(ins_num, x); OConsole.oprint("\n>Symbolic Maturity Date: " + smat_date); } new_smat_date = "6m"; retval = ins.setSymbolicMatDate(new_smat_date); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\n\nSuccessfully Set Symbolic Maturity Date on both sides to: " + new_smat_date); //Create new instrument with same deal properties and new symbolic dates try { ins_num = ins.insertByStatusNoRegen(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } OConsole.oprint("\nNew Ins Number: " + ins_num); OConsole.oprint("\nNew Current Symbolic Maturity Dates"); //Iterate through each side for (int x = 0; x < numSides; x++){ OConsole.oprint("\nSide: " + (x + 1)); smat_date = Instrument.retrieveSymbolicMaturityDate(ins_num, x); OConsole.oprint("\n>Symbolic Maturity Date: " + smat_date); } } else { OConsole.oprint("\nUnsuccessful attempt to set the Maturity Date"); } //Cleanup tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int NUM_DEALS, today, date, ins_num, notional; double rate; String log_file, reference, msg; Table ins_tbl; Instrument ins_data = Util.NULL_INS_DATA; today = OCalendar.today(); log_file = "Unique_stress_error_LOG"; Util.errorInitLog(log_file); Util.errorWriteString(log_file, "START : SUB -> Deal Insert <-"); // Get the Loan Template from the database ins_tbl = Table.tableNew(); try { DBaseTable.loadFromDbWithSQL(ins_tbl, "ins_num", "ab_tran", "reference = 'Loan Sample'"); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ins.destroy(); Util.exitFail(); } if (ins_tbl.getNumRows() < 1){ Util.errorWriteString(log_file, "bad reference, no template found"); Util.exitFail(); } ins_num = ins_tbl.getInt("ins_num", 1); ins_tbl.destroy(); date = today + 10; rate = .05; NUM_DEALS = 2; for (int i = 1; i < NUM_DEALS; i++){ try { ins_data = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); Util.exitFail(); } if (Instrument.isNull(ins_data) == 1){ msg = "ERROR : FATAL -> Unable to Retrieve Template Instrument for Ins Num = " + ins_num + " <-"; Util.errorWriteString(log_file, msg); Util.exitFail(); } reference = "StressLoan-" + i; ins_data.setReference(reference); notional = 1000000 + i; ins_data.setNotnl(notional); ins_data.setDefaultSymbolicDates(); ins_data.setMatDate(date); if (date > today + (3 * 360)){ date = today + 10; } else { date = date + 5; } ins_data.setFixedRate(rate); if (rate > .09){ rate = .06; } else { rate = rate +.001; } try { ins_num = ins_data.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException exception){ OConsole.oprint("Insert by status failed."); ins_data.destroy(); Util.exitFail(); } ins_data.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the First Reset of the instrument in memory int retval, tran_num, side; double new_first_reset; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 31321; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); OConsole.oprint("\n\nTransaction Num: " + tran_num); side = 2; OConsole.oprint("\nSide: " + side); OConsole.oprint("\n Changing First Reset...."); new_first_reset = 8.01; retval = ins.setFirstResetOnSide(side, new_first_reset); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("SUCCESSFUL"); } else { OConsole.oprint("FAILED"); } tran.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double fixed_rate_set, fixed_rate_retrieved; int ins_num = 20648; Instrument ins_pointer = Util.NULL_INS_DATA; fixed_rate_set = 7.65432; try { ins_pointer = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); Util.exitFail(); } ins_pointer.setFixedRate(fixed_rate_set); fixed_rate_retrieved = ins_pointer.getFixedRate(); OConsole.oprint("\n" + "Retrieved fixed rate: " + fixed_rate_retrieved); ins_pointer.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Rates of the instrument in memory int retval, tran_num, numOfSides; double rate, new_rate; Instrument ins; Transaction tran = Util.NULL_TRAN; tran_num = 29484; try { tran = Transaction.retrieveCopy(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); OConsole.oprint("\n\nTransaction Num: " + tran_num); rate = 0.0; new_rate = 5.0; numOfSides = tran.getNumParams(); for (int side = 1; side <= numOfSides; side++){ OConsole.oprint("\n\nSide: " + side); rate = ins.getRateForSide(side); OConsole.oprint("\n>Original Rate: " + rate); OConsole.oprint("\n Changing Rate...."); retval= ins.setRateOnSide(side, new_rate); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("SUCCESSFUL"); } else { OConsole.oprint("FAILED"); } rate = ins.getRateForSide(side); OConsole.oprint("\n>New Current Rate: " + rate); } tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve Instrument Information int numSides, tran_num, retval, ins_num; double notnl, new_notnl; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 41312; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nOriginal Notnl"); //Iterate through each side for (int x = 1; x <= numSides; x++){ OConsole.oprint("\nSide: " + x); notnl = ins.getNotnlForSide(numSides); OConsole.oprint("\n>Notional: " + notnl); } new_notnl = 50.00; retval = ins.setNotnl(new_notnl); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\n\nSuccessfully Set Notional on both sides to: " + new_notnl); OConsole.oprint("\nNew Current Notional"); //Iterate through each side for (int x = 1; x <= numSides; x++){ OConsole.oprint("\nSide: " + x); notnl = ins.getNotnlForSide(numSides); OConsole.oprint("\n>Notional: " + notnl); } } else { OConsole.oprint("\nUnsuccessful attempt to set the Notional"); } //Cleanup tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Period Volume of the instrument in memory int retval, tran_num; Transaction tran = Util.NULL_TRAN; Instrument ins; String period_volume; double new_period_volume; //Deal from parameter table where notnl isn't 0 and //daily volume flag set to 1(notnl is period volume) tran_num = 37549; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); OConsole.oprint("\n\nTransaction Num: " + tran_num); period_volume = tran.getField(TRANF_FIELD.TRANF_NOTNL.toInt()); OConsole.oprint("\n>Original Period Volume: " + period_volume); OConsole.oprint("\nChanging Period Volume..."); new_period_volume = 20000000.0; retval = ins.setPeriodVolume(new_period_volume); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("SUCCESSFUL"); } else { OConsole.oprint("FAILED"); } period_volume = tran.getField(TRANF_FIELD.TRANF_NOTNL.toInt()); OConsole.oprint("\n>New Current Period Volume: " + period_volume); tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Daily Volume of the transaction in memory int numOfSides, tran_num; Transaction tran = Util.NULL_TRAN; Instrument ins = Util.NULL_INS_DATA; String dVol; tran_num = 34738; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins.setDailyVolume(50000.0); numOfSides = tran.getNumParams(); for (int side = 0; side < numOfSides; side++){ OConsole.oprint("\nSide: " + side); dVol = tran.getField(TRANF_FIELD.TRANF_DAILY_VOLUME.toInt(), side); if (Str.iEqual(dVol, "") == 1){ dVol = "N/A"; } OConsole.oprint("\n>Daily Volume: " + dVol); } tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Yld Basis of Instrument loaded in memory int numSides, tran_num, retval, ins_num, yld_basis, new_yld_basis; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 29775; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nTrade Date: " + tran.getField(TRANF_FIELD.TRANF_TRADE_DATE.toInt())); OConsole.oprint("\nOriginal Yield Basis"); //Iterate through each side for (int x = 0; x < numSides; x++){ OConsole.oprint("\nSide: " + (x + 1)); yld_basis = tran.getFieldInt(TRANF_FIELD.TRANF_YIELD_BASIS.toInt(), x); OConsole.oprint("\n>Yield Basis: " + yld_basis + "(" + Ref.getName(SHM_USR_TABLES_ENUM.YIELD_BASIS_TABLE, yld_basis) + ")"); } new_yld_basis = 34; //Based on yield_basis table retval = ins.setYldBasis(new_yld_basis); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\n\nSuccessfully Set Yielld Basis on all sides to: " + new_yld_basis + "(" + Ref.getName(SHM_USR_TABLES_ENUM.YIELD_BASIS_TABLE, new_yld_basis) + ")"); OConsole.oprint("\nNew Current Yield Basis"); //Iterate through each side for (int x = 0; x < numSides; x++){ OConsole.oprint("\nSide: " + (x + 1)); yld_basis = tran.getFieldInt(TRANF_FIELD.TRANF_YIELD_BASIS.toInt(), x); OConsole.oprint("\n>Yield Basis: " + yld_basis + "(" + Ref.getName(SHM_USR_TABLES_ENUM.YIELD_BASIS_TABLE, yld_basis) + ")"); } } else { OConsole.oprint("\nUnsuccessful attempt to set the Yield Basis"); } //Cleanup tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ins_num; Instrument ins_data = Util.NULL_INS_DATA; ins_num = 22703; try { ins_data = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } ins_data.setReference("INS TEST"); ins_data.setFirstResetOnSide(2, 0.005); ins_data.setFloatSpd(0.0001); ins_data.setPeriodVolume(15000); ins_data.setPymtDateOffset("1d") ; ins_data.setPymtDateOffsetOnSide(2, "2d"); ins_data.setDefaultSymbolicDates(); ins_data.setSymbolicSettleDate("1m"); ins_data.setSymbolicStartDate("1d"); ins_data.setSymbolicMatDate("1y"); ins_data.setYldBasis(1); ins_data.setPymtPeriod(90); ins_data.setRateOnSide(1, 0.005); //retval = ins_data.setCompAndPymtPeriod(comp_period, pymt_period); ins_data.regen(); try { ins_num = ins_data.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve Instrument information int numSides, tran_num, retval, ins_num; Transaction tran = Util.NULL_TRAN; Instrument ins; double dFloatSpread, new_flt_spd; tran_num = 41312; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\n\nOriginal Float Side"); //Iterate through each side for (int x = 1; x <= numSides; x++){ //Only get the Float Spread if the Side is Float if (Str.iEqual(tran.getField(TRANF_FIELD.TRANF_FX_FLT.toInt(), x), "Float") == 1){ dFloatSpread = ins.getFloatSpread(x); OConsole.oprint("\nSide " + x + ": " + dFloatSpread); } else { OConsole.oprint("\nNot a Float Side"); } } new_flt_spd = 2.0; retval = ins.setFloatSpd(new_flt_spd); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\n\nSuccessfully Set Float Spread on both sides to: " + new_flt_spd); OConsole.oprint("\nNew Current Float Side"); //Iterate through each side for (int x = 1; x <= numSides; x++){ //Only get the Float Spread if the Side is Float if (Str.iEqual(tran.getField(TRANF_FIELD.TRANF_FX_FLT.toInt(), x), "Float") == 1){ dFloatSpread = ins.getFloatSpread(x); OConsole.oprint("\nSide "+x+": "+dFloatSpread); } else { OConsole.oprint("\nNot a Float Side"); } } } else { OConsole.oprint("\nUnsuccessful attempt to set the Float Spread"); } //Cleanup tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Instrument information int tran_num, ins_num, retval, numOfSides; Transaction tran = Util.NULL_TRAN; Instrument ins = Util.NULL_INS_DATA; tran_num = 37658; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); numOfSides = tran.getNumParams(); for (int x = 1; x <= numOfSides; x++){ OConsole.oprint("\nSide: " + x); OConsole.oprint("\n>Payment Period: " + ins.getPymtPeriod(x)); OConsole.oprint("\n>Compounding Period: " + ins.getCompOnlyPeriod(x)); } try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); tran.destroy(); } retval = ins.setCompAndPymtPeriod(2, 60); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\n\nCompounding and Payments Periods Set Successfully "); try { ins.insertByStatusNoRegen(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException exception){ OConsole.oprint("Failed to insert by status."); tran.destroy(); ins.destroy(); Util.exitFail(); } ins_num = ins.getInsNum(); OConsole.oprint("\nNew Deal Number: " + ins.getDealNum()); OConsole.oprint("\nNew Instrument Number: " + ins_num); numOfSides = tran.getNumParams(); for (int x = 1; x <= numOfSides; x++){ OConsole.oprint("\nSide: " + x); OConsole.oprint("\n>Payment Period: " + ins.getPymtPeriod(x)); OConsole.oprint("\n>Compounding Period: " + ins.getCompOnlyPeriod(x)); } } else { OConsole.oprint("\nUnsuccessful in setting Compounding and Payments Periods"); } //Destroy new deal's instrument pointer ins.destroy(); //Destroy original deal's instrument pointer tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Instrument information int tran_num, ins_num, retval, newTerm; Transaction tran = Util.NULL_TRAN; Instrument ins; String amortPeriod; tran_num = 29011; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); amortPeriod = tran.getField(TRANF_FIELD.TRANF_AMORTIZATION_TERM.toInt()); OConsole.oprint("\nAmortization Period: " + amortPeriod); newTerm = 3600; //10 year Amortization based on 360 days per year retval = ins.setAmortizationTerm(newTerm); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nFailed to Set the Amortization Term to: " + newTerm + " days"); } else { OConsole.oprint("\nSuccessfully Set the Amortization Term to :" + newTerm + " days"); } amortPeriod = tran.getField(TRANF_FIELD.TRANF_AMORTIZATION_TERM.toInt()); OConsole.oprint("\nNew Current Amortization Period: " + amortPeriod); tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Pymt Offset of the instrument in memory int retval, tran_num, numSides; Transaction tran = Util.NULL_TRAN; Instrument ins; String pymt_offset, new_pymt_offset; tran_num = 37549; try { tran = Transaction.retrieveCopy(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); OConsole.oprint("\n\nTransaction Num: " + tran_num); numSides = tran.getNumParams(); for (int x = 0; x < numSides; x++){ OConsole.oprint("\nSide: " + (x + 1)); pymt_offset = tran.getField(TRANF_FIELD.TRANF_PYMT_DATE_OFFSET.toInt()); OConsole.oprint("\n>Original Payment Offset: " + pymt_offset); OConsole.oprint("\nChanging Payment Offset..."); new_pymt_offset = "3m"; retval = ins.setPymtDateOffsetOnSide((x + 1), new_pymt_offset); if (Str.iEqual(new_pymt_offset, tran.getField(TRANF_FIELD.TRANF_PYMT_DATE_OFFSET.toInt(), x)) == 1){ OConsole.oprint("SUCCESSFUL"); OConsole.oprint("\n>New Current Payment Offset: " + tran.getField(TRANF_FIELD.TRANF_PYMT_DATE_OFFSET.toInt(), x)); } else { OConsole.oprint("FAILED"); } } tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Pymt Offset of the instrument in memory int retval, tran_num; Transaction tran = Util.exitFail(); Instrument ins; String pymt_offset, new_pymt_offset; tran_num = 37549; try { tran = Transaction.retrieveCopy(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); OConsole.oprint("\n\nTransaction Num: " + tran_num); pymt_offset = tran.getField(TRANF_FIELD.TRANF_PYMT_DATE_OFFSET.toInt()); OConsole.oprint("\n>Original Payment Offset: " + pymt_offset); OConsole.oprint("\nChanging Payment Offset..."); new_pymt_offset = "3m"; retval = ins.setPymtDateOffset(new_pymt_offset); if (Str.iEqual(new_pymt_offset, tran.getField(TRANF_FIELD.TRANF_PYMT_DATE_OFFSET.toInt())) == 1){ OConsole.oprint("SUCCESSFUL"); OConsole.oprint("\n>New Current Payment Offset: " + tran.getField(TRANF_FIELD.TRANF_PYMT_DATE_OFFSET.toInt())); } else { OConsole.oprint("FAILED"); } tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Ticker of the instrument in memory int retval, tran_num; Transaction tran = Util.NULL_TRAN; Instrument ins; Table tblHeader; String current_ticker, new_ticker; tran_num = 25530; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); tblHeader = ins.headerToTable(); current_ticker = tblHeader.getString("ticker", 1); OConsole.oprint("\nCurrent Header Ticker: " + current_ticker); current_ticker = ""; //Clear Current Ticker Holder new_ticker = "New Test Ticker"; retval = ins.setHeaderTicker(new_ticker); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSet Header Ticker Successfully"); tblHeader.destroy(); //Get updated Header table tblHeader = ins.headerToTable(); current_ticker = tblHeader.getString("ticker", 1); OConsole.oprint("\nCurrent Header Ticker: " + current_ticker); } else { OConsole.oprint("\nSetting Header Ticker FAILED"); } tblHeader.destroy(); tran.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int deal_num, ins_num; Table temp; Instrument ins_data = Util.NULL_INS_DATA; OConsole.oprint("\n START "); deal_num = 169855; // test deal num temp = Table.tableNew(); try { DBaseTable.execISql(temp, "select ins_num from ab_tran where deal_tracking_num = " + deal_num + " and current_flag = 1"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); temp.destroy(); Util.exitFail(); } ins_num = temp.getInt(1, 1); // get associated ins_num temp.destroy(); try { ins_data = Instrument.retrieve(ins_num); ///get ins pointer } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); temp.destroy(); Util.exitFail(); } // ins_data.regen(); // OpenJvs glossary description > Regenerates parameter, profile, reset, option, and cflow details in memory for the specified instrument pointer. // This is similar to selecting the File -> Regenerate option from the Reset or Profile View screen of a transaction maintenance window // fix prior resets before current date to know ins_data.prepareForPricing(); ins_data.fixPriorResets(); // validate instrument ins_data.amendValidated();// amend trade temp.destroy(); ins_data.destroy(); OConsole.oprint("\n END "); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins_data = Util.NULL_INS_DATA; int ins_num; ins_data.regen(); // fix prior resets before current date to know ins_data.fixPriorResets(); // validate instrument try { ins_num = ins_data.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception){ OConsole.oprint("Failure to insert by status."); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_ptr = Util.NULL_TRAN; int tran_num = 3128; Instrument ins_ptr; try { tran_ptr = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } if (Transaction.isNull(tran_ptr) == 0){ ins_ptr = tran_ptr.getInsFromTran(); if (ins_ptr.updateBondFutWithCheapestToDeliver(BONDFUT_CTD_CALC_METHOD.BONDFUT_CTD_IMPLIED_REPO_RATE.toInt(), -1, -1) == 1){ OConsole.oprint("Updated CTD for BondFut!\n"); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table built_profile; Transaction tran_data; Instrument ins_data; int tran_num = 3128; built_profile = Table.tableNew(); built_profile.addCol("ins_num", COL_TYPE_ENUM.COL_INT); built_profile.addCol("param_seq_num", COL_TYPE_ENUM.COL_INT); built_profile.addCol("profile_seq_num", COL_TYPE_ENUM.COL_INT); built_profile.addCol("start_date", COL_TYPE_ENUM.COL_INT); built_profile.addCol("end_date", COL_TYPE_ENUM.COL_INT); built_profile.addCol("rate_dtmn_date", COL_TYPE_ENUM.COL_INT); built_profile.addCol("dcf", COL_TYPE_ENUM.COL_DOUBLE); built_profile.addCol("notnl", COL_TYPE_ENUM.COL_DOUBLE); built_profile.addCol("notnl_status", COL_TYPE_ENUM.COL_INT); built_profile.addCol("rate", COL_TYPE_ENUM.COL_DOUBLE); built_profile.addCol("rate_status", COL_TYPE_ENUM.COL_INT); built_profile.addCol("pymt", COL_TYPE_ENUM.COL_DOUBLE); built_profile.addCol("pymt_date", COL_TYPE_ENUM.COL_INT); tran_data = Transaction.retrieve(tran_num); ins_data = tran_data.getInsFromTran(); ins_data.fixupInsForReval(); ins_data.loadProfileData(built_profile); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Unique Instrument information int tran_num, bunit, lentity, portfolio, matDate = 0, loc_id, numTiers, tran_type, ins_num, numSides; double notnlAmt; Table tblLocations, tblDaysAcc; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 41806; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); tran_type = tran.getTranType(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nTran Type: " + Ref.getName(SHM_USR_TABLES_ENUM.INS_CLASS_TABLE, tran_type)); if (tran_type == INS_CLASS_ENUM.INS_UNIQUE.toInt()){ //UNIQUE TRAN TYPE ONLY bunit = ins.getInternalBunit(); lentity = ins.getInternalLentity(); portfolio = ins.getInternalPortfolio(); OConsole.oprint("\nInternal Business Unit: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, bunit)); OConsole.oprint("\nInternal Legal Entity: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE,lentity)); OConsole.oprint("\nInternal Portfolio: " + Ref.getName(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE,portfolio)); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()){ OConsole.oprint("\nCommodity Toolset\nLocations Table:"); tblLocations = ins.getLocations(); loc_id = tblLocations.getInt("loc_num", 1); numTiers = ins.getNumTiersForLocation(loc_id); OConsole.oprint("\nLocation " + loc_id + " has " + numTiers + " tier(s)"); tblLocations.destroy(); } for (int x = 1; x < numSides; x++){ OConsole.oprint("\n\nSide " + x + ":"); matDate = ins.getMatDate(x); OConsole.oprint("\n>Maturity Date: " + OCalendar.formatJd(matDate)); notnlAmt = ins.getNotnlForSide(x); OConsole.oprint("\n>Notnl Amount: "+notnlAmt); } OConsole.oprint("\n\nAccrued Interest and Payment Information up to Maturity Date"); OConsole.oprint("\n-----------------------------------\n"); tblDaysAcc = ins.getNumDaysAccrued(matDate); tblDaysAcc.printTable(); tblDaysAcc.destroy(); OConsole.oprint("\n-----------------------------------\n"); } //Cleanup tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Internal Business Unit of the instrument in memory int retval, int_bunit, new_int_bunit, tran_num; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 40725; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); //party_id from party table where int_ext=0(internal) and party_class = 0(business unit) OConsole.oprint("\n\nTransaction Num: " + tran_num); int_bunit = ins.getInternalBunit(); OConsole.oprint("\nCurrent Internal Business Unit: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, int_bunit)); new_int_bunit = 20109; retval = ins.setInternalBunit(new_int_bunit); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSet Internal Business Unit Successfully"); int_bunit = ins.getInternalBunit(); OConsole.oprint("\nRetrieved Internal Business Unit: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, int_bunit)); } else { OConsole.oprint("\nSetting Internal Business Unit FAILED"); } tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Internal Legal Entity of the instrument in memory int retval, int_lentity, new_int_lentity, tran_num; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 40725; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); //party_id from party table where int_ext=0(internal) and party_class = 0(legal entity) OConsole.oprint("\n\nTransaction Num: " + tran_num); int_lentity = ins.getInternalLentity(); OConsole.oprint("\nCurrent Internal Legal Entity: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, int_lentity)); new_int_lentity = 20112; retval = ins.setInternalLentity(new_int_lentity); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSet Internal Legal Entity Successfully"); int_lentity = ins.getInternalLentity(); OConsole.oprint("\nRetrieved Internal Legal Entity: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, int_lentity)); } else { OConsole.oprint("\nSetting Internal Legal Entity FAILED"); } tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Internal Portfolio of the UNIQUE instrument in memory int retval, tran_num, int_pfolio; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 40705; try { tran = Transaction.retrieveCopy(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); //id from portfolio table int new_int_pfolio = 20019; OConsole.oprint("\n\nTransaction Num: " + tran_num); int_pfolio = ins.getInternalPortfolio(); OConsole.oprint("\nCurrent Internal Portfolio: " + Ref.getName(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, int_pfolio)); retval = ins.setInternalPortfolio(new_int_pfolio); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSet Internal Portfolio Successfully"); int_pfolio = ins.getInternalPortfolio(); OConsole.oprint("\nRetrieved Internal Portfolio: " + Ref.getName(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, int_pfolio)); } else { OConsole.oprint("\nSetting Internal Portfolio FAILED"); int_pfolio = ins.getInternalPortfolio(); OConsole.oprint("\nRetrieved Internal Portfolio: " + Ref.getName(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, int_pfolio)); } tran.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num = 20626, ext_BU; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } ext_BU = ins.getExternalBunit(); OConsole.oprint("\n" + ext_BU); ins.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the External Business Unit of the instrument in memory int tran_num, retval, ext_bunit, new_ext_bunit; Transaction tran = Util.NULL_TRAN; Instrument ins = Util.NULL_INS_DATA; tran_num = 40725; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } OConsole.oprint("\n\nTransaction Num: " + tran_num); ins = tran.getInsFromTran(); ext_bunit = ins.getExternalBunit(); OConsole.oprint("\nCurrent External Business Unit: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, ext_bunit)); new_ext_bunit = 20109; retval = ins.setExternalBunit(new_ext_bunit); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSet External Business Unit Successfully"); ext_bunit = ins.getExternalBunit(); OConsole.oprint("\nRetrieved External Business Unit: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, ext_bunit)); } else { OConsole.oprint("\nSetting External Business Unit FAILED"); } tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, ExtEntity2; Transaction tran_pointer = Util.NULL_TRAN; Instrument ins_pointer; String ExtEntity, ExtEntity3; tran_num = 24938; try { tran_pointer = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ExtEntity = tran_pointer.getField(TRANF_FIELD.TRANF_EXTERNAL_LENTITY.toInt(), 0, ""); OConsole.oprint("\nExternal Legal Entity 1 = "); OConsole.oprint(ExtEntity); ins_pointer = tran_pointer.getInsFromTran(); ExtEntity2 = ins_pointer.getExternalLentity(); OConsole.oprint("\nExternal Legal Entity 2 = "); OConsole.oprint(ExtEntity2); ExtEntity3 = Transaction.getTranFromIns(ins_pointer).getField(TRANF_FIELD.TRANF_EXTERNAL_LENTITY.toInt(), 0, ""); OConsole.oprint("\nExternal Legal Entity 3 = "); OConsole.oprint(ExtEntity3); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the External Legal Entity of the instrument in memory int tran_num, retval, ext_lentity, new_ext_lentity; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 40725; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } OConsole.oprint("\n\nTransaction Num: " + tran_num); ins = tran.getInsFromTran(); ext_lentity = ins.getExternalLentity(); OConsole.oprint("\nCurrent External Legal Entity: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, ext_lentity)); new_ext_lentity = 20112; retval = ins.setExternalLentity(new_ext_lentity); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSet External Legal Entity Successfully"); ext_lentity = ins.getExternalLentity(); OConsole.oprint("\nRetrieved External Legal Entity: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, ext_lentity)); } else { OConsole.oprint("\nSetting External Legal Entity FAILED"); } tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Instrument information int tran_num, ins_num, date, retval; double currentDateBal, newDateBal; Transaction tran = Util.NULL_TRAN; Instrument ins = Util.NULL_INS_DATA; tran_num = 22207; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); tran.destroy(); Util.exitFail(); } OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); date = 39235; currentDateBal = 0.0; currentDateBal = Instrument.retrieveCallNoticeSpecifiedDateBalance(ins_num, date); OConsole.oprint("\nDate Balance: " + currentDateBal); newDateBal = 2000.0; OConsole.oprint("\nAttempting to set the Date Balance to " + newDateBal); retval = ins.setCallNoticeSpecifiedDateBalance(date, newDateBal); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nFailed to Set the Date Balance to: " + newDateBal); } else { try { ins.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED);] } catch (OException exception){ OConsole.oprint("Insert by status failed."); tran.destroy(); ins.destroy(); Util.exitFail(); } OConsole.oprint("\nDeal Num: " + ins.getDealNum()); currentDateBal = Instrument.retrieveCallNoticeSpecifiedDateBalance(ins_num, date); OConsole.oprint("\nDate Balance is now " + currentDateBal); } ins.destroy(); tran.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int cflow_date, cn_ins_num, ccy, ret; double balance, pv; Table cflow_table; Instrument ins_data; cflow_table = Table.tableNew(); cflow_date = OCalendar.today(); cn_ins_num = cflow_table.getInt("cn_ins_num", 1); ccy = cflow_table.getInt("ccy", 1); balance = cflow_table.getDouble("amount", 1); ins_data = Instrument.createCallNoticeFromInsAndCashFlowDate(cn_ins_num, cflow_date); if (Instrument.isNull(ins_data) != 0){ OConsole.oprint("\nERROR: couldn't create Instrument for cn_ins_num = " + cn_ins_num + ", cflow_date = " + cflow_date + "\n"); Util.exitFail(); } ret = ins_data.setCallNoticeSpecifiedDateBalance(cflow_date, balance); if (ret == 0){ ins_data.destroy(); OConsole.oprint("\nERROR: couldn't set CallNotice balance for cn_ins_num = " + cn_ins_num + ", cflow_date = " + cflow_date + "\n"); Util.exitFail(); } pv = ins_data.generateHistoricalCallNoticeReport(); cflow_table.setDouble("pv", 1, pv); ins_data.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; Table overwrite_results_table = Util.NULL_TABLE; int ins_num = 3128, reset_rate_method = 1, num_rows, param_seq_num = 0, reset_seq_num = 0; double rate, ai = 0; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } if (reset_rate_method == RESET_RATE_METHOD.RESET_RATE_METHOD_AVG.toInt()){ ins.prepareForPricing(); rate = ins.avgRateForAccounting(param_seq_num, reset_seq_num); num_rows = overwrite_results_table.addRow(); overwrite_results_table.setInt("ins_num", num_rows, ins_num); overwrite_results_table.setInt("param_seq_num", num_rows, param_seq_num); overwrite_results_table.setDouble("ai", num_rows, ai); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int current_period, currency_id = 0, today, accrual_date, ins_num = 3333; double accrued_interest; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } current_period = 2; today = OCalendar.today(); accrual_date = OCalendar.getNgbdForCurrency(today, currency_id); accrued_interest = ins.accruedInterestForAvgRate(0, current_period, accrual_date); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int current_period, currency_id = 0, today, accrual_date, ins_num = 3333; double accrued_interest; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } current_period = 2; today = OCalendar.today(); accrual_date = OCalendar.getNgbdForCurrency(today, currency_id); accrued_interest = ins.accruedInterestForAvgRate(0, current_period, accrual_date, 1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num, new_ins_num = 0; Table ins_tbl; ins_num = 31896; try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); Util.exitFail(); } if (Instrument.isNull(ins) == 0){ ins.setReference("Pending Copy of Ins#31896"); try { new_ins_num = ins.insertByStatusNoRegen(TRAN_STATUS_ENUM.TRAN_STATUS_PENDING); // Create new ins w/ tran_status to new } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } OConsole.oprint("\nRetrieved Instrument Copy, and creating new Instrument"); } else { OConsole.oprint("\nRetrieved Instrument Copy is null, no copy made"); } if (new_ins_num > 0){ OConsole.oprint("\nInstrument Num: " + new_ins_num); ins_tbl = ins.insToTable(); // Make ins viewable as a table ins_tbl.viewTable(); ins_tbl.destroy(); } else { OConsole.oprint("\nNew Instrument copy failed"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Various Instrument information int tran_num, ins_num, projIndex, numSides, priceInputFMT, pymtPeriod; double rate; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 41923; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\n>Reference: " + ins.getReference()); //Iterate through each side for (int x = 1; x <= numSides; x++){ OConsole.oprint("\n\nSide: " + x); OConsole.oprint("\nStart Date: " + OCalendar.formatJd(ins.getStartDate(x))); //Only get the Float Spread if the Side is Float if (Str.iEqual(tran.getField(TRANF_FIELD.TRANF_FX_FLT.toInt(), x), "Float") == 1){ projIndex = ins.getProjIndex(x); OConsole.oprint("\n>Projection Index: " + projIndex); } pymtPeriod = ins.getPymtPeriod(x); OConsole.oprint("\n>Payment Period: " + pymtPeriod); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.BOND_TOOLSET.toInt()){ priceInputFMT = ins.getPriceInputFormat(x); OConsole.oprint("\n>Price Input Format: " + priceInputFMT); } rate = ins.getRateForSide(x); if (rate > 0.0){ OConsole.oprint("\n>Rate: " + rate); } } tran.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Instrument information int tran_num, ins_num; String book = "TEST BOOK ENTRY"; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 31452; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); ins.setBook(book); //Verify Change Occured book = ""; book = ins.getBook(); OConsole.oprint("\nCurent Book Field Value: " + book); tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num; Table tmp_phys_cash; ins_num = 31893; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } tmp_phys_cash = Table.tableNew(); tmp_phys_cash.addCol("ins_num", COL_TYPE_ENUM.COL_INT); tmp_phys_cash.addCol("cflow_type", COL_TYPE_ENUM.COL_INT); tmp_phys_cash.addCol("cflow_date", COL_TYPE_ENUM.COL_INT); tmp_phys_cash.addCol("cflow", COL_TYPE_ENUM.COL_DOUBLE); ins.loadPhyCfc(tmp_phys_cash); tmp_phys_cash.viewTable(); tmp_phys_cash.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, results, sim_results, tran_results, returnt, ab_tran; String base_pv_col, what, where; int today, deal_num, ins_class, maturity_date, diff, bucket, row; Instrument instrument_pointer; argt = context.getArgumentsTable(); // Check to see that this Script was run correctly if (argt.getNumRows() == 0){ OConsole.oprint("\nThis script: CREDIT_MTM_and_MATURITY_calc.mls #10288 is a process script and" + "\ncan not be run manually. Read this script's header for more information."); Util.exitFail(); } // ********************** Determine Exposure (Base MTM) for each deal *************************** // Compute the BASE MTM for each deal (every deal passed to this script). Get the base currency from argt results = Sim.createResultListForSim(); //OtkHelpers.RESULT_AddResultForSim(results, PFOLIO_RESULT_TYPE.BASE_PV_RESULT); sim_results = Sim.runLocalByDealFixed(argt, results, argt.getInt("reporting_currency", 1)); // Create a pointer to child tables of 'sim_results' tran_results = SimResult.getTranResults(sim_results); // Create returnt table returnt = Table.tableNew(); returnt.addCol("deal_num", COL_TYPE_ENUM.COL_INT); returnt.addCol("deal_exposure", COL_TYPE_ENUM.COL_DOUBLE); returnt.addCol("exposure_driven_value", COL_TYPE_ENUM.COL_INT); returnt.addCol("return_status", COL_TYPE_ENUM.COL_INT); // Add one row to the returnt table for each deal_tracking_number tran_results.copyColDistinct("deal_num", returnt, "deal_num"); // Set the exposure equal to the sum of the Base MTMs base_pv_col = SimResult.resultColName(PFOLIO_RESULT_TYPE.BASE_PV_RESULT.toInt()); what = "SUM, " + base_pv_col + "(deal_exposure)"; where = "deal_num EQ $deal_num"; returnt.select(tran_results, what, where); // Deallocate Memory sim_results.destroy(); results.destroy(); // ********************** Determine Maturity Bucket for each deal ********************************* // Get the date from the current date today = OCalendar.today(); // TABLE_FindIntN(used in loop below) needs a sorted table returnt.sortCol("deal_num"); // Loop one time for each deal for (int i = 1; i <= CreditRiskUtil.retrieveNumIns(argt); i++){ // Get a pointer to the Instrument instrument_pointer = CreditRiskUtil.retrieveIns(argt, i); // Get the deal number and maturity date for side 1 of the deal deal_num = instrument_pointer.getDealNum(); ab_tran = instrument_pointer.tranToTable(); ins_class = ab_tran.getInt("ins_class", 1); // If the deal is PERPETUAL then get the Maturity Date from table * // * ab_tran field Settle Date else (the deal is UNIQUE * // * or SHARED get the Maturity Date from Side One of the deal if (ins_class == 2){ // PERPETUAL maturity_date = ab_tran.getInt("settle_date", 1); } else {// UNIQUE or SHARED maturity_date = instrument_pointer.getMatDate(1); } // Deallocate Memory ab_tran.destroy(); // Determine settlement bucket diff = maturity_date - today; if (diff <= 730){ // 2 years bucket = 1; } else { bucket = 2; } // Find the deal in return table and fill in bucket row = returnt.findInt("deal_num", deal_num, SEARCH_ENUM.FIRST_IN_GROUP); // If row is negative then it couldn't find the deal number so don't set the Maturity Bucket if (row <= 0){ continue; } returnt.setInt("exposure_driven_value", row, bucket); } // Set the return status in row 1 of returnt table if (returnt.getNumRows() == 0){ // If no results returnt.addRow(); // add row to hold the return status returnt.setInt("return_status", 1, 0); // return_status of 0 = "Calculation Failure" } else { returnt.setInt("return_status", 1, 1); // return_status of 1 = no error } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve Instrument information int inputDate, tran_num, ins_num; Transaction tran = Util.exitFail(); Instrument ins; tran_num = 41312; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); inputDate = ins.getInputDate(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nInput Date: " + OCalendar.formatJd(inputDate)); //Cleanup tran.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num = 20626, disc_idx; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } disc_idx = ins.getDiscIndex(2); OConsole.oprint("\n" + disc_idx); ins.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the Discounting Index of the instrument in memory int tran_num, discIndex, new_disc_index, numOfSides; Transaction tran; Instrument ins; tran_num = 40725; tran = Transaction.retrieve(tran_num); OConsole.oprint("\n\nTransaction Num: " + tran_num); ins = tran.getInsFromTran(); numOfSides = tran.getNumParams(); for (int side = 1; side <= numOfSides; side++){ OConsole.oprint("\n\nSide: " + side); discIndex = ins.getDiscIndex(side); OConsole.oprint("\n>Original Disc Index: " + Ref.getName(SHM_USR_TABLES_ENUM.INDEX_TABLE, discIndex)); OConsole.oprint("\n Changing DISC Index...."); new_disc_index = 1020021; //LIBOR.DEM ins.setDiscIndex(side, new_disc_index); //Verify Change, since no function return code discIndex = ins.getDiscIndex(side); if (new_disc_index == discIndex){ OConsole.oprint("SUCCESSFUL"); } else { OConsole.oprint("FAILED"); } OConsole.oprint("\n>Retrieved Disc Index: " + Ref.getName(SHM_USR_TABLES_ENUM.INDEX_TABLE, discIndex)); } tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int PARTY_ID = 20109; int DEFAULT_DATE = 38777; // March 3 2006 double RECOVERY_RATE = 0.30; int row; int ins_num = 3128; Table new_default; Instrument insData, insDataCopy; insData = Instrument.retrieve(ins_num); new_default = Table.tableNew(); new_default.addCol("party_id", COL_TYPE_ENUM.COL_INT); new_default.addCol("exercise_date", COL_TYPE_ENUM.COL_INT); new_default.addCol("recovery_rate", COL_TYPE_ENUM.COL_DOUBLE); row = new_default.addRow(); new_default.setInt("party_id", row, PARTY_ID); new_default.setInt("exercise_date", row, DEFAULT_DATE); new_default.setDouble("recovery_rate", row, RECOVERY_RATE); insDataCopy = insData.copy(); insDataCopy.adjustForDefaults(new_default); new_default.destroy(); // //. //. //User Code //. //. insDataCopy.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Util.NULL_TRAN; Instrument ins; double rate; int retval, tran_num; tran_num = 20238; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); rate = ins.getRateForSide(1); retval = ins.setPriceAndSave(rate); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Various Instrument information int tran_num, ins_num, projIndex, numSides, priceInputFMT, pymtPeriod; double rate; Transaction tran = Util.exitFail(); Instrument ins; tran_num = 41923; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\n>Reference: " + ins.getReference()); //Iterate through each side for (int x = 1; x <= numSides; x++){ OConsole.oprint("\n\nSide: " + x); OConsole.oprint("\nStart Date: " + OCalendar.formatJd(ins.getStartDate(x))); //Only get the Float Spread if the Side is Float if (Str.iEqual(tran.getField(TRANF_FIELD.TRANF_FX_FLT.toInt(), x), "Float") == 1){ projIndex = ins.getProjIndex(x); OConsole.oprint("\n>Projection Index: " + projIndex); } pymtPeriod = ins.getPymtPeriod(x); OConsole.oprint("\n>Payment Period: " + pymtPeriod); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.BOND_TOOLSET.toInt()){ priceInputFMT = ins.getPriceInputFormat(x); OConsole.oprint("\n>Price Input Format: " + priceInputFMT); } rate = ins.getRateForSide(x); if (rate > 0.0){ OConsole.oprint("\n>Rate: " + rate); } } tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Retrieve and Display Instrument information int tran_num, ins_num, retval, pymtDate; double newNotnl; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 29837; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); newNotnl = 5000001.00; pymtDate = 39327; retval = ins.saveProfileNotnlAtDate(newNotnl, pymtDate, 1); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nFailed to Change Notnl on Side 1"); } else { OConsole.oprint("\nChanged Notnl on Side 1 to " + newNotnl); ins.profileToTable().viewTable(); } tran.destroy() } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retvalue, ccy1 = 0, ins_num = 3128; Table param_table; Instrument ins = Util.NULL_INS_DATA; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } retvalue = ins.changeLoanDepCurrency(ccy1); // Change Currency on second side of deal param_table = Table.tableNew(); param_table = ins.paramToTable(); param_table.setInt("currency", 2, ccy1); Instrument.tableToParam(param_table, ins); param_table.destroy(); // Set Discount and Projection Index for Both sides of deal // Discount Index for side 1 set by function INS_ChangeLoanDepCurrency ins.setDiscIndex(2, ins.getDiscIndex(1)); ins.setProjIndex(1, ins.getDiscIndex(1)); ins.setProjIndex(2, ins.getDiscIndex(1)); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve LOAN type deal and make copy //Set new instrument type to LOAN-ABS int tran_num, ins_num, new_ins_num, new_ins_type; Transaction tran = Util.NULL_TRAN; Instrument ins = Util.NULL_INS_DATA; tran_num = 35844; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nCurrent Instrument Type: " + tran.getInsType()); tran.destroy(); try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); tran.destroy(); Util.exitFail(); } tran = Transaction.getTranFromIns(ins); new_ins_type = 12045; // LOAN-ABS ins.changeLoanDepInsType(new_ins_type); ins.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); new_ins_num = ins.getInsNum(); OConsole.oprint("\nNew Deal Number: " + ins.getDealNum()); OConsole.oprint("\nNew Instrument Number: " + new_ins_num); OConsole.oprint("\nNew Instrument Type: " + tran.getInsType()); // Destroy the Instrument, as this instance owns the memory ins.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins_data = Util.NULL_INS_DATA; int ins_num = 3128, buy_sell, currency, ins_type, retval; try { ins_data = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } buy_sell = 0; // borrowing currency = 0; // USD ins_type = 12001; // Loan retval = ins_data.changeLoanDepBuySell(buy_sell); retval = ins_data.changeLoanDepCurrency(currency); retval = ins_data.changeLoanDepInsType(ins_type); // validate instrument retval = ins_data.amendValidated(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num; Table tmp_notnl; ins_num = 22603; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } tmp_notnl = Table.tableNew(); tmp_notnl.addCol("pymt_date", COL_TYPE_ENUM.COL_INT); tmp_notnl.addCol("notnl", COL_TYPE_ENUM.COL_DOUBLE); ins.loadNotnlFromProfile(tmp_notnl); tmp_notnl.viewTable(); tmp_notnl.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num; Table profilePymts; ins_num = 22603; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } profilePymts = Table.tableNew(); profilePymts.addCols("I(pymt_date) F(pymt)"); ins.loadPymtsFromProfile(profilePymts); profilePymts.viewTable(); profilePymts.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num; Table profile; ins_num = 31893; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } profile = Table.tableNew(); profile.addCol("ins_num", COL_TYPE_ENUM.COL_INT); profile.addCol("param_seq_num", COL_TYPE_ENUM.COL_INT); profile.addCol("profile_seq_num", COL_TYPE_ENUM.COL_INT); profile.addCol("start_date", COL_TYPE_ENUM.COL_INT); profile.addCol("end_date", COL_TYPE_ENUM.COL_INT); profile.addCol("rate_dtmn_date", COL_TYPE_ENUM.COL_INT); profile.addCol("dcf_date", COL_TYPE_ENUM.COL_DOUBLE); profile.addCol("notnl", COL_TYPE_ENUM.COL_DOUBLE); profile.addCol("notnl_status", COL_TYPE_ENUM.COL_INT); profile.addCol("rate", COL_TYPE_ENUM.COL_DOUBLE); profile.addCol("rate_status", COL_TYPE_ENUM.COL_INT); profile.addCol("pymt_date", COL_TYPE_ENUM.COL_INT); profile.addCol("pymt", COL_TYPE_ENUM.COL_DOUBLE); profile.addCol("float_spd", COL_TYPE_ENUM.COL_DOUBLE); profile.addCol("float_spd_status", COL_TYPE_ENUM.COL_INT); profile.addCol("df", COL_TYPE_ENUM.COL_DOUBLE); ins.loadProfileData(profile); profile.viewTable(); profile.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument tmp_hedge_ins_data = Util.NULL_INS_DATA, hedge_ins_data = Util.NULL_INS_DATA, mtge_ins_data = Util.NULL_INS_DATA; int hedge_ins_num = 0, ext_bunit, int_bunit, int_pfolio, ext_mtge_pfolio = 0, start_date = 0, mat_date_int = 0, tran_num = 0, pymt_date, offset_val, retval; String log_file = "", mat_date = "", tran_num_str, write_err_string; double position = 0, fixed_rate, pymt, first_rate; Table argt, mtge_profile, tmp_profile; argt = context.getArgumentsTable(); // Load a clean copy of the instrument from the DB try { tmp_hedge_ins_data = Instrument.retrieveCopy(hedge_ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of transaction " + hedge_ins_num); Util.exitFail(); } if (Instrument.isNull(tmp_hedge_ins_data) == 1){ Util.errorWriteString(log_file, "ERROR : > Couldn't Load Notnl Mtge Hedge Template from DB <-"); } // Reverse the parties if the position is negative if (position < 0.0){ ext_bunit = tmp_hedge_ins_data.getExternalBunit(); int_bunit = tmp_hedge_ins_data.getInternalBunit(); int_pfolio = tmp_hedge_ins_data.getInternalPortfolio(); tmp_hedge_ins_data.setInternalBunit(ext_bunit); tmp_hedge_ins_data.setExternalBunit(int_bunit); tmp_hedge_ins_data.setInternalPortfolio(ext_mtge_pfolio); tmp_hedge_ins_data.setExternalPortfolio(int_pfolio); hedge_ins_data = tmp_hedge_ins_data.offsetUniqueInstrument(); } else { hedge_ins_data = tmp_hedge_ins_data; } hedge_ins_data.setStartDate(start_date); if (argt.getColType("maturity_date") == COL_TYPE_ENUM.COL_STRING.toInt()){ hedge_ins_data.setSymbolicMatDate(mat_date); } else { hedge_ins_data.setMatDate(mat_date_int); } // Get the Outstanding Balance, pymt_date and // rate from the Notnl Mortgage mtge_profile = Table.tableNew(); mtge_profile.addCol("pymt_date", COL_TYPE_ENUM.COL_INT); mtge_profile.addCol("notnl", COL_TYPE_ENUM.COL_DOUBLE); mtge_profile.addCol("rate", COL_TYPE_ENUM.COL_DOUBLE); mtge_ins_data.loadProfileData(mtge_profile); fixed_rate = mtge_profile.getDouble("rate", 1); hedge_ins_data.setFixedRate(fixed_rate); tran_num_str = Str.intToStr(tran_num); hedge_ins_data.setReference(tran_num_str); hedge_ins_data.regen(); // Fill in the Profile table for each side of the swap for (int y = 1; y <= mtge_profile.getNumRows(); y++){ pymt_date = mtge_profile.getInt("pymt_date",y); pymt = mtge_profile.getDouble("notnl", y); hedge_ins_data.saveProfileNotnlAtDate(pymt, pymt_date, 1); hedge_ins_data.saveProfileNotnlAtDate(pymt, pymt_date, 2); } hedge_ins_data.regenPartial(REGEN_TYPE.REGEN_PDC_NOTNL_SIGN.toInt()); hedge_ins_data.solveFloatSpd(0.0); // Get the first rate from the curve and use it as the first reset tmp_profile = Table.tableNew(); tmp_profile.addCol("param_seq_num", COL_TYPE_ENUM.COL_INT); tmp_profile.addCol("pymt_date", COL_TYPE_ENUM.COL_INT); tmp_profile.addCol("rate", COL_TYPE_ENUM.COL_DOUBLE); hedge_ins_data.loadProfileData(tmp_profile); tmp_profile.addGroupBy("param_seq_num"); tmp_profile.addGroupBy("pymt_date"); tmp_profile.groupBy(); if (position < 0.0){ offset_val = tmp_profile.findInt("param_seq_num", 0, SEARCH_ENUM.FIRST_IN_GROUP); first_rate = tmp_profile.getDouble("rate", offset_val); hedge_ins_data.setFirstResetOnSide(1, first_rate); } else { offset_val = tmp_profile.findInt("param_seq_num", 1, SEARCH_ENUM.FIRST_IN_GROUP); first_rate = tmp_profile.getDouble("rate", offset_val); hedge_ins_data.setFirstResetOnSide(2, first_rate); } hedge_ins_data.regenPartial(REGEN_TYPE.REGEN_RRDC.toInt()); tmp_profile.destroy(); retval = hedge_ins_data.insertByStatusNoRegen(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); hedge_ins_data.destroy(); mtge_profile.destroy(); if (retval <= 0){ // Error occurred during database write. write_err_string = "ERROR : FATAL > DB write failure - DB Error !! <-"; Util.errorWriteString(log_file, write_err_string); // Clean-up memory Util.exitFail(); } // Clean Up the memory if it wasn't freed if (Instrument.isNull(mtge_ins_data) == 0){ mtge_ins_data.destroy(); } Util.errorWriteString(log_file, "END : SUB > Insert_Notnl_Mortgage_Hedge - No fatal errors <-"); // Notify calling script that there were no errors encountered. Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int fix_float_side_1, fix_float_side_2, ins_num = 20646; Instrument ins_pointer = Util.NULL_INS_DATA; try { ins_pointer = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); Util.exitFail(); } fix_float_side_1 = ins_pointer.getFixedFloat(1); //side one fix_float_side_2 = ins_pointer.getFixedFloat(2); //side two OConsole.oprint("\n" + fix_float_side_1); OConsole.oprint("\n" + fix_float_side_2); ins_pointer.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ins_num = 20648; double first_fixed_rate; Instrument ins_pointer = Util.NULL_INS_DATA; try { ins_pointer = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); Util.exitFail(); } first_fixed_rate = ins_pointer.getFixedRate(); OConsole.oprint("\n" + "First fixed rate: " + first_fixed_rate); ins_pointer.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; double market_price; int ins_num = 20648; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } ins.prepareForPricing(); market_price = ins.getMarketPrice(); OConsole.oprint("\n" + "Retrieved market price: " + market_price); ins.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Instrument information int tran_num, ins_num, retval, numOfSides;\ Transaction tran = Util.NULL_TRAN; Instrument ins = Util.NULL_INS_DATA; tran_num = 37658; try { Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); numOfSides = tran.getNumParams(); for (int x = 1; x <= numOfSides; x++){ OConsole.oprint("\nSide: " + x); OConsole.oprint("\n>Payment Period: " + ins.getPymtPeriod(x)); OConsole.oprint("\n>Compounding Period: " + ins.getCompOnlyPeriod(x)); } try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); Util.exitFail(); } retval = ins.setCompAndPymtPeriod(2, 60); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\n\nCompounding and Payments Periods Set Successfully "); ins.insertByStatusNoRegen(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); ins_num = ins.getInsNum(); OConsole.oprint("\nNew Deal Number: " + ins.getDealNum()); OConsole.oprint("\nNew Instrument Number: " + ins_num); numOfSides = tran.getNumParams(); for (int x = 1; x <= numOfSides; x++){ OConsole.oprint("\nSide: " + x); OConsole.oprint("\n>Payment Period: " + ins.getPymtPeriod(x)); OConsole.oprint("\n>Compounding Period: " + ins.getCompOnlyPeriod(x)); } } else { OConsole.oprint("\nUnsuccessful in setting Compounding and Payments Periods"); } //Destroy new deal's instrument pointer ins.destroy(); //Destroy original deal's instrument pointer tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Instrument information int tran_num, ins_num, retval, numOfSides; Transaction tran = Util.NULL_TRAN; Instrument ins = Util.NULL_INS_DATA; tran_num = 37658; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); numOfSides = tran.getNumParams(); for (int x = 1; x <= numOfSides; x++){ OConsole.oprint("\nSide: " + x); OConsole.oprint("\n>Payment Period: " + ins.getPymtPeriod(x)); OConsole.oprint("\n>Compounding Period: " + ins.getCompOnlyPeriod(x)); } try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve copy of instrument " + ins_num); } retval = ins.setCompAndPymtPeriod(2, 60); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\n\nCompounding and Payments Periods Set Successfully "); ins.insertByStatusNoRegen(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); ins_num = ins.getInsNum(); OConsole.oprint("\nNew Deal Number: " + ins.getDealNum()); OConsole.oprint("\nNew Instrument Number: " + ins_num); numOfSides = tran.getNumParams(); for (int x = 1; x <= numOfSides; x++){ OConsole.oprint("\nSide: " + x); OConsole.oprint("\n>Payment Period: " + ins.getPymtPeriod(x)); OConsole.oprint("\n>Compounding Period: " + ins.getCompOnlyPeriod(x)); } } else { OConsole.oprint("\nUnsuccessful in setting Compounding and Payments Periods"); } //Destroy new deal's instrument pointer ins.destroy(); //Destroy original deal's instrument pointer tran.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins_data; Transaction tran_data; int tran_num = 3128, amort_period, comp_period; double fixed_rate, spread; tran_data = Transaction.retrieve(tran_num); ins_data = tran_data.getInsFromTran(); amort_period = ins_data.getAmortPeriod(1); // side 1 comp_period = ins_data.getCompOnlyPeriod(1); // side 1 fixed_rate = ins_data.getFixedRate(); spread = ins_data.getFloatSpread(2); //side 2 } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve Instrument information int numSides, tran_num, ins_num; double dFloatSpread; Transaction tran; Instrument ins; tran_num = 41312; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); //Iterate through each side for (int x = 1; x <= numSides; x++){ //Only get the Float Spread if the Side is Float if (Str.iEqual(tran.getField(TRANF_FIELD.TRANF_FX_FLT.toInt(), 1), "Float") == 1){ dFloatSpread = ins.getFloatSpread(x); OConsole.oprint("\nSide " + x + ": " + dFloatSpread); } else { OConsole.oprint("\nNot a Float Side"); } } //Cleanup tran.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; Table reset; int ins_num = 22044; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } ins.prepareForPricing(); ins.computeResetCompoundedAmount(); reset = ins.resetToTable(); reset.viewTable(); reset.destroy(); ins.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int currency = 0, actual_days_in_period = 0, one_days_interest = 0, x = 1, month_end_process = 0, ins_num = 0; double period_end_bv, avg_bv, final_bv, book_yield; Table book_values = Util.NULL_TABLE, curr_asset_info = Util.NULL_TABLE; Instrument ins_data = Util.NULL_INS_DATA; try { ins_data = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } // Adjust the period end book value for Feb. for US Currency only. if (currency == Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD")){ period_end_bv = book_values.getDouble("bv", book_values.getNumRows()); // Check to see if this is not a maturity if (period_end_bv != 0.0){ if (actual_days_in_period < 30){ // Add one or two days of interest to bring February up to 30 days. period_end_bv = period_end_bv + (one_days_interest * (30 - actual_days_in_period)); book_values.setDouble("bv", book_values.getNumRows(), period_end_bv); } } } book_values.sum(); avg_bv = book_values.getDouble("bv", book_values.getNumRows())/actual_days_in_period; curr_asset_info.setDouble("avg_bv", x, avg_bv); final_bv = book_values.getDouble("bv", book_values.getNumRows() - 1); curr_asset_info.setDouble("bv", x, final_bv); if (month_end_process == 0){ // Solve for the book yield - Back solve for the rate given the book value. // If book value is zero, possible maturity set the rate to zero. // orig_rate = ins_data.getRateForSide(1); // OConsole.oprint ("\nOriginal Rate = "); OConsole.oprint(orig_rate); // OConsole.oprint ("\nFinal BV = "); OConsole.oprint(final_bv); if (final_bv != 0.0){ ins_data.solveRate(0, final_bv); book_yield = ins_data.getRateForSide(1); } else { book_yield = 0.0; } // OConsole.oprint ("\nBook Yield = "); OConsole.oprint(book_yield); curr_asset_info.setDouble("book_yield", x, book_yield); } book_values.clearRows(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.TRANF_FIELD; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Solve Rate of Instrument loaded in memory int numSides, tran_num, retval, ins_num; Instrument ins; Transaction tran = Util.NULL_TRAN; double intended_pv, rate; String sidetype; tran_num = 36610; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nTrade Date: " + tran.getField(TRANF_FIELD.TRANF_TRADE_DATE.toInt())); OConsole.oprint("\n\nOriginal Rate"); //Iterate through each side for (int x = 0; x < numSides; x++){ sidetype = tran.getField(TRANF_FIELD.TRANF_FX_FLT.toInt(), x); if (Str.iEqual(sidetype, "Float") == 1){ rate = ins.getRateForSide(x + 1); OConsole.oprint("\nSide: " + (x + 1)); OConsole.oprint("\nRate: " + rate); } } intended_pv = 4.0; retval = ins.solveRateForDeal(1, intended_pv); if (retval != 0){ OConsole.oprint("\n\nSuccessfully Solved the Rate"); OConsole.oprint("\nNew Current Rate"); //Iterate through each side for (int x = 0; x < numSides; x++){ sidetype = tran.getField(TRANF_FIELD.TRANF_FX_FLT.toInt(), x); if (Str.iEqual(sidetype, "Float") == 1){ rate = ins.getRateForSide(x + 1); OConsole.oprint("\nSide: " + (x + 1)); OConsole.oprint("\nRate: " + rate); } } } else { OConsole.oprint("\nUnsuccessful attempt to set the Yield Basis"); } //Cleanup tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tod_str, where_str, err_str, index_name, title, filename; Table template_ins, id_list = Util.NULL_TABLE, argt, vol_table; Instrument ins_data = Util.NULL_INS_DATA; int ins_num, index; argt = context.getArgumentsTable(); tod_str = OCalendar.formatDateInt(OCalendar.today(), DATE_FORMAT.DATE_FORMAT_DMY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US); where_str = "tran_status = 15 and tran_type = 0 and toolset = " + TOOLSET_ENUM.COM_OPT_TOOLSET + " and reference = 'Volatility Dump' and book = 'Volatility Dump'"; template_ins = Table.tableNew(); template_ins.addCol("ins_num", COL_TYPE_ENUM.COL_INT); try { DBaseTable.loadFromDbWithWhere(template_ins, "ab_tran", id_list, where_str); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); template_ins.destroy(); Util.exitFail(); } if (template_ins.getNumRows() <= 0){ err_str = "Error: Unable to Find Template for Volatility Dump\n"; OConsole.oprint(err_str); template_ins.destroy(); Util.exitFail(); } ins_num = template_ins.getInt("ins_num", 1); try { ins_data = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); template_ins.destroy(); Util.exitFail(); } if (Instrument.isNull(ins_data) == 1){ err_str = "Error: Unable to Load Instrument Number " + ins_num + "\n"; OConsole.oprint(err_str); template_ins.destroy(); Util.exitFail(); } for (int x = 1; x <= argt.getNumRows(); x++){ index = argt.getInt("index", x); index_name = Table.formatRefInt(index, SHM_USR_TABLES_ENUM.INDEX_TABLE); // I have gotten a copy of the instrument from the // database. Regenerate the instrument and call // the pricing function. ins_data.setProjIndex(1, index); ins_data.loadResetRollConv(); ins_data.regen(); ins_data.prepareForPricing(); vol_table = ins_data.loadVolFromOption(1); title = "Projected Volatility for Index " + index_name; filename = index_name + "." + tod_str + ".vol.mkt"; vol_table.setTableTitle(title); vol_table.colHide("option_seq_num"); vol_table.setColTitle("proj_vol", "Proj.\nVol"); vol_table.setColTitle("start_date", " \nDate"); vol_table.setColFormatAsDate("start_date", DATE_FORMAT.DATE_FORMAT_DMY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US); vol_table.showTitleBreaks(); vol_table.setRowHeaderWidth(1); Report.reportStart(filename, title); Report.printTableToReport(vol_table, REPORT_ADD_ENUM.FIRST_PAGE); Report.reportEnd(); vol_table.destroy(); } ins_data.destroy(); template_ins.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, ins_num = 0; Table tblVolatility; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 36747; // PO-CALL-* Deal try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); tblVolatility = ins.loadVolFromOption(1); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nProjection Volatility\n"); tblVolatility.printTable(); OConsole.oprint("\n\n"); tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, ins_num, retval; Transaction tran = Util.NULL_TRAN; Instrument ins = Util.NULL_INS_DATA; tran_num = 40688; // Shared Ins try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); tran.destroy(); Util.exitFail(); } retval = ins.revalidateSharedIns(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessfully Revalidated the Shared Instrument"); } else { OConsole.oprint("\nUnsuccessful in attempt to revalidate the Shared Instrument"); } tran.destroy(); ins.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, ins_num, retval; Transaction tran = Util.NULL_TRAN; Instrument ins = Util.NULL_INS_DATA; tran_num = 40688; // Shared Ins try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); try { ins = Instrument.retrieveCopy(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); tran.destroy(); Util.exitFail(); } retval = ins.revalidateSharedIns(0); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessfully Revalidated the Shared Instrument"); } else { OConsole.oprint("\nUnsuccessful in attempt to revalidate the Shared Instrument"); } tran.destroy(); ins.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins; double rate, yield; int ins_num = 21407; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } // calculate the rate based on a yield of 7% rate = ins.calcOtcPaperYieldToRate(.07); // calculate the equivalent disc rate for the rate on the trade yield = ins.calcOtcPaperRateToYield(); OConsole.oprint(rate); OConsole.oprint("\n"); OConsole.oprint(yield); } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table resultList, sim_results; Instrument ins_data; int ins_num = 3128; ins_data = Instrument.retrieve(ins_num); // create a table with required results types resultList = Sim.createResultListForSim(); SimResult.addResultForSim(resultList, SimResultType.create("CFLOW_FUTURE_BY_DEAL_RESULT")); SimResult.addResultForSim(resultList, SimResultType.create("CFLOW_PROJECTED_BY_DEAL_RESULT")); // run the simulation and get project cash and known cash results and copy the results to results_table sim_results = ins_data.computeResults(resultList); sim_results.viewTable(); sim_results.dispose(); resultList.dispose(); return; } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reval_param, sim_def_table, sim_result, tran_results; Instrument ins_data = Util.NULL_INS_DATA; int ins_num = 3128; sim_def_table = Table.tableNew(); try { ins_data = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); sim_def_table.destroy(); Util.exitFail(); } // Perform a reval to get the accrued of the repos. reval_param = Table.tableNew(); Sim.createRevalTable(reval_param); reval_param.setTable("SimulationDef", 1, sim_def_table); sim_result = ins_data.computeResultsByParam(sim_def_table); tran_results = SimResult.getTranResults(sim_result); NotesDoc.setField("accrued_interest", tran_results.getDouble( tran_results.getNumCols(), 1)); //tran_results.viewTable(); sim_result.destroy(); sim_def_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Unique Instrument information int tran_num, bunit, lentity, portfolio, matDate = 0, loc_id, numTiers, tran_type, ins_num, numSides; double notnlAmt; Table tblLocations, tblDaysAcc; Transaction tran; Instrument ins; tran_num = 41806; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); tran_type = tran.getTranType(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\nTran Type: " + Ref.getName(SHM_USR_TABLES_ENUM.INS_CLASS_TABLE, tran_type)); if (tran_type == INS_CLASS_ENUM.INS_UNIQUE.toInt()){ //UNIQUE TRAN TYPE ONLY bunit = ins.getInternalBunit(); lentity = ins.getInternalLentity(); portfolio = ins.getInternalPortfolio(); OConsole.oprint("\nInternal Business Unit: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE, bunit)); OConsole.oprint("\nInternal Legal Entity: " + Ref.getName(SHM_USR_TABLES_ENUM.PARTY_TABLE,lentity)); OConsole.oprint("\nInternal Portfolio: " + Ref.getName(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE,portfolio)); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()){ OConsole.oprint("\nCommodity Toolset\nLocations Table:"); tblLocations = ins.getLocations(); loc_id = tblLocations.getInt("loc_num", 1); numTiers = ins.getNumTiersForLocation(loc_id); OConsole.oprint("\nLocation " + loc_id + " has " + numTiers + " tier(s)"); tblLocations.destroy(); } for (int x = 1; x < numSides; x++){ OConsole.oprint("\n\nSide " + x + ":"); matDate = ins.getMatDate(x); OConsole.oprint("\n>Maturity Date: " + OCalendar.formatJd(matDate)); notnlAmt = ins.getNotnlForSide(x); OConsole.oprint("\n>Notnl Amount: "+notnlAmt); } OConsole.oprint("\n\nAccrued Interest and Payment Information up to Maturity Date"); OConsole.oprint("\n-----------------------------------\n"); tblDaysAcc = ins.getNumDaysAccrued(matDate); tblDaysAcc.printTable(); tblDaysAcc.destroy(); OConsole.oprint("\n-----------------------------------\n"); } //Cleanup tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Util.NULL_TRAN; Instrument ins; Table table; int tran_num = 28539, ret; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } if (Transaction.isNull(tran) == 1){ ins = tran.getInsFromTran(); table = Table.tableNew("Bond Table"); table.addCols("I(tran_num) F(conversion_factor)"); table.addRowsWithValues("28384, 2.0, 24796, 1.1, 0, 1.0, 28477, 1.0"); if (ret = ins.updateBondFutAddUnderlying(table) == 1){ OConsole.oprint("\nAdded Underlying for BondFut!\n"); } else { OConsole.oprint("\nError INS_UpdateBondFutAddUnderlying Failed with code: " + ret); } if (ret = ins.updateBondFutWithCheapestToDeliver( BONDFUT_CTD_CALC_METHOD.BONDFUT_CTD_AS_SPECIFIED.toInt(), 24796, 1.1) == 1){ OConsole.oprint("\nUpdated CTD for BondFut!\n"); } else { OConsole.oprint("\nError:INS_UpdateBondFutWithCheapestToDeliver Failed with code: "+ret); } OConsole.oprint("\nAuthorizing Instument..."); tran.authorizeSharedIns(); table.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Util.NULL_TRAN; Instrument ins; Table table; int tran_num = 28539, ret; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } if (Transaction.isNull(tran) == 1){ ins = tran.getInsFromTran(); table = Table.tableNew("Bond Table"); table.addCols("I(tran_num) F(conversion_factor)"); table.addRowsWithValues("28384, 2.0, 24796, 1.1, 0, 1.0, 28477, 1.0"); if (ret = ins.updateBondFutAddUnderlying(table, 0) == 1){ OConsole.oprint("\nAdded Underlying for BondFut!\n"); } else { OConsole.oprint("\nError INS_UpdateBondFutAddUnderlying Failed with code: " + ret); } if (ret = ins.updateBondFutWithCheapestToDeliver( BONDFUT_CTD_CALC_METHOD.BONDFUT_CTD_AS_SPECIFIED.toInt(), 24796, 1.1) == 1){ OConsole.oprint("\nUpdated CTD for BondFut!\n"); } else { OConsole.oprint("\nError:INS_UpdateBondFutWithCheapestToDeliver Failed with code: "+ret); } OConsole.oprint("\nAuthorizing Instument..."); tran.authorizeSharedIns(); table.destroy(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int i, new_row, num_trans, tran_num; int detail_row, header_row; Table table, external_schedule, header_table, detail_table; Transaction tran = Util.NULL_TRAN; Instrument ins; num_trans = OpService.retrieveNumTrans(); for (i = 1; i <= num_trans; i++){ try { tran = OpService.retrieveOriginalTran(i); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + i); Util.exitFail(); } ins = tran.getInsFromTran(); tran_num = tran.getTranNum(); header_table = ins.tranScheduleDetailToTable(); external_schedule = Table.tableNew(); for (header_row = 1; header_row <= header_table.getNumRows(); header_row++){ detail_table = header_table.getTable(28, // tsd_table header_row); for (detail_row = 1; detail_row <= detail_table.getNumRows(); detail_row++){ new_row = external_schedule.addRow(); external_schedule.setInt(1, // tran_num new_row, header_table.getInt(2, // tran_num header_row)); external_schedule.setDateTime(2, // gmt_start_period new_row, detail_table.getDateTime(2, // gmt_start_period detail_row)); external_schedule.setDateTime(3, // gmt_stop_period new_row, detail_table.getDateTime(3, // gmt_stop_period detail_row)); external_schedule.setDouble(4, // schedule_rate new_row, 25 * detail_table.getDouble(9, // schedule_rate detail_row)); external_schedule.setDouble(5, // price new_row, 20 * detail_table.getDouble(8, // price detail_row)); external_schedule.setString(6, // oasis_id new_row, header_table.getString(12, // oasis_id header_row)); external_schedule.setInt(7, // por_location new_row, header_table.getInt(10, // por_location header_row)); external_schedule.setInt(8, // pod_location new_row, header_table.getInt(11, // pod_location header_row)); external_schedule.setDateTime(9, // loc_start_period new_row, detail_table.getDateTime(4, // loc_start_period detail_row)); external_schedule.setDateTime(10, // loc_stop_period new_row, detail_table.getDateTime(5, // loc_stop_period detail_row)); external_schedule.setInt(11, // delivery_id new_row, header_table.getInt(17, // delivery_id header_row)); external_schedule.setString(12, // extern_delivery new_row, header_table.getString(29, // extern_delivery header_row)); external_schedule.setInt(13, // system_indicator new_row, header_table.getInt(30, // system_indicator header_row)); external_schedule.setString(14, // ownership_path new_row, header_table.getString(18, // ownership_path header_row)); external_schedule.setString(15, // delivery_path new_row, header_table.getString(31, // delivery_path header_row)); external_schedule.setInt(16, // schedule_status new_row, header_table.getInt(5, // schedule_status header_row)); external_schedule.setInt(17, // price_band new_row, header_table.getInt(19, // price_band header_row)); external_schedule.setInt(18, // transmission_path new_row, 0); external_schedule.setInt(19, // src_control_area new_row, header_table.getInt(20, // src_control_area header_row)); external_schedule.setInt(20, // src_location new_row, header_table.getInt(21, // src_location header_row)); external_schedule.setInt(21, // sink_control_area new_row, header_table.getInt(22, // sink_control_area header_row)); external_schedule.setInt(22, // sink_location new_row, header_table.getInt(23, // sink_location header_row)); external_schedule.setDouble(23, // losses new_row, detail_table.getDouble(6, // losses detail_row)); external_schedule.setInt(24, // action_flag new_row, 0); } } ins.tableToTranScheduleDetail(external_schedule); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve Instrument information Table tblPricingDetails; int tran_num, ins_num; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 41312; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); tblPricingDetails = ins.getHourlyVolumePricingDetails(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); tblPricingDetails.viewTable(); //Cleanup tran.destroy(); tblPricingDetails.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; double price1, yield; int settle_date, ins_num = 22536; price1 = .98; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } yield = ins.convertPriceToYield(price1); OConsole.oprint("Converting the price " + price1 + " to yield " + yield + ".\n"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; double price1, yield; int settle_date, ins_num = 22536; settle_date = 38612; price1 = .98; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } yield = ins.convertPriceToYield(price1, settle_date); OConsole.oprint("Converting the price " + price1 + " to yield " + yield + ".\n"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; double price1, yield; int settle_date, ins_num = 22536; settle_date = 38612; price1 = .98; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } yield = ins.convertPriceToYield(price1, settle_date, 1); OConsole.oprint("Converting the price " + price1 + " to yield " + yield + ".\n"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; double price, yield1; int settle_date, ins_num = 22536; settle_date = 38612; yield1 = 5.851236; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } price = ins.convertYieldToPrice(yield1); OConsole.oprint("Converting the yield1 " + yield1 + " to price " + price + ".\n"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; double price, yield1; int settle_date, ins_num = 22536; settle_date = 38612; yield1 = 5.851236; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } price = ins.convertYieldToPrice(yield1, settle_date); OConsole.oprint("Converting the yield1 " + yield1 + " to price " + price + ".\n"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; double price, yield1; int settle_date, ins_num = 22536; settle_date = 38612; yield1 = 5.851236; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } price = ins.convertYieldToPrice(yield1, settle_date, 0); OConsole.oprint("Converting the yield1 " + yield1 + " to price " + price + ".\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dRetVal; Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.priceToYield(97.09); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dRetVal; Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.priceToYield(97.09, 0); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dRetVal; Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.priceToYield(97.09, 0, 0); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dRetVal; Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.priceToYield(97.09, 0, 0, YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED.toInt()); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dRetVal; Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.priceToYield(97.09, 0, 0, YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED.toInt(), YIELD_CALC_METHOD.YCM_STANDARD.toInt()); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dRetVal; Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.priceToYield(97.09, 0, 0, YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED.toInt(), YIELD_CALC_METHOD.YCM_STANDARD.toInt(), YIELD_COMP_FREQ.YCF_NONE.toInt()); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dRetVal; Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.priceToYield(97.09, 0, 0, YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED.toInt(), YIELD_CALC_METHOD.YCM_STANDARD.toInt(), YIELD_COMP_FREQ.YCF_NONE.toInt(), FC_SIMPLE_YIELD_ENUM.FC_SIMPLE_YIELD_SIMPLE.toInt()); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dRetVal; Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.priceToYield(97.09, 0, 0, YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED.toInt(), YIELD_CALC_METHOD.YCM_STANDARD.toInt(), YIELD_COMP_FREQ.YCF_NONE.toInt(), FC_SIMPLE_YIELD_ENUM.FC_SIMPLE_YIELD_SIMPLE.toInt(), SHARED_PRICE_TYPE_ENUM.SHARED_PRICE_TYPE_ALL_IN.toInt()); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dRetVal; Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.priceToYield(97.09, 0, 0, YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED.toInt(), YIELD_CALC_METHOD.YCM_STANDARD.toInt(), YIELD_COMP_FREQ.YCF_NONE.toInt(), FC_SIMPLE_YIELD_ENUM.FC_SIMPLE_YIELD_SIMPLE.toInt(), SHARED_PRICE_TYPE_ENUM.SHARED_PRICE_TYPE_ALL_IN.toInt(), YIELD_TO_METHOD.YIELD_TO_CALL.toInt()); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; double dRetVal; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.yieldToPrice(182.687857); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; double dRetVal; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.yieldToPrice(182.687857, 0); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; double dRetVal; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.yieldToPrice(182.687857, 0, 0); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; double dRetVal; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.yieldToPrice(182.687857, 0, 0, YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED.toInt()); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; double dRetVal; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.yieldToPrice(182.687857, 0, 0, YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED.toInt(), YIELD_CALC_METHOD.YCM_STANDARD.toInt()); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; double dRetVal; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.yieldToPrice(182.687857, 0, 0, YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED.toInt(), YIELD_CALC_METHOD.YCM_STANDARD.toInt(), YIELD_COMP_FREQ.YCF_NONE.toInt()); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; double dRetVal; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.yieldToPrice(182.687857, 0, 0, YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED.toInt(), YIELD_CALC_METHOD.YCM_STANDARD.toInt(), YIELD_COMP_FREQ.YCF_NONE.toInt(), FC_SIMPLE_YIELD_ENUM.FC_SIMPLE_YIELD_SIMPLE.toInt()); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; double dRetVal; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.yieldToPrice(182.687857, 0, 0, YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED.toInt(), YIELD_CALC_METHOD.YCM_STANDARD.toInt(), YIELD_COMP_FREQ.YCF_NONE.toInt(), FC_SIMPLE_YIELD_ENUM.FC_SIMPLE_YIELD_SIMPLE.toInt(), SHARED_PRICE_TYPE_ENUM.SHARED_PRICE_TYPE_ALL_IN.toInt()); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; int ins_num = 3128; double dRetVal; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } dRetVal = ins.yieldToPrice(182.687857, 0, 0, YIELD_BASIS_ENUM.YB_30_360_EURO_UNADJUSTED.toInt(), YIELD_CALC_METHOD.YCM_STANDARD.toInt(), YIELD_COMP_FREQ.YCF_NONE.toInt(), FC_SIMPLE_YIELD_ENUM.FC_SIMPLE_YIELD_SIMPLE.toInt(), SHARED_PRICE_TYPE_ENUM.SHARED_PRICE_TYPE_ALL_IN.toInt(), YIELD_TO_METHOD.YIELD_TO_CALL.toInt()); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the start of Instrument loaded in memory int numSides, tran_num, retval, insnum; Transaction tran = Util.NULL_TRAN; Instrument ins; double intended_pv = 4.0, flt_spread; String sidetype; tran_num = 36610; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); insnum = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + insnum); OConsole.oprint("\nTrade Date: " + tran.getField(TRANF_FIELD.TRANF_TRADE_DATE.toInt())); OConsole.oprint("\n\nOriginal Float Spread"); //Iterate through each side for (int x = 0; x < numSides; x++){ sidetype = tran.getField(TRANF_FIELD.TRANF_FX_FLT.toInt(), x); if (Str.iEqual(sidetype, "Float") == 1){ flt_spread = ins.getFloatSpread(x + 1); OConsole.oprint("\nSide: " + (x + 1)); OConsole.oprint("\nFloat Spread: " + flt_spread); } } retval = ins.solveFloatSpd(intended_pv); if (retval != 0){ OConsole.oprint("\n\nSuccessfully Solved the Float Spread"); OConsole.oprint("\nNew Current Float Spread"); //Iterate through each side for (int x = 0; x < numSides; x++){ sidetype = tran.getField(TRANF_FIELD.TRANF_FX_FLT.toInt(), x); if (Str.iEqual(sidetype, "Float") == 1){ flt_spread = ins.getFloatSpread(x + 1); OConsole.oprint("\nSide: " + (x + 1)); OConsole.oprint("\nFloat Spread: " + flt_spread); } } } else { OConsole.oprint("\nUnsuccessful attempt to solve the Float Spread"); } //Cleanup tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Change the start of Instrument loaded in memory int numSides, tran_num, retval, insnum; Transaction tran = Util.NULL_TRAN; Instrument ins; double intended_pv = 4.0, flt_spread; String sidetype; tran_num = 36610; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); insnum = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + insnum); OConsole.oprint("\nTrade Date: " + tran.getField(TRANF_FIELD.TRANF_TRADE_DATE.toInt())); OConsole.oprint("\n\nOriginal Float Spread"); //Iterate through each side for (int x = 0; x < numSides; x++){ sidetype = tran.getField(TRANF_FIELD.TRANF_FX_FLT.toInt(), x); if (Str.iEqual(sidetype, "Float") == 1){ flt_spread = ins.getFloatSpread(x + 1); OConsole.oprint("\nSide: " + (x + 1)); OConsole.oprint("\nFloat Spread: " + flt_spread); } } retval = ins.solveFloatSpd(intended_pv, -1); if (retval != 0){ OConsole.oprint("\n\nSuccessfully Solved the Float Spread"); OConsole.oprint("\nNew Current Float Spread"); //Iterate through each side for (int x = 0; x < numSides; x++){ sidetype = tran.getField(TRANF_FIELD.TRANF_FX_FLT.toInt(), x); if (Str.iEqual(sidetype, "Float") == 1){ flt_spread = ins.getFloatSpread(x + 1); OConsole.oprint("\nSide: " + (x + 1)); OConsole.oprint("\nFloat Spread: " + flt_spread); } } } else { OConsole.oprint("\nUnsuccessful attempt to solve the Float Spread"); } //Cleanup tran.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // These Should be Retrieved from the Corporate Action int insNum = 0, childInsNum = 0, corporateActionId = 0; double childMultiplier = 0; Instrument ins = Util.NULL_INS_DATA; try { ins = Instrument.retrieve(insNum); CorpActionsInsGroup cag = ins.getCorpActionsInsGroup(); // NOTE: Normally you would not destroy the list, but instead empty it. // i.e. - // if ( cag == null ) // cag = ins.newCorpActionsInsGroup(); // cag.empty(); if (cag != null){ cag.destroy(); } // This will be destroyed with 'ins' cag = ins.newCorpActionsInsGroup(); cag.empty(); // This will validate and add the child to the Group // NOTE: validateUniqueness() and validateInsType() are actually called during addChild() and are shown here for completeness. cag.validateUniqueness(childInsNum); cag.validateInsType(childInsNum); cag.addChild(childInsNum, childMultiplier, corporateActionId); // This will be destroyed with 'cag' Instrument childIns = cag.getChildIns(childInsNum); childIns.prepareForPricing(); // More Dummy Data to show removal of child from the Group // NOTE: childInsNum should be Updated from the Corporate Action cag.removeChild(childInsNum); // Save the Changes to the Database cag.save(); } catch (OException e){ OConsole.oprint("SampleScript Failed:\n" + e.getMessage() + "\n"); } // Clean Up Memory if (Instrument.isNull(ins) == 0){ ins.destroy(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // These Should be Retrieved from the Corporate Action int insNum = 0, childInsNum = 0, corporateActionId = 0; double childMultiplier = 0; Instrument ins = Util.NULL_INS_DATA; try { ins = Instrument.retrieve(insNum); CorpActionsInsGroup cag = ins.getCorpActionsInsGroup(); // NOTE: Normally you would not destroy the list, but instead empty it. // i.e. - // if ( cag == null ) // cag = ins.newCorpActionsInsGroup(); // cag.empty(); if (cag != null){ cag.destroy(); } // This will be destroyed with 'ins' cag = ins.newCorpActionsInsGroup(); cag.empty(); // This will validate and add the child to the Group // NOTE: validateUniqueness() and validateInsType() are actually called during addChild() and are shown here for completeness. cag.validateUniqueness(childInsNum); cag.validateInsType(childInsNum); cag.addChild(childInsNum, childMultiplier, corporateActionId); // This will be destroyed with 'cag' Instrument childIns = cag.getChildIns(childInsNum); childIns.prepareForPricing(); // More Dummy Data to show removal of child from the Group // NOTE: childInsNum should be Updated from the Corporate Action cag.removeChild(childInsNum); // Save the Changes to the Database cag.save(); } catch (OException e){ OConsole.oprint("SampleScript Failed:\n" + e.getMessage() + "\n"); } // Clean Up Memory if (ins != null){ ins.destroy(); } } }
```

```java
package com.customer.ExposedMethodsTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ExposedMethodsTest implements IScript { public void execute(IContainerContext context) throws OException { Table price, priceIdx, idxUsage, gasPhysParam, swingConstraints, dailyStorageBalance; Transaction tran; Instrument ins; tran = Transaction.defaultTranForUniqueToolset(TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()); ins = tran.getInsFromTran(); price = ins.priceToTable(); priceIdx = ins.priceIdxToTable(); idxUsage = ins.indexUsageToTable(); gasPhysParam = ins.gasPhysParamToTable(); swingConstraints = ins.swingConstraintsToTable(); dailyStorageBalance = ins.dailyStorageBalanceToTable(); price.viewTable(); priceIdx.viewTable(); idxUsage.viewTable(); gasPhysParam.viewTable(); swingConstraints.viewTable(); dailyStorageBalance.viewTable(); price.destroy(); priceIdx.destroy(); idxUsage.destroy(); gasPhysParam.destroy(); swingConstraints.destroy(); dailyStorageBalance.destroy(); tran.destroy(); } }
```

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; double price1, calcMargin; int settleDate, insNum = 22536; settleDate = 38612; price1 = .98; try { ins = Instrument.retrieve(insNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + insNum); Util.exitFail(); } discMargin = ins.convertPriceToDiscountMargin(price1, settleDate); OConsole.oprint("Converting the price " + price1 + " to discount margin " + discMargin + ".\n"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins = Util.NULL_INS_DATA; double price, discMargin1; int settleDate, insNum = 22536; settleDate = 38612; discMargin1 = 5.851236; try { ins = Instrument.retrieve(insNum); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + insNum); Util.exitFail(); } price = ins.convertDiscountMarginToPrice(discMargin1, settleDate); OConsole.oprint("Converting the discMargin1 " + discMargin1 + " to price " + price + ".\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_pointer; Instrument ins_pointer; Table the_profile_table, the_physcash_table, the_tran_table, the_profile_reset_table; tran_pointer = Transaction.defaultTranForUniqueToolset(TOOLSET_ENUM.SWAP_TOOLSET.toInt()); ins_pointer = tran_pointer.getInsFromTran(); // These functions are very memory intesive, which is bad. // They create tables, which then need to be destoyed. // The TRANF_GetField family of functions should be used instead. the_profile_table = ins_pointer.profileToTable(); the_physcash_table = ins_pointer.physcashToTable(); the_tran_table = ins_pointer.tranToTable(); the_profile_reset_table = ins_pointer.profileResetToTable(); the_profile_table.viewTable(); the_physcash_table.viewTable(); the_tran_table.viewTable(); the_profile_reset_table.viewTable(); the_profile_table.destroy(); the_physcash_table.destroy(); the_tran_table.destroy(); the_profile_reset_table.destroy(); tran_pointer.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_pointer; Instrument ins_pointer; Table the_profile_table, the_physcash_table, the_tran_table, the_profile_reset_table; tran_pointer = Transaction.defaultTranForUniqueToolset(TOOLSET_ENUM.SWAP_TOOLSET.toInt()); ins_pointer = tran_pointer.getInsFromTran(); // These functions are very memory intesive, which is bad. // They create tables, which then need to be destoyed. // The TRANF_GetField family of functions should be used instead. the_profile_table = ins_pointer.profileToTable(); the_physcash_table = ins_pointer.physcashToTable(); the_tran_table = ins_pointer.tranToTable(); the_profile_notnl_reset_table = ins_pointer.profileNotnlResetToTable(); the_profile_table.viewTable(); the_physcash_table.viewTable(); the_tran_table.viewTable(); the_profile_notnl_reset_table.viewTable(); the_profile_table.destroy(); the_physcash_table.destroy(); the_tran_table.destroy(); the_profile_notnl_reset_table.destroy(); tran_pointer.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_pointer; Instrument ins_pointer; Table the_profile_table, the_physcash_table, the_tran_table, the_profile_reset_table; tran_pointer = Transaction.defaultTranForUniqueToolset(TOOLSET_ENUM.SWAP_TOOLSET.toInt()); ins_pointer = tran_pointer.getInsFromTran(); // These functions are very memory intesive, which is bad. // They create tables, which then need to be destoyed. // The TRANF_GetField family of functions should be used instead. the_profile_table = ins_pointer.profileToTable(); the_physcash_table = ins_pointer.physcashToTable(); the_tran_table = ins_pointer.tranToTable(); the_physcash_reset_table = ins_pointer.physcashResetToTable(); the_profile_table.viewTable(); the_physcash_table.viewTable(); the_tran_table.viewTable(); the_physcash_reset_table.viewTable(); the_profile_table.destroy(); the_physcash_table.destroy(); the_tran_table.destroy(); the_physcash_reset_table.destroy(); tran_pointer.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction orderTran = null; Table tbl = Table.tableNew(); public final int num_constituents = 2; public final Constituents [] constituents = { new Constituents ("Sell", UtBrazilianFutures.UT_DDI_1, 2.0, 99900.0), new Constituents ("Buy", UtBrazilianFutures.UT_DDI_1, 3.0, 88800.0) }; try { int side = 0; int i; orderTran = Transaction.defaultTranForToolset (TOOLSET_ENUM.PROVISIONAL_TOOLSET.toInt()); // set internal and external business unit validateTranfSetAndGet (orderTran, TRANF_FIELD.TRANF_INTERNAL_PORTFOLIO, side, 0, "OLF - Pac"); validateTranfSetAndGet (orderTran, TRANF_FIELD.TRANF_EXTERNAL_BUNIT, side, 0, "A BROKER - BU"); // add constituents for (i = 0; i < num_constituents; i++ ) { addConstituent (orderTran, side, i, constituents[i]); } // validate the deal orderTran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); // call breakdown orderTran.breakdown (TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); // get order transaction number int tranNum = orderTran.getTranNum(); String sqlCmd = "select para_tran_num from ab_tran_event where tran_num=" + tranNum + " and event_type in (" + EVENT_TYPE_ENUM.EVENT_TYPE_BREAKDOWN_SECURITY_DELIVERY.toInt() + "," + EVENT_TYPE_ENUM.EVENT_TYPE_BREAKDOWN_CASH_DELIVERY.toInt() + ") "; DBaseTable.execISql(tbl, sqlCmd); Transaction breakdownTran = null; Transaction underlyingTran = null; Instrument ins = orderTran.getInsFromTran(); int num_rows = tbl.getNumRows(); int underlyingInsNum = 0; int breakdownInsNum = 0; for (i = 0; i < num_rows; i++) { // get the breakdown transaction number from event table tranNum = tbl.getInt("para_tran_num", i+1); // get breakdown instrument number breakdownTran = Transaction.retrieve(tranNum); if (breakdownTran != null) { breakdownInsNum = breakdownTran.getFieldInt(TRANF_FIELD.TRANF_INS_NUM, side); } else { throw new OException ("Breakdown Transaction " + i + " is null."); } // get constituent underlying instrument number underlyingTran = ins.getConstituentUnderlyingTran(side, i); if (underlyingTran != null) { underlyingInsNum = underlyingTran. getFieldInt(TRANF_FIELD.TRANF_INS_NUM, side); } else { throw new OException ("Underlying Transaction " + i + " is null."); } if (underlyingInsNum != breakdownInsNum) { throw new OException ("Underlying Transaction " + i +": Underlying instrument number: " + underlyingInsNum + " does not match breakdown instrument number: " + breakdownInsNum); } } } catch (OException e) { OConsole.oprint("Error: Failed to get constituent underlying transaction:" + e.getMessage() + "\n"); } finally { if (tbl != null) { tbl.destroy(); } if (orderTran != null) { orderTran.destroy(); } } } }
```

```java
package extPricing; import com.olf.embedded.application.EnumScriptCategory; import com.olf.embedded.application.ScriptCategory; import com.olf.embedded.generic.ExtensionAttributes; import com.olf.embedded.valuation.AbstractInstrumentModel; import com.olf.openjvs.OException; import com.olf.openjvs.Transaction; import com.olf.openrisk.application.Session; import com.olf.openrisk.trading.EnumInsType; import com.olf.openrisk.trading.Instrument; import com.olf.openrisk.trading.Profiles; @ScriptCategory(EnumScriptCategory.InstrumentModel) public class doublePrice extends AbstractInstrumentModel { Session sess; Instrument ins; @Override public void initialize(Session session, ExtensionAttributes attributes, Instrument instrument) { super.initialize(session, attributes, instrument); sess = session; ins = instrument; } @Override public int[] getApplicableInstrumentTypes(Session session) { int[] tempModelIds = new int[] { EnumInsType.PowerPhys.getValue() }; return tempModelIds; } @Override public double[] calcPayments(Profiles profiles, int numKnown, boolean calcKnown, boolean forceRecalc) { double[] pmts; pmts = super.calcPayments(profiles, numKnown, calcKnown, forceRecalc); Transaction tran = sess.getTradingFactory().toOpenJvs(ins.getTransaction()); try { com.olf.openjvs.Table profileAuxTable = tran.getInsFromTran().profileAuxToTable(); profileAuxTable.setDouble("notnl", 6, 6.0); // side 0, profile 2, profile aux 1 profileAuxTable.setDouble("price", 6, 7.0); profileAuxTable.setDouble("notnl", 10, 20.0); // side 1, profile 1, profile aux 1 profileAuxTable.setDouble("price", 10, 10.0); profileAuxTable.setDouble("notnl", 11, 22.0); // side 1, profile 2, profile aux 0 profileAuxTable.setDouble("price", 11, 11.0); profileAuxTable.setDouble("notnl", 12, 24.0); // side 1, profile 2, profile aux 1 profileAuxTable.setDouble("price", 12, 12.0); tran.getInsFromTran().tableToProfileAux(profileAuxTable); } catch (OException oe) { } for (int i = 0; i < pmts.length; i++) { pmts[i] *= 2; } return pmts; } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Various Instrument information int tran_num, ins_num, numSides; Table header_tbl, holiday_tbl, ias_tbl, vr_tbl; Transaction tran; Instrument ins; ins_num = 31896; try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } tran_num = ins.getTranNum(); try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); OConsole.oprint("\n>Reference: " + ins.getReference()); header_tbl = ins.headerToTable() ; holiday_tbl = ins.holidayToTable(); ias_tbl = ins.iasDataToTable(); vr_tbl = ins.iasVrToTable(); if (header_tbl.getNumRows() > 0){ header_tbl.viewTable(); } else { OConsole.oprint("\nNo INS Header Data"); } if (holiday_tbl.getNumRows() > 0){ holiday_tbl.viewTable(); } else { OConsole.oprint("\nNo Holiday Data"); } if (ias_tbl.getNumRows() > 0){ ias_tbl.viewTable(); } else { OConsole.oprint("\nNo Index Amortizing Swap Details"); } if (vr_tbl.getNumRows() > 0){ vr_tbl.viewTable(); } else { OConsole.oprint("\nNo Index Amortizing Swap VR Details"); } header_tbl.destroy(); holiday_tbl.destroy(); ias_tbl.destroy(); vr_tbl.destroy(); tran.destroy(); ins.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table cflow_table; Instrument ins = Util.NULL_INS_DATA; Transaction tran; int ins_num = 21079; cflow_table = Table.tableNew(); cflow_table.addCol("cflow_type", COL_TYPE_ENUM.COL_INT); cflow_table.addCol("cflow_date", COL_TYPE_ENUM.COL_INT); cflow_table.addCol("cflow", COL_TYPE_ENUM.COL_DOUBLE); cflow_table.addRow(); cflow_table.setInt("cflow_type", 1, CFLOW_TYPE.PREMIUM_CFLOW.toInt()); cflow_table.setInt("cflow_date", 1, OCalendar.today()); cflow_table.setDouble("cflow", 1, 1000.000); try { ins = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); cflow_table.destroy(); Util.exitFail(); } Instrument.addManyCflowFromTable(cflow_table, ins, 1); tran = Transaction.getTranFromIns(ins); try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception){ OConsole.oprint("Insert by status failed."); cflow_table.destroy(); ins.destroy(); Util.exitFail(); } ins.destroy(); cflow_table.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, output_table; int query_id; String what, from, where, username, title, filename, reportname; argt = context.getArgumentsTable(); query_id = argt.getInt("QueryId", 1); // Check to see that this Script was run with a Param Script if (argt.getNumRows() == 0){ OConsole.oprint("\nThis script: requires a Param Script (STD_Adhoc_Parameter.mls)."); Util.exitFail(); } if (query_id == 0){ OConsole.oprint("\nThere are no trades loaded on the browser. Query for some trades and then rerun this Script\n"); Util.exitFail(); } // Create report output_table = Table.tableNew(); what = "deal_tracking_num, tran_num, version_number, tran_status"; from = "ab_tran, query_result"; where = "ab_tran.tran_num = query_result.query_result " + "and query_result.unique_id = " + query_id; DBaseTable.loadFromDbWithSQL(output_table, what, from, where); OConsole.oprint("\nThe number of transaction to process is " + output_table.getNumRows()); // ******* set column titles ******** output_table.setColTitle("deal_tracking_num", "Deal Number"); output_table.setColTitle("tran_num", "Tran Number"); output_table.setColTitle("version_number", "Version Number"); output_table.setColTitle("tran_status", "Tran Status"); output_table.setColFormatAsRef("tran_status", SHM_USR_TABLES_ENUM.TRANS_STATUS_TABLE); output_table.formatSetWidth("deal_tracking_num", 12); output_table.formatSetWidth("tran_num", 12); output_table.formatSetWidth("version_number", 12); output_table.formatSetWidth("tran_status", 12); output_table.setRowHeaderWidth(2); // ******* OConsole.oprint the table ******** username = Ref.getUserName() + "."; title = "Adhoc Blob Trades"; filename = username + "Transactions_Blobbed.txt"; reportname = title; output_table.setTableTitle(reportname); Report.reportStart(filename, title); Report.printTableToReport(output_table, REPORT_ADD_ENUM.FIRST_PAGE); Report.reportEnd(); Instrument.blobInstruments(query_id); // **** purge tables created for this report ***** output_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Update the open event with an option in memory int retval, tran_num, deal_num, option_tran; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 38543; //Option Deal try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); //Option Deal to attach to other options' open event OConsole.oprint("\n\nTransaction Num: " + tran_num); deal_num = ins.getDealNum(); option_tran = 38470; retval = Instrument.updateOptionOpenEvent(deal_num, option_tran); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nUpdated deal's open event with an option tran"); } else { OConsole.oprint("\nUnsuccessful updating deal's open event"); } tran.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display Instrument information int tran_num, ins_num, numSides; String symbDate; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 31505; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); //Iterate through each side for (int x = 0; x < numSides; x++){ OConsole.oprint("\n\nSide: " + (x + 1)); symbDate = Instrument.retrieveSymbolicMaturityDate(ins_num, x); if (Str.iEqual(symbDate, "-1") != 1){ OConsole.oprint("\nMaturity Date(Symbolic): " + symbDate); } } tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve and Display LoanDep Option Instrument information int tran_num, ins_num, numSides, toolset; double issueProceeds; Transaction tran = Util.NULL_TRAN; Instrument ins; tran_num = 36203; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); numSides = tran.getNumParams(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); //Iterate through each side for (int x = 1; x <= numSides; x++){ OConsole.oprint("\n\nSide: " + x); toolset = tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()); //Check if toolset is a LoanDep or LoanDepOpt if ((toolset == TOOLSET_ENUM.LOANDEP_TOOLSET.toInt()) || (toolset == 47)){ issueProceeds = Instrument.retrieveIssueProceeds(ins_num, x); if (issueProceeds != 0.0){ OConsole.oprint("\nIssue Proceeds: " + issueProceeds); } else { OConsole.oprint("\nReturned invalid Issue Proceeds"); } } else { OConsole.oprint("\nNot a Loan Dep Toolset\nToolset ID: " + toolset); } } tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Find out the Util.runScriptot account balance for today int tran_num, ins_num; Transaction tran = Util.NULL_TRAN; Instrument ins; double dateBalance, accountRate, settleBalance, settleAccountRate; tran_num = 28349; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.CALL_NOTICE_TOOLSET.toInt()){ settleBalance = Instrument.retrieveCallNoticeSettleDateBalance(ins_num); OConsole.oprint("\nSettle Balance: " + settleBalance); settleAccountRate = Instrument.retrieveCallNoticeSettleDateAccountRate(ins_num); OConsole.oprint("\nSettle Account Rate: " + settleAccountRate); OConsole.oprint("\n\nDate Specified: " + OCalendar.formatJd(OCalendar.today())); dateBalance = Instrument.retrieveCallNoticeSpecifiedDateBalance(ins_num, OCalendar.today()); OConsole.oprint("\nDate Balance: " + dateBalance); accountRate = Instrument.retrieveCallNoticeSpecifiedDateAccountRate(ins_num, OCalendar.today()); OConsole.oprint("\nDate Account Rate: " + accountRate); } //Cleanup tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Find out the Util.runScriptot account balance for today int tran_num; int event_num = 122500; Transaction tran = Util.NULL_TRAN; Instrument ins; double dateBalance, accountRate, settleBalance, settleAccountRate; tran_num = 28349; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); } ins = tran.getInsFromTran(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nEvent Number: " + event_num); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.CALL_NOTICE_TOOLSET.toInt()){ settleAccountRate = Instrument.retrieveCallNoticeSettleDateAccountRate(event_num); OConsole.oprint("\nSettle Account Rate: " + settleAccountRate); OConsole.oprint("\n\nDate Specified: " + OCalendar.formatJd(OCalendar.today())); } //Cleanup tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Find out the Util.runScriptot account balance for today int tran_num, ins_num; int event_num = 225500; Transaction tran = Util.NULL_TRAN; Instrument ins; double dateBalance, accountRate, settleBalance, settleAccountRate; tran_num = 28349; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.CALL_NOTICE_TOOLSET.toInt()){ settleBalance = Instrument.retrieveCallNoticeSettleDateBalance(event_num); OConsole.oprint("\nSettle Balance: " + settleBalance); settleAccountRate = Instrument.retrieveCallNoticeSettleDateAccountRate(event_num); OConsole.oprint("\nSettle Account Rate: " + settleAccountRate); OConsole.oprint("\n\nDate Specified: " + OCalendar.formatJd(OCalendar.today())); dateBalance = Instrument.retrieveCallNoticeSpecifiedDateBalance(ins_num, OCalendar.today()); OConsole.oprint("\nDate Balance: " + dateBalance); accountRate = Instrument.retrieveCallNoticeSpecifiedDateAccountRate(ins_num, OCalendar.today()); OConsole.oprint("\nDate Account Rate: " + accountRate); } //Cleanup tran.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ins_num, last_rpt_date; Table rpt_tbl; ins_num = 481718; last_rpt_date = 36701; // June 26 2000 rpt_tbl = Instrument.generateCallNoticeMovementReport(ins_num, last_rpt_date, 1); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ins_num, last_rpt_date; Table rpt_tbl; ins_num = 481718; last_rpt_date = 36701; // June 26 2000 rpt_tbl = Instrument.generateCallNoticeMovementReport(ins_num, last_rpt_date); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String ref; Table table; ref = "Vostro"; table = Instrument.callNoticeRetrieveGlobalRateMatrix(ref); if (Table.isTableValid(table) != 0){ table.viewTable(); } table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String ref; Table table, table2; int date1, retval; ref = "Vostro"; table = Instrument.callNoticeRetrieveGlobalRateMatrix(ref); if (Table.isTableValid(table) != 0){ table.viewTable(); } date1 = OCalendar.mdyToDate(7, 23, 2002); retval = Instrument.callNoticeAddRowToGlobalRateMatrix(ref, date1, 4.44); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ table2 = Instrument.callNoticeRetrieveGlobalRateMatrix(ref); if (Table.isTableValid(table2) != 0){ table2.setTableTitle("After Row Add"); table2.viewTable(); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String ref; Table table, table2, table3; int date1, retval; table = Table.tableNew(); table2 = Table.tableNew(); table3 = Table.tableNew(); ref = "Vostro USD"; table = Instrument.callNoticeRetrieveGlobalRateMatrix(ref); if (Table.isTableValid(table) > 0){ table.viewTable(); } date1 = OCalendar.mdyToDate(12, 29, 1998); retval = Instrument.callNoticeAddRowToGlobalRateMatrix(ref, date1, 6.551); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ table2 = Instrument.callNoticeRetrieveGlobalRateMatrix(ref); if (Table.isTableValid(table2) > 0){ table2.setTableTitle("After Row Add"); table2.viewTable(); } Instrument.callNoticeDeleteFromGlobalRateMatrix(ref, date1); table3 = Instrument.callNoticeRetrieveGlobalRateMatrix(ref); if (Table.isTableValid(table3) > 0){ table3.setTableTitle("After Row Delete"); table3.viewTable(); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String ref; Table table, table2, table3, table4; int date1, retval; table = Table.tableNew(); table2 = Table.tableNew(); table3 = Table.tableNew(); table4 = Table.tableNew(); ref = "Vostro"; table = Instrument.callNoticeRetrieveGlobalRateMatrix(ref); if (Table.isTableValid(table) != 0){ table.viewTable(); } date1 = OCalendar.mdyToDate(7, 25, 2002); retval = Instrument.callNoticeAddRowToGlobalRateMatrix(ref, date1, 3.34); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ table2 = Instrument.callNoticeRetrieveGlobalRateMatrix(ref); if (Table.isTableValid(table2) != 0){ table2.setTableTitle("After Row Add"); table2.viewTable(); } table3 = Instrument.callNoticeRetrieveLinkedAccounts(ref, date1); if (Table.isTableValid(table3) != 0){ table3.viewTable(); } table4 = Instrument.callNoticeAuthorizeGlobalRateMatrix(ref, date1, table3); if (Table.isTableValid(table4) != 0){ table4.viewTable(); } } table.destroy(); table2.destroy(); table3.destroy(); table4.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String ref; Table table, table2, table3, table4; int date1, retval; table = Table.tableNew(); table2 = Table.tableNew(); table3 = Table.tableNew(); table4 = Table.tableNew(); ref = "Vostro"; table = Instrument.callNoticeRetrieveGlobalRateMatrix(ref); if (Table.isTableValid(table) != 0){ table.viewTable(); } date1 = OCalendar.mdyToDate(7, 29, 2002); retval = Instrument.callNoticeAddRowToGlobalRateMatrix(ref, date1, 2.223); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ table2 = Instrument.callNoticeRetrieveGlobalRateMatrix(ref); if (Table.isTableValid(table2) != 0){ table2.setTableTitle("After Row Add"); table2.viewTable(); } table3 = Instrument.callNoticeRetrieveLinkedAccounts(ref, date1); if (Table.isTableValid(table3) != 0){ table3.viewTable(); } if (table3.getNumRows() > 1){ // set Select (column 1) = 0 for row 2 so second linked account doesn't receive rate propagation table3.setInt(1, 2, 0); } if (table3.getNumRows() > 2){ // remove third linked account from rate propagation table3.delRow(3); } table4 = Instrument.callNoticeAuthorizeGlobalRateMatrix(ref, date1, table3); if (Table.isTableValid(table4) != 0){ table4.viewTable(); } } table.destroy(); table2.destroy(); table3.destroy(); table4.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table all_cdata, cdata; String filename = "", last_ref, this_ref, component_name; int num_rows, row; IDX_COMPONENT_ENUM component; all_cdata = Table.tableNew(); all_cdata.addCol("reference", COL_TYPE_ENUM.COL_STRING); all_cdata.addCol("phys_side", COL_TYPE_ENUM.COL_INT); all_cdata.addCol("component_name", COL_TYPE_ENUM.COL_STRING); all_cdata.addCol("price", COL_TYPE_ENUM.COL_DOUBLE); if (all_cdata.inputFromFile(filename) < 1){ OConsole.oprint("Error loading file " + filename + "\n"); Util.exitFail(); } all_cdata.addCol("component", COL_TYPE_ENUM.COL_INT); num_rows = all_cdata.getNumRows(); cdata = all_cdata.cloneTable(); row = 0; last_ref = ""; for (int all_row = 1; all_row <= num_rows + 1; all_row++){ if (all_row <= num_rows){ this_ref = all_cdata.getString("reference", all_row); } else { this_ref = ""; } if (Str.equal(this_ref, last_ref) == 0){ if (row > 0){ if (Instrument.insertComponentData(last_ref, cdata) == 0){ OConsole.oprint("Failed to insert component data for " + last_ref + "\n"); } cdata.clearRows(); row = 0; } last_ref = this_ref; if (all_row > num_rows){ break; } } cdata.addRow(); row++; all_cdata.copyRow(all_row, cdata, row); component_name = cdata.getString("component_name", row); if (Str.equal(component_name, "Fixed Price") != 0){ component = IDX_COMPONENT_ENUM.IDX_COMPONENT_FIXED_PX; } else if (Str.equal(component_name, "Basis") != 0){ component = IDX_COMPONENT_ENUM.IDX_COMPONENT_BASIS; } else if (Str.equal(component_name, "Phys Prem") != 0){ component = IDX_COMPONENT_ENUM.IDX_COMPONENT_PHYS_PREM; } else if(Str.equal(component_name, "Loc Diff") != 0){ component = IDX_COMPONENT_ENUM.IDX_COMPONENT_LOC_DIFF; } else if(Str.equal(component_name, "Transport") != 0){ component = IDX_COMPONENT_ENUM.IDX_COMPONENT_TRANSPORT; } else if(Str.equal(component_name, "Margin") != 0){ component = IDX_COMPONENT_ENUM.IDX_COMPONENT_MARGIN; } else if(Str.equal(component_name, "Other") != 0){ component = IDX_COMPONENT_ENUM.IDX_COMPONENT_OTHER; } else { OConsole.oprint("Invalid component at row " + all_row + ": " + component_name + "\n"); component = IDX_COMPONENT_ENUM.fromInt(-1); } cdata.setInt("component", row, component.toInt()); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num = 3128; int param_seq_num = 1; int reset_seq_num = 1; int ret; double average_rate; Transaction tran = Util.NULL_TRAN; Instrument ins; Table tran_table, param_table, profile_table, reset_table; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } ins = tran.getInsFromTran(); tran_table = ins.tranToTable(); param_table = ins.paramToTable(); profile_table = ins.profileToTable(); reset_table = ins.resetToTable(); // add code to add more rows to reset table // Re-allocate memory to reset table Instrument.allocResetForTable(reset_table, ins); // Because number of reset records have changed // Set reset_table to instrument Instrument.tableToReset(reset_table, ins); ins.prepareForPricing(); // This should fill in prior resets with the historical price and make it known // calculate average rate for accounting average_rate = ins.avgRateForAccounting(param_seq_num, reset_seq_num); // validate instrument ret = ins.amendValidated(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table parameter_tbl; Instrument ins_data = Util.NULL_INS_DATA; int retval, ins_num = 3128; try { ins_data = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } parameter_tbl = ins_data.paramToTable(); // Change parameter data parameter_tbl.setInt("pymt_period", 1, 30); parameter_tbl.setDouble("float_spd", 1, 0.00002); retval = Instrument.tableToParam(parameter_tbl, ins_data); ins_data.regen(); try { ins_num = ins_data.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception){ OConsole.oprint("Failed to insert by status."); ins_data.destroy(); Util.exitFail(); } ins_data.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table profile_tbl; Instrument ins_data = Util.NULL_INS_DATA; int retval, ins_num = 0; profile_tbl = ins_data.profileToTable(); // Change profile data profile_tbl.setDouble("rate", 2, 0.0055); retval = Instrument.tableToProfile(profile_tbl, ins_data); ins_data.regen(); try { ins_num = ins_data.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception){ OConsole.oprint("Insert by status failed."); ins_data.destroy(); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table reset_tbl; Instrument ins_data = Util.NULL_INS_DATA; int retval, ins_num; reset_tbl = ins_data.resetToTable(); // Change reset data reset_tbl.setDouble("value", 2, 0.0055); retval = Instrument.tableToReset(reset_tbl, ins_data); ins_data.regen(); try { ins_num = ins_data.insertByStatus( TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception){ OConsole.oprint("Failed to insert by status"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Instrument ins_data = Util.NULL_INS_DATA; int ins_num = 21086, intRetval1, intRetval2; Transaction tran_pointer; Table physcash_tbl; try { ins_data = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } physcash_tbl = ins_data.physcashToTable(); // Change physcash data physcash_tbl.setDouble("cflow", 1, 15670.00); intRetval1 = Instrument.tableToPhyscash(physcash_tbl, ins_data); intRetval2 = ins_data.regen(); tran_pointer = Transaction.getTranFromIns(ins_data); try { tran_pointer.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception){ OConsole.oprint("Failed to insert by status."); ins_data.destroy(); tran_pointer.destroy(); Util.exitFail(); } // //If transaction is at validated, these are valid // TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED (must have security for one step amendment, 656) // TRAN_STATUS_ENUM.TRAN_STATUS_AMENDED_NEW //but not // TRAN_STATUS_ENUM.TRAN_STATUS_AMENDED // // //If transaction is at "Amended New" this is valid // TRAN_STATUS_ENUM.TRAN_STATUS_AMENDED //but not // TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED // TRAN_STATUS_ENUM.TRAN_STATUS_AMENDED_NEW } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table option_tbl; Instrument ins_data = Util.NULL_INS_DATA; int ins_num = 3128, retval; try { ins_data = Instrument.retrieve(ins_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve instrument " + ins_num); Util.exitFail(); } option_tbl = ins_data.optionToTable(); // Change option data option_tbl.setDouble("strike", 1, 20.5); retval = Instrument.tableToOption(option_tbl, ins_data); ins_data.regen(); try { ins_num = ins_data.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } catch (OException exception){ OConsole.oprint("Insert by status failed."); ins_data.destroy(); Util.exitFail(); } ins_data.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tran_array_table, argt, opservice_exercise_table; Transaction transaction_ptr; int retval; argt = context.getArgumentsTable(); // retrieve the opservice_exercise_table tran_array_table = argt.getTable("process_info", 1); opservice_exercise_table = tran_array_table.getTable( "exercise_table", 1); for (int i = 1; i <= OpService.retrieveNumTrans(); i++){ transaction_ptr = OpService.retrieveTran(i); retval = Instrument.checkVolumeConstraint(transaction_ptr, VOLUME_TYPE.VOLUME_TYPE_EXERCISED.toInt(), opservice_exercise_table); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OpService.serviceFail("ERROR: Volume Constraint Check failed for transaction", 0); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl; int ins_type; tbl = Table.tableNew(); try { DBaseTable.execISql(tbl,"select deal_tracking_num, ins_type from ab_tran where deal_tracking_num > 21460"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); Util.exitFail(); } for (int row = 1; row <= tbl.getNumRows(); row++){ ins_type = tbl.getInt("ins_type", row); if (Instrument.getBaseInsType(ins_type) == INS_TYPE_ENUM.comm_physical.toInt()){ // do stuff for comm-phys deals } else if (Instrument.getBaseInsType(ins_type) == INS_TYPE_ENUM.comm_transport.toInt()){ //COMM_TRANS // do stuff for comm-transport deals } else { //All others // process other ins_types... } } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table output = Util.NULL_TABLE, alim_matrix; int curve, term; String val_str, prediction_str; // fill out Amount Allocated to Bond, Mtg and/or Notes for (int row = 1; row <= output.getNumRows(); row++){ curve = output.getInt("liab_curve", row); term = output.getInt("term", row); val_str = output.getString("value",row); prediction_str = output.getString("prediction_value", row); // Added 3/27/97 if (val_str != ""){ if (val_str.equals("4")){ output.delRow(row); row--; continue; } if (val_str.equals("9")){ alim_matrix = Instrument.loadIIMFromDbByCurveTerm(curve, term, 0); } else { alim_matrix = Instrument.loadIIMFromDbByCurveTerm(curve, term, 1); } } else { OConsole.oprint("Error: Feed Type NOT Saved in Transaction\n"); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int row, curve, term; double bond_total, mtg_total, note_total; String val_str, prediction_str; Table output = Util.NULL_TABLE, alim_matrix, ab_tran_assets = Util.NULL_TABLE; // fill out Amount Allocated to Bond, Mtg and/or Notes for (row = 1; row <= output.getNumRows(); row++){ curve = output.getInt("liab_curve", row); term = output.getInt("term", row); val_str = output.getString("value", row); prediction_str = output.getString("prediction_value", row); // Added 3/27/97 if (val_str != ""){ if (val_str.equals("4")){ output.delRow(row); row--; continue; } if (val_str.equals("9")){ alim_matrix = Instrument.loadIIMFromDbByCurveTerm(curve, term, 0); } else { alim_matrix = Instrument.loadIIMFromDbByCurveTerm(curve, term, 1); } } else { OConsole.oprint("Error: Feed Type NOT Saved in Transaction\n"); } alim_matrix = Table.tableNew(); alim_matrix.addCol("ins_type", COL_TYPE_ENUM.COL_INT); alim_matrix.fillClear(); alim_matrix.fillSetSourceTable(ab_tran_assets); alim_matrix.fillAddMatch("template_ins_num", "ins_num"); alim_matrix.fillAddData("ins_type", "ins_type"); alim_matrix.fill(); bond_total = 0.0; mtg_total = 0.0; note_total = 0.0; } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table events; Table tran_nums = Util.NULL_TABLE; // Table with tran_nums list Table event_types; // Table with event_types event_types = Table.tableNew(); event_types.addCol("event_type", COL_TYPE_ENUM.COL_INT); event_types.addNumRows(3); event_types.setInt(1, 1, EVENT_TYPE_ENUM.EVENT_TYPE_BUYOUT.toInt()); event_types.setInt(1, 2, EVENT_TYPE_ENUM.EVENT_TYPE_CLOSE.toInt()); event_types.setInt(1, 3, EVENT_TYPE_ENUM.EVENT_TYPE_EXERCISED.toInt()); events = Table.tableNew(); events.addCol("tran_num", COL_TYPE_ENUM.COL_INT); events.addCol("event_type", COL_TYPE_ENUM.COL_INT); events.addCol("event_date", COL_TYPE_ENUM.COL_INT); events.addCol("internal_conf_status", COL_TYPE_ENUM.COL_INT); Instrument.loadEventFromDbByType(events, tran_nums, event_types); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tProfile, tSelect; int iDate, retVal; //Select Table Setup tSelect = Table.tableNew("Select-Where Table"); tSelect.addCols("I(ins_num)"); tSelect.addRow(); tSelect.setInt("ins_num", 1, 20137); tSelect.addRow(); tSelect.setInt("ins_num", 2, 20038); tSelect.viewTable(); //Julian Date iDate = 35955; //Setup Data Table tProfile = Table.tableNew("Profile Table"); tProfile.addCols("I(ins_num) I(param_seq_num) I(profile_seq_num)"); //Retrieve Data retVal = Instrument.loadProfileFromDbByDate(tProfile, tSelect, iDate); if (retVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nLoad Portfolio List Failed\n"); tProfile.destroy(); tSelect.destroy(); } else { OConsole.oprint("\nLoad Portfolio List Successful\n"); tProfile.viewTable(); tProfile.destroy(); tSelect.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tReset, tSelect; int iDate, retVal; //Select Table Setup tSelect = Table.tableNew("Select-Where Table"); tSelect.addCols("I(ins_num)"); tSelect.addRow(); tSelect.setInt("ins_num", 1, 20137); tSelect.addRow(); tSelect.setInt("ins_num", 2, 20038); tSelect.viewTable(); //Julian Date iDate = 35955; //Setup Data Table tReset = Table.tableNew("Reset Table"); tReset.addCols("I(ins_num) I(param_seq_num) I(profile_seq_num) I(reset_date) F(value)"); //Retrieve Data retVal = Instrument.loadResetFromDbByDate(tReset, tSelect, iDate); if (retVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nLoad Reset List Failed\n"); tReset.destroy(); tSelect.destroy(); } else { OConsole.oprint("\nLoad Reset List Successful\n"); tReset.viewTable(); tReset.destroy(); tSelect.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table work, ins_nums, BunitTbl = Util.NULL_TABLE, cflow_type, physcash; work = Table.tableNew(); // Get the Bunit country code into the work table. // work.insertCol("country", "internal_bunit", COL_TYPE_ENUM.COL_INT); work.fillClear(); work.fillSetSourceTable(BunitTbl); work.fillAddMatch("internal_bunit", "id"); work.fillAddData("country", "country"); work.fill(); ins_nums = Table.tableNew(); ins_nums.addCol("ins_num", COL_TYPE_ENUM.COL_INT); work.copyColDistinct("ins_num",ins_nums, "ins_num"); cflow_type = Table.tableNew(); cflow_type.addCol("cflow_type", COL_TYPE_ENUM.COL_INT); cflow_type.addNumRows(1); cflow_type.setInt(1, 1, CFLOW_TYPE.FINAL_PRINCIPAL_CFLOW.toInt()); physcash = Table.tableNew(); physcash.addCol("ins_num", COL_TYPE_ENUM.COL_INT); physcash.addCol("cflow_date", COL_TYPE_ENUM.COL_INT); physcash.addCol("cflow", COL_TYPE_ENUM.COL_DOUBLE); physcash.addCol("currency", COL_TYPE_ENUM.COL_INT); Instrument.loadCashFromDbByType(physcash, ins_nums, cflow_type); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int instrument_type, callable_return; String is_callable, is_not_callable; is_callable = "This instrument type is an option that can be called."; is_not_callable = "This instrument type is not a callable option."; instrument_type = 30002; //Instrument type 5001 is an ENGY-EXCH-FUT callable_return = Instrument.optionOnInsType(instrument_type); if (callable_return == 1){ OConsole.oprint("\n" + is_callable); } else { OConsole.oprint("\n" + is_not_callable); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double dcf; int sd = OCalendar.getSOM(OCalendar.today()); int ed = OCalendar.getEOM(OCalendar.today()); dcf = Instrument.dayCountFactor(sd, ed, YIELD_BASIS_ENUM.YB_30_360); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class callNoticeSampleCash implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_ptr; int retval = 0; int vostro; int int_pfolio; int int_bunit; int ccy; int unit; double amount; int int_settleId; int ext_settleId; String when; vostro = 1; if( vostro == 1 ) { tran_ptr = Transaction.retrieve(22927); int_pfolio = 20018; int_bunit = 20006; ccy = 0; unit = 0; amount = 116.0; int_settleId = 20002; ext_settleId = 20060; when = "2/1/2007"; } else { tran_ptr = Transaction.retrieve(22081); int_pfolio = 20015; int_bunit = 20002; ccy = 0; unit = 0; amount = 777.0; int_settleId = 20047; ext_settleId = 20059; when = "2/1/2007"; } retval = Instrument.createCallNoticeCashMovement(tran_ptr, int_pfolio, ccy, unit, amount, int_bunit, int_settleId, ext_settleId, when); }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class callNoticeSampleCash implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_ptr; int retval = 0; int vostro; int int_pfolio; int int_bunit; int ccy; int unit; double amount; int int_settleId; int ext_settleId; String when; int status; vostro = 1; if( vostro == 1 ) { tran_ptr = Transaction.retrieve(22927); int_pfolio = 20018; int_bunit = 20006; ccy = 0; unit = 0; amount = 116.0; int_settleId = 20002; ext_settleId = 20060; when = "2/1/2007"; status = TRAN_STATUS_ENUM.TRAN_STATUS_NEW.toInt(); } else { tran_ptr = Transaction.retrieve(22081); int_pfolio = 20015; int_bunit = 20002; ccy = 0; unit = 0; amount = 777.0; int_settleId = 20047; ext_settleId = 20059; when = "2/1/2007"; status = TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); } retval = Instrument.createCallNoticeCashMovement(tran_ptr, int_pfolio, ccy, unit, amount, int_bunit, int_settleId, ext_settleId, when, status); }
```

```java
package jvs.scripts; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class callNoticeSampleCash implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_ptr; int retval = 0; int vostro; double amount; String when; vostro = 1; if( vostro == 1 ) { tran_ptr = Transaction.retrieve(22927); amount = 116.0; when = "2/1/2007"; } else { tran_ptr = Transaction.retrieve(22081); amount = 777.0; when = "2/1/2007"; } retval = Instrument.createCallNoticeCashMovement(tran_ptr, amount, when); }
```

```java
package jvs.scripts; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class callNoticeSampleCash implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran_ptr; int retval = 0; int vostro; double amount; String when; int status; vostro = 1; if( vostro == 1 ) { tran_ptr = Transaction.retrieve(22927); amount = 116.0; when = "2/1/2007"; status = TRAN_STATUS_ENUM.TRAN_STATUS_NEW.toInt(); } else { tran_ptr = Transaction.retrieve(22081); amount = 777.0; when = "2/1/2007"; status = TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); } retval = Instrument.createCallNoticeCashMovement(tran_ptr, amount, when, status); }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Find out the Util.runScriptot account balance for today int tran_num; long event_num = 122500; Transaction tran = Util.NULL_TRAN; Instrument ins; double dateBalance, accountRate, settleBalance, settleAccountRate; tran_num = 28349; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); } ins = tran.getInsFromTran(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nEvent Number: " + event_num); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.CALL_NOTICE_TOOLSET.toInt()){ settleAccountRate = Instrument.retrieveCallNoticeSettleDateAccountRate(event_num); OConsole.oprint("\nSettle Account Rate: " + settleAccountRate); OConsole.oprint("\n\nDate Specified: " + OCalendar.formatJd(OCalendar.today())); } //Cleanup tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Find out the Util.runScriptot account balance for today int tran_num, ins_num; long event_num = 225500; Transaction tran = Util.NULL_TRAN; Instrument ins; double dateBalance, accountRate, settleBalance, settleAccountRate; tran_num = 28349; try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); } ins = tran.getInsFromTran(); ins_num = ins.getInsNum(); OConsole.oprint("\n\nTransaction: " + tran_num); OConsole.oprint("\nIns Number: " + ins_num); if (tran.getFieldInt(TRANF_FIELD.TRANF_TOOLSET_ID.toInt()) == TOOLSET_ENUM.CALL_NOTICE_TOOLSET.toInt()){ settleBalance = Instrument.retrieveCallNoticeSettleDateBalance(event_num); OConsole.oprint("\nSettle Balance: " + settleBalance); settleAccountRate = Instrument.retrieveCallNoticeSettleDateAccountRate(event_num); OConsole.oprint("\nSettle Account Rate: " + settleAccountRate); OConsole.oprint("\n\nDate Specified: " + OCalendar.formatJd(OCalendar.today())); dateBalance = Instrument.retrieveCallNoticeSpecifiedDateBalance(ins_num, OCalendar.today()); OConsole.oprint("\nDate Balance: " + dateBalance); accountRate = Instrument.retrieveCallNoticeSpecifiedDateAccountRate(ins_num, OCalendar.today()); OConsole.oprint("\nDate Account Rate: " + accountRate); } //Cleanup tran.destroy(); } }
```

```java
import com.olf.openjvs.*; public class testScript implements IScript { public void execute(IContainerContext context) throws OException { int ins_num = 26124; Table processedPayments = null; try { processedPayments = Instrument.generateCallNoticeInterestPayment(ins_num); if (processedPayments != null) { processedPayments.viewTable(); } } catch (OException x) { OConsole.print("\nScript Failed: " + x.toString() + "\n"); } finally { if (processedPayments != null) processedPayments.destroy(); } } }
```

```java
import com.olf.openjvs.*; public class testScript implements IScript { public void execute(IContainerContext context) throws OException { int ins_num = 26124; Table processedPayments = null; try { processedPayments = Instrument.generateCallNoticeInterestPayment(ins_num, 0); if (processedPayments != null) { processedPayments.viewTable(); } } catch (OException x) { OConsole.print("\nScript Failed: " + x.toString() + "\n"); } finally { if (processedPayments != null) processedPayments.destroy(); } } }
```

```java
import com.olf.openjvs.*; public class testScript implements IScript { public void execute(IContainerContext context) throws OException { int ins_num = 26124; Table processedPayments = null; try { processedPayments = Instrument.generateCallNoticeInterestPayment(ins_num, 0, 1); if (processedPayments != null) { processedPayments.viewTable(); } } catch (OException x) { OConsole.print("\nScript Failed: " + x.toString() + "\n"); } finally { if (processedPayments != null) processedPayments.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num = 48009; Transaction tran = Transaction.retrieve(tran_num); int ins_type = tran.getInsType(); int base_ins_type = Instrument.getBaseInsType(ins_type); bool isFinancialInsType = Instrument.ins_type_is_commodity_financial(base_ins_type); if (isFinancialInsType) OConsole.oprint("Transaction " + tran_num + " is a Commodity Financial Instrument\n"); else OConsole.oprint("Transaction " + tran_num + " is NOT a Commodity Financial Instrument\n"); tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num = 48009; Transaction tran = Transaction.retrieve(tran_num); int ins_type = tran.getInsType(); bool isFeeInsType = Instrument.ins_type_is_comm_fee(ins_type); if (isFeeInsType) OConsole.oprint("Transaction " + tran_num + " is a Commodity Fee Instrument\n"); else OConsole.oprint("Transaction " + tran_num + " is NOT a Commodity Fee Instrument\n"); tran.destroy(); } }
```

## Provenance

Embedded pages: `Instrument.html`, `Instrument_1.html`
