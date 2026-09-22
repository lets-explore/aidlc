# OCalendarBase

**Package:** `com.olf.openjvs.fnd`  
**Kind:** class  
**Declaration:** `public class OCalendarBase extends java.lang.Object`

No class-level description documented.

## Constructors

### `OCalendarBase`

```java
public OCalendarBase()
```

No description documented.

## Methods

### `parseSymbolicDates`

```java
public static int parseSymbolicDates( Table table, int symb_date, int date_str, int jd_col) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- symb_date -
- date_str -
- jd_col -

**Throws**
- OException

**AvsFunction:** TABLE_ParseSymbolicDates

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int symb; int end_date_jd; String end_date_str = ""; Table date_table; int symb_date = 0; int date_str = 0; int jd_col = 0; // Determine whether the date entered is a symbolic date. symb = 0; if (Str.containsSubString(end_date_str, "d") == 1){ symb = 1; } else if (Str.containsSubString(end_date_str, "m") == 1){ symb = 1; } else if (Str.containsSubString(end_date_str, "y") == 1){ symb = 1; } if (symb == 0){ end_date_jd = OCalendar.parseString(end_date_str, -1); } else { // Convert the found symbolic date to a julian day. date_table = Table.tableNew(); date_table.addCol("symb_str", COL_TYPE_ENUM.COL_STRING); date_table.addCol("date_str", COL_TYPE_ENUM.COL_STRING); date_table.addCol("jd", COL_TYPE_ENUM.COL_INT); date_table.addRow(); date_table.setString("symb_str",1, end_date_str); OCalendarBase.parseSymbolicDates(date_table, symb_date, date_str, jd_col); end_date_jd = date_table.getInt("jd",1); date_table.destroy(); } } }

### `parseSymbolicDates`

```java
public static int parseSymbolicDates( Table table, int symb_date, int date_str, int jd_col, int date_origin) throws OException
```

Parses a list of symbolic dates and returns the date string and Julian date equivalents relative to the date origin setting. For example, if the user's Current Date is set to January 4th 2003, and the symbolic date to be parsed is 3m, the date string and Julian date returned will be equivalent to April 4th 2003. The symbolic dates to be parsed are given in a column of symb_date_tbl. The function returns symb_date_tbl after populating the specified columns with the date string and Julian date equivalents. Date strings are returned in the user's Default Environment Date Format. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A table containing a column of symbolic dates to be parsed. The table must have at least three (3) columns, one for the symbolic dates to be parsed (COL_TYPE_ENUM.COL_STRING), one for the returned date string equivalents (COL_TYPE_ENUM.COL_STRING), and one for the returned Julian date equivalents (COL_TYPE_ENUM.COL_INT).
- symb_date - The column number of the symbolic dates to be parsed.
- date_str - The number of the column to receive equivalent date strings.
- jd_col - The number of the column to receive equivalent Julian dates.
- date_origin - (optional, default=0 for current date) The Julian date.

**Throws**
- OException

**AvsFunction:** TABLE_ParseSymbolicDates

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int symb; int end_date_jd; String end_date_str = ""; Table date_table; int symb_date = 0; int date_str = 0; int jd_col = 0; int date_origin = 0; // Determine whether the date entered is a symbolic date. symb = 0; if (Str.containsSubString(end_date_str, "d") == 1){ symb = 1; } else if (Str.containsSubString(end_date_str, "m") == 1){ symb = 1; } else if (Str.containsSubString(end_date_str, "y") == 1){ symb = 1; } if (symb == 0){ end_date_jd = OCalendarBase.parseString(end_date_str, -1); } else { // Convert the found symbolic date to a julian day. date_table = Table.tableNew(); date_table.addCol("symb_str", COL_TYPE_ENUM.COL_STRING); date_table.addCol("date_str", COL_TYPE_ENUM.COL_STRING); date_table.addCol("jd", COL_TYPE_ENUM.COL_INT); date_table.addRow(); date_table.setString("symb_str",1, end_date_str); OCalendarBase.parseSymbolicDates(date_table, symb_date, date_str, jd_col, date_origin); end_date_jd = date_table.getInt("jd",1); date_table.destroy(); } } }

### `parseSymbolicDates`

```java
public static int parseSymbolicDates( Table table, java.lang.String symb_date, java.lang.String date_str, java.lang.String jd_col) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- symb_date -
- date_str -
- jd_col -

**Throws**
- OException

**AvsFunction:** TABLE_ParseSymbolicDatesN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int symb; int end_date_jd; String end_date_str = ""; Table date_table; // Determine whether the date entered is a symbolic date. symb = 0; if (Str.containsSubString(end_date_str, "d") == 1){ symb = 1; } else if (Str.containsSubString(end_date_str, "m") == 1){ symb = 1; } else if (Str.containsSubString(end_date_str, "y") == 1){ symb = 1; } if (symb == 0){ end_date_jd = OCalendar.parseString(end_date_str, -1); } else { // Convert the found symbolic date to a julian day. date_table = Table.tableNew(); date_table.addCol("symb_str", COL_TYPE_ENUM.COL_STRING); date_table.addCol("date_str", COL_TYPE_ENUM.COL_STRING); date_table.addCol("jd", COL_TYPE_ENUM.COL_INT); date_table.addRow(); date_table.setString("symb_str",1, end_date_str); OCalendarBase.parseSymbolicDates(date_table, "symb_str", "date_str", "jd"); end_date_jd = date_table.getInt("jd",1); date_table.destroy(); } } }

### `parseSymbolicDates`

```java
public static int parseSymbolicDates( Table table, java.lang.String symb_date, java.lang.String date_str, java.lang.String jd_col, int date_origin) throws OException
```

Parses a list of symbolic dates and returns the date string and Julian date equivalents relative to the date origin setting. For example, if the user's Current Date is set to January 4th 2003, and the symbolic date to be parsed is 3m, the date string and Julian date returned will be equivalent to April 4th 2003. The symbolic dates to be parsed are given in a column of symb_date_tbl. The function returns symb_date_tbl after populating the specified columns with the date string and Julian date equivalents. Date strings are returned in the user's Default Environment Date Format. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A table containing a column of symbolic dates to be parsed. The table must have at least three (3) columns, one for the symbolic dates to be parsed (COL_TYPE_ENUM.COL_STRING), one for the returned date string equivalents (COL_TYPE_ENUM.COL_STRING), and one for the returned Julian date equivalents (COL_TYPE_ENUM.COL_INT).
- symb_date - The column name of the symbolic dates to be parsed.
- date_str - The name of the column to receive equivalent date strings.
- jd_col - The name of the column to receive equivalent Julian dates.
- date_origin - (optional, default=0 for current date) The Julian date.

**Throws**
- OException

**AvsFunction:** TABLE_ParseSymbolicDatesN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int symb; int end_date_jd; String end_date_str = ""; Table date_table; int date_origin = 0; // Determine whether the date entered is a symbolic date. symb = 0; if (Str.containsSubString(end_date_str, "d") == 1){ symb = 1; } else if (Str.containsSubString(end_date_str, "m") == 1){ symb = 1; } else if (Str.containsSubString(end_date_str, "y") == 1){ symb = 1; } if (symb == 0){ end_date_jd = OCalendar.parseString(end_date_str, -1); } else { // Convert the found symbolic date to a julian day. date_table = Table.tableNew(); date_table.addCol("symb_str", COL_TYPE_ENUM.COL_STRING); date_table.addCol("date_str", COL_TYPE_ENUM.COL_STRING); date_table.addCol("jd", COL_TYPE_ENUM.COL_INT); date_table.addRow(); date_table.setString("symb_str",1, end_date_str); OCalendarBase.parseSymbolicDates(date_table, "symb_str", "date_str", "jd", date_origin); end_date_jd = date_table.getInt("jd",1); date_table.destroy(); } } }

### `colConvertJdToSOM`

```java
public static int colConvertJdToSOM( Table table, int jd_col, int som_col) throws OException
```

Takes a list of source Julian dates given in a table and for each returns the Julian date representation of the first day of the month in which the source date lies. When specifying a COL_DATE_TIME, the date portion will be set with the julian date and the time will be set to 0. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A table with at least two (2)columns, one for the given source Julian dates (COL_TYPE_ENUM.COL_INT) and one for the returned start-of-month Julian dates (COL_TYPE_ENUM.COL_INT or COL_TYPE_ENUM.COL_DATE_TIME).
- jd_col - The number of the column containing the source Julian dates.
- som_col - The number of the column to receive the returned start-of-month Julian dates or date time entries representing the Julian dates.

**Throws**
- OException - Throws an exception if the table is invalid or if the columns or column types are not valid.

**AvsFunction:** TABLE_ColConvertJdToSOM

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how OCalendarBase.colConvertJdToSOM. This function converts a column of julian dates to start of month dates. String what; String from; String where; Table index_table; what = "index_version_id, jd_end_date"; from = "idx_gpt_def"; where = "index_version_id = 1021676"; index_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(index_table, what, from, where); index_table.addCol("start of month date", COL_TYPE_ENUM.COL_INT); index_table.viewTable(); OCalendarBase.colConvertJdToSOM(index_table, "jd_end_date", "start of month date"); //The line below shows how to use OCalendarBase.colConvertJdToSOM() //OCalendarBase.colConvertJdToSOM(index_table, 2, 3); index_table.viewTable(); index_table.destroy(); } }

### `colConvertJdToSOM`

```java
public static int colConvertJdToSOM( Table table, java.lang.String jd_col, java.lang.String som_col) throws OException
```

Takes a list of source Julian dates given in a table and for each returns the Julian date representation of the first day of the month in which the source date lies. When specifying a COL_DATE_TIME, the date portion will be set with the julian date and the time will be set to 0. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A table with at least two (2)columns, one for the given source Julian dates (COL_TYPE_ENUM.COL_INT) and one for the returned start-of-month Julian dates (COL_TYPE_ENUM.COL_INT or COL_TYPE_ENUM.COL_DATE_TIME).
- jd_col - The name of the column containing the source Julian dates.
- som_col - The name of the column to receive the returned start-of-month Julian dates.

**Throws**
- OException - Throws an exception if the table is invalid or if the columns or column types are not valid.

**AvsFunction:** TABLE_ColConvertJdToSOMN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how OCalendarBase.colConvertJdToSOM. This function converts a column of julian dates to start of month dates. String what; String from; String where; Table index_table; what = "index_version_id, jd_end_date"; from = "idx_gpt_def"; where = "index_version_id = 1021676"; index_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(index_table, what, from, where); index_table.addCol("start of month date", COL_TYPE_ENUM.COL_INT); index_table.viewTable(); OCalendarBase.colConvertJdToSOM(index_table, 2, 3); //The line below shows how to use OCalendarBase.colConvertJdToSOM() //OCalendarBase.colConvertJdToSOM(index_table, "jd_end_date", "start of month date"); index_table.viewTable(); index_table.destroy(); } }

### `colConvertJdToSOY`

```java
public static int colConvertJdToSOY( Table table, int jd_col, int som_col) throws OException
```

Takes a list of source Julian dates given in juliandate_tbl and for each returns the Julian date representation of the first day of the year in which the source date lies. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A table with at least two (2)columns, one for the given source Julian dates (COL_TYPE_ENUM.COL_INT) and one for the returned start-of-year Julian dates (COL_TYPE_ENUM.COL_INT).
- jd_col - The number of the column containing the source Julian dates.
- som_col - The number of the column to receive the year-of-year Julian dates.

**Throws**
- OException

**AvsFunction:** TABLE_ColConvertJdToSOY

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how OCalendarBase.colConvertJdToSOY. This function converts a column of julian dates to start of year dates. String what; String from; String where; Table index_table; what = "index_version_id, jd_end_date"; from = "idx_gpt_def"; where = "index_version_id = 1021676"; index_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(index_table, what, from, where); index_table.addCol("start of year date", COL_TYPE_ENUM.COL_INT); index_table.viewTable(); OCalendarBase.colConvertJdToSOY(index_table, "jd_end_date", "start of year date"); //The line below shows how to use OCalendarBase.colConvertJdToSOY() //OCalendarBase.colConvertJdToSOY(index_table, 2, 3); index_table.viewTable(); index_table.destroy(); } }

### `colConvertJdToSOY`

```java
public static int colConvertJdToSOY( Table table, java.lang.String jd_col, java.lang.String som_col) throws OException
```

Takes a list of source Julian dates given in juliandate_tbl and for each returns the Julian date representation of the first day of the year in which the source date lies. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A table with at least two (2)columns, one for the given source Julian dates (COL_TYPE_ENUM.COL_INT) and one for the returned start-of-year Julian dates (COL_TYPE_ENUM.COL_INT).
- jd_col - The name of the column containing the source Julian dates.
- som_col - The name of the column to receive the returned start-of-year Julian dates.

**Throws**
- OException

**AvsFunction:** TABLE_ColConvertJdToSOYN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how OCalendarBase.colConvertJdToSOY. This function converts a column of julian dates to start of year dates. String what; String from; String where; Table index_table; what = "index_version_id, jd_end_date"; from = "idx_gpt_def"; where = "index_version_id = 1021676"; index_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(index_table, what, from, where); index_table.addCol("start of year date", COL_TYPE_ENUM.COL_INT); index_table.viewTable(); OCalendarBase.colConvertJdToSOY(index_table, 2, 3); //The line below shows how to use OCalendarBase.colConvertJdToSOY() //OCalendarBase.colConvertJdToSOY(index_table, "jd_end_date", "start of year date"); index_table.viewTable(); index_table.destroy(); } }

### `colConvertJdToEOM`

```java
public static int colConvertJdToEOM( Table table, int jd_col, int som_col) throws OException
```

Takes a list of source Julian dates given in a table and for each returns the Julian date representation of the last day of the month in which the source date lies. When specifying a COL_DATE_TIME, the date portion will be set with the julian date and the time will be set to 0. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A table with at least two (2)columns, one for the given source Julian dates (COL_TYPE_ENUM.COL_INT) and one for the returned end-of-month Julian dates (COL_TYPE_ENUM.COL_INT or COL_TYPE_ENUM.COL_DATE_TIME).
- jd_col - The number of the column containing the source Julian dates.
- som_col - The number of the column to receive the returned end-of-month Julian dates.

**Throws**
- OException - Throws an exception if the table is invalid or if the columns or column types are not valid.

**AvsFunction:** TABLE_ColConvertJdToEOM

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how OCalendarBase.colConvertJdToEOM. This function converts a column of julian dates to end of month dates. String what, from, where; Table index_table; what = "index_version_id, jd_end_date"; from = "idx_gpt_def"; where = "index_version_id = 1021676"; index_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(index_table, what, from, where); index_table.addCol("end of month date", COL_TYPE_ENUM.COL_INT); index_table.viewTable(); OCalendarBase.colConvertJdToEOM(index_table, "jd_end_date", "end of month date"); //The line below shows how to use OCalendarBase.colConvertJdToEOM() //OCalendarBase.colConvertJdToEOM(index_table, 2, 3); index_table.viewTable(); index_table.destroy(); } }

### `colConvertJdToEOM`

```java
public static int colConvertJdToEOM( Table table, java.lang.String jd_col, java.lang.String som_col) throws OException
```

Takes a list of source Julian dates given in a table and for each returns the Julian date representation of the last day of the month in which the source date lies. When specifying a COL_DATE_TIME, the date portion will be set with the julian date and the time will be set to 0. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A table with at least two (2)columns, one for the given source Julian dates (COL_TYPE_ENUM.COL_INT) and one for the returned end-of-month Julian dates (COL_TYPE_ENUM.COL_INT or COL_TYPE_ENUM.COL_DATE_TIME).
- jd_col - The name of the column containing the source Julian dates.
- som_col - The name of the column to receive the returned end-of-month Julian dates.

**Throws**
- OException - Throws an exception if the table is invalid or if the columns or column types are not valid.

**AvsFunction:** TABLE_ColConvertJdToEOMN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //See Report Viewer For TXT Files Table tblDates; tblDates = Table.tableNew(); tblDates.addCols("S(orig_date) I(orig) S(eom_date) I(eom) S(eoy_date) I(eoy)"); tblDates.addRowsWithValues(", 39928"); tblDates.addRowsWithValues(", 33818"); tblDates.addRowsWithValues(", 37928"); tblDates.addRowsWithValues(", 29988"); tblDates.copyColFormatDate("orig", "orig_date", DATE_FORMAT.DATE_FORMAT_MDY_SLASH, DATE_LOCALE.DATE_LOCALE_US); OCalendarBase.colConvertJdToEOM(tblDates, "orig", "eom"); tblDates.copyColFormatDate("eom", "eom_date", DATE_FORMAT.DATE_FORMAT_MDY_SLASH, DATE_LOCALE.DATE_LOCALE_US); OCalendarBase.colConvertJdToEOY(tblDates, 2, 6); tblDates.copyColFormatDate("eoy", "eoy_date", DATE_FORMAT.DATE_FORMAT_MDY_SLASH, DATE_LOCALE.DATE_LOCALE_US); tblDates.viewTable(); tblDates.destroy(); } }

### `colConvertJdToEOY`

```java
public static int colConvertJdToEOY( Table table, int jd_col, int som_col) throws OException
```

Takes a list of source Julian dates given in juliandate_tbl and for each returns the Julian date representation of the last day of the year in which the source date lies. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A table with at least two (2)columns, one for the given source Julian dates (COL_TYPE_ENUM.COL_INT) and one for the returned end-of-year Julian dates (COL_TYPE_ENUM.COL_INT).
- jd_col - The number of the column containing the source Julian dates.
- som_col - The number of the column to receive the returned end-of-year Julian dates.

**Throws**
- OException

**AvsFunction:** TABLE_ColConvertJdToEOY

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //See Report Viewer For TXT Files Table tblDates; tblDates = Table.tableNew(); tblDates.addCols("S(orig_date) I(orig) S(eom_date) I(eom) S(eoy_date) I(eoy)"); tblDates.addRowsWithValues(", 39928"); tblDates.addRowsWithValues(", 33818"); tblDates.addRowsWithValues(", 37928"); tblDates.addRowsWithValues(", 29988"); tblDates.copyColFormatDate("orig", "orig_date", DATE_FORMAT.DATE_FORMAT_MDY_SLASH, DATE_LOCALE.DATE_LOCALE_US); OCalendarBase.colConvertJdToEOM(tblDates, "orig", "eom"); tblDates.copyColFormatDate("eom", "eom_date", DATE_FORMAT.DATE_FORMAT_MDY_SLASH, DATE_LOCALE.DATE_LOCALE_US); OCalendarBase.colConvertJdToEOY(tblDates, 2, 6); tblDates.copyColFormatDate("eoy", "eoy_date", DATE_FORMAT.DATE_FORMAT_MDY_SLASH, DATE_LOCALE.DATE_LOCALE_US); tblDates.viewTable(); tblDates.destroy(); } }

### `colConvertJdToEOY`

```java
public static int colConvertJdToEOY( Table table, java.lang.String jd_col, java.lang.String som_col) throws OException
```

Takes a list of source Julian dates given in juliandate_tbl and for each returns the Julian date representation of the last day of the year in which the source date lies. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A table with at least two (2)columns, one for the given source Julian dates (COL_TYPE_ENUM.COL_INT) and one for the returned end-of-year Julian dates (COL_TYPE_ENUM.COL_INT).
- jd_col - The name of the column containing the source Julian dates.
- som_col - The name of the column to receive the returned end-of-year Julian dates.

**Throws**
- OException

**AvsFunction:** TABLE_ColConvertJdToEOYN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how OCalendarBase.colConvertJdToEOY. This function converts a column of julian dates to end of year dates. String what; String from; String where; Table index_table; what = "index_version_id, jd_end_date"; from = "idx_gpt_def"; where = "index_version_id = 1021676"; index_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(index_table, what, from, where); index_table.addCol("end of year date", COL_TYPE_ENUM.COL_INT); index_table.viewTable(); OCalendarBase.colConvertJdToEOY(index_table, "jd_end_date", "end of year date"); //The line below shows how to use OCalendarBase.colConvertJdToEOY() //OCalendarBase.colConvertJdToEOY(index_table, 2, 3); index_table.viewTable(); index_table.destroy(); } }

### `formatDateInt`

```java
public static java.lang.String formatDateInt(int jd) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- jd -

**Throws**
- OException

**AvsFunction:** SCRIPT_TABLE_FormatDateInt

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int intDate = OCalendarBase.today(); String strDateYYYYMMDD; String strDateYYMMDD; String strDateDDMMMYY; String strDateIIIy; String strDBDate; strDateYYYYMMDD = OCalendarBase.formatDateInt(intDate); // 20010218 OConsole.oprint("\n YYYYMMDD: " + strDateYYYYMMDD); strDateYYMMDD = Str.substr(strDateYYYYMMDD, 2, 6); // 010218 OConsole.oprint("\n YYMMDD: " + strDateYYMMDD); strDateDDMMMYY = OCalendarBase.formatDateInt(intDate); // 18Feb01 OConsole.oprint("\n DDMMMYY: " + strDateDDMMMYY); strDateIIIy = OCalendarBase.formatDateInt(intDate); // 103 y (Integer y) OConsole.oprint("\n IIIy: " + strDateIIIy); strDBDate = OCalendarBase.formatJdForDbAccess(intDate); // 01-jan-2002 00:00:00 OConsole.oprint("\n Dbase Access: " + strDBDate); } }

### `formatDateInt`

```java
public static java.lang.String formatDateInt(int jd, DATE_FORMAT date_format) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- jd -
- date_format -

**Throws**
- OException

**AvsFunction:** SCRIPT_TABLE_FormatDateInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int intDate = OCalendarBase.today(); String strDateYYYYMMDD; String strDateYYMMDD; String strDateDDMMMYY; String strDateIIIy; String strDBDate; strDateYYYYMMDD = OCalendarBase.formatDateInt(intDate, DATE_FORMAT.DATE_FORMAT_ISO8601); // 20010218 OConsole.oprint("\n YYYYMMDD: " + strDateYYYYMMDD); strDateYYMMDD = Str.substr(strDateYYYYMMDD, 2, 6); // 010218 OConsole.oprint("\n YYMMDD: " + strDateYYMMDD); strDateDDMMMYY = OCalendarBase.formatDateInt(intDate, DATE_FORMAT.DATE_FORMAT_MINIMAL); // 18Feb01 OConsole.oprint("\n DDMMMYY: " + strDateDDMMMYY); strDateIIIy = OCalendarBase.formatDateInt(intDate, DATE_FORMAT.DATE_FORMAT_DIFF); // 103 y (Integer y) OConsole.oprint("\n IIIy: " + strDateIIIy); strDBDate = OCalendarBase.formatJdForDbAccess(intDate); // 01-jan-2002 00:00:00 OConsole.oprint("\n Dbase Access: " + strDBDate); } }

### `formatDateInt`

```java
public static java.lang.String formatDateInt(int jd, DATE_FORMAT date_format, DATE_LOCALE date_locale) throws OException
```

Get the string representation of the Julian date. This function is provided for backwards compatibility only. This function has the exact same functionality as formatJd and is still available, but all new scripts should reference the new formatJd function. If the date_format argument is omitted the function will use the system default. If date_locale argument is omitted, the function will use the system default. Can be used with substr to concatenate parts. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- jd - Julian Date.
- date_format - the date format enumeration (optional)
- date_locale - the date locale enumeration (optional)

**Throws**
- OException

**AvsFunction:** SCRIPT_TABLE_FormatDateInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int intDate = OCalendarBase.today(); String strDateYYYYMMDD; String strDateYYMMDD; String strDateDDMMMYY; String strDateIIIy; String strDBDate; strDateYYYYMMDD = OCalendarBase.formatDateInt(intDate, DATE_FORMAT.DATE_FORMAT_ISO8601, DATE_LOCALE.DATE_LOCALE_US); // 20010218 OConsole.oprint("\n YYYYMMDD: " + strDateYYYYMMDD); strDateYYMMDD = Str.substr(strDateYYYYMMDD, 2, 6); // 010218 OConsole.oprint("\n YYMMDD: " + strDateYYMMDD); strDateDDMMMYY = OCalendarBase.formatDateInt(intDate, DATE_FORMAT.DATE_FORMAT_MINIMAL, DATE_LOCALE.DATE_LOCALE_US); // 18Feb01 OConsole.oprint("\n DDMMMYY: " + strDateDDMMMYY); strDateIIIy = OCalendarBase.formatDateInt(intDate, DATE_FORMAT.DATE_FORMAT_DIFF, DATE_LOCALE.DATE_LOCALE_US); // 103 y (Integer y) OConsole.oprint("\n IIIy: " + strDateIIIy); strDBDate = OCalendarBase.formatJdForDbAccess(intDate); // 01-jan-2002 00:00:00 OConsole.oprint("\n Dbase Access: " + strDBDate); } } ***************************************************************************************** example 2 ****************************************************************************************** / intDate = OCalendarBase.today(); strDateYYYYMMDD = OCalendarBase.formatDateInt(intDate, DATE_FORMAT.DATE_FORMAT_ISO8601, DATE_LOCALE.DATE_LOCALE_US); // 20010218 OConsole.oprint("\n YYYYMMDD: " + strDateYYYYMMDD); strDateYYMMDD = Str.substr(strDateYYYYMMDD, 2, 6); // 010218 OConsole.oprint("\n YYMMDD: " + strDateYYMMDD); strDateDDMMMYY = OCalendarBase.formatDateInt(intDate, DATE_FORMAT.DATE_FORMAT_MINIMAL, DATE_LOCALE.DATE_LOCALE_US); // 18Feb01 OConsole.oprint("\n DDMMMYY: " + strDateDDMMMYY); strDateIIIy = OCalendarBase.formatDateInt(intDate, DATE_FORMAT.DATE_FORMAT_DIFF, DATE_LOCALE.DATE_LOCALE_US); // 103 y (Integer y) OConsole.oprint("\n IIIy: " + strDateIIIy); strDBDate = OCalendarBase.formatJdForDbAccess(intDate); // 01-jan-2002 00:00:00 OConsole.oprint("\n Dbase Access: " + strDBDate);

### `formatJd`

```java
public static java.lang.String formatJd(int jd) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- jd -

**Throws**
- OException

**AvsFunction:** DATE_FormatJd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date; int jDate; jDate = 35899; OConsole.oprint("\n\nJulian Date: " + jDate); date = OCalendarBase.formatJd(jDate); OConsole.oprint("\nDefault Format: " + date); date = OCalendarBase.formatJd(jDate); OConsole.oprint("\nMinimal US Format: " + date); } }

### `formatJd`

```java
public static java.lang.String formatJd(int jd, DATE_FORMAT date_format) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- jd -
- date_format -

**Throws**
- OException

**AvsFunction:** DATE_FormatJd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date; int jDate; jDate = 35899; OConsole.oprint("\n\nJulian Date: " + jDate); date = OCalendarBase.formatJd(jDate); OConsole.oprint("\nDefault Format: " + date); date = OCalendarBase.formatJd(jDate, DATE_FORMAT.DATE_FORMAT_MINIMAL); OConsole.oprint("\nMinimal US Format: " + date); } }

### `formatJd`

```java
public static java.lang.String formatJd(int jd, DATE_FORMAT date_format, DATE_LOCALE date_locale) throws OException
```

Get the string representation of the Julian date. This function supercedes the functionality provided in formatDateInt . If the date_format argument is omitted the function will use the system default. If date_locale argument is omitted, the function will use the system default. Can be used with substr to concatenate parts. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- jd - Julian Date.
- date_format - the date format enumeration (optional)
- date_locale - the date locale enumeration (optional)

**Throws**
- OException

**AvsFunction:** DATE_FormatJd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date; int jDate; jDate = 35899; OConsole.oprint("\n\nJulian Date: " + jDate); date = OCalendarBase.formatJd(jDate); OConsole.oprint("\nDefault Format: " + date); date = OCalendarBase.formatJd(jDate, DATE_FORMAT.DATE_FORMAT_MINIMAL, DATE_LOCALE.DATE_LOCALE_US); OConsole.oprint("\nMinimal US Format: " + date); } }

### `strToDate`

```java
public static int strToDate(java.lang.String s) throws OException
```

Converts date_string to its Julian date equivalent. It is recommended to use parseString instead of this function as it handles more date string formats. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- s - A string representing a date.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_StrToDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int jd_run_date; String run_date; Table output_by_party; // Initialize table values output_by_party = Table.tableNew(); output_by_party.addCol("run_date", COL_TYPE_ENUM.COL_STRING); for (int row = 1; row <= output_by_party.getNumRows(); row++){ run_date = output_by_party.getString("run_date", row); if (Str.equal(run_date, "N/A") == 0){ jd_run_date = OCalendarBase.strToDate(run_date); output_by_party.setString("run_date", row, OCalendarBase.formatDateInt(jd_run_date, DATE_FORMAT.DATE_FORMAT_MDSY_SLASH, DATE_LOCALE.DATE_LOCALE_US)); } } } }

### `mdyToDate`

```java
public static int mdyToDate(int mon, int day, int year) throws OException
```

Converts integers representing a day, a month, and a year to the Julian date equivalent. For example, if month=1, day=1, and year=2001,the function will return the Julian date representation of January 1st, 2001. Be sure to use the Month/Day/Year format as prescribed by the prototype. If the Month (M) argument is out of range (for example, if you put the year as the first value in the function), the script will crash. //screng will crash if the month parameter is out of range bad_julian_date = mdyToDate (2004, 11, 17); print (bad_julian_date); MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- mon - An integer from 1 to 12 representing a month.
- day - An integer representing a day of the month.
- year - A four digit year.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_MDYtoDate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int julian_date; julian_date = OCalendarBase.mdyToDate(11, 17, 2004); OConsole.oprint (julian_date); } }

### `today`

```java
public static int today() throws OException
```

Gets the Julian date representation of the user's Current Date setting as seen in the Market Manager. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_Today

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Date retrieved is the Current Date in Market Manager int today; today = OCalendarBase.today(); OConsole.oprint("\nToday's Julian Date: " + today); OConsole.oprint("\nToday's Formatted Date: " + OCalendarBase.formatJd(today)); } }

### `getMonthStr`

```java
public static java.lang.String getMonthStr(int d) throws OException
```

Returns a three character abbreviation for the name of the month in which julian_date lies. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- d - A Julian date.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_GetMonthStr

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This example returns "MAR" (the 3-letter abbreviation for the // month containing the Julian date 37324. int julian_date = 37324; String str_month = OCalendarBase.getMonthStr(julian_date); OConsole.oprint (str_month); } }

### `getMonth`

```java
public static int getMonth(int jd) throws OException
```

Returns an integer representing the month in which julian_date lies. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- jd - A Julian date.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_GetMonth

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today; int month; String today_string; today = OCalendarBase.today() ; today_string = OCalendarBase.formatDateInt(today, DATE_FORMAT.DATE_FORMAT_DMLY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US); month = OCalendarBase.getMonth(today); OConsole.oprint("today: " + today_string + " month: " + month); } }

### `getDay`

```java
public static int getDay(int jd) throws OException
```

This function returns the Day of the Month. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- jd -

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_GetDay

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date; int day, jDate; jDate = 35899; OConsole.oprint("\n\nJulian Date: " + jDate); date = OCalendarBase.formatJd(jDate); OConsole.oprint("\nDefault Format: " + date); day = OCalendarBase.getDay(jDate); OConsole.oprint("\nDay of the Month: " + day); } }

### `getSOY`

```java
public static int getSOY(int d) throws OException
```

Gets the Julian date representation of January 1st of the year in which src_julian_date lies. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- d - The Julian date from which to determine a start-of-year date.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_GetSOY

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; int end, start; // requires two dates to be passed to the main script argt.addCol("start_date", COL_TYPE_ENUM.COL_INT); argt.addCol("end_date", COL_TYPE_ENUM.COL_INT); argt.addRow(); // year to date trial balance end = OCalendarBase.today(); start = OCalendarBase.getSOY(end); argt.setInt("start_date", 1, start); argt.setInt("end_date", 1, end); } }

### `getEOY`

```java
public static int getEOY(int d) throws OException
```

Gets the Julian date representation of December 31st of the year in which src_julian_date lies. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- d - The Julian date from which to determine an end-of-year date.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_GetEOY

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This example shows the code needed to find the Julian value for the //end of a given year. Here, the Julian date for Mar 3, 2002 is entered, //and the Julian date for Dec 31, 2002 (37619) would be returned. int src_julian_date = 37324; int eoy = OCalendarBase.getEOY(src_julian_date); OConsole.oprint (eoy); } }

### `getSOM`

```java
public static int getSOM(int d) throws OException
```

Gets the Julian date representation of the first day of the month in which src_julian_date lies. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- d - The Julian date from which to determine a start-of-month date.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_GetSOM

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today = OCalendarBase.today(); int som = OCalendarBase.getSOM(today); String date_string_som = OCalendarBase.formatDateInt(som, DATE_FORMAT.DATE_FORMAT_MDY_SLASH, DATE_LOCALE.DATE_LOCALE_US); OConsole.oprint("date_string_som: " + date_string_som); } }

### `getEOM`

```java
public static int getEOM(int d) throws OException
```

Gets the Julian date representation of the last day of the month in which src_julian_date lies. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- d - The Julian date from which to determine an end-of-month date.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_GetEOM

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today = OCalendarBase.today(); int eom = OCalendarBase.getEOM(today); String date_string_eom = OCalendarBase.formatDateInt(eom, DATE_FORMAT.DATE_FORMAT_MDY_SLASH, DATE_LOCALE.DATE_LOCALE_US); OConsole.oprint("date_string_eom: " + date_string_eom); } }

### `getStartOfQuarter`

```java
public static int getStartOfQuarter(int d) throws OException
```

Gets the Julian date representation of the first day of the quarter in which src_julian_date lies. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- d - The Julian date from which to determine a start-of-quarter date.

**Throws**
- OException

**AvsFunction:** DATE_GetStartOfQuarter

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today = OCalendarBase.today(); int soq = OCalendarBase.getStartOfQuarter(today); String date_string_soq = OCalendarBase.formatDateInt(soq, DATE_FORMAT.DATE_FORMAT_MDY_SLASH, DATE_LOCALE.DATE_LOCALE_US); } }

### `getEndOfQuarter`

```java
public static int getEndOfQuarter(int d) throws OException
```

Gets the Julian date representation of the last day of the quarter in which src_julian_date lies. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- d - The Julian date from which to determine an end-of-quarter date.

**Throws**
- OException

**AvsFunction:** DATE_GetEndOfQuarter

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today = OCalendarBase.today(); int eoq = OCalendarBase.getEndOfQuarter(today); String date_string_eoq = OCalendarBase.formatDateInt(eoq, DATE_FORMAT.DATE_FORMAT_MDY_SLASH, DATE_LOCALE.DATE_LOCALE_US); } }

### `getYear`

```java
public static int getYear(int d) throws OException
```

Gets the year in which julian_date lies. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- d - A Julian date.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_GetYear

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int the_year; int year; Table yearly = Table.tableNew(); yearly.addCol("ref_date", COL_TYPE_ENUM.COL_INT); // Set dates on the column 'ref_date' for (int i = 1; i <= yearly.getNumRows(); i++){ the_year = yearly.getInt("ref_date", i); year = OCalendarBase.getYear(the_year); yearly.setInt("ref_date", i, year); } } }

### `getNgbd`

```java
public static int getNgbd(int jd) throws OException
```

Gets the next good business day following julian_date. Good business days are based on the holiday schedule associated with the user's Default Environment Currency as seen in the Market Manager. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- jd - A Julian date.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_GetNgbd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, tomorrow; String today; today = OCalendarBase.today(); // get Today's Date today = OCalendarBase.formatDateInt(today, DATE_FORMAT.DATE_FORMAT_DMY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US); tomorrow = OCalendarBase.getNgbd(today); // get the next good business day } }

### `getLgbd`

```java
public static int getLgbd(int jd) throws OException
```

Gets the last good business day prior to julian_date. Good business days are based on the holiday schedule associated with the user's Default Environment Currency as seen in the Market Manager. That Environment Currency is further based on the holiday schedule that is associated with the Currency as defined in: Admin Manger --> Static Data --> Currencies. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- jd - A Julian date.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_GetLgbd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today; int yesterday; String today_string; String yesterday_string; today = OCalendarBase.today() ; today_string = OCalendarBase.formatDateInt(today, DATE_FORMAT.DATE_FORMAT_DMLY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US); yesterday = OCalendarBase.getLgbd(today); yesterday_string = OCalendarBase.formatDateInt(yesterday, DATE_FORMAT.DATE_FORMAT_DMLY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US); } }

### `getNgbdForCurrency`

```java
public static int getNgbdForCurrency(int today, int currency) throws OException
```

Gets the next good business day following julian_date. Good business days are based on the holiday schedule associated with the specified currency. The id_number of a currency (currency.id_number). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- today -
- currency - A Julian date.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_GetNgbdForCurrency

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This example returns the next good business date after Julian date // 37324, or Mar 11, 2002. The actual result is 37325, or Mar 12, 2002. In this example's implementation, "52" is the currency ID for // the pound sterling. int next_good = OCalendarBase.getNgbdForCurrency(37324, 52); OConsole.oprint (next_good); } }

### `getLgbdForCurrency`

```java
public static int getLgbdForCurrency(int today, int currency) throws OException
```

Gets the last good business day prior to julian_date. Good business days are based on the holiday schedule associated with the specified currency. Currency ID numbers are unique, system generated numbers. They can be located in Admin > Static Data > Currencies. The id_number of a currency (currency.id_number). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- today -
- currency - A Julian date.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_GetLgbdForCurrency

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This example returns the last good business date prior to Julian date // 37324, or Mar 11, 2002. The actual result is 37321, or Mar 8, 2002. In this example's implementation, "52" is the currency ID for // the pound sterling. int last_good = OCalendarBase.getLgbdForCurrency(37324, 52); OConsole.oprint (last_good); } }

### `convertYYYYMMToJd`

```java
public static int convertYYYYMMToJd(java.lang.String s) throws OException
```

Converts a year and month, given as a string in the formatyyyymm, to the Julian date equivalent of the 1st of that month. For example, the year/month string "200101" representing January of 2001 will be converted to the Julian date representation of January 1st, 2001 (i.e.36890). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- s - A string representing a year and month in the yyyymm format. For example, "200101" represents January of2001.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_ConvertYYYYMMToJd

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This example takes the date String 200203 (equivalent to Mar 1, 2002) //and converts it to its corresponding Julian date value (37314). String yyyymm_str = "200203"; int julian_result = OCalendarBase.convertYYYYMMToJd(yyyymm_str); OConsole.oprint (julian_result); } }

### `convertYYYYMMDDToJd`

```java
public static int convertYYYYMMDDToJd(java.lang.String s) throws OException
```

Converts a date, given as a string in the format yyyymmdd, to its equivalent Julian date. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- s - A string representing a date in the yyyymmdd format. For example, the string "20011231" represents the date, December 31st, 2001.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_ConvertYYYYMMDDToJd

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This example takes the date String 20020311 (Mar 11, 2002) //and converts it to its corresponding Julian date value (37324). String yyyymmdd_str = "20020311"; int julian_result = OCalendarBase.convertYYYYMMDDToJd(yyyymmdd_str); OConsole.oprint (julian_result); } }

### `getServerDate`

```java
public static int getServerDate() throws OException
```

Gets the Julian date representation of the date as read from the application's database server. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_GetServerDate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today; int use_system_date_and_not_real_date = 1; // if the flag use_system_date_and_not_real_date is set // to true, use the system date, otherwise to show the // real (wall clock) date. if (use_system_date_and_not_real_date == 1){ today = OCalendarBase.today(); } else { today = OCalendarBase.getServerDate(); } } }

### `parseStringWithHolId`

```java
public static int parseStringWithHolId(java.lang.String s, int hol_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- s -
- hol_id -

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_ParseStringWithHolId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Database Table holiday is a useful reference int hol_id, jDate; String inputDate; hol_id = 20006; inputDate = "10/25/2006"; jDate = OCalendarBase.parseStringWithHolId(inputDate, hol_id); if (jDate != OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()){ OConsole.oprint("\nInput Date: " + inputDate); OConsole.oprint("\nJulian Date: " + jDate); OConsole.oprint("\nVerify Date: " + OCalendarBase.formatJd(jDate) + "\n"); } else { OConsole.oprint("\nError Parsing Date With Holiday ID\n"); } } }

### `parseStringWithHolId`

```java
public static int parseStringWithHolId(java.lang.String s, int hol_id, int date_origin) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- s -
- hol_id -
- date_origin -

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_ParseStringWithHolId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Database Table holiday is a useful reference int hol_id, jDate; String inputDate; hol_id = 20006; inputDate = "10/25/2006"; jDate = OCalendarBase.parseStringWithHolId(inputDate, hol_id, 0); if (jDate != OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()){ OConsole.oprint("\nInput Date: " + inputDate); OConsole.oprint("\nJulian Date: " + jDate); OConsole.oprint("\nVerify Date: " + OCalendarBase.formatJd(jDate) + "\n"); } else { OConsole.oprint("\nError Parsing Date With Holiday ID\n"); } } }

### `parseStringWithHolId`

```java
public static int parseStringWithHolId(java.lang.String s, int hol_id, int date_origin, int payment_conv) throws OException
```

This function converts normal and symbolic date strings into a julian date. This function is similar to parseString but it does not use an index. It allows you to specify a holiday list id directly. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- s - A string representing the date.
- hol_id - The id_number of a holiday list reference(holiday_list.id_number). This is used to parse the symbolic date. If hol_id is -1, a holiday schedule is not used.
- date_origin - optional. The base date to use to parse the string. This argument is optional. If the date origin is 0 or omitted, the current date is used.
- payment_conv - optional. The payment convention to be used to help determine how to shift the date when it falls on a non-business day. This field is optional. If payment_conv is omitted or 0, a payment convention is not used, allowing non-business days to be returned. Values are found in the payment_conv table. 0 - None 1 - Following 2 - Modified Following 3 - Preceding 4 - Modified Preceding 5 - LME 6 - Modified Weekend

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_ParseStringWithHolId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Database Table holiday is a useful reference int hol_id, jDate; String inputDate; hol_id = 20006; inputDate = "10/25/2006"; jDate = OCalendarBase.parseStringWithHolId(inputDate, hol_id, 0, 0); if (jDate != OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()){ OConsole.oprint("\nInput Date: " + inputDate); OConsole.oprint("\nJulian Date: " + jDate); OConsole.oprint("\nVerify Date: " + OCalendarBase.formatJd(jDate) + "\n"); } else { OConsole.oprint("\nError Parsing Date With Holiday ID\n"); } } }

### `getDayOfWeek`

```java
public static int getDayOfWeek(int jd) throws OException
```

Returns an integer representing the day of the week on which julian_date lies. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- jd - A Julian date.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_GetDayOfWeek

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This example returns the day of the week that corresponds // to a given Julian date value (returns a 1 in this case, for Monday). int julian_date = 37324; int day_of_week = OCalendarBase.getDayOfWeek(julian_date); OConsole.oprint (day_of_week); } }

### `isGbd`

```java
public static int isGbd(int jd) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- jd -

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_IsGbd

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today; int retval; int period_end_date; int period_end_date_gbd; Table curve_list = Util.NULL_TABLE; today = OCalendarBase.today(); period_end_date = OCalendarBase.getEOM(today); Util.setCurrentDate(period_end_date); if (OCalendarBase.isGbd(period_end_date) != 0){ retval = Sim.loadCloseIndexList(curve_list, 1, period_end_date); } else { // There is no closing dataset for holiday or weekend so get last gbd. dataset period_end_date_gbd = OCalendarBase.getLgbd(period_end_date); retval = Sim.loadCloseIndexList(curve_list, 1, period_end_date_gbd); } } }

### `isGbd`

```java
public static int isGbd(int jd, int currency) throws OException
```

Determines if julian_date is a good business day. Good business days are based on the holiday schedule associated with the specified currency. If currency_id is omitted, it defaults to the user's Default Environment Currency as seen in the Market Manager. That Environment Currency is further based on the holiday schedule that is associated with the Currency as defined in: Admin Manger --> Static Data --> Currencies (optional) The id_number of a currency (currency.id_number). If omitted, currency_id defaults to the user's Default Environment Currency. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- jd - A Julian date.
- currency -

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_IsGbd

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today; int retval; int period_end_date; int period_end_date_gbd; int currency = 0; Table curve_list = Util.NULL_TABLE; today = OCalendarBase.today(); period_end_date = OCalendarBase.getEOM(today); Util.setCurrentDate(period_end_date); if (OCalendarBase.isGbd(period_end_date, currency) != 0){ retval = Sim.loadCloseIndexList(curve_list, 1, period_end_date); } else { // There is no closing dataset for holiday or weekend so get last gbd. dataset period_end_date_gbd = OCalendarBase.getLgbd(period_end_date); retval = Sim.loadCloseIndexList(curve_list, 1, period_end_date_gbd); } } }

### `isHoliday`

```java
public static int isHoliday(int jd, int hol_id) throws OException
```

Determines if julian_date is a holiday in the holiday list specified by hol_id. The holiday list ID number can be obtained in Admin Manager > Static Data > Holiday Schedules MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- jd - A Julian date.
- hol_id - The id_number of a holiday list reference(holiday_list.id_number).

**Throws**
- OException

**AvsFunction:** jd_is_holiday_using_hol_id

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This example uses the Julian dates for Dec 25, 2002 and Dec 26, 2002 // for date1 and date2, respectively. Date1 IS a holiday, as defined // in holiday ID 21, while date2 is not a holiday. As such, this example // will return "22" for date1, and "0" for date2. int date1 = OCalendarBase.isHoliday(37613, 21); int date2 = OCalendarBase.isHoliday(37614, 21); OConsole.oprint ("\n" + date1); OConsole.oprint ("\n" + date2); } }

### `dateIsDaylightSavings`

```java
public static int dateIsDaylightSavings(int date, int time_zone) throws OException
```

dateIsDaylightSavings determines whether or not the given julian date is a daylight savings day for the specified time zone. For example, in EDT, the daylight savings day is defined as the 1st Sunday in April and the last Sunday in October. We change our clocks forward one hour and back one hour during these days. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- date - julian date that needs to be checked
- time_zone - system defined time zone as defined in the Admin Manager.

**Throws**
- OException

**AvsFunction:** TZ_IsFunkyDate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int time_zone = 20001; // EDT int date = OCalendarBase.today (); if (OCalendarBase.dateIsDaylightSavings (date, time_zone) != 0){ // remember to switch our clocks today } else { // we do not need to shift our clocks today } } }

### `jumpMonths`

```java
public static int jumpMonths(int jd, int n_months) throws OException
```

Jumps the specified number of months from the jump_from_julian_date. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- jd - The Julian date to start from.
- n_months - The number of months to jump. Positive n_months causes a forward jump, negative n_months causes a backward jump.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_JumpMonths

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This parameter script asks an end user for a date, the number of months to jump ahead (or back), //converts the date to a Julian date, and adds the specified number of months. String start_date, months_to_jump_str; int julian_Date, months_to_jump_int, jump_result; start_date = Ask.getString("Enter a date","01-Dec-1980"); julian_Date = OCalendarBase.parseString(start_date); OConsole.oprint ("\n You entered:" + start_date +"\n"); OConsole.oprint ("Julian date: " + julian_Date +"\n"); months_to_jump_str = Ask.getString("Enter the number of months to jump", "1"); months_to_jump_int = Str.strToInt (months_to_jump_str); jump_result = OCalendarBase.jumpMonths (julian_Date, months_to_jump_int); OConsole.oprint ("The new Julian date is: " + jump_result); } }

### `formatJdForDbAccess`

```java
public static java.lang.String formatJdForDbAccess(int jd) throws OException
```

Formats julian_date as a date string that can be used in SQL statements that compare date/time fields. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- jd - A Julian date.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_FormatJdForDbAccess

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today; String today_date; today = OCalendarBase.today(); today_date = OCalendarBase.formatJdForDbAccess(today); OConsole.oprint("\n" + today_date +"\n"); } }

### `print`

```java
public static int print(int jd) throws OException
```

Pops up a table viewer with a single row and column table containing a formatted representation of julian_date. The date will be formatted according to the user's Default Environment Date Format. This function is typically used for debugging. print works only for values >=21914 (1.1.1960) MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- jd - A Julian date.

**Throws**
- OException

**AvsFunction:** print_jd

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int julian_date; julian_date = OCalendarBase.mdyToDate(1, 1, 2001); OConsole.oprint (julian_date); OCalendarBase.print (julian_date); } }

### `getCurrentSessionDate`

```java
public static int getCurrentSessionDate() throws OException
```

This method returns the current system date similar to OCalendar.today(). The main difference is that OCalendar.getCurrentSessionDate will not change during a horizon date modification in the reval engine. MINIMUM_SYSTEM_VERSION: V15 SPECIFIC_CONTEXT: This method is intended to be used in a simulation when you need to know the unmodified system date.

**Returns:** This method returns a julian date representing the current system date on sucess or an OException on a failure

**Throws**
- OException - An OException is thrown on any error.

**AvsFunction:** SCRIPT_DATE_GetCurrentSessionDate

**Example:** package com.customer.testudsr import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory(SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_SIM_RESULT) @PluginType(SCRIPT_TYPE_ENUM.MAIN_SCRIPT) public class TestUDSR implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; USER_RESULT_OPERATIONS operation; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); operation = USER_RESULT_OPERATIONS.fromInt(argt.getInt( "operation", 1)); switch (operation) { case USER_RES_OP_CALCULATE: computeResult(argt, returnt); break; case USER_RES_OP_FORMAT: formatResult(returnt); break; case USER_RES_OP_AGGREGATE: aggregateResults(argt); break; default: break; } return; } public void computeResult(Table argt, Table returnt) throws OException { int sessionDate, currentDate; sessionDate = OCalendar.getCurrentSessionDate(); currentDate = OCalendar.today(); OConsole.oprint("Current Date: " + OCalendar.formatDateInt(currentDate) + " Session Date: " + OCalendar.formatDateInt(sessionDate) + "\n"); return; } public void formatResult(Table returnt) throws OException { return; } // Append the current calculated set to the full set. public void aggregateResults(Table argt) throws OException { Table fullResults, currResult; fullResults = argt.getTable("master_results", 1); currResult = argt.getTable("current_results", 1); if(fullResults != null && currResult != null) { currResult.copyRowAddAll(fullResults); } return; } }

### `getContractLabel`

```java
public static java.lang.String getContractLabel(int date_seq, int jd) throws OException
```

No description documented.

**Throws**
- OException

### `getContractLabel`

```java
public static java.lang.String getContractLabel(java.lang.String date_seq, int jd) throws OException
```

No description documented.

**Throws**
- OException

### `addHolidayToHolidaySchedule`

```java
public static OLF_RETURN_CODE addHolidayToHolidaySchedule(java.lang.String holiday_schedule_name, int holiday_date, java.lang.String holiday_name, int active) throws OException
```

This method adds a new holiday to an existing Holiday Schedule including the holiday date, holiday name, and active flag. PREREQUISITES: The Holiday Schedule should be defined in the system. ASSOCIATED_GUI_PROCESS: The Holiday Schedule Static Data Screen MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- holiday_schedule_name - The name of the Holiday Schedule to be modified
- holiday_date - The julian date to be added as a holiday in the specified Holiday Schedule.
- holiday_name - The name of the holiday to be added.
- active - flag that determines if the new holiday is active or inactive.

**Returns:** This method adds a holiday to a holiday schedule. An OException will be thrown on failure

**Throws**
- OException - An OException is thrown if the specified Holiday Schedule doesn't exist or if the provided holiday date is invalid.

**AvsFunction:** SCRIPT_add_holiday_to_holiday_schedule_by_name

**Example:** package com.customer.holidaycaltests; import com.olf.openjvs.*; public class HolidayCalTestsScript implements IScript { public void execute(IContainerContext context) throws OException { String holSchedName = "PLATTS-ASIAN"; int dateToAdd = 38716; Table calTable = OCalendar.retrieveHolidaySchedule(holSchedName); Table details = calTable.getTable("holiday_detail", 1); ODateTime dt = ODateTime.dtNew(); dt.setDate(dateToAdd); dt.setTime(0); int row = details.unsortedFindDateTime("holi_date", dt); if (row > 0) { OCalendar.removeHolidayFromHolidaySchedule(holSchedName, dateToAdd); calTable = OCalendar.retrieveHolidaySchedule(holSchedName); details = calTable.getTable("holiday_detail", 1); row = details.unsortedFindDateTime("holi_date", dt); if(row > 0) { throw new RuntimeException("date didn't get removed correctly"); } } else { OCalendar.addHolidayToHolidaySchedule(holSchedName, dateToAdd, "test", 1); calTable = OCalendar.retrieveHolidaySchedule(holSchedName); details = calTable.getTable("holiday_detail", 1); row = details.unsortedFindDateTime("holi_date", dt); if(row <= 0) { throw new RuntimeException("date didn't get added correctly"); } } } }

### `addHolidayToHolidaySchedule`

```java
public static OLF_RETURN_CODE addHolidayToHolidaySchedule(int holiday_schedule_id, int holiday_date, java.lang.String holiday_name, int active) throws OException
```

This method adds a new holiday to an existing Holiday Schedule including the holiday date, holiday name, and active flag. PREREQUISITES: The Holiday Schedule should be defined in the system. ASSOCIATED_GUI_PROCESS: The Holiday Schedule Static Data Screen MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- holiday_schedule_id - The id of the Holiday Schedule to be modified
- holiday_date - The julian date to be added as a holiday in the specified Holiday Schedule.
- holiday_name - The name of the holiday to be added.
- active - flag that determines if the new holiday is active or inactive.

**Returns:** This method adds a holiday to a holiday schedule. An OException will be thrown on failure

**Throws**
- OException - An OException is thrown if the specified Holiday Schedule doesn't exist or if the provided holiday date is invalid.

**AvsFunction:** SCRIPT_add_holiday_to_holiday_schedule

**Example:** package com.customer.holidaycaltests; import com.olf.openjvs.*; public class HolidayCalTestsScript implements IScript { public void execute(IContainerContext context) throws OException { int holSchedId = 20003; int dateToAdd = 38716; Table calTable = OCalendar.retrieveHolidaySchedule(holSchedId); Table details = calTable.getTable("holiday_detail", 1); ODateTime dt = ODateTime.dtNew(); dt.setDate(dateToAdd); dt.setTime(0); int row = details.unsortedFindDateTime("holi_date", dt); if (row > 0) { OCalendar.removeHolidayFromHolidaySchedule(holSchedId, dateToAdd); calTable = OCalendar.retrieveHolidaySchedule(holSchedId); details = calTable.getTable("holiday_detail", 1); row = details.unsortedFindDateTime("holi_date", dt); if(row > 0) { throw new RuntimeException("date didn't get removed correctly"); } } else { OCalendar.addHolidayToHolidaySchedule(holSchedId, dateToAdd, "test", 1); calTable = OCalendar.retrieveHolidaySchedule(holSchedId); details = calTable.getTable("holiday_detail", 1); row = details.unsortedFindDateTime("holi_date", dt); if(row <= 0) { throw new RuntimeException("date didn't get added correctly"); } } } }

### `removeHolidayFromHolidaySchedule`

```java
public static OLF_RETURN_CODE removeHolidayFromHolidaySchedule(java.lang.String holiday_schedule_name, int holiday_date) throws OException
```

This method deletes a holiday from an existing Holiday Schedule. PREREQUISITES: The Holiday Schedule should be defined in the system. ASSOCIATED_GUI_PROCESS: The Holiday Schedule Static Data Screen MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- holiday_schedule_name - The name of the Holiday Schedule to be modified
- holiday_date - The julian date to be deleted from the specified Holiday Schedule.

**Returns:** This method removes a holiday from a holiday schedule. An OException will be thrown on failure

**Throws**
- OException - An OException is thrown if the specified Holiday Schedule doesn't exist or if the provided holiday date is invalid.

**AvsFunction:** SCRIPT_delete_holiday_from_holiday_schedule_by_name

**Example:** package com.customer.holidaycaltests; import com.olf.openjvs.*; public class HolidayCalTestsScript implements IScript { public void execute(IContainerContext context) throws OException { String holSchedName = "PLATTS-ASIAN"; int dateToAdd = 38716; Table calTable = OCalendar.retrieveHolidaySchedule(holSchedName); Table details = calTable.getTable("holiday_detail", 1); ODateTime dt = ODateTime.dtNew(); dt.setDate(dateToAdd); dt.setTime(0); int row = details.unsortedFindDateTime("holi_date", dt); if (row > 0) { OCalendar.removeHolidayFromHolidaySchedule(holSchedName, dateToAdd); calTable = OCalendar.retrieveHolidaySchedule(holSchedName); details = calTable.getTable("holiday_detail", 1); row = details.unsortedFindDateTime("holi_date", dt); if(row > 0) { throw new RuntimeException("date didn't get removed correctly"); } } else { OCalendar.addHolidayToHolidaySchedule(holSchedName, dateToAdd, "test", 1); calTable = OCalendar.retrieveHolidaySchedule(holSchedName); details = calTable.getTable("holiday_detail", 1); row = details.unsortedFindDateTime("holi_date", dt); if(row <= 0) { throw new RuntimeException("date didn't get added correctly"); } } } }

### `removeHolidayFromHolidaySchedule`

```java
public static OLF_RETURN_CODE removeHolidayFromHolidaySchedule(int holiday_schedule_id, int holiday_date) throws OException
```

This method deletes a holiday from an existing Holiday Schedule. PREREQUISITES: The Holiday Schedule should be defined in the system. ASSOCIATED_GUI_PROCESS: The Holiday Schedule Static Data Screen MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- holiday_schedule_id - The id of the Holiday Schedule to be modified
- holiday_date - The julian date to be deleted from the specified Holiday Schedule.

**Returns:** This method removes a holiday from a holiday schedule. An OException will be thrown on failure

**Throws**
- OException - An OException is thrown if the specified Holiday Schedule doesn't exist or if the provided holiday date is invalid.

**AvsFunction:** SCRIPT_delete_holiday_from_holiday_schedule

**Example:** package com.customer.holidaycaltests; import com.olf.openjvs.*; public class HolidayCalTestsScript implements IScript { public void execute(IContainerContext context) throws OException { int holSchedId = 20003; int dateToAdd = 38716; Table calTable = OCalendar.retrieveHolidaySchedule(holSchedId); Table details = calTable.getTable("holiday_detail", 1); ODateTime dt = ODateTime.dtNew(); dt.setDate(dateToAdd); dt.setTime(0); int row = details.unsortedFindDateTime("holi_date", dt); if (row > 0) { OCalendar.removeHolidayFromHolidaySchedule(holSchedId, dateToAdd); calTable = OCalendar.retrieveHolidaySchedule(holSchedId); details = calTable.getTable("holiday_detail", 1); row = details.unsortedFindDateTime("holi_date", dt); if(row > 0) { throw new RuntimeException("date didn't get removed correctly"); } } else { OCalendar.addHolidayToHolidaySchedule(holSchedId, dateToAdd, "test", 1); calTable = OCalendar.retrieveHolidaySchedule(holSchedId); details = calTable.getTable("holiday_detail", 1); row = details.unsortedFindDateTime("holi_date", dt); if(row <= 0) { throw new RuntimeException("date didn't get added correctly"); } } } }

### `retrieveHolidaySchedule`

```java
public static Table retrieveHolidaySchedule(java.lang.String holiday_schedule_name) throws OException
```

This method returns a table representing the Holiday Schedule. PREREQUISITES: The Holiday Schedule should be defined in the system. ASSOCIATED_GUI_PROCESS: The Holiday Schedule Static Data Screen MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- holiday_schedule_name - The name of the Holiday Schedule to be retrieved

**Returns:** This method retrieves a Holiday Schedule in a table format. An OException will be thrown on failure

**Throws**
- OException - An OException is thrown if the specified Holiday Schedule doesn't exist.

**AvsFunction:** SCRIPT_get_holiday_schedule_as_table_by_name

**Example:** package com.customer.holidaycaltests; import com.olf.openjvs.*; public class HolidayCalTestsScript implements IScript { public void execute(IContainerContext context) throws OException { String holSchedName = "PLATTS-ASIAN"; int dateToAdd = 38716; Table calTable = OCalendar.retrieveHolidaySchedule(holSchedName); Table details = calTable.getTable("holiday_detail", 1); ODateTime dt = ODateTime.dtNew(); dt.setDate(dateToAdd); dt.setTime(0); int row = details.unsortedFindDateTime("holi_date", dt); if (row > 0) { OCalendar.removeHolidayFromHolidaySchedule(holSchedName, dateToAdd); calTable = OCalendar.retrieveHolidaySchedule(holSchedName); details = calTable.getTable("holiday_detail", 1); row = details.unsortedFindDateTime("holi_date", dt); if(row > 0) { throw new RuntimeException("date didn't get removed correctly"); } } else { OCalendar.addHolidayToHolidaySchedule(holSchedName, dateToAdd, "test", 1); calTable = OCalendar.retrieveHolidaySchedule(holSchedName); details = calTable.getTable("holiday_detail", 1); row = details.unsortedFindDateTime("holi_date", dt); if(row <= 0) { throw new RuntimeException("date didn't get added correctly"); } } } }

### `retrieveHolidaySchedule`

```java
public static Table retrieveHolidaySchedule(int holiday_schedule_id) throws OException
```

This method returns a table representing the Holiday Schedule. PREREQUISITES: The Holiday Schedule should be defined in the system. ASSOCIATED_GUI_PROCESS: The Holiday Schedule Static Data Screen MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- holiday_schedule_id - The id of the Holiday Schedule to be retrieved

**Returns:** This method retrieves a Holiday Schedule in a table format. An OException will be thrown on failure

**Throws**
- OException - An OException is thrown if the specified Holiday Schedule doesn't exist.

**AvsFunction:** SCRIPT_get_holiday_schedule_as_table

**Example:** package com.customer.holidaycaltests; import com.olf.openjvs.*; public class HolidayCalTestsScript implements IScript { public void execute(IContainerContext context) throws OException { int holSchedId = 20003; int dateToAdd = 38716; Table calTable = OCalendar.retrieveHolidaySchedule(holSchedId); Table details = calTable.getTable("holiday_detail", 1); ODateTime dt = ODateTime.dtNew(); dt.setDate(dateToAdd); dt.setTime(0); int row = details.unsortedFindDateTime("holi_date", dt); if (row > 0) { OCalendar.removeHolidayFromHolidaySchedule(holSchedId, dateToAdd); calTable = OCalendar.retrieveHolidaySchedule(holSchedId); details = calTable.getTable("holiday_detail", 1); row = details.unsortedFindDateTime("holi_date", dt); if(row > 0) { throw new RuntimeException("date didn't get removed correctly"); } } else { OCalendar.addHolidayToHolidaySchedule(holSchedId, dateToAdd, "test", 1); calTable = OCalendar.retrieveHolidaySchedule(holSchedId); details = calTable.getTable("holiday_detail", 1); row = details.unsortedFindDateTime("holi_date", dt); if(row <= 0) { throw new RuntimeException("date didn't get added correctly"); } } } }

### `createEmptyHolidayScheduleTable`

```java
public static Table createEmptyHolidayScheduleTable() throws OException
```

This method returns a table representing an empty Holiday Schedule. ASSOCIATED_GUI_PROCESS: The Holiday Schedule Static Data Screen MINIMUM_SYSTEM_VERSION: V19

**Returns:** This method creates an empty Holiday Schedule table. An OException will be thrown on failure

**Throws**
- OException - An OException is thrown if an error occurs while creating the empty holiday schedule table.

**AvsFunction:** SCRIPT_create_empty_holiday_schedule_table

**Example:** package com.customer.holidaycaltests; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.OCalendarBase; public class HolidayCalTestsScript implements IScript { public void execute(IContainerContext context) throws OException { int dateToAdd = 38716; ODateTime dt = ODateTime.dtNew(); dt.setDate(dateToAdd); dt.setTime(0); Table newHol = OCalendar.createEmptyHolidayScheduleTable(); newHol.setString("sche_name", 1, "testHolSched"); newHol.setString("sche_desc", 1, "testHolSchedDescription"); Table weekends = newHol.getTable("weekends", 1); weekends.setInt("weekend", 1, 1); // Sunday is a weekend weekends.setInt("weekend", 7, 1); // Saturday is a weekend OCalendar.saveNewHolidaySchedule(newHol); int newHolId = newHol.getInt("sche_id", 1); OCalendar.addHolidayToHolidaySchedule(newHolId, 38716, "test", 1); } }

### `saveNewHolidaySchedule`

```java
public static OLF_RETURN_CODE saveNewHolidaySchedule( Table holiday_schedule) throws OException
```

This method saves a new Holiday Schedule into the Database. The Holiday Schedule consists of a name, description, and weekends. Upon successful execution of this method a holiday schedule id can be retrieved from the table. ASSOCIATED_GUI_PROCESS: The Holiday Schedule Static Data Screen MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- holiday_schedule - A table representing the new Holiday Schedule to be created and saved to the database

**Returns:** This method save a new Holiday Schedule into the database. An OException will be thrown on failure

**Throws**
- OException - An OException is thrown if an error occurs while creating the new holiday schedule.

**AvsFunction:** SCRIPT_save_new_holiday_schedule

**Example:** package com.customer.holidaycaltests; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.OCalendarBase; public class HolidayCalTestsScript implements IScript { public void execute(IContainerContext context) throws OException { int dateToAdd = 38716; ODateTime dt = ODateTime.dtNew(); dt.setDate(dateToAdd); dt.setTime(0); Table newHol = OCalendar.createEmptyHolidayScheduleTable(); newHol.setString("sche_name", 1, "testHolSched"); newHol.setString("sche_desc", 1, "testHolSchedDescription"); Table weekends = newHol.getTable("weekends", 1); weekends.setInt("weekend", 1, 1); // Sunday is a weekend weekends.setInt("weekend", 7, 1); // Saturday is a weekend OCalendar.saveNewHolidaySchedule(newHol); int newHolId = newHol.getInt("sche_id", 1); OCalendar.addHolidayToHolidaySchedule(newHolId, 38716, "test", 1); } }

### `deleteHolidaySchedule`

```java
public static OLF_RETURN_CODE deleteHolidaySchedule(int holiday_schedule_id) throws OException
```

This method deletse a new Holiday Schedule from the Database given the id. ASSOCIATED_GUI_PROCESS: The Holiday Schedule Static Data Screen MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- holiday_schedule_id - The id of the Holiday Schedule being deleted from the database

**Returns:** This method deletes a new Holiday Schedule from the database. An OException will be thrown on failure

**Throws**
- OException - An OException is thrown if an error occurs while deleting the holiday schedule.

**AvsFunction:** SCRIPT_delete_holiday_schedule

**Example:** package com.customer.holidaycaltests; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.OCalendarBase; public class HolidayCalTestsScript implements IScript { public void execute(IContainerContext context) throws OException { int dateToAdd = 38716; ODateTime dt = ODateTime.dtNew(); dt.setDate(dateToAdd); dt.setTime(0); Table newHol = OCalendar.createEmptyHolidayScheduleTable(); newHol.setString("sche_name", 1, "testHolSched"); newHol.setString("sche_desc", 1, "testHolSchedDescription"); Table weekends = newHol.getTable("weekends", 1); weekends.setInt("weekend", 1, 1); // Sunday is a weekend weekends.setInt("weekend", 7, 1); // Saturday is a weekend OCalendar.saveNewHolidaySchedule(newHol); int newHolId = newHol.getInt("sche_id", 1); OCalendar.addHolidayToHolidaySchedule(newHolId, 38716, "test", 1); OCalendar.deleteHolidaySchedule(newHolId); } }

### `deleteHolidaySchedule`

```java
public static OLF_RETURN_CODE deleteHolidaySchedule(java.lang.String holiday_schedule_name) throws OException
```

This method deletse a new Holiday Schedule from the Database given the name. ASSOCIATED_GUI_PROCESS: The Holiday Schedule Static Data Screen MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- holiday_schedule_name - The name of the Holiday Schedule being deleted from the database

**Returns:** This method deletes a new Holiday Schedule from the database. An OException will be thrown on failure

**Throws**
- OException - An OException is thrown if an error occurs while deleting the holiday schedule.

**AvsFunction:** SCRIPT_delete_holiday_schedule_by_name

**Example:** package com.customer.holidaycaltests; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.OCalendarBase; public class HolidayCalTestsScript implements IScript { public void execute(IContainerContext context) throws OException { int dateToAdd = 38716; ODateTime dt = ODateTime.dtNew(); dt.setDate(dateToAdd); dt.setTime(0); Table newHol = OCalendar.createEmptyHolidayScheduleTable(); newHol.setString("sche_name", 1, "testHolSched"); newHol.setString("sche_desc", 1, "testHolSchedDescription"); Table weekends = newHol.getTable("weekends", 1); weekends.setInt("weekend", 1, 1); // Sunday is a weekend weekends.setInt("weekend", 7, 1); // Saturday is a weekend OCalendar.saveNewHolidaySchedule(newHol); int newHolId = newHol.getInt("sche_id", 1); OCalendar.addHolidayToHolidaySchedule(newHolId, 38716, "test", 1); OCalendar.deleteHolidaySchedule("testHolSched"); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int symb; int end_date_jd; String end_date_str = ""; Table date_table; int symb_date = 0; int date_str = 0; int jd_col = 0; // Determine whether the date entered is a symbolic date. symb = 0; if (Str.containsSubString(end_date_str, "d") == 1){ symb = 1; } else if (Str.containsSubString(end_date_str, "m") == 1){ symb = 1; } else if (Str.containsSubString(end_date_str, "y") == 1){ symb = 1; } if (symb == 0){ end_date_jd = OCalendar.parseString(end_date_str, -1); } else { // Convert the found symbolic date to a julian day. date_table = Table.tableNew(); date_table.addCol("symb_str", COL_TYPE_ENUM.COL_STRING); date_table.addCol("date_str", COL_TYPE_ENUM.COL_STRING); date_table.addCol("jd", COL_TYPE_ENUM.COL_INT); date_table.addRow(); date_table.setString("symb_str",1, end_date_str); OCalendarBase.parseSymbolicDates(date_table, symb_date, date_str, jd_col); end_date_jd = date_table.getInt("jd",1); date_table.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int symb; int end_date_jd; String end_date_str = ""; Table date_table; int symb_date = 0; int date_str = 0; int jd_col = 0; int date_origin = 0; // Determine whether the date entered is a symbolic date. symb = 0; if (Str.containsSubString(end_date_str, "d") == 1){ symb = 1; } else if (Str.containsSubString(end_date_str, "m") == 1){ symb = 1; } else if (Str.containsSubString(end_date_str, "y") == 1){ symb = 1; } if (symb == 0){ end_date_jd = OCalendarBase.parseString(end_date_str, -1); } else { // Convert the found symbolic date to a julian day. date_table = Table.tableNew(); date_table.addCol("symb_str", COL_TYPE_ENUM.COL_STRING); date_table.addCol("date_str", COL_TYPE_ENUM.COL_STRING); date_table.addCol("jd", COL_TYPE_ENUM.COL_INT); date_table.addRow(); date_table.setString("symb_str",1, end_date_str); OCalendarBase.parseSymbolicDates(date_table, symb_date, date_str, jd_col, date_origin); end_date_jd = date_table.getInt("jd",1); date_table.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int symb; int end_date_jd; String end_date_str = ""; Table date_table; // Determine whether the date entered is a symbolic date. symb = 0; if (Str.containsSubString(end_date_str, "d") == 1){ symb = 1; } else if (Str.containsSubString(end_date_str, "m") == 1){ symb = 1; } else if (Str.containsSubString(end_date_str, "y") == 1){ symb = 1; } if (symb == 0){ end_date_jd = OCalendar.parseString(end_date_str, -1); } else { // Convert the found symbolic date to a julian day. date_table = Table.tableNew(); date_table.addCol("symb_str", COL_TYPE_ENUM.COL_STRING); date_table.addCol("date_str", COL_TYPE_ENUM.COL_STRING); date_table.addCol("jd", COL_TYPE_ENUM.COL_INT); date_table.addRow(); date_table.setString("symb_str",1, end_date_str); OCalendarBase.parseSymbolicDates(date_table, "symb_str", "date_str", "jd"); end_date_jd = date_table.getInt("jd",1); date_table.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int symb; int end_date_jd; String end_date_str = ""; Table date_table; int date_origin = 0; // Determine whether the date entered is a symbolic date. symb = 0; if (Str.containsSubString(end_date_str, "d") == 1){ symb = 1; } else if (Str.containsSubString(end_date_str, "m") == 1){ symb = 1; } else if (Str.containsSubString(end_date_str, "y") == 1){ symb = 1; } if (symb == 0){ end_date_jd = OCalendar.parseString(end_date_str, -1); } else { // Convert the found symbolic date to a julian day. date_table = Table.tableNew(); date_table.addCol("symb_str", COL_TYPE_ENUM.COL_STRING); date_table.addCol("date_str", COL_TYPE_ENUM.COL_STRING); date_table.addCol("jd", COL_TYPE_ENUM.COL_INT); date_table.addRow(); date_table.setString("symb_str",1, end_date_str); OCalendarBase.parseSymbolicDates(date_table, "symb_str", "date_str", "jd", date_origin); end_date_jd = date_table.getInt("jd",1); date_table.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how OCalendarBase.colConvertJdToSOM. This function converts a column of julian dates to start of month dates. String what; String from; String where; Table index_table; what = "index_version_id, jd_end_date"; from = "idx_gpt_def"; where = "index_version_id = 1021676"; index_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(index_table, what, from, where); index_table.addCol("start of month date", COL_TYPE_ENUM.COL_INT); index_table.viewTable(); OCalendarBase.colConvertJdToSOM(index_table, "jd_end_date", "start of month date"); //The line below shows how to use OCalendarBase.colConvertJdToSOM() //OCalendarBase.colConvertJdToSOM(index_table, 2, 3); index_table.viewTable(); index_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how OCalendarBase.colConvertJdToSOM. This function converts a column of julian dates to start of month dates. String what; String from; String where; Table index_table; what = "index_version_id, jd_end_date"; from = "idx_gpt_def"; where = "index_version_id = 1021676"; index_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(index_table, what, from, where); index_table.addCol("start of month date", COL_TYPE_ENUM.COL_INT); index_table.viewTable(); OCalendarBase.colConvertJdToSOM(index_table, 2, 3); //The line below shows how to use OCalendarBase.colConvertJdToSOM() //OCalendarBase.colConvertJdToSOM(index_table, "jd_end_date", "start of month date"); index_table.viewTable(); index_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how OCalendarBase.colConvertJdToSOY. This function converts a column of julian dates to start of year dates. String what; String from; String where; Table index_table; what = "index_version_id, jd_end_date"; from = "idx_gpt_def"; where = "index_version_id = 1021676"; index_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(index_table, what, from, where); index_table.addCol("start of year date", COL_TYPE_ENUM.COL_INT); index_table.viewTable(); OCalendarBase.colConvertJdToSOY(index_table, "jd_end_date", "start of year date"); //The line below shows how to use OCalendarBase.colConvertJdToSOY() //OCalendarBase.colConvertJdToSOY(index_table, 2, 3); index_table.viewTable(); index_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how OCalendarBase.colConvertJdToSOY. This function converts a column of julian dates to start of year dates. String what; String from; String where; Table index_table; what = "index_version_id, jd_end_date"; from = "idx_gpt_def"; where = "index_version_id = 1021676"; index_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(index_table, what, from, where); index_table.addCol("start of year date", COL_TYPE_ENUM.COL_INT); index_table.viewTable(); OCalendarBase.colConvertJdToSOY(index_table, 2, 3); //The line below shows how to use OCalendarBase.colConvertJdToSOY() //OCalendarBase.colConvertJdToSOY(index_table, "jd_end_date", "start of year date"); index_table.viewTable(); index_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how OCalendarBase.colConvertJdToEOM. This function converts a column of julian dates to end of month dates. String what, from, where; Table index_table; what = "index_version_id, jd_end_date"; from = "idx_gpt_def"; where = "index_version_id = 1021676"; index_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(index_table, what, from, where); index_table.addCol("end of month date", COL_TYPE_ENUM.COL_INT); index_table.viewTable(); OCalendarBase.colConvertJdToEOM(index_table, "jd_end_date", "end of month date"); //The line below shows how to use OCalendarBase.colConvertJdToEOM() //OCalendarBase.colConvertJdToEOM(index_table, 2, 3); index_table.viewTable(); index_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //See Report Viewer For TXT Files Table tblDates; tblDates = Table.tableNew(); tblDates.addCols("S(orig_date) I(orig) S(eom_date) I(eom) S(eoy_date) I(eoy)"); tblDates.addRowsWithValues(", 39928"); tblDates.addRowsWithValues(", 33818"); tblDates.addRowsWithValues(", 37928"); tblDates.addRowsWithValues(", 29988"); tblDates.copyColFormatDate("orig", "orig_date", DATE_FORMAT.DATE_FORMAT_MDY_SLASH, DATE_LOCALE.DATE_LOCALE_US); OCalendarBase.colConvertJdToEOM(tblDates, "orig", "eom"); tblDates.copyColFormatDate("eom", "eom_date", DATE_FORMAT.DATE_FORMAT_MDY_SLASH, DATE_LOCALE.DATE_LOCALE_US); OCalendarBase.colConvertJdToEOY(tblDates, 2, 6); tblDates.copyColFormatDate("eoy", "eoy_date", DATE_FORMAT.DATE_FORMAT_MDY_SLASH, DATE_LOCALE.DATE_LOCALE_US); tblDates.viewTable(); tblDates.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how OCalendarBase.colConvertJdToEOY. This function converts a column of julian dates to end of year dates. String what; String from; String where; Table index_table; what = "index_version_id, jd_end_date"; from = "idx_gpt_def"; where = "index_version_id = 1021676"; index_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(index_table, what, from, where); index_table.addCol("end of year date", COL_TYPE_ENUM.COL_INT); index_table.viewTable(); OCalendarBase.colConvertJdToEOY(index_table, "jd_end_date", "end of year date"); //The line below shows how to use OCalendarBase.colConvertJdToEOY() //OCalendarBase.colConvertJdToEOY(index_table, 2, 3); index_table.viewTable(); index_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int intDate = OCalendarBase.today(); String strDateYYYYMMDD; String strDateYYMMDD; String strDateDDMMMYY; String strDateIIIy; String strDBDate; strDateYYYYMMDD = OCalendarBase.formatDateInt(intDate); // 20010218 OConsole.oprint("\n YYYYMMDD: " + strDateYYYYMMDD); strDateYYMMDD = Str.substr(strDateYYYYMMDD, 2, 6); // 010218 OConsole.oprint("\n YYMMDD: " + strDateYYMMDD); strDateDDMMMYY = OCalendarBase.formatDateInt(intDate); // 18Feb01 OConsole.oprint("\n DDMMMYY: " + strDateDDMMMYY); strDateIIIy = OCalendarBase.formatDateInt(intDate); // 103 y (Integer y) OConsole.oprint("\n IIIy: " + strDateIIIy); strDBDate = OCalendarBase.formatJdForDbAccess(intDate); // 01-jan-2002 00:00:00 OConsole.oprint("\n Dbase Access: " + strDBDate); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int intDate = OCalendarBase.today(); String strDateYYYYMMDD; String strDateYYMMDD; String strDateDDMMMYY; String strDateIIIy; String strDBDate; strDateYYYYMMDD = OCalendarBase.formatDateInt(intDate, DATE_FORMAT.DATE_FORMAT_ISO8601); // 20010218 OConsole.oprint("\n YYYYMMDD: " + strDateYYYYMMDD); strDateYYMMDD = Str.substr(strDateYYYYMMDD, 2, 6); // 010218 OConsole.oprint("\n YYMMDD: " + strDateYYMMDD); strDateDDMMMYY = OCalendarBase.formatDateInt(intDate, DATE_FORMAT.DATE_FORMAT_MINIMAL); // 18Feb01 OConsole.oprint("\n DDMMMYY: " + strDateDDMMMYY); strDateIIIy = OCalendarBase.formatDateInt(intDate, DATE_FORMAT.DATE_FORMAT_DIFF); // 103 y (Integer y) OConsole.oprint("\n IIIy: " + strDateIIIy); strDBDate = OCalendarBase.formatJdForDbAccess(intDate); // 01-jan-2002 00:00:00 OConsole.oprint("\n Dbase Access: " + strDBDate); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int intDate = OCalendarBase.today(); String strDateYYYYMMDD; String strDateYYMMDD; String strDateDDMMMYY; String strDateIIIy; String strDBDate; strDateYYYYMMDD = OCalendarBase.formatDateInt(intDate, DATE_FORMAT.DATE_FORMAT_ISO8601, DATE_LOCALE.DATE_LOCALE_US); // 20010218 OConsole.oprint("\n YYYYMMDD: " + strDateYYYYMMDD); strDateYYMMDD = Str.substr(strDateYYYYMMDD, 2, 6); // 010218 OConsole.oprint("\n YYMMDD: " + strDateYYMMDD); strDateDDMMMYY = OCalendarBase.formatDateInt(intDate, DATE_FORMAT.DATE_FORMAT_MINIMAL, DATE_LOCALE.DATE_LOCALE_US); // 18Feb01 OConsole.oprint("\n DDMMMYY: " + strDateDDMMMYY); strDateIIIy = OCalendarBase.formatDateInt(intDate, DATE_FORMAT.DATE_FORMAT_DIFF, DATE_LOCALE.DATE_LOCALE_US); // 103 y (Integer y) OConsole.oprint("\n IIIy: " + strDateIIIy); strDBDate = OCalendarBase.formatJdForDbAccess(intDate); // 01-jan-2002 00:00:00 OConsole.oprint("\n Dbase Access: " + strDBDate); } } ***************************************************************************************** example 2 ****************************************************************************************** / intDate = OCalendarBase.today(); strDateYYYYMMDD = OCalendarBase.formatDateInt(intDate, DATE_FORMAT.DATE_FORMAT_ISO8601, DATE_LOCALE.DATE_LOCALE_US); // 20010218 OConsole.oprint("\n YYYYMMDD: " + strDateYYYYMMDD); strDateYYMMDD = Str.substr(strDateYYYYMMDD, 2, 6); // 010218 OConsole.oprint("\n YYMMDD: " + strDateYYMMDD); strDateDDMMMYY = OCalendarBase.formatDateInt(intDate, DATE_FORMAT.DATE_FORMAT_MINIMAL, DATE_LOCALE.DATE_LOCALE_US); // 18Feb01 OConsole.oprint("\n DDMMMYY: " + strDateDDMMMYY); strDateIIIy = OCalendarBase.formatDateInt(intDate, DATE_FORMAT.DATE_FORMAT_DIFF, DATE_LOCALE.DATE_LOCALE_US); // 103 y (Integer y) OConsole.oprint("\n IIIy: " + strDateIIIy); strDBDate = OCalendarBase.formatJdForDbAccess(intDate); // 01-jan-2002 00:00:00 OConsole.oprint("\n Dbase Access: " + strDBDate);
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date; int jDate; jDate = 35899; OConsole.oprint("\n\nJulian Date: " + jDate); date = OCalendarBase.formatJd(jDate); OConsole.oprint("\nDefault Format: " + date); date = OCalendarBase.formatJd(jDate); OConsole.oprint("\nMinimal US Format: " + date); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date; int jDate; jDate = 35899; OConsole.oprint("\n\nJulian Date: " + jDate); date = OCalendarBase.formatJd(jDate); OConsole.oprint("\nDefault Format: " + date); date = OCalendarBase.formatJd(jDate, DATE_FORMAT.DATE_FORMAT_MINIMAL); OConsole.oprint("\nMinimal US Format: " + date); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date; int jDate; jDate = 35899; OConsole.oprint("\n\nJulian Date: " + jDate); date = OCalendarBase.formatJd(jDate); OConsole.oprint("\nDefault Format: " + date); date = OCalendarBase.formatJd(jDate, DATE_FORMAT.DATE_FORMAT_MINIMAL, DATE_LOCALE.DATE_LOCALE_US); OConsole.oprint("\nMinimal US Format: " + date); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int jd_run_date; String run_date; Table output_by_party; // Initialize table values output_by_party = Table.tableNew(); output_by_party.addCol("run_date", COL_TYPE_ENUM.COL_STRING); for (int row = 1; row <= output_by_party.getNumRows(); row++){ run_date = output_by_party.getString("run_date", row); if (Str.equal(run_date, "N/A") == 0){ jd_run_date = OCalendarBase.strToDate(run_date); output_by_party.setString("run_date", row, OCalendarBase.formatDateInt(jd_run_date, DATE_FORMAT.DATE_FORMAT_MDSY_SLASH, DATE_LOCALE.DATE_LOCALE_US)); } } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int julian_date; julian_date = OCalendarBase.mdyToDate(11, 17, 2004); OConsole.oprint (julian_date); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Date retrieved is the Current Date in Market Manager int today; today = OCalendarBase.today(); OConsole.oprint("\nToday's Julian Date: " + today); OConsole.oprint("\nToday's Formatted Date: " + OCalendarBase.formatJd(today)); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This example returns "MAR" (the 3-letter abbreviation for the // month containing the Julian date 37324. int julian_date = 37324; String str_month = OCalendarBase.getMonthStr(julian_date); OConsole.oprint (str_month); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today; int month; String today_string; today = OCalendarBase.today() ; today_string = OCalendarBase.formatDateInt(today, DATE_FORMAT.DATE_FORMAT_DMLY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US); month = OCalendarBase.getMonth(today); OConsole.oprint("today: " + today_string + " month: " + month); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String date; int day, jDate; jDate = 35899; OConsole.oprint("\n\nJulian Date: " + jDate); date = OCalendarBase.formatJd(jDate); OConsole.oprint("\nDefault Format: " + date); day = OCalendarBase.getDay(jDate); OConsole.oprint("\nDay of the Month: " + day); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; int end, start; // requires two dates to be passed to the main script argt.addCol("start_date", COL_TYPE_ENUM.COL_INT); argt.addCol("end_date", COL_TYPE_ENUM.COL_INT); argt.addRow(); // year to date trial balance end = OCalendarBase.today(); start = OCalendarBase.getSOY(end); argt.setInt("start_date", 1, start); argt.setInt("end_date", 1, end); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This example shows the code needed to find the Julian value for the //end of a given year. Here, the Julian date for Mar 3, 2002 is entered, //and the Julian date for Dec 31, 2002 (37619) would be returned. int src_julian_date = 37324; int eoy = OCalendarBase.getEOY(src_julian_date); OConsole.oprint (eoy); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today = OCalendarBase.today(); int som = OCalendarBase.getSOM(today); String date_string_som = OCalendarBase.formatDateInt(som, DATE_FORMAT.DATE_FORMAT_MDY_SLASH, DATE_LOCALE.DATE_LOCALE_US); OConsole.oprint("date_string_som: " + date_string_som); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today = OCalendarBase.today(); int eom = OCalendarBase.getEOM(today); String date_string_eom = OCalendarBase.formatDateInt(eom, DATE_FORMAT.DATE_FORMAT_MDY_SLASH, DATE_LOCALE.DATE_LOCALE_US); OConsole.oprint("date_string_eom: " + date_string_eom); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today = OCalendarBase.today(); int soq = OCalendarBase.getStartOfQuarter(today); String date_string_soq = OCalendarBase.formatDateInt(soq, DATE_FORMAT.DATE_FORMAT_MDY_SLASH, DATE_LOCALE.DATE_LOCALE_US); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today = OCalendarBase.today(); int eoq = OCalendarBase.getEndOfQuarter(today); String date_string_eoq = OCalendarBase.formatDateInt(eoq, DATE_FORMAT.DATE_FORMAT_MDY_SLASH, DATE_LOCALE.DATE_LOCALE_US); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int the_year; int year; Table yearly = Table.tableNew(); yearly.addCol("ref_date", COL_TYPE_ENUM.COL_INT); // Set dates on the column 'ref_date' for (int i = 1; i <= yearly.getNumRows(); i++){ the_year = yearly.getInt("ref_date", i); year = OCalendarBase.getYear(the_year); yearly.setInt("ref_date", i, year); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, tomorrow; String today; today = OCalendarBase.today(); // get Today's Date today = OCalendarBase.formatDateInt(today, DATE_FORMAT.DATE_FORMAT_DMY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US); tomorrow = OCalendarBase.getNgbd(today); // get the next good business day } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today; int yesterday; String today_string; String yesterday_string; today = OCalendarBase.today() ; today_string = OCalendarBase.formatDateInt(today, DATE_FORMAT.DATE_FORMAT_DMLY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US); yesterday = OCalendarBase.getLgbd(today); yesterday_string = OCalendarBase.formatDateInt(yesterday, DATE_FORMAT.DATE_FORMAT_DMLY_NOSLASH, DATE_LOCALE.DATE_LOCALE_US); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This example returns the next good business date after Julian date // 37324, or Mar 11, 2002. The actual result is 37325, or Mar 12, 2002. In this example's implementation, "52" is the currency ID for // the pound sterling. int next_good = OCalendarBase.getNgbdForCurrency(37324, 52); OConsole.oprint (next_good); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This example returns the last good business date prior to Julian date // 37324, or Mar 11, 2002. The actual result is 37321, or Mar 8, 2002. In this example's implementation, "52" is the currency ID for // the pound sterling. int last_good = OCalendarBase.getLgbdForCurrency(37324, 52); OConsole.oprint (last_good); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This example takes the date String 200203 (equivalent to Mar 1, 2002) //and converts it to its corresponding Julian date value (37314). String yyyymm_str = "200203"; int julian_result = OCalendarBase.convertYYYYMMToJd(yyyymm_str); OConsole.oprint (julian_result); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This example takes the date String 20020311 (Mar 11, 2002) //and converts it to its corresponding Julian date value (37324). String yyyymmdd_str = "20020311"; int julian_result = OCalendarBase.convertYYYYMMDDToJd(yyyymmdd_str); OConsole.oprint (julian_result); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today; int use_system_date_and_not_real_date = 1; // if the flag use_system_date_and_not_real_date is set // to true, use the system date, otherwise to show the // real (wall clock) date. if (use_system_date_and_not_real_date == 1){ today = OCalendarBase.today(); } else { today = OCalendarBase.getServerDate(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Database Table holiday is a useful reference int hol_id, jDate; String inputDate; hol_id = 20006; inputDate = "10/25/2006"; jDate = OCalendarBase.parseStringWithHolId(inputDate, hol_id); if (jDate != OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()){ OConsole.oprint("\nInput Date: " + inputDate); OConsole.oprint("\nJulian Date: " + jDate); OConsole.oprint("\nVerify Date: " + OCalendarBase.formatJd(jDate) + "\n"); } else { OConsole.oprint("\nError Parsing Date With Holiday ID\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Database Table holiday is a useful reference int hol_id, jDate; String inputDate; hol_id = 20006; inputDate = "10/25/2006"; jDate = OCalendarBase.parseStringWithHolId(inputDate, hol_id, 0); if (jDate != OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()){ OConsole.oprint("\nInput Date: " + inputDate); OConsole.oprint("\nJulian Date: " + jDate); OConsole.oprint("\nVerify Date: " + OCalendarBase.formatJd(jDate) + "\n"); } else { OConsole.oprint("\nError Parsing Date With Holiday ID\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Database Table holiday is a useful reference int hol_id, jDate; String inputDate; hol_id = 20006; inputDate = "10/25/2006"; jDate = OCalendarBase.parseStringWithHolId(inputDate, hol_id, 0, 0); if (jDate != OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()){ OConsole.oprint("\nInput Date: " + inputDate); OConsole.oprint("\nJulian Date: " + jDate); OConsole.oprint("\nVerify Date: " + OCalendarBase.formatJd(jDate) + "\n"); } else { OConsole.oprint("\nError Parsing Date With Holiday ID\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This example returns the day of the week that corresponds // to a given Julian date value (returns a 1 in this case, for Monday). int julian_date = 37324; int day_of_week = OCalendarBase.getDayOfWeek(julian_date); OConsole.oprint (day_of_week); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today; int retval; int period_end_date; int period_end_date_gbd; Table curve_list = Util.NULL_TABLE; today = OCalendarBase.today(); period_end_date = OCalendarBase.getEOM(today); Util.setCurrentDate(period_end_date); if (OCalendarBase.isGbd(period_end_date) != 0){ retval = Sim.loadCloseIndexList(curve_list, 1, period_end_date); } else { // There is no closing dataset for holiday or weekend so get last gbd. dataset period_end_date_gbd = OCalendarBase.getLgbd(period_end_date); retval = Sim.loadCloseIndexList(curve_list, 1, period_end_date_gbd); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today; int retval; int period_end_date; int period_end_date_gbd; int currency = 0; Table curve_list = Util.NULL_TABLE; today = OCalendarBase.today(); period_end_date = OCalendarBase.getEOM(today); Util.setCurrentDate(period_end_date); if (OCalendarBase.isGbd(period_end_date, currency) != 0){ retval = Sim.loadCloseIndexList(curve_list, 1, period_end_date); } else { // There is no closing dataset for holiday or weekend so get last gbd. dataset period_end_date_gbd = OCalendarBase.getLgbd(period_end_date); retval = Sim.loadCloseIndexList(curve_list, 1, period_end_date_gbd); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This example uses the Julian dates for Dec 25, 2002 and Dec 26, 2002 // for date1 and date2, respectively. Date1 IS a holiday, as defined // in holiday ID 21, while date2 is not a holiday. As such, this example // will return "22" for date1, and "0" for date2. int date1 = OCalendarBase.isHoliday(37613, 21); int date2 = OCalendarBase.isHoliday(37614, 21); OConsole.oprint ("\n" + date1); OConsole.oprint ("\n" + date2); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int time_zone = 20001; // EDT int date = OCalendarBase.today (); if (OCalendarBase.dateIsDaylightSavings (date, time_zone) != 0){ // remember to switch our clocks today } else { // we do not need to shift our clocks today } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This parameter script asks an end user for a date, the number of months to jump ahead (or back), //converts the date to a Julian date, and adds the specified number of months. String start_date, months_to_jump_str; int julian_Date, months_to_jump_int, jump_result; start_date = Ask.getString("Enter a date","01-Dec-1980"); julian_Date = OCalendarBase.parseString(start_date); OConsole.oprint ("\n You entered:" + start_date +"\n"); OConsole.oprint ("Julian date: " + julian_Date +"\n"); months_to_jump_str = Ask.getString("Enter the number of months to jump", "1"); months_to_jump_int = Str.strToInt (months_to_jump_str); jump_result = OCalendarBase.jumpMonths (julian_Date, months_to_jump_int); OConsole.oprint ("The new Julian date is: " + jump_result); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today; String today_date; today = OCalendarBase.today(); today_date = OCalendarBase.formatJdForDbAccess(today); OConsole.oprint("\n" + today_date +"\n"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int julian_date; julian_date = OCalendarBase.mdyToDate(1, 1, 2001); OConsole.oprint (julian_date); OCalendarBase.print (julian_date); } }
```

```java
package com.customer.testudsr import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory(SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_SIM_RESULT) @PluginType(SCRIPT_TYPE_ENUM.MAIN_SCRIPT) public class TestUDSR implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; USER_RESULT_OPERATIONS operation; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); operation = USER_RESULT_OPERATIONS.fromInt(argt.getInt( "operation", 1)); switch (operation) { case USER_RES_OP_CALCULATE: computeResult(argt, returnt); break; case USER_RES_OP_FORMAT: formatResult(returnt); break; case USER_RES_OP_AGGREGATE: aggregateResults(argt); break; default: break; } return; } public void computeResult(Table argt, Table returnt) throws OException { int sessionDate, currentDate; sessionDate = OCalendar.getCurrentSessionDate(); currentDate = OCalendar.today(); OConsole.oprint("Current Date: " + OCalendar.formatDateInt(currentDate) + " Session Date: " + OCalendar.formatDateInt(sessionDate) + "\n"); return; } public void formatResult(Table returnt) throws OException { return; } // Append the current calculated set to the full set. public void aggregateResults(Table argt) throws OException { Table fullResults, currResult; fullResults = argt.getTable("master_results", 1); currResult = argt.getTable("current_results", 1); if(fullResults != null && currResult != null) { currResult.copyRowAddAll(fullResults); } return; } }
```

```java
package com.customer.holidaycaltests; import com.olf.openjvs.*; public class HolidayCalTestsScript implements IScript { public void execute(IContainerContext context) throws OException { String holSchedName = "PLATTS-ASIAN"; int dateToAdd = 38716; Table calTable = OCalendar.retrieveHolidaySchedule(holSchedName); Table details = calTable.getTable("holiday_detail", 1); ODateTime dt = ODateTime.dtNew(); dt.setDate(dateToAdd); dt.setTime(0); int row = details.unsortedFindDateTime("holi_date", dt); if (row > 0) { OCalendar.removeHolidayFromHolidaySchedule(holSchedName, dateToAdd); calTable = OCalendar.retrieveHolidaySchedule(holSchedName); details = calTable.getTable("holiday_detail", 1); row = details.unsortedFindDateTime("holi_date", dt); if(row > 0) { throw new RuntimeException("date didn't get removed correctly"); } } else { OCalendar.addHolidayToHolidaySchedule(holSchedName, dateToAdd, "test", 1); calTable = OCalendar.retrieveHolidaySchedule(holSchedName); details = calTable.getTable("holiday_detail", 1); row = details.unsortedFindDateTime("holi_date", dt); if(row <= 0) { throw new RuntimeException("date didn't get added correctly"); } } } }
```

```java
package com.customer.holidaycaltests; import com.olf.openjvs.*; public class HolidayCalTestsScript implements IScript { public void execute(IContainerContext context) throws OException { int holSchedId = 20003; int dateToAdd = 38716; Table calTable = OCalendar.retrieveHolidaySchedule(holSchedId); Table details = calTable.getTable("holiday_detail", 1); ODateTime dt = ODateTime.dtNew(); dt.setDate(dateToAdd); dt.setTime(0); int row = details.unsortedFindDateTime("holi_date", dt); if (row > 0) { OCalendar.removeHolidayFromHolidaySchedule(holSchedId, dateToAdd); calTable = OCalendar.retrieveHolidaySchedule(holSchedId); details = calTable.getTable("holiday_detail", 1); row = details.unsortedFindDateTime("holi_date", dt); if(row > 0) { throw new RuntimeException("date didn't get removed correctly"); } } else { OCalendar.addHolidayToHolidaySchedule(holSchedId, dateToAdd, "test", 1); calTable = OCalendar.retrieveHolidaySchedule(holSchedId); details = calTable.getTable("holiday_detail", 1); row = details.unsortedFindDateTime("holi_date", dt); if(row <= 0) { throw new RuntimeException("date didn't get added correctly"); } } } }
```

```java
package com.customer.holidaycaltests; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.OCalendarBase; public class HolidayCalTestsScript implements IScript { public void execute(IContainerContext context) throws OException { int dateToAdd = 38716; ODateTime dt = ODateTime.dtNew(); dt.setDate(dateToAdd); dt.setTime(0); Table newHol = OCalendar.createEmptyHolidayScheduleTable(); newHol.setString("sche_name", 1, "testHolSched"); newHol.setString("sche_desc", 1, "testHolSchedDescription"); Table weekends = newHol.getTable("weekends", 1); weekends.setInt("weekend", 1, 1); // Sunday is a weekend weekends.setInt("weekend", 7, 1); // Saturday is a weekend OCalendar.saveNewHolidaySchedule(newHol); int newHolId = newHol.getInt("sche_id", 1); OCalendar.addHolidayToHolidaySchedule(newHolId, 38716, "test", 1); } }
```

```java
package com.customer.holidaycaltests; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.OCalendarBase; public class HolidayCalTestsScript implements IScript { public void execute(IContainerContext context) throws OException { int dateToAdd = 38716; ODateTime dt = ODateTime.dtNew(); dt.setDate(dateToAdd); dt.setTime(0); Table newHol = OCalendar.createEmptyHolidayScheduleTable(); newHol.setString("sche_name", 1, "testHolSched"); newHol.setString("sche_desc", 1, "testHolSchedDescription"); Table weekends = newHol.getTable("weekends", 1); weekends.setInt("weekend", 1, 1); // Sunday is a weekend weekends.setInt("weekend", 7, 1); // Saturday is a weekend OCalendar.saveNewHolidaySchedule(newHol); int newHolId = newHol.getInt("sche_id", 1); OCalendar.addHolidayToHolidaySchedule(newHolId, 38716, "test", 1); OCalendar.deleteHolidaySchedule(newHolId); } }
```

```java
package com.customer.holidaycaltests; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.OCalendarBase; public class HolidayCalTestsScript implements IScript { public void execute(IContainerContext context) throws OException { int dateToAdd = 38716; ODateTime dt = ODateTime.dtNew(); dt.setDate(dateToAdd); dt.setTime(0); Table newHol = OCalendar.createEmptyHolidayScheduleTable(); newHol.setString("sche_name", 1, "testHolSched"); newHol.setString("sche_desc", 1, "testHolSchedDescription"); Table weekends = newHol.getTable("weekends", 1); weekends.setInt("weekend", 1, 1); // Sunday is a weekend weekends.setInt("weekend", 7, 1); // Saturday is a weekend OCalendar.saveNewHolidaySchedule(newHol); int newHolId = newHol.getInt("sche_id", 1); OCalendar.addHolidayToHolidaySchedule(newHolId, 38716, "test", 1); OCalendar.deleteHolidaySchedule("testHolSched"); } }
```

## Provenance

Embedded pages: `OCalendarBase.html`, `OCalendarBase_1.html`
