# OCalendar

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class OCalendar extends OCalendarBase`

This class contains methods for interfacing with the OpenLink calendar.

## Constructors

### `OCalendar`

```java
public OCalendar()
```

No description documented.

## Methods

### `jumpGBDForIndex`

```java
public static int jumpGBDForIndex(int origin, int n, int index_id) throws OException
```

Jumps the specified number of good business days from the jump_from_julian_date. Good business days are based on the holiday schedule associated with the specified index. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- origin - The Julian date to start from.
- n - The number of good business days to jump. Positive n_gbds causes a forward jump, negative n_gbds causes a backward jump.
- index_id - The id of the index from which good business days will be determined. The current index should not be used as an argument. Use DATE_JumpGBDForCurrentIndex instead, in that case.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_JumpGBDForIndex

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This parameter script asks an end user for a date, index ID, and number of days to jump. //The script uses OCalendar.jumpGBDForIndex to find the next good business day for the calendar //schedule defined for that index. String start_date, index_str, days_to_jump_str; int index_id, julian_date, days_to_jump_int, jump_result, next_good; start_date = Ask.getString("Enter a date","01-Dec-1980"); julian_date = OCalendar.parseString(start_date); OConsole.oprint ("\n You entered:" + start_date +"\n"); OConsole.oprint ("Julian date: " + julian_date +"\n"); index_str = Ask.getString("Enter an Index ID Number (can be found in idx_def","1020004"); index_id = Str.strToInt (index_str); OConsole.oprint ("\n Index ID:" + index_id +"\n"); days_to_jump_str = Ask.getString("Enter the number of business days to jump", "1"); days_to_jump_int = Str.strToInt (days_to_jump_str); jump_result = OCalendar.jumpGBDForIndex(julian_date, days_to_jump_int, index_id); OConsole.oprint ("The next good Julian date is: " + jump_result); } }

### `numGBDBetweenForIndex`

```java
public static int numGBDBetweenForIndex(int start, int end, int index_id) throws OException
```

This function will calculate the number of good business days between the start and end dates (non-inclusive). The index id is used to determine the holiday schedule to apply. This function is includes the start date and exclude the end date for calculating the number of good business days within that period of time. The holiday schedule of the index (index_id) is used for evaluating holidays. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- start - The Julian date to start.
- end - The Julian date to end.
- index_id - The id of the index from which good business days will be determined.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_NumGBDBetweenForIndex

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_gbd_in_period; // start: 8th Dec 2004 end: 8th Jan 2005, LIBOR.GBP num_gbd_in_period = OCalendar.numGBDBetweenForIndex(38327, 38358, 1021648); OConsole.oprint("Number GBD in Period: " + num_gbd_in_period + "\n"); // Gives the following output: // Number GBD in Period: 1 } }

### `parseString`

```java
public static int parseString(java.lang.String s) throws OException
```

No description documented.

**Throws**
- OException

### `parseString`

```java
public static int parseString(java.lang.String s, int index_id) throws OException
```

No description documented.

**Throws**
- OException

### `parseString`

```java
public static int parseString(java.lang.String s, int index_id, int date_origin) throws OException
```

This function converts normal and symbolic date strings into a julian date.If an index is not specific, it uses the iindex associated with the local currency (its holiday schedule is used). If no date origin is specified, this function uses the current date. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- s - A string representing a date. This can be a symbolic date like 1m or a date like 01-Jan-1984
- index_id - optional. allows the user to specify an index to use to parse the symbolic date. This is very helpful when trying to parse a date like 1ng.
- date_origin - optional. The base date to use for the parsing. If the date_origin is 0, it uses the current date.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_ParseString

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Database Table idx_def is a useful reference int index_id, jDate; String inputDate; index_id = 1020386; inputDate = "10/25/2006"; try { jDate = OCalendar.parseString(inputDate, index_id, 0); if (jDate != 0){ OConsole.oprint("\nInput Date: " + inputDate); OConsole.oprint("\nJulian Date: " + jDate); OConsole.oprint("\nVerify Date: " + OCalendar.formatJd(jDate) + "\n"); } else { OConsole.oprint("\nError Parsing Date String\n"); } } catch (OException oe) { OConsole.oprint("\nError Parsing Date String : " + oe.getMessage()); } } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This parameter script asks an end user for a date, index ID, and number of days to jump. //The script uses OCalendar.jumpGBDForIndex to find the next good business day for the calendar //schedule defined for that index. String start_date, index_str, days_to_jump_str; int index_id, julian_date, days_to_jump_int, jump_result, next_good; start_date = Ask.getString("Enter a date","01-Dec-1980"); julian_date = OCalendar.parseString(start_date); OConsole.oprint ("\n You entered:" + start_date +"\n"); OConsole.oprint ("Julian date: " + julian_date +"\n"); index_str = Ask.getString("Enter an Index ID Number (can be found in idx_def","1020004"); index_id = Str.strToInt (index_str); OConsole.oprint ("\n Index ID:" + index_id +"\n"); days_to_jump_str = Ask.getString("Enter the number of business days to jump", "1"); days_to_jump_int = Str.strToInt (days_to_jump_str); jump_result = OCalendar.jumpGBDForIndex(julian_date, days_to_jump_int, index_id); OConsole.oprint ("The next good Julian date is: " + jump_result); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_gbd_in_period; // start: 8th Dec 2004 end: 8th Jan 2005, LIBOR.GBP num_gbd_in_period = OCalendar.numGBDBetweenForIndex(38327, 38358, 1021648); OConsole.oprint("Number GBD in Period: " + num_gbd_in_period + "\n"); // Gives the following output: // Number GBD in Period: 1 } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Database Table idx_def is a useful reference int index_id, jDate; String inputDate; index_id = 1020386; inputDate = "10/25/2006"; try { jDate = OCalendar.parseString(inputDate, index_id, 0); if (jDate != 0){ OConsole.oprint("\nInput Date: " + inputDate); OConsole.oprint("\nJulian Date: " + jDate); OConsole.oprint("\nVerify Date: " + OCalendar.formatJd(jDate) + "\n"); } else { OConsole.oprint("\nError Parsing Date String\n"); } } catch (OException oe) { OConsole.oprint("\nError Parsing Date String : " + oe.getMessage()); } } }
```

## Provenance

Embedded pages: `OCalendar.html`, `OCalendar_1.html`
