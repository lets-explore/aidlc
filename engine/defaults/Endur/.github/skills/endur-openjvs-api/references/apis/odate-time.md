# ODateTime

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class ODateTime extends OIntPtr`

No class-level description documented.

## Constructors

### `ODateTime`

```java
public ODateTime() throws OException
```

Empty constructor for ODateTime.

**Throws**
- OException

### `ODateTime`

```java
public ODateTime(int jDate) throws OException
```

Creates a new ODateTime object with the given julian date.

**Parameters**
- jDate - The julian date for the new ODateTime object.

**Throws**
- OException

### `ODateTime`

```java
public ODateTime(int jDate, int jTime) throws OException
```

Creates a new ODateTime object with the given julian date and time.

**Parameters**
- jDate - The julian date for the new ODateTime object.
- jTime - The time for the new ODateTime object

**Throws**
- OException

## Methods

### `wrapCPtr`

```java
public static ODateTime wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `getServerCurrentDateTime`

```java
public static ODateTime getServerCurrentDateTime() throws OException
```

Creates a new ODateTime object containing the current server date and time.

**Returns:** A new ODateTime object containing the current server date and time.

**Throws**
- OException

### `toString`

```java
public java.lang.String toString()
```

Converts the instance of ODateTime to a java String.

**Returns:** A string representation of the ODateTime object, including both date and time components.

**Overrides:** toString in class OIntPtr

### `convertToGMT`

```java
public int convertToGMT( ODateTime dst, int time_zone) throws OException
```

No description documented.

**Parameters**
- dst -
- time_zone -

**Throws**
- OException

**AvsFunction:** TZ_ConvertToGMT

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //In this example, a random date-time String is converted to a date-time pointer //with ODateTime.strToDateTime. The date is converted to Greenwich Mean time using //ODateTime.convertToGMT. In the third argument, time_zone, the script is stating that //the source time is PST (this value depends on the implementation--time zone values //can be found in the time_zone_id column of the time_zones table, accessible from //the ad hoc query viewer). int time_check; ODateTime tz_datetime, gmt_datetime; tz_datetime = ODateTime.dtNew(); gmt_datetime = ODateTime.dtNew(); tz_datetime = ODateTime.strToDateTime("12/01/01 2:04:35pm"); OConsole.oprint("\nDate-time before conversion: "); OConsole.oprint(tz_datetime); time_check = tz_datetime.convertToGMT(gmt_datetime, 1004); OConsole.oprint("\nDate-time after conversion: "); OConsole.oprint(gmt_datetime); OConsole.oprint("\nSuccess: " + time_check); tz_datetime.destroy(); gmt_datetime.destroy(); } }

### `convertToGMT`

```java
public int convertToGMT( ODateTime dst, int time_zone, int dir) throws OException
```

Converts a date/time in the specified time zone to its equivalent GMT (Greenwich Mean Time) date/time. The conversion is based on the offset values found in the time_zone_cnvrt database table. For time zones that have been configured on your system (used to populate the time_zone argument), refer to the time_zones table, accessible from the ad hoc query viewer. This contains date/time in the specified time_zone to be converted to GMT.

**Parameters**
- dst - The resulting GMT date/time after conversion from time_zone.
- time_zone - The time_zone_id of the time zone from which tz_datetime is to be converted.
- dir - direction - accepts SEARCH_ENUM.FIRST_IN_GROUP or SEARCH_ENUM.LAST_IN_GROUP as parmeters. the direction indicates the hour that is being converted in the Fall.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** TZ_ConvertToGMT

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //In this example, a random date-time String is converted to a date-time pointer //with ODateTime.strToDateTime. The date is converted to Greenwich Mean time using //ODateTime.convertToGMT. In the third argument, time_zone, the script is stating that //the source time is PST (this value depends on the implementation--time zone values //can be found in the time_zone_id column of the time_zones table, accessible from //the ad hoc query viewer). int time_check; ODateTime tz_datetime, gmt_datetime; tz_datetime = ODateTime.dtNew(); gmt_datetime = ODateTime.dtNew(); tz_datetime = ODateTime.strToDateTime("12/01/01 2:04:35pm"); OConsole.oprint("\nDate-time before conversion: "); OConsole.oprint(tz_datetime); time_check = tz_datetime.convertToGMT(gmt_datetime, 1004, 0); OConsole.oprint("\nDate-time after conversion: "); OConsole.oprint(gmt_datetime); OConsole.oprint("\nSuccess: " + time_check); tz_datetime.destroy(); gmt_datetime.destroy(); } }

### `convertFromGMT`

```java
public int convertFromGMT( ODateTime dst, int time_zone) throws OException
```

No description documented.

**Parameters**
- dst -
- time_zone -

**Throws**
- OException

**AvsFunction:** TZ_ConvertFromGMT

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //In this example, a random date-time String (ostensibly representing a given Greenwich //Mean Time) is converted to a date-time pointer with ODateTime.strToDateTime. The date is //converted from Greenwich Mean time using ODateTime.convertFromGMT. In the third argument, time_zone, //the script is stating that the destination time is EST (this value depends on the //implementation--time zone values can be found in the time_zone_id column of the time_zones //table, accessible from the ad hoc query viewer). int time_check; ODateTime gmt_datetime, tz_datetime; gmt_datetime = ODateTime.dtNew(); tz_datetime = ODateTime.dtNew(); gmt_datetime = ODateTime.strToDateTime("12/01/01 2:04:35pm"); OConsole.oprint("\nGreenwich Mean Time: "); OConsole.oprint(gmt_datetime); time_check = gmt_datetime.convertFromGMT(tz_datetime, 1001); OConsole.oprint("\nEastern Standard Time: "); OConsole.oprint(tz_datetime); OConsole.oprint("\nSuccess: " + time_check); tz_datetime.destroy(); gmt_datetime.destroy(); } }

### `convertFromGMT`

```java
public int convertFromGMT( ODateTime dst, int time_zone, int dir) throws OException
```

Converts a GMT (Greenwich Mean Time) date/time to its equivalent date/time in the specified time zone. The conversion is based on the offset values found in the time_zone_cnvrt database table. This contains the GMT date/time to be converted.

**Parameters**
- dst - The resulting date/time after conversion to time_zone.
- time_zone - The time_zone_id of the time zone to which gmt_datetime is to be converted.
- dir -

**Returns:** One (1) on success, zero (0) on failure.

**Throws**
- OException

**AvsFunction:** TZ_ConvertFromGMT

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //In this example, a random date-time String (ostensibly representing a given Greenwich //Mean Time) is converted to a date-time pointer with ODateTime.strToDateTime. The date is //converted from Greenwich Mean time using ODateTime.convertFromGMT. In the third argument, time_zone, //the script is stating that the destination time is EST (this value depends on the //implementation--time zone values can be found in the time_zone_id column of the time_zones //table, accessible from the ad hoc query viewer). int time_check; ODateTime gmt_datetime, tz_datetime; gmt_datetime = ODateTime.dtNew(); tz_datetime = ODateTime.dtNew(); gmt_datetime = ODateTime.strToDateTime("12/01/01 2:04:35pm"); OConsole.oprint("\nGreenwich Mean Time: "); OConsole.oprint(gmt_datetime); time_check = gmt_datetime.convertFromGMT(tz_datetime, 1001, 0); OConsole.oprint("\nEastern Standard Time: "); OConsole.oprint(tz_datetime); OConsole.oprint("\nSuccess: " + time_check); tz_datetime.destroy(); gmt_datetime.destroy(); } }

### `addHoursToDateTime`

```java
public int addHoursToDateTime( ODateTime dst, int offset) throws OException
```

Adds the specified number of hours to src_datetime and saves the result in dest_datetime. The dest_datetime variable must exist prior to being used in the function, it will not be created by the function. This contains the date/time to which hours will be added.

**Parameters**
- dst - The resulting date/time after the addition of hours.
- offset - The number of hours to be added to this date/time.

**Returns:** Always returns zero (0).

**Throws**
- OException

**AvsFunction:** TZ_AddHoursToDateTime

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int src_date, src_time, dest_date, dest_time; ODateTime src_datetime, dest_datetime; // create src_datetime and set the date part to 12/16/98 // and the time part to midnight src_date = 36143; // 12/16/98 src_time = 0; // midnight src_datetime = ODateTime.dtNew(); src_datetime.setDateTime(src_date, src_time); // create dest_datetime dest_datetime = ODateTime.dtNew(); // add 2 hours, 180 minutes, and 15 seconds to src_datetime // and return dest_datetime as the result src_datetime.addHoursToDateTime(dest_datetime, 2); src_datetime.addMinutesToDateTime(dest_datetime, 180); src_datetime.addSecondsToDateTime(dest_datetime, 15); // get the date and time parts of dest_datetime dest_date = dest_datetime.getDate(); dest_time = dest_datetime.getTime(); // The results will be // dest_date = 36143 // dest_time = 18015 (2 hours + 180 minutes + 15 seconds = 18015 seconds ) src_datetime.destroy(); dest_datetime.destroy(); } }

### `addSecondsToDateTime`

```java
public int addSecondsToDateTime( ODateTime dst, int offset) throws OException
```

Adds the specified number of seconds to src_datetime and saves the result in dest_datetime. The dest_datetime variable must exist prior to being used in the function, it will not be created by the function. This contains the date/time to which seconds will be added.

**Parameters**
- dst - The resulting date/time after the addition of seconds.
- offset - The number of seconds to be added to src_datetime.

**Returns:** Always returns zero (0).

**Throws**
- OException

**AvsFunction:** TZ_AddSecondsToDateTime

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int src_date, src_time, dest_date, dest_time; ODateTime src_datetime, dest_datetime; // create src_datetime and set the date part to 12/16/98 // and the time part to midnight src_date = 36143; // 12/16/98 src_time = 0; // midnight src_datetime = ODateTime.dtNew(); src_datetime.setDateTime(src_date, src_time); // create dest_datetime dest_datetime = ODateTime.dtNew(); // add 2 hours, 180 minutes, and 15 seconds to src_datetime // and return dest_datetime as the result src_datetime.addHoursToDateTime(dest_datetime, 2); src_datetime.addMinutesToDateTime(dest_datetime, 180); src_datetime.addSecondsToDateTime(dest_datetime, 15); // get the date and time parts of dest_datetime dest_date = dest_datetime.getDate(); dest_time = dest_datetime.getTime(); // The results will be // dest_date = 36143 // dest_time = 18015 (2 hours + 180 minutes + 15 seconds = 18015 seconds ) src_datetime.destroy(); dest_datetime.destroy(); } }

### `addMinutesToDateTime`

```java
public int addMinutesToDateTime( ODateTime dest_date, int offset) throws OException
```

Adds the specified number of minutes to src_datetime and saves the result in dest_datetime. The dest_datetime variable must exist prior to being used in the function, it will not be created by the function. This contains the date/time to which minutes will be added.

**Parameters**
- dest_date - The resulting date/time after the addition of minutes.
- offset - The number of minutes to be added to src_datetime.

**Returns:** Always returns zero (0).

**Throws**
- OException

**AvsFunction:** TZ_AddMinutesToDateTime

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int src_date, src_time, dest_date, dest_time; ODateTime src_datetime, dest_datetime; // create src_datetime and set the date part to 12/16/98 // and the time part to midnight src_date = 36143; // 12/16/98 src_time = 0; // midnight src_datetime = ODateTime.dtNew(); src_datetime.setDateTime(src_date, src_time); // create dest_datetime dest_datetime = ODateTime.dtNew(); // add 2 hours, 180 minutes, and 15 seconds to src_datetime // and return dest_datetime as the result src_datetime.addHoursToDateTime(dest_datetime, 2); src_datetime.addMinutesToDateTime(dest_datetime, 180); src_datetime.addSecondsToDateTime(dest_datetime, 15); // get the date and time parts of dest_datetime dest_date = dest_datetime.getDate(); dest_time = dest_datetime.getTime(); // The results will be // dest_date = 36143 // dest_time = 18015 (2 hours + 180 minutes + 15 seconds = 18015 seconds ) src_datetime.destroy(); dest_datetime.destroy(); } }

### `computeTotalSecondsInGMTDateRange`

```java
public int computeTotalSecondsInGMTDateRange( ODateTime gmt_stop) throws OException
```

For the given GMT date_time, this function returns the total number of seconds between the two time frames. This function was not designed to handle negative offsets. It is designed such that the GMT start date must be prior (or equal) to the end date.

**Parameters**
- gmt_stop - specifies the Greenwich Mean Time Stop Date

**Returns:** An integer indicating the total number of seconds between gmt_start and gmt_stop.

**Throws**
- OException

**AvsFunction:** compute_total_seconds_in_GMT_date_range

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int total_seconds; ODateTime gmt_start_date, gmt_stop_date; gmt_start_date = ODateTime.dtNew(); gmt_stop_date = ODateTime.dtNew(); gmt_start_date.setDateTime(OCalendar.today(), 0); // 00:00 gmt_stop_date.setDateTime(OCalendar.today(), 3600); // 01:00 total_seconds = gmt_start_date.computeTotalSecondsInGMTDateRange(gmt_stop_date); gmt_start_date.destroy(); gmt_stop_date.destroy(); } }

### `destroy`

```java
public void destroy() throws OException
```

Frees shared memory allocated to the specified date/time pointer. This function should be used to free the memory allocated to all date/time pointers created in a script.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_TIME_Destroy

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime to_print = ODateTime.dtNew(); to_print = ODateTime.strToDateTime("12/01/01 2:04:35pm"); OConsole.oprint("\nThis is a ODateTime value printed from OpenJvs: "); OConsole.oprint(to_print); OConsole.oprint("\n"); to_print.destroy(); } }

### `setDate`

```java
public int setDate(int date) throws OException
```

Sets the date part of datetime to julian_date. The time formats are: TIME_FORMAT.TIME_FORMAT_HMS, // 1:10:00 pm TIME_FORMAT.TIME_FORMAT_HMS24, // 13:10:00 TIME_FORMAT.TIME_FORMAT_HM, // 1:10 pm TIME_FORMAT.TIME_FORMAT_HM24, // 13:10 TIME_FORMAT.TIME_FORMAT_HMS24_END, // 00:10:00 -> 24:10:00 TIME_FORMAT.TIME_FORMAT_HM24_END, // 00:10 -> 24:10 TIME_FORMAT.TIME_FORMAT_ISO8601, // 00:10 -> 24:10

**Parameters**
- date - The Julian date with which to set the date part of datetime.

**Returns:** One (1) on success or zero (0) on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_TIME_SetDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output; int date = 37698; // 20 March 2003 int time = 79261; // 10:01:01 PM ODateTime date_time; date_time = ODateTime.dtNew(); date_time.setDate(date); date_time.setTime(time); OConsole.oprint("\n\n ----------- date/time displays --------------\n"); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_DEFAULT.toInt(), TIME_FORMAT.TIME_FORMAT_HM.toInt()); OConsole.oprint("\n 1) " + output); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_DIFF.toInt(), TIME_FORMAT.TIME_FORMAT_HM24.toInt()); OConsole.oprint("\n 2) " + output); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_DMLY_NOSLASH.toInt(), TIME_FORMAT.TIME_FORMAT_HM24_END.toInt()); OConsole.oprint("\n 3) " + output); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_DMY_NOSLASH.toInt(), TIME_FORMAT.TIME_FORMAT_HMS.toInt()); OConsole.oprint("\n 4) " + output); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_IMM.toInt(), TIME_FORMAT.TIME_FORMAT_HMS24.toInt()); OConsole.oprint("\n 5) " + output); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_ISO8601.toInt(), TIME_FORMAT.TIME_FORMAT_HMS24_END.toInt()); OConsole.oprint("\n 6) " + output); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_ISO8601_EXTENDED.toInt(), TIME_FORMAT.TIME_FORMAT_ISO8601.toInt()); OConsole.oprint("\n 7) " + output); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_MDSY_SLASH.toInt(), TIME_FORMAT.TIME_FORMAT_ISO8601.toInt()); OConsole.oprint("\n 8) " + output); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_MDY_SLASH.toInt(), TIME_FORMAT.TIME_FORMAT_ISO8601.toInt()); OConsole.oprint("\n 9) " + output); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_MINIMAL.toInt(), TIME_FORMAT.TIME_FORMAT_ISO8601.toInt()); OConsole.oprint("\n 10) " + output); date_time.destroy(); //Produces: // //----------- date/time displays -------------- // //1) Format Error 10:01 PM //2) 104 y 22:01 //3) 20-Mar-2003 22:01 //4) 20-Mar-03 10:01:01 PM //5) Mar-03 22:01:01 //6) 20030320 22:01:01 //7) 2003-03-20 10:01:01 PM //8) 20/03/03 10:01:01 PM //9) 20/03/2003 10:01:01 PM //10) 20Mar03 10:01:01 PM } }

### `setTime`

```java
public int setTime(int time) throws OException
```

Sets the time part of datetime to n_seconds. The time formats are: TIME_FORMAT.TIME_FORMAT_HMS, // 1:10:00 pm TIME_FORMAT.TIME_FORMAT_HMS24, // 13:10:00 TIME_FORMAT.TIME_FORMAT_HM, // 1:10 pm TIME_FORMAT.TIME_FORMAT_HM24, // 13:10 TIME_FORMAT.TIME_FORMAT_HMS24_END, // 00:10:00 -> 24:10:00 TIME_FORMAT.TIME_FORMAT_HM24_END, // 00:10 -> 24:10 TIME_FORMAT.TIME_FORMAT_ISO8601, // 00:10 -> 24:10 This contains the date/time pointer for which the time part will be set.

**Parameters**
- time - The number of seconds past midnight with which to set the time part of datetime.

**Returns:** One (1) on success or zero (0) on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_TIME_SetTime

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output; int date = 37698; // 20 March 2003 int time = 79261; // 10:01:01 PM ODateTime date_time; date_time = ODateTime.dtNew(); date_time.setDate(date); date_time.setTime(time); OConsole.oprint("\n\n ----------- date/time displays --------------\n"); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_DEFAULT.toInt(), TIME_FORMAT.TIME_FORMAT_HM.toInt()); OConsole.oprint("\n 1) " + output); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_DIFF.toInt(), TIME_FORMAT.TIME_FORMAT_HM24.toInt()); OConsole.oprint("\n 2) " + output); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_DMLY_NOSLASH.toInt(), TIME_FORMAT.TIME_FORMAT_HM24_END.toInt()); OConsole.oprint("\n 3) " + output); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_DMY_NOSLASH.toInt(), TIME_FORMAT.TIME_FORMAT_HMS.toInt()); OConsole.oprint("\n 4) " + output); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_IMM.toInt(), TIME_FORMAT.TIME_FORMAT_HMS24.toInt()); OConsole.oprint("\n 5) " + output); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_ISO8601.toInt(), TIME_FORMAT.TIME_FORMAT_HMS24_END.toInt()); OConsole.oprint("\n 6) " + output); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_ISO8601_EXTENDED.toInt(), TIME_FORMAT.TIME_FORMAT_ISO8601.toInt()); OConsole.oprint("\n 7) " + output); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_MDSY_SLASH.toInt(), TIME_FORMAT.TIME_FORMAT_ISO8601.toInt()); OConsole.oprint("\n 8) " + output); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_MDY_SLASH.toInt(), TIME_FORMAT.TIME_FORMAT_ISO8601.toInt()); OConsole.oprint("\n 9) " + output); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_MINIMAL.toInt(), TIME_FORMAT.TIME_FORMAT_ISO8601.toInt()); OConsole.oprint("\n 10) " + output); date_time.destroy(); //Produces: // //----------- date/time displays -------------- // //1) Format Error 10:01 PM //2) 104 y 22:01 //3) 20-Mar-2003 22:01 //4) 20-Mar-03 10:01:01 PM //5) Mar-03 22:01:01 //6) 20030320 22:01:01 //7) 2003-03-20 10:01:01 PM //8) 20/03/03 10:01:01 PM //9) 20/03/2003 10:01:01 PM //10) 20Mar03 10:01:01 PM } }

### `setDateTime`

```java
public int setDateTime(int date, int time) throws OException
```

Sets the date part of datetime to julian_date and the time part of datetime to n_seconds. This contains the date/time pointer for which the date and time parts will be set.

**Parameters**
- date - The Julian date with which to set the date part of datetime.
- time - The number of seconds past midnight with which to set the time part of datetime.

**Returns:** One (1) on success or zero (0) on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_TIME_SetDateTime

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime set_date_time; set_date_time = ODateTime.dtNew(); // Set the date to April 24th, 2002 and the time to 10:00 a.m. set_date_time.setDateTime(37368, 36000); OConsole.oprint(set_date_time); OConsole.oprint("\n"); set_date_time.destroy(); } }

### `getDate`

```java
public int getDate() throws OException
```

Gets the Julian date representation of the date part of datetime.

**Returns:** The Julian date representation of the date part of datetime or less than zero, upon failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_TIME_GetDate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //In this example, a random date-time String is converted to a date-time pointer //with ODateTime.strToDateTime. DATE_GetDate is then used to extract the date portion //of the pointer, in Julian format. int julian_date; ODateTime some_time; some_time = ODateTime.dtNew(); some_time = ODateTime.strToDateTime("12/01/01 2:04:35pm"); OConsole.oprint("\nComplete Date-Time: "); OConsole.oprint(some_time); julian_date = some_time.getDate(); OConsole.oprint ("\nJulian date portion of Date-Time: " + julian_date); some_time.destroy(); } }

### `getTime`

```java
public int getTime() throws OException
```

Gets the time part of datetime represented as the number of seconds past midnight.

**Returns:** The number of seconds past midnight that equals the time part of datetime or less than zero (0).

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_TIME_GetTime

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //In this example, a random date-time String is converted to a date-time pointer //with ODateTime.strToDateTime. DATE_GetTime is then used to extract the time portion //of the pointer; an integer representing the number of seconds past midnight. int secs_past_midnight; ODateTime some_time; some_time = ODateTime.dtNew(); some_time = ODateTime.strToDateTime("12/01/01 2:04:35pm"); OConsole.oprint ("\nComplete Date-Time: "); OConsole.oprint (some_time); secs_past_midnight = some_time.getTime(); OConsole.oprint ("\nNumber of seconds past midnight: " + secs_past_midnight); some_time.destroy(); } }

### `formatForDbAccess`

```java
public java.lang.String formatForDbAccess() throws OException
```

Converts OLF's ODateTime structure into a string formatted for accessing the database.

**Returns:** string formatted for accessing the database

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_TIME_FormatDateTimeForDbAccess

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int jd = OCalendar.today(); ODateTime dt; String str; dt = ODateTime.dtNew(); dt.setDate(jd); dt.setTime(100); str = OCalendar.formatJdForDbAccess(jd); OConsole.oprint("Today: " + str + "\n"); str = dt.formatForDbAccess(); OConsole.oprint("Today: " + str + "\n"); } }

### `strDateTimeToDate`

```java
public static int strDateTimeToDate(java.lang.String datetime_string) throws OException
```

Returns the Julian date representation of the date portion of a date/time string. The date/time string must be given in the user's Default Environment Date Format. For example, the string "01-Jan-0101:01:01 AM" will result in the Julian date representation of January1st, 2001 (i.e. 36890) if the user's Default Environment Date Format is dd-mmm-yy.

**Parameters**
- datetime_string - A string representing a date and time.

**Returns:** The date portion of datetime_string represented as a Julian date or less than zero (

**Throws**
- OException

**AvsFunction:** SCRIPT_StrDateTimeToDate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This example turns a date/time String into a Julian date format (37256, in this case) String orig_date_time; int jul_date_time; orig_date_time = ("01/02/2002 12:00:00 AM"); jul_date_time = ODateTime.strDateTimeToDate(orig_date_time); OConsole.oprint(jul_date_time); } }

### `strDateTimeToTime`

```java
public static int strDateTimeToTime(java.lang.String datetime_string) throws OException
```

Returns the time portion of a date/time string. Time is represented as the number of seconds past midnight. The date/time string must be given in the user's Default Environment Date Format. For example, if the user's Default Environment Date Format is dd-mmm-yy, then the string"01-Jan-01 01:01:01 AM" will result in the number of seconds that is equivalent to 1 hour, 1 minute, and 1 second (i.e. 3661).

**Parameters**
- datetime_string - A string representing a date and time.

**Returns:** The time portion of datetime_string represented as a number of seconds past midnight or less than zero (

**Throws**
- OException

**AvsFunction:** SCRIPT_StrDateTimeToTime

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This example turns a date/time String into an integer representing the //number of seconds past midnight for the time given (45921 seconds, in this case) String orig_date_time; int secs_past_midnite; orig_date_time = ("01/02/2002 12:45:21 PM"); secs_past_midnite = ODateTime.strDateTimeToTime(orig_date_time); OConsole.oprint (secs_past_midnite); } }

### `dtNew`

```java
public static ODateTime dtNew() throws OException
```

Allocates memory for a new date/time pointer. Memory allocated to date/time pointers created with this function must be freed using destroy .

**Returns:** A date/time pointer.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_TIME_New

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime to_print = ODateTime.dtNew(); to_print = ODateTime.strToDateTime("12/01/01 2:04:35pm"); OConsole.oprint("\nThis is a ODateTime value printed from OpenJvs: "); OConsole.oprint(to_print); OConsole.oprint("\n"); to_print.destroy(); } }

### `isNull`

```java
public static int isNull( ODateTime dt) throws OException
```

Determines if datetime has a valid date/time value.

**Parameters**
- dt -

**Returns:** If the date-time pointer is NOT valid, a 1 is returned. Valid date-time entries return a 0.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_TIME_IsNull

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This script creates a date-time pointer, and uses ODateTime.strToDateTime to convert //a text String to a date-time value. Note that there are two examples, one of which //is a valid date-time, while one is not. ODateTime.isNull is subsequently used to test //the validity, and OConsole.oprint the results to the console. The valid entry returns a 0, //and the invalid entry returns a 1. int time_check; ODateTime some_time; some_time = ODateTime.dtNew(); // some_time = ODateTime.strToDateTime("12/01/01 2:04:35pm"); some_time = ODateTime.strToDateTime("ttttttttttttttttt"); time_check = ODateTime.isNull(some_time); if (time_check == 1){ OConsole.oprint ("\n" + time_check + "\nThis is not a valid date-time entry."); } else { OConsole.oprint ("\n" + time_check + "\nThis is a valid date-time."); } some_time.destroy(); } }

### `strToDateTime`

```java
public static ODateTime strToDateTime(java.lang.String input) throws OException
```

No description documented.

**Parameters**
- input -

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_TIME_StrToDateTime

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime to_print; to_print = ODateTime.dtNew(); to_print = ODateTime.strToDateTime("12/01/01 2:04:35pm"); OConsole.oprint("\nThis is a ODateTime value printed from OpenJvs: "); OConsole.oprint(to_print); OConsole.oprint("\n"); to_print.destroy(); } }

### `strToDateTime`

```java
public static ODateTime strToDateTime(java.lang.String input, int date_origin) throws OException
```

No description documented.

**Parameters**
- input -
- date_origin -

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_TIME_StrToDateTime

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime to_print; to_print = ODateTime.dtNew(); to_print = ODateTime.strToDateTime("12/01/01 2:04:35pm", 0); OConsole.oprint("\nThis is a ODateTime value printed from OpenJvs: "); OConsole.oprint(to_print); OConsole.oprint("\n"); to_print.destroy(); } }

### `strToDateTime`

```java
public static ODateTime strToDateTime(java.lang.String input, int date_origin, int day_shift) throws OException
```

Converts a string representing a date and time to its equivalent date/time value. This function will return an assumed Date and time value if the value given is partially valid (i.e. a valid date with an invalid time). Memory allocated to date/time pointers created with this function must be freed using DT_DESTROY. Example Format: If the value "12/01/01 2:" is passed, the system makes an assumption that the date is "12/01/2001 02:00:00 AM" which is wrong and should not be allowed. Regardless of the validity of the string, it will always return an assumed date_time value (unless something ridiculous like "ASDFADF" is passed).

**Parameters**
- input -
- date_origin -
- day_shift -

**Returns:** A date/time pointer with a value equivalent to the date and time represented by datetime_string or null on error.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_TIME_StrToDateTime

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime to_print; to_print = ODateTime.dtNew(); to_print = ODateTime.strToDateTime("12/01/01 2:04:35pm", 0, 0); OConsole.oprint("\nThis is a ODateTime value printed from OpenJvs: "); OConsole.oprint(to_print); OConsole.oprint("\n"); to_print.destroy(); } }

### `getUTCDateTimeString`

```java
public static java.lang.String getUTCDateTimeString( ODateTime dt, int nanoseconds, int time_zone) throws OException
```

This method gets the UTC Date Time string in UTC time zone for the specified date/time, nanoseconds, and time zone parameters provided. If the time zone parameter specified is different from the UTC Time Zone, then the date/time will be converted into the UTC Time Zone. The string returned will be in the format: "YYYY-MM-DDTHH:MM:SS.sssssssssZ". MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- date_time - The date and time to be formatted.
- nanoseconds - The number of nanoseconds to be formatted with the date/time.
- time_zone - The time zone of the date/time provided.

**Returns:** The UTC Date Time string in ISO8601 format in time zone UTC (00:00 offset).

**Throws**
- OException - An OException will be thrown if the date/time cannot be formatted to an ISO8601 UTC Date/Time formatted string.

**AvsFunction:** SCRIPT_DATE_GetUTCDateTimeString

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.OConsole; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime date_time = ODateTime.dtNew(); date_time.setDateTime (OCalendar.strToDate ("05/06/2018"), 3600); String utc = ODateTime.getUTCDateTimeString(date_time, 123456789, Ref.getValue(SHM_USR_TABLES_ENUM.TIME_ZONE_TABLE, "GMT")); OConsole.oprint("UTC DT (GMT): '" + utc + "'\n"); utc = ODateTime.getUTCDateTimeString(date_time, 123, Ref.getValue(SHM_USR_TABLES_ENUM.TIME_ZONE_TABLE, "EST")); OConsole.oprint("UTC DT (EST): '" + utc + "'\n"); utc = ODateTime.getUTCDateTimeString(date_time, 0, Ref.getValue(SHM_USR_TABLES_ENUM.TIME_ZONE_TABLE, "PST")); OConsole.oprint("UTC DT (PST): '" + utc + "'\n"); utc = ODateTime.getUTCDateTimeString(date_time, 0, Ref.getValue(SHM_USR_TABLES_ENUM.TIME_ZONE_TABLE, "EPT")); OConsole.oprint("UTC DT (EPT): '" + utc + "'\n"); utc = ODateTime.getUTCDateTimeString(date_time, 0, Ref.getValue(SHM_USR_TABLES_ENUM.TIME_ZONE_TABLE, "UTC+1")); OConsole.oprint("UTC DT (U+1): '" + utc + "'\n"); date_time.setDateTime (43740, 0); OConsole.oprint("UTC DT (GMT): '" + utc + "'\n"); utc = ODateTime.getUTCDateTimeString(date_time, 123, Ref.getValue(SHM_USR_TABLES_ENUM.TIME_ZONE_TABLE, "EST")); OConsole.oprint("UTC DT (EST): '" + utc + "'\n"); utc = ODateTime.getUTCDateTimeString(date_time, 0, Ref.getValue(SHM_USR_TABLES_ENUM.TIME_ZONE_TABLE, "PST")); OConsole.oprint("UTC DT (PST): '" + utc + "'\n"); utc = ODateTime.getUTCDateTimeString(date_time, 0, Ref.getValue(SHM_USR_TABLES_ENUM.TIME_ZONE_TABLE, "EPT")); OConsole.oprint("UTC DT (EPT): '" + utc + "'\n"); utc = ODateTime.getUTCDateTimeString(date_time, 0, Ref.getValue(SHM_USR_TABLES_ENUM.TIME_ZONE_TABLE, "UTC+1")); OConsole.oprint("UTC DT (U+1): '" + utc + "'\n"); } }

### `getDateTimeFromUTCDateTimeString`

```java
public static ODateTime getDateTimeFromUTCDateTimeString(java.lang.String utc_datetime_str) throws OException
```

This method gets the Date/Time converted into the UTC Time Zone from the UTC Date/Time string parameter provided. If no time zone offset is specified in the UTC Date Time string, then the UTC Date Time string is assumed to be specified in the local machine's time zone, requiring conversion into UTC time zone. If the UTC Date Time string is specified in the UTC Time Zone, then the time zone designator "Z" or time zone offset "00:00" should be used. The UTC Date/Time string must use one of the following ISO8601 UTC Date Time Formats: "YYYY-MM-DDTHH:MM:SS.sssssssssZ" (UTC Time Zone) or "YYYY-MM-DDTHH:MM:SS.sssssssss" (Local Time Zone) or "YYYY-MM-DDTHH:MM:SS.sssssssss+hh:ss" (Positive Time Zone Offset from UTC) or "YYYY-MM-DDTHH:MM:SS.sssssssss-hh:ss" (Negative Time Zone Offset from UTC) . The fractional seconds component (.sssssssss) of the string is optional and can be specified with less digits. The Time Zone Designator/Offset is also optional and can be expressed after the time component as either: "Z" (for UTC time zone), "+hh:mm", or "-hh:mm". Some examples include: "2018-01-01T04:08:02.123456789Z" (UTC Time Zone), "2018-02-20T09:11:12.1234" (Local Time Zone), "2015-11-25T11:45:30Z" (UTC Time Zone), "2015-11-25T11:45:30" (Local Time Zone), "2015-11-25T11:45:30.123456789+04:00" (4 Hour Offset from UTC Time Zone), "2019-02-01T05:05:30.123-02:00" (-2 Hour Offset from UTC Time Zone). MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- utc_datetime_str - The UTC Date/Time string in ISO8601 format: "YYYY-MM-DDTHH:MM:SS.sssssssss"

**Returns:** Returns the Date/Time converted into the UTC Time Zone from the UTC Date/Time string parameter provided.

**Throws**
- OException - OException can be thrown if Date/Time string is not in the following ISO8601 UTC Date Time Format: YYYY-MM-DDTHH:MM:SS.sssssssss.

**AvsFunction:** SCRIPT_DATE_GetDateTimeFromUTCDateTimeString

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.OConsole; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String utc_str = "2019-01-01T01:03:05.123456789Z"; ODateTime ret_dt = ODateTime.getDateTimeFromUTCDateTimeString(utc_str); int nanoseconds = ODateTime.getNanosecondsFromUTCDateTimeString(utc_str); OConsole.oprint("Get date/time and nanoseconds for '" + utc_str + "', dt=" + ret_dt + ", nano=" + nanoseconds +"\n"); utc_str = "2019-01-01T01:03:05.123456789+00:00"; ret_dt = ODateTime.getDateTimeFromUTCDateTimeString(utc_str); nanoseconds = ODateTime.getNanosecondsFromUTCDateTimeString(utc_str); OConsole.oprint("Get date/time and nanoseconds for '" + utc_str + "', dt=" + ret_dt + ", nano=" + nanoseconds +"\n"); utc_str = "2018-11-12T10:11:12.123+01:00"; ret_dt = ODateTime.getDateTimeFromUTCDateTimeString(utc_str); nanoseconds = ODateTime.getNanosecondsFromUTCDateTimeString(utc_str); OConsole.oprint("Get date/time and nanoseconds for '" + utc_str + "', dt=" + ret_dt + ", nano=" + nanoseconds +"\n"); utc_str = "2018-11-12T10:11:12.123456-03:30"; ret_dt = ODateTime.getDateTimeFromUTCDateTimeString(utc_str); nanoseconds = ODateTime.getNanosecondsFromUTCDateTimeString(utc_str); OConsole.oprint("Get date/time and nanoseconds for '" + utc_str + "', dt=" + ret_dt + ", nano=" + nanoseconds +"\n"); utc_str = "2018-11-12T10:11:12-05:00"; ret_dt = ODateTime.getDateTimeFromUTCDateTimeString(utc_str); nanoseconds = ODateTime.getNanosecondsFromUTCDateTimeString(utc_str); OConsole.oprint("Get date/time and nanoseconds for '" + utc_str + "', dt=" + ret_dt + ", nano=" + nanoseconds +"\n"); } }

### `getNanosecondsFromUTCDateTimeString`

```java
public static int getNanosecondsFromUTCDateTimeString(java.lang.String utc_datetime_str) throws OException
```

This method retrieves the fractional seconds of the UTC Date/Time string in nanoseconds. MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- utc_datetime_str - The UTC Date/Time string in ISO8601 format: "YYYY-MM-DDTHH:MM:SS.sssssssss".

**Returns:** On success, returns the fractional seconds in nanoseconds. On failure, returns value < 0.

**Throws**
- OException - Returns OException if nanoseconds can't be retrieved from UTC Date/Time string.

**AvsFunction:** SCRIPT_DATE_GetNanosecondsFromUTCDateTimeString

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.OConsole; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String utc_str = "2019-01-01T01:03:05.123456789Z"; ODateTime ret_dt = ODateTime.getDateTimeFromUTCDateTimeString(utc_str); int nanoseconds = ODateTime.getNanosecondsFromUTCDateTimeString(utc_str); OConsole.oprint("Get date/time and nanoseconds for '" + utc_str + "', dt=" + ret_dt + ", nano=" + nanoseconds +"\n"); utc_str = "2019-01-01T01:03:05.123456789+00:00"; ret_dt = ODateTime.getDateTimeFromUTCDateTimeString(utc_str); nanoseconds = ODateTime.getNanosecondsFromUTCDateTimeString(utc_str); OConsole.oprint("Get date/time and nanoseconds for '" + utc_str + "', dt=" + ret_dt + ", nano=" + nanoseconds +"\n"); utc_str = "2018-11-12T10:11:12.123+01:00"; ret_dt = ODateTime.getDateTimeFromUTCDateTimeString(utc_str); nanoseconds = ODateTime.getNanosecondsFromUTCDateTimeString(utc_str); OConsole.oprint("Get date/time and nanoseconds for '" + utc_str + "', dt=" + ret_dt + ", nano=" + nanoseconds +"\n"); utc_str = "2018-11-12T10:11:12.123456-03:30"; ret_dt = ODateTime.getDateTimeFromUTCDateTimeString(utc_str); nanoseconds = ODateTime.getNanosecondsFromUTCDateTimeString(utc_str); OConsole.oprint("Get date/time and nanoseconds for '" + utc_str + "', dt=" + ret_dt + ", nano=" + nanoseconds +"\n"); utc_str = "2018-11-12T10:11:12-05:00"; ret_dt = ODateTime.getDateTimeFromUTCDateTimeString(utc_str); nanoseconds = ODateTime.getNanosecondsFromUTCDateTimeString(utc_str); OConsole.oprint("Get date/time and nanoseconds for '" + utc_str + "', dt=" + ret_dt + ", nano=" + nanoseconds +"\n"); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //In this example, a random date-time String is converted to a date-time pointer //with ODateTime.strToDateTime. The date is converted to Greenwich Mean time using //ODateTime.convertToGMT. In the third argument, time_zone, the script is stating that //the source time is PST (this value depends on the implementation--time zone values //can be found in the time_zone_id column of the time_zones table, accessible from //the ad hoc query viewer). int time_check; ODateTime tz_datetime, gmt_datetime; tz_datetime = ODateTime.dtNew(); gmt_datetime = ODateTime.dtNew(); tz_datetime = ODateTime.strToDateTime("12/01/01 2:04:35pm"); OConsole.oprint("\nDate-time before conversion: "); OConsole.oprint(tz_datetime); time_check = tz_datetime.convertToGMT(gmt_datetime, 1004); OConsole.oprint("\nDate-time after conversion: "); OConsole.oprint(gmt_datetime); OConsole.oprint("\nSuccess: " + time_check); tz_datetime.destroy(); gmt_datetime.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //In this example, a random date-time String is converted to a date-time pointer //with ODateTime.strToDateTime. The date is converted to Greenwich Mean time using //ODateTime.convertToGMT. In the third argument, time_zone, the script is stating that //the source time is PST (this value depends on the implementation--time zone values //can be found in the time_zone_id column of the time_zones table, accessible from //the ad hoc query viewer). int time_check; ODateTime tz_datetime, gmt_datetime; tz_datetime = ODateTime.dtNew(); gmt_datetime = ODateTime.dtNew(); tz_datetime = ODateTime.strToDateTime("12/01/01 2:04:35pm"); OConsole.oprint("\nDate-time before conversion: "); OConsole.oprint(tz_datetime); time_check = tz_datetime.convertToGMT(gmt_datetime, 1004, 0); OConsole.oprint("\nDate-time after conversion: "); OConsole.oprint(gmt_datetime); OConsole.oprint("\nSuccess: " + time_check); tz_datetime.destroy(); gmt_datetime.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //In this example, a random date-time String (ostensibly representing a given Greenwich //Mean Time) is converted to a date-time pointer with ODateTime.strToDateTime. The date is //converted from Greenwich Mean time using ODateTime.convertFromGMT. In the third argument, time_zone, //the script is stating that the destination time is EST (this value depends on the //implementation--time zone values can be found in the time_zone_id column of the time_zones //table, accessible from the ad hoc query viewer). int time_check; ODateTime gmt_datetime, tz_datetime; gmt_datetime = ODateTime.dtNew(); tz_datetime = ODateTime.dtNew(); gmt_datetime = ODateTime.strToDateTime("12/01/01 2:04:35pm"); OConsole.oprint("\nGreenwich Mean Time: "); OConsole.oprint(gmt_datetime); time_check = gmt_datetime.convertFromGMT(tz_datetime, 1001); OConsole.oprint("\nEastern Standard Time: "); OConsole.oprint(tz_datetime); OConsole.oprint("\nSuccess: " + time_check); tz_datetime.destroy(); gmt_datetime.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //In this example, a random date-time String (ostensibly representing a given Greenwich //Mean Time) is converted to a date-time pointer with ODateTime.strToDateTime. The date is //converted from Greenwich Mean time using ODateTime.convertFromGMT. In the third argument, time_zone, //the script is stating that the destination time is EST (this value depends on the //implementation--time zone values can be found in the time_zone_id column of the time_zones //table, accessible from the ad hoc query viewer). int time_check; ODateTime gmt_datetime, tz_datetime; gmt_datetime = ODateTime.dtNew(); tz_datetime = ODateTime.dtNew(); gmt_datetime = ODateTime.strToDateTime("12/01/01 2:04:35pm"); OConsole.oprint("\nGreenwich Mean Time: "); OConsole.oprint(gmt_datetime); time_check = gmt_datetime.convertFromGMT(tz_datetime, 1001, 0); OConsole.oprint("\nEastern Standard Time: "); OConsole.oprint(tz_datetime); OConsole.oprint("\nSuccess: " + time_check); tz_datetime.destroy(); gmt_datetime.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int src_date, src_time, dest_date, dest_time; ODateTime src_datetime, dest_datetime; // create src_datetime and set the date part to 12/16/98 // and the time part to midnight src_date = 36143; // 12/16/98 src_time = 0; // midnight src_datetime = ODateTime.dtNew(); src_datetime.setDateTime(src_date, src_time); // create dest_datetime dest_datetime = ODateTime.dtNew(); // add 2 hours, 180 minutes, and 15 seconds to src_datetime // and return dest_datetime as the result src_datetime.addHoursToDateTime(dest_datetime, 2); src_datetime.addMinutesToDateTime(dest_datetime, 180); src_datetime.addSecondsToDateTime(dest_datetime, 15); // get the date and time parts of dest_datetime dest_date = dest_datetime.getDate(); dest_time = dest_datetime.getTime(); // The results will be // dest_date = 36143 // dest_time = 18015 (2 hours + 180 minutes + 15 seconds = 18015 seconds ) src_datetime.destroy(); dest_datetime.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int total_seconds; ODateTime gmt_start_date, gmt_stop_date; gmt_start_date = ODateTime.dtNew(); gmt_stop_date = ODateTime.dtNew(); gmt_start_date.setDateTime(OCalendar.today(), 0); // 00:00 gmt_stop_date.setDateTime(OCalendar.today(), 3600); // 01:00 total_seconds = gmt_start_date.computeTotalSecondsInGMTDateRange(gmt_stop_date); gmt_start_date.destroy(); gmt_stop_date.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime to_print = ODateTime.dtNew(); to_print = ODateTime.strToDateTime("12/01/01 2:04:35pm"); OConsole.oprint("\nThis is a ODateTime value printed from OpenJvs: "); OConsole.oprint(to_print); OConsole.oprint("\n"); to_print.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output; int date = 37698; // 20 March 2003 int time = 79261; // 10:01:01 PM ODateTime date_time; date_time = ODateTime.dtNew(); date_time.setDate(date); date_time.setTime(time); OConsole.oprint("\n\n ----------- date/time displays --------------\n"); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_DEFAULT.toInt(), TIME_FORMAT.TIME_FORMAT_HM.toInt()); OConsole.oprint("\n 1) " + output); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_DIFF.toInt(), TIME_FORMAT.TIME_FORMAT_HM24.toInt()); OConsole.oprint("\n 2) " + output); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_DMLY_NOSLASH.toInt(), TIME_FORMAT.TIME_FORMAT_HM24_END.toInt()); OConsole.oprint("\n 3) " + output); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_DMY_NOSLASH.toInt(), TIME_FORMAT.TIME_FORMAT_HMS.toInt()); OConsole.oprint("\n 4) " + output); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_IMM.toInt(), TIME_FORMAT.TIME_FORMAT_HMS24.toInt()); OConsole.oprint("\n 5) " + output); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_ISO8601.toInt(), TIME_FORMAT.TIME_FORMAT_HMS24_END.toInt()); OConsole.oprint("\n 6) " + output); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_ISO8601_EXTENDED.toInt(), TIME_FORMAT.TIME_FORMAT_ISO8601.toInt()); OConsole.oprint("\n 7) " + output); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_MDSY_SLASH.toInt(), TIME_FORMAT.TIME_FORMAT_ISO8601.toInt()); OConsole.oprint("\n 8) " + output); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_MDY_SLASH.toInt(), TIME_FORMAT.TIME_FORMAT_ISO8601.toInt()); OConsole.oprint("\n 9) " + output); output = Str.dtToString(date_time, DATE_FORMAT.DATE_FORMAT_MINIMAL.toInt(), TIME_FORMAT.TIME_FORMAT_ISO8601.toInt()); OConsole.oprint("\n 10) " + output); date_time.destroy(); //Produces: // //----------- date/time displays -------------- // //1) Format Error 10:01 PM //2) 104 y 22:01 //3) 20-Mar-2003 22:01 //4) 20-Mar-03 10:01:01 PM //5) Mar-03 22:01:01 //6) 20030320 22:01:01 //7) 2003-03-20 10:01:01 PM //8) 20/03/03 10:01:01 PM //9) 20/03/2003 10:01:01 PM //10) 20Mar03 10:01:01 PM } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime set_date_time; set_date_time = ODateTime.dtNew(); // Set the date to April 24th, 2002 and the time to 10:00 a.m. set_date_time.setDateTime(37368, 36000); OConsole.oprint(set_date_time); OConsole.oprint("\n"); set_date_time.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //In this example, a random date-time String is converted to a date-time pointer //with ODateTime.strToDateTime. DATE_GetDate is then used to extract the date portion //of the pointer, in Julian format. int julian_date; ODateTime some_time; some_time = ODateTime.dtNew(); some_time = ODateTime.strToDateTime("12/01/01 2:04:35pm"); OConsole.oprint("\nComplete Date-Time: "); OConsole.oprint(some_time); julian_date = some_time.getDate(); OConsole.oprint ("\nJulian date portion of Date-Time: " + julian_date); some_time.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //In this example, a random date-time String is converted to a date-time pointer //with ODateTime.strToDateTime. DATE_GetTime is then used to extract the time portion //of the pointer; an integer representing the number of seconds past midnight. int secs_past_midnight; ODateTime some_time; some_time = ODateTime.dtNew(); some_time = ODateTime.strToDateTime("12/01/01 2:04:35pm"); OConsole.oprint ("\nComplete Date-Time: "); OConsole.oprint (some_time); secs_past_midnight = some_time.getTime(); OConsole.oprint ("\nNumber of seconds past midnight: " + secs_past_midnight); some_time.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int jd = OCalendar.today(); ODateTime dt; String str; dt = ODateTime.dtNew(); dt.setDate(jd); dt.setTime(100); str = OCalendar.formatJdForDbAccess(jd); OConsole.oprint("Today: " + str + "\n"); str = dt.formatForDbAccess(); OConsole.oprint("Today: " + str + "\n"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This example turns a date/time String into a Julian date format (37256, in this case) String orig_date_time; int jul_date_time; orig_date_time = ("01/02/2002 12:00:00 AM"); jul_date_time = ODateTime.strDateTimeToDate(orig_date_time); OConsole.oprint(jul_date_time); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This example turns a date/time String into an integer representing the //number of seconds past midnight for the time given (45921 seconds, in this case) String orig_date_time; int secs_past_midnite; orig_date_time = ("01/02/2002 12:45:21 PM"); secs_past_midnite = ODateTime.strDateTimeToTime(orig_date_time); OConsole.oprint (secs_past_midnite); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This script creates a date-time pointer, and uses ODateTime.strToDateTime to convert //a text String to a date-time value. Note that there are two examples, one of which //is a valid date-time, while one is not. ODateTime.isNull is subsequently used to test //the validity, and OConsole.oprint the results to the console. The valid entry returns a 0, //and the invalid entry returns a 1. int time_check; ODateTime some_time; some_time = ODateTime.dtNew(); // some_time = ODateTime.strToDateTime("12/01/01 2:04:35pm"); some_time = ODateTime.strToDateTime("ttttttttttttttttt"); time_check = ODateTime.isNull(some_time); if (time_check == 1){ OConsole.oprint ("\n" + time_check + "\nThis is not a valid date-time entry."); } else { OConsole.oprint ("\n" + time_check + "\nThis is a valid date-time."); } some_time.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime to_print; to_print = ODateTime.dtNew(); to_print = ODateTime.strToDateTime("12/01/01 2:04:35pm"); OConsole.oprint("\nThis is a ODateTime value printed from OpenJvs: "); OConsole.oprint(to_print); OConsole.oprint("\n"); to_print.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime to_print; to_print = ODateTime.dtNew(); to_print = ODateTime.strToDateTime("12/01/01 2:04:35pm", 0); OConsole.oprint("\nThis is a ODateTime value printed from OpenJvs: "); OConsole.oprint(to_print); OConsole.oprint("\n"); to_print.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime to_print; to_print = ODateTime.dtNew(); to_print = ODateTime.strToDateTime("12/01/01 2:04:35pm", 0, 0); OConsole.oprint("\nThis is a ODateTime value printed from OpenJvs: "); OConsole.oprint(to_print); OConsole.oprint("\n"); to_print.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.OConsole; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime date_time = ODateTime.dtNew(); date_time.setDateTime (OCalendar.strToDate ("05/06/2018"), 3600); String utc = ODateTime.getUTCDateTimeString(date_time, 123456789, Ref.getValue(SHM_USR_TABLES_ENUM.TIME_ZONE_TABLE, "GMT")); OConsole.oprint("UTC DT (GMT): '" + utc + "'\n"); utc = ODateTime.getUTCDateTimeString(date_time, 123, Ref.getValue(SHM_USR_TABLES_ENUM.TIME_ZONE_TABLE, "EST")); OConsole.oprint("UTC DT (EST): '" + utc + "'\n"); utc = ODateTime.getUTCDateTimeString(date_time, 0, Ref.getValue(SHM_USR_TABLES_ENUM.TIME_ZONE_TABLE, "PST")); OConsole.oprint("UTC DT (PST): '" + utc + "'\n"); utc = ODateTime.getUTCDateTimeString(date_time, 0, Ref.getValue(SHM_USR_TABLES_ENUM.TIME_ZONE_TABLE, "EPT")); OConsole.oprint("UTC DT (EPT): '" + utc + "'\n"); utc = ODateTime.getUTCDateTimeString(date_time, 0, Ref.getValue(SHM_USR_TABLES_ENUM.TIME_ZONE_TABLE, "UTC+1")); OConsole.oprint("UTC DT (U+1): '" + utc + "'\n"); date_time.setDateTime (43740, 0); OConsole.oprint("UTC DT (GMT): '" + utc + "'\n"); utc = ODateTime.getUTCDateTimeString(date_time, 123, Ref.getValue(SHM_USR_TABLES_ENUM.TIME_ZONE_TABLE, "EST")); OConsole.oprint("UTC DT (EST): '" + utc + "'\n"); utc = ODateTime.getUTCDateTimeString(date_time, 0, Ref.getValue(SHM_USR_TABLES_ENUM.TIME_ZONE_TABLE, "PST")); OConsole.oprint("UTC DT (PST): '" + utc + "'\n"); utc = ODateTime.getUTCDateTimeString(date_time, 0, Ref.getValue(SHM_USR_TABLES_ENUM.TIME_ZONE_TABLE, "EPT")); OConsole.oprint("UTC DT (EPT): '" + utc + "'\n"); utc = ODateTime.getUTCDateTimeString(date_time, 0, Ref.getValue(SHM_USR_TABLES_ENUM.TIME_ZONE_TABLE, "UTC+1")); OConsole.oprint("UTC DT (U+1): '" + utc + "'\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.OConsole; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String utc_str = "2019-01-01T01:03:05.123456789Z"; ODateTime ret_dt = ODateTime.getDateTimeFromUTCDateTimeString(utc_str); int nanoseconds = ODateTime.getNanosecondsFromUTCDateTimeString(utc_str); OConsole.oprint("Get date/time and nanoseconds for '" + utc_str + "', dt=" + ret_dt + ", nano=" + nanoseconds +"\n"); utc_str = "2019-01-01T01:03:05.123456789+00:00"; ret_dt = ODateTime.getDateTimeFromUTCDateTimeString(utc_str); nanoseconds = ODateTime.getNanosecondsFromUTCDateTimeString(utc_str); OConsole.oprint("Get date/time and nanoseconds for '" + utc_str + "', dt=" + ret_dt + ", nano=" + nanoseconds +"\n"); utc_str = "2018-11-12T10:11:12.123+01:00"; ret_dt = ODateTime.getDateTimeFromUTCDateTimeString(utc_str); nanoseconds = ODateTime.getNanosecondsFromUTCDateTimeString(utc_str); OConsole.oprint("Get date/time and nanoseconds for '" + utc_str + "', dt=" + ret_dt + ", nano=" + nanoseconds +"\n"); utc_str = "2018-11-12T10:11:12.123456-03:30"; ret_dt = ODateTime.getDateTimeFromUTCDateTimeString(utc_str); nanoseconds = ODateTime.getNanosecondsFromUTCDateTimeString(utc_str); OConsole.oprint("Get date/time and nanoseconds for '" + utc_str + "', dt=" + ret_dt + ", nano=" + nanoseconds +"\n"); utc_str = "2018-11-12T10:11:12-05:00"; ret_dt = ODateTime.getDateTimeFromUTCDateTimeString(utc_str); nanoseconds = ODateTime.getNanosecondsFromUTCDateTimeString(utc_str); OConsole.oprint("Get date/time and nanoseconds for '" + utc_str + "', dt=" + ret_dt + ", nano=" + nanoseconds +"\n"); } }
```

## Provenance

Embedded pages: `ODateTime.html`, `ODateTime_1.html`
