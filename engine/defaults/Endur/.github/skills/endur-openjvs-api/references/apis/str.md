# Str

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Str extends java.lang.Object`

This class provides functions for dealing with C native strings. It also provides some formatting functionality. It is recommended not to use this class unless the functionality it provides is not available in Java. Java strings should be used instead

## Constructors

### `Str`

```java
public Str()
```

No description documented.

## Methods

### `strNew`

```java
public static java.lang.String strNew() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** SCRIPT_STR_New

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String integer_String, last_three_chars, my_new_str, my_second_str; int integer_value, offset, end_offset; double float_value; integer_String = "12345"; last_three_chars = Str.substr(integer_String, Str.len(integer_String) - 3, 3); //="345" integer_value = Str.strToInt(integer_String); //= 12345 my_new_str = Str.strNew(); my_new_str = last_three_chars + ".05"; //= "345.05" float_value = Str.strToDouble(my_new_str); //= 345.05 my_second_str = Str.copy(my_new_str); //= "345.05" offset = Str.findSubString(my_new_str, "345"); if (offset >= 0){ if (Str.equal(my_new_str, my_second_str) == 1){ OConsole.oprint("This really should OConsole.oprint\n"); } end_offset = Str.findLastSubString(my_new_str, "345"); if (end_offset != offset){ OConsole.oprint("This should never happen\n"); } else { OConsole.oprint("This also really should OConsole.oprint\n"); } } else { OConsole.oprint("\nString Not Found"); } Util.exitSucceed(); } }

### `strNew`

```java
public static java.lang.String strNew(int len) throws OException
```

This function allocates a blank string. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- len - the length of the string (optional, default value = 32).

**Throws**
- OException

**AvsFunction:** SCRIPT_STR_New

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String integer_String, last_three_chars, my_new_str, my_second_str; int integer_value, offset, end_offset; double float_value; integer_String = "12345"; last_three_chars = Str.substr(integer_String, Str.len(integer_String) - 3, 3); //="345" integer_value = Str.strToInt(integer_String); //= 12345 my_new_str = Str.strNew(32); my_new_str = last_three_chars + ".05"; //= "345.05" float_value = Str.strToDouble(my_new_str); //= 345.05 my_second_str = Str.copy(my_new_str); //= "345.05" offset = Str.findSubString(my_new_str, "345"); if (offset >= 0){ if (Str.equal(my_new_str, my_second_str) == 1){ OConsole.oprint("This really should OConsole.oprint\n"); } end_offset = Str.findLastSubString(my_new_str, "345"); if (end_offset != offset){ OConsole.oprint("This should never happen\n"); } else { OConsole.oprint("This also really should OConsole.oprint\n"); } } else { OConsole.oprint("\nString Not Found"); } Util.exitSucceed(); } }

### `intToStr`

```java
public static java.lang.String intToStr(int i) throws OException
```

Converts an integer into a string. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- i - the integer to convert.

**Throws**
- OException

**AvsFunction:** SCRIPT_STR_IntToStr

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int date; String message; date = OCalendar.today(); message = "Todays Julian Date is " + Str.intToStr(date); OConsole.oprint("\n" + message); } }

### `doubleToStr`

```java
public static java.lang.String doubleToStr(double d) throws OException
```

Converts a floating point number to a string MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- d - the double value

**Throws**
- OException

**AvsFunction:** SCRIPT_STR_DoubleToStr

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double quantity; String message; quantity = 12120.0195; //Without precision message = "Trader1 has nominated " + Str.doubleToStr(quantity) + " MMBTU"; OConsole.oprint("\n" + message); //With Precision message = "Trader1 has nominated " + Str.doubleToStr(quantity, 2) + " MMBTU"; OConsole.oprint("\n" + message); } }

### `isInt`

```java
public static int isInt(java.lang.String str) throws OException
```

Checks to see if a string can be converted to an integer using strToInt . This function will return true if the call to strToInt will not fail. strToInt will convert any string that is passed to it that has leading numeric characters, leading white space and possibly a sign. Examples: "1AB" can be converted to an int, it will return 1. " 1" can be converted, it will return a 1. "AB1" cannot be converted. "1.75" can be converted it will be converted to a 1. "-1.996" can be converted, it will return a -1. "+1" can be converted, it will return a 1. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- str - the string

**Throws**
- OException

**AvsFunction:** SCRIPT_STR_IsInt

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { private static final double DOUBLE_ERROR = 0; public void execute(IContainerContext context) throws OException { String integer_string, last_three_chars, my_new_str, my_second_str; int offset, end_offset, integer_value; double float_value; integer_string = "12345"; if (Str.isInt(integer_string) != 0){ integer_value = Str.strToInt(integer_string); } else { integer_value = -1; } last_three_chars = Str.substr(integer_string, Str.len(integer_string) - 3, 3); my_new_str = Str.strNew(); my_new_str = last_three_chars + ".05"; if (Str.isDouble(my_new_str) != 0){ float_value = Str.strToDouble(my_new_str); } else { float_value = DOUBLE_ERROR; } my_second_str = Str.copy(my_new_str); offset = Str.findSubString(my_new_str, "345"); if (offset >= 0){ if (Str.equal(my_new_str, my_second_str) == 0){ OConsole.oprint("This really should OConsole.oprint\n"); } end_offset = Str.findLastSubString(my_new_str, "345"); if (end_offset != offset){ OConsole.oprint("This should never happen\n"); } else { OConsole.oprint("This also really should OConsole.oprint\n"); } } Util.exitSucceed(); } }

### `isDouble`

```java
public static int isDouble(java.lang.String str) throws OException
```

Checks to see if a string can be converted to a floating point number using strToDouble . MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- str - the string

**Throws**
- OException

**AvsFunction:** SCRIPT_STR_IsDouble

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { private static final double DOUBLE_ERROR = 0; public void execute(IContainerContext context) throws OException { String integer_string, last_three_chars, my_new_str, my_second_str; int offset, end_offset, integer_value; double float_value; integer_string = "12345"; if (Str.isInt(integer_string) != 0){ integer_value = Str.strToInt(integer_string); } else { integer_value = -1; } last_three_chars = Str.substr(integer_string, Str.len(integer_string) - 3, 3); my_new_str = Str.strNew(); my_new_str = last_three_chars + ".05"; if (Str.isDouble(my_new_str) != 0){ float_value = Str.strToDouble(my_new_str); } else { float_value = DOUBLE_ERROR; } my_second_str = Str.copy(my_new_str); offset = Str.findSubString(my_new_str, "345"); if (offset >= 0){ if (Str.equal(my_new_str, my_second_str) == 0){ OConsole.oprint("This really should OConsole.oprint\n"); } end_offset = Str.findLastSubString(my_new_str, "345"); if (end_offset != offset){ OConsole.oprint("This should never happen\n"); } else { OConsole.oprint("This also really should OConsole.oprint\n"); } } Util.exitSucceed(); } }

### `strToInt`

```java
public static int strToInt(java.lang.String str) throws OException
```

Converts a string to an integer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- str - the string

**Throws**
- OException

**AvsFunction:** SCRIPT_STR_StrToInt

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String integer_String, last_three_chars, my_new_str, my_second_str; int integer_value, offset, end_offset; double float_value; integer_String = "12345"; last_three_chars = Str.substr(integer_String, Str.len(integer_String) - 3, 3); //="345" integer_value = Str.strToInt(integer_String); //= 12345 my_new_str = Str.strNew(); my_new_str = last_three_chars + ".05"; //= "345.05" float_value = Str.strToDouble(my_new_str); //= 345.05 my_second_str = Str.copy(my_new_str); //= "345.05" offset = Str.findSubString(my_new_str, "345"); if (offset >= 0){ if (Str.equal(my_new_str, my_second_str) == 1){ OConsole.oprint("This really should OConsole.oprint\n"); } end_offset = Str.findLastSubString(my_new_str, "345"); if (end_offset != offset){ OConsole.oprint("This should never happen\n"); } else { OConsole.oprint("This also really should OConsole.oprint\n"); } } else { OConsole.oprint("\nString Not Found"); } Util.exitSucceed(); } }

### `strToDouble`

```java
public static double strToDouble(java.lang.String str) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- str -

**Throws**
- OException

**AvsFunction:** SCRIPT_STR_StrToDouble

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String integer_String, last_three_chars, my_new_str, my_second_str; int integer_value, offset, end_offset; double float_value; integer_String = "12345"; last_three_chars = Str.substr(integer_String, Str.len(integer_String) - 3, 3); //="345" integer_value = Str.strToInt(integer_String); //= 12345 my_new_str = Str.strNew(); my_new_str = last_three_chars + ".05"; //= "345.05" float_value = Str.strToDouble(my_new_str); //= 345.05 my_second_str = Str.copy(my_new_str); //= "345.05" offset = Str.findSubString(my_new_str, "345"); if (offset >= 0){ if (Str.equal(my_new_str, my_second_str) == 1){ OConsole.oprint("This really should OConsole.oprint\n"); } end_offset = Str.findLastSubString(my_new_str, "345"); if (end_offset != offset){ OConsole.oprint("This should never happen\n"); } else { OConsole.oprint("This also really should OConsole.oprint\n"); } } else { OConsole.oprint("\nString Not Found"); } Util.exitSucceed(); } }

### `strToDouble`

```java
public static double strToDouble(java.lang.String str, int handle_non_digit_chars) throws OException
```

Converts a string to a double value. Warning: Number Locale setting in the Market Manager could affect the results of the double returned. Valid Formats 10.0 12.123 1,200.00 Invalid Formats "ten" "dog" "ten-four" "ten-4" "10,w" The value of the Thousand Separator is dependent on the Number Locale setting in the system. In the US the value is "," In Europe the value is "." for , "1K" will be converted to 1000 "1M" will be converted to 1000000 "2E2" will be converted 2*10Exp2 = 200 MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- str - The string to convert to double
- handle_non_digit_chars - (in V6.0R2 and up) An optional parameter that tells the function whither it should handle non digit characters like the thousand seperator if any in the string to convert. The default value for this parameter is 0. possible values should be TRUE or FALSE. The caracteres that can be handled are: -thousand seperator, K, M, B and E

**Throws**
- OException

**AvsFunction:** SCRIPT_STR_StrToDouble

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String integer_String, last_three_chars, my_new_str, my_second_str; int integer_value, offset, end_offset; double float_value; integer_String = "12345"; last_three_chars = Str.substr(integer_String, Str.len(integer_String) - 3, 3); //="345" integer_value = Str.strToInt(integer_String); //= 12345 my_new_str = Str.strNew(); my_new_str = last_three_chars + ".05"; //= "345.05" float_value = Str.strToDouble(my_new_str, 0); //= 345.05 my_second_str = Str.copy(my_new_str); //= "345.05" offset = Str.findSubString(my_new_str, "345"); if (offset >= 0){ if (Str.equal(my_new_str, my_second_str) == 1){ OConsole.oprint("This really should OConsole.oprint\n"); } end_offset = Str.findLastSubString(my_new_str, "345"); if (end_offset != offset){ OConsole.oprint("This should never happen\n"); } else { OConsole.oprint("This also really should OConsole.oprint\n"); } } else { OConsole.oprint("\nString Not Found"); } Util.exitSucceed(); } }

### `doubleToStr`

```java
public static java.lang.String doubleToStr(double d, int prec) throws OException
```

Converts a floating point number to a string MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- d - the double value
- prec -

**Throws**
- OException

**AvsFunction:** SCRIPT_STR_DoubleToStrWithRound

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double quantity; String message; quantity = 12120.0195; //Without precision message = "Trader1 has nominated " + Str.doubleToStr(quantity) + " MMBTU"; OConsole.oprint("\n" + message); //With Precision message = "Trader1 has nominated " + Str.doubleToStr(quantity, 2) + " MMBTU"; OConsole.oprint("\n" + message); } }

### `concat`

```java
public static java.lang.String concat(java.lang.String str1, java.lang.String str2) throws OException
```

Append string 2 to string 1 (Concatenation). The concat function appends to the end of string1 the characters in string2 and returns that string to the caller. The first string to concatenate The second string to concatenate MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- str1 -
- str2 -

**Throws**
- OException

**AvsFunction:** SCRIPT_STR_Concat

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String word1, word2, return_String, concat, lower, upper; word1 = "Hello"; word2 = " World"; concat = Str.concat(word1, word2); lower = Str.toLower(concat); upper = Str.toUpper(concat); OConsole.oprint("\n" + lower); OConsole.oprint("\n" + upper); //Compare Strings if (Str.equal(lower, upper) == 1){ return_String = "equal"; } else { return_String = "not equal"; } OConsole.oprint("\nWhen I look at both sentences they are " + return_String); //Compare Strings ignore case if (Str.iEqual(lower, upper) == 1){ return_String = "equal"; } else { return_String = "not equal"; } OConsole.oprint("\nWhen I look at both sentences(ignoring case) they are " + return_String); } }

### `count`

```java
public static int count(java.lang.String source, java.lang.String search) throws OException
```

Counts the number of times the search appears in the source string. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- source - the string in which to look for the search string.
- search - a string of one or more characters to be searched for.

**Throws**
- OException

**AvsFunction:** SCRIPT_STR_Count

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint(Str.count("Primary|Secondary|Tertiary", "ary")); // will OConsole.oprint '3'. } }

### `equal`

```java
public static int equal(java.lang.String str1, java.lang.String str2) throws OException
```

Compares two strings for equality. Case sensitive. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- str1 - the first string
- str2 - the second string

**Throws**
- OException

**AvsFunction:** SCRIPT_STR_Equal

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String word1, word2, return_String, concat, lower, upper; word1 = "Hello"; word2 = " World"; concat = Str.concat(word1, word2); lower = Str.toLower(concat); upper = Str.toUpper(concat); OConsole.oprint("\n" + lower); OConsole.oprint("\n" + upper); //Compare Strings if (Str.equal(lower, upper) == 1){ return_String = "equal"; } else { return_String = "not equal"; } OConsole.oprint("\nWhen I look at both sentences they are " + return_String); //Compare Strings ignore case if (Str.iEqual(lower, upper) == 1){ return_String = "equal"; } else { return_String = "not equal"; } OConsole.oprint("\nWhen I look at both sentences(ignoring case) they are " + return_String); } }

### `field`

```java
public static java.lang.String field(java.lang.String source, java.lang.String delimiter, int position) throws OException
```

Looks for the nth part of a string consisting of the characters between the nth-1 and nth occurrence of a delimiter character. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- source - the string within which to look for delimeter characters.
- delimiter - a string of one or more characters to be searched for.
- position - which delimeter occurrence to use as the string termination.

**Throws**
- OException

**AvsFunction:** SCRIPT_STR_Field

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String alphabet, result; alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"; //Find letters between E and P result = Str.field(alphabet, "EP", 2); OConsole.oprint("\nFound: [" + result + "]\n"); } }

### `iEqual`

```java
public static int iEqual(java.lang.String str1, java.lang.String str2) throws OException
```

Compares two strings for equality, ignoring case Case insensitive. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- str1 - the first string
- str2 - the second string

**Throws**
- OException

**AvsFunction:** SCRIPT_STR_IEqual

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String word1, word2, return_String, concat, lower, upper; word1 = "Hello"; word2 = " World"; concat = Str.concat(word1, word2); lower = Str.toLower(concat); upper = Str.toUpper(concat); OConsole.oprint("\n" + lower); OConsole.oprint("\n" + upper); //Compare Strings if (Str.equal(lower, upper) == 1){ return_String = "equal"; } else { return_String = "not equal"; } OConsole.oprint("\nWhen I look at both sentences they are " + return_String); //Compare Strings ignore case if (Str.iEqual(lower, upper) == 1){ return_String = "equal"; } else { return_String = "not equal"; } OConsole.oprint("\nWhen I look at both sentences(ignoring case) they are " + return_String); } }

### `substr`

```java
public static java.lang.String substr(java.lang.String str, int offset, int len) throws OException
```

Retrieves a specified number of characters from a string. For example, this function can be used with formatDateInt to retrieve the YY, MM, or DD pieces of the date string. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- str - the string
- offset - number of characters into the string
- len - the number of characters to return.

**Throws**
- OException

**AvsFunction:** SCRIPT_STR_Substr

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String integer_String, last_three_chars, my_new_str, my_second_str; int integer_value, offset, end_offset; double float_value; integer_String = "12345"; last_three_chars = Str.substr(integer_String, Str.len(integer_String) - 3, 3); //="345" integer_value = Str.strToInt(integer_String); //= 12345 my_new_str = Str.strNew(); my_new_str = last_three_chars + ".05"; //= "345.05" float_value = Str.strToDouble(my_new_str); //= 345.05 my_second_str = Str.copy(my_new_str); //= "345.05" offset = Str.findSubString(my_new_str, "345"); if (offset >= 0){ if (Str.equal(my_new_str, my_second_str) == 1){ OConsole.oprint("This really should OConsole.oprint\n"); } end_offset = Str.findLastSubString(my_new_str, "345"); if (end_offset != offset){ OConsole.oprint("This should never happen\n"); } else { OConsole.oprint("This also really should OConsole.oprint\n"); } } else { OConsole.oprint("\nString Not Found"); } Util.exitSucceed(); } }

### `stripBlanks`

```java
public static java.lang.String stripBlanks(java.lang.String str) throws OException
```

Removes white space characters from a string Does nothing if there are no spaces in the string. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- str - the string

**Throws**
- OException

**AvsFunction:** SCRIPT_STR_StripBlanks

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String what_str, from_str, where_str, reference, stripped_str; int ins_type; Table ab_tran; Double position; what_str = "tran_num, reference, ins_type, position"; from_str = "ab_tran"; where_str = "tran_status = 3 and trade_flag = 1"; ab_tran = Table.tableNew(); DBaseTable.loadFromDbWithSQL(ab_tran, what_str, from_str, where_str); ab_tran.setColFormatAsNotnlAcct("position", Util.NOTNL_WIDTH, Util.NOTNL_PREC, COL_FORMAT_BASE_ENUM.BASE_NONE.toInt()); ab_tran.setColName(3, "original_position"); for (int x = 1; x <= ab_tran.getNumRows(); x++) { reference = ab_tran.getString("reference", x); stripped_str = Str.stripBlanks(reference); ab_tran.setString("reference", x, stripped_str); ins_type = ab_tran.getInt("ins_type",x); if (ins_type == INS_TYPE_ENUM.interest_rate_swap.toInt()){ position = ab_tran.getDouble("original_position",x); position = Math.abs(position); ab_tran.setDouble("original_position",x, position); } if (ins_type == INS_TYPE_ENUM.quanto_swap.toInt()){ ab_tran.delRow(x); x--; continue; } } ab_tran.printTableDumpToFile("tran_report.txt"); ab_tran.destroy(); Util.exitSucceed(); } }

### `isNull`

```java
public static int isNull(java.lang.String str) throws OException
```

See if a string is null. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- str - a string

**Throws**
- OException

**AvsFunction:** SCRIPT_STR_IsNull

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, append; Table tblInner = Table.tableNew("String Table"); String strValue, filename; OConsole.oprint("\n"); tblInner.addCol("Strings", COL_TYPE_ENUM.COL_STRING); tblInner.addNumRows(3); tblInner.setString(1, 1, "OpenJVS_Example1"); tblInner.setString(1, 2, ""); tblInner.setString(1, 3, "OpenJVS_Example3"); filename = "C:\\OpenJVS_Example.txt"; append = 0; num_rows = tblInner.getNumRows(); for (int i = 0; i <= num_rows; i++){ strValue = tblInner.getString(1, i); if (Str.isNotEmpty(strValue) == 1 && Str.containsSubString(strValue, "OpenJVS") == 1){ OConsole.oprint("\n Writing to file String containing OpenJVS from row: " + i); Str.printToFile(filename, strValue + "\n", append); append = 1; //Append from now on } else if (Str.isEmpty(strValue) == 1){ OConsole.oprint("\n***Found empty String in row: " + i); } } //Clear String holder strValue = ""; //Read in String from file and replace carriage returns with spaces strValue = Str.pureString(Str.readFromFile(filename)); if (Str.isNull(strValue) == 0 && Str.isNotEmpty(strValue) == 1){ OConsole.oprint("\nRetrieved String => [" + strValue + "] from " + filename); } else { OConsole.oprint("\nRecieved no String from " + filename); } tblInner.destroy(); } }

### `isEmpty`

```java
public static int isEmpty(java.lang.String str) throws OException
```

Determine if a string is empty. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- str - a string

**Throws**
- OException

**AvsFunction:** SCRIPT_STR_IsEmpty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { // This example must be run as a post-process operations service script triggered by a nomination booking public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int side, seq, new_seq; String str; Table argt = Util.NULL_TABLE; nom = Nomination.getNom(1); tran = argt.getTran("tran", 1); side = argt.getInt("side", 1); seq = argt.getInt("seq", 1); // update volume calc type in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Volume Calc Type I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // update pay/rec in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Pay/Rec I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // the number of freight must be synchronized with prenom script new_seq = seq; str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party II"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party II", "Freight Rate II", "Volume Calc Type II", "Pay/Rec II"); } str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party III"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party III", "Freight Rate III", "Volume Calc Type III", "Pay/Rec III"); } Util.exitSucceed(); } int add_freight(Nomination nom, Transaction tran, int side, int model_seq, int seq, String party_name, String rate_name, String vct_name, String pay_rec_name) throws OException{ int ret, delivery_id; String str; delivery_id = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()); ret = tran.groupAdd(TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), side, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), model_seq, delivery_id, 0, -1); if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()!=ret) return ret; // Set counter party str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, party_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_COUNTERPARTY.toInt(), side, "", str, seq); // Set Fee(Rate) str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, rate_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE.toInt(), side, "", str, seq); // Set volume calc type str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, vct_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // Set Pay/Rec str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, pay_rec_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // Toggle Volume filed ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "Actual", seq); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "BAV", seq); return ret; } }

### `isNotEmpty`

```java
public static int isNotEmpty(java.lang.String str) throws OException
```

See if a string is not empty. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- str - a string

**Throws**
- OException

**AvsFunction:** SCRIPT_STR_IsNotEmpty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, append; Table tblInner = Table.tableNew("String Table"); String strValue, filename; OConsole.oprint("\n"); tblInner.addCol("Strings", COL_TYPE_ENUM.COL_STRING); tblInner.addNumRows(3); tblInner.setString(1, 1, "OpenJVS_Example1"); tblInner.setString(1, 2, ""); tblInner.setString(1, 3, "OpenJVS_Example3"); filename = "C:\\OpenJVS_Example.txt"; append = 0; num_rows = tblInner.getNumRows(); for (int i = 0; i <= num_rows; i++){ strValue = tblInner.getString(1, i); if (Str.isNotEmpty(strValue) == 1 && Str.containsSubString(strValue, "OpenJVS") == 1){ OConsole.oprint("\n Writing to file String containing OpenJVS from row: " + i); Str.printToFile(filename, strValue + "\n", append); append = 1; //Append from now on } else if (Str.isEmpty(strValue) == 1){ OConsole.oprint("\n***Found empty String in row: " + i); } } //Clear String holder strValue = ""; //Read in String from file and replace carriage returns with spaces strValue = Str.pureString(Str.readFromFile(filename)); if (Str.isNull(strValue) == 0 && Str.isNotEmpty(strValue) == 1){ OConsole.oprint("\nRetrieved String => [" + strValue + "] from " + filename); } else { OConsole.oprint("\nRecieved no String from " + filename); } tblInner.destroy(); } }

### `len`

```java
public static int len(java.lang.String string) throws OException
```

This function determines the length of a string. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- string - the string variable

**Throws**
- OException

**AvsFunction:** SCRIPT_StrLen

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String integer_String, last_three_chars, my_new_str, my_second_str; int integer_value, offset, end_offset; double float_value; integer_String = "12345"; last_three_chars = Str.substr(integer_String, Str.len(integer_String) - 3, 3); //="345" integer_value = Str.strToInt(integer_String); //= 12345 my_new_str = Str.strNew(); my_new_str = last_three_chars + ".05"; //= "345.05" float_value = Str.strToDouble(my_new_str); //= 345.05 my_second_str = Str.copy(my_new_str); //= "345.05" offset = Str.findSubString(my_new_str, "345"); if (offset >= 0){ if (Str.equal(my_new_str, my_second_str) == 1){ OConsole.oprint("This really should OConsole.oprint\n"); } end_offset = Str.findLastSubString(my_new_str, "345"); if (end_offset != offset){ OConsole.oprint("This should never happen\n"); } else { OConsole.oprint("This also really should OConsole.oprint\n"); } } else { OConsole.oprint("\nString Not Found"); } Util.exitSucceed(); } }

### `containsSubString`

```java
public static int containsSubString(java.lang.String str1, java.lang.String str2) throws OException
```

search a string for a sub string MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- str1 - the string variable
- str2 - the sub string variable

**Throws**
- OException

**AvsFunction:** SCRIPT_STR_Contains

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, append; Table tblInner = Table.tableNew("String Table"); String strValue, filename; OConsole.oprint("\n"); tblInner.addCol("Strings", COL_TYPE_ENUM.COL_STRING); tblInner.addNumRows(3); tblInner.setString(1, 1, "OpenJVS_Example1"); tblInner.setString(1, 2, ""); tblInner.setString(1, 3, "OpenJVS_Example3"); filename = "C:\\OpenJVS_Example.txt"; append = 0; num_rows = tblInner.getNumRows(); for (int i = 0; i <= num_rows; i++){ strValue = tblInner.getString(1, i); if (Str.isNotEmpty(strValue) == 1 && Str.containsSubString(strValue, "OpenJVS") == 1){ OConsole.oprint("\n Writing to file String containing OpenJVS from row: " + i); Str.printToFile(filename, strValue + "\n", append); append = 1; //Append from now on } else if (Str.isEmpty(strValue) == 1){ OConsole.oprint("\n***Found empty String in row: " + i); } } //Clear String holder strValue = ""; //Read in String from file and replace carriage returns with spaces strValue = Str.pureString(Str.readFromFile(filename)); if (Str.isNull(strValue) == 0 && Str.isNotEmpty(strValue) == 1){ OConsole.oprint("\nRetrieved String => [" + strValue + "] from " + filename); } else { OConsole.oprint("\nRecieved no String from " + filename); } tblInner.destroy(); } }

### `findSubString`

```java
public static int findSubString(java.lang.String str1, java.lang.String str2) throws OException
```

Search for sub string in a string MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- str1 - the searching string
- str2 - the sub string string

**Throws**
- OException

**AvsFunction:** SCRIPT_STR_FindSubString

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String integer_String, last_three_chars, my_new_str, my_second_str; int integer_value, offset, end_offset; double float_value; integer_String = "12345"; last_three_chars = Str.substr(integer_String, Str.len(integer_String) - 3, 3); //="345" integer_value = Str.strToInt(integer_String); //= 12345 my_new_str = Str.strNew(); my_new_str = last_three_chars + ".05"; //= "345.05" float_value = Str.strToDouble(my_new_str); //= 345.05 my_second_str = Str.copy(my_new_str); //= "345.05" offset = Str.findSubString(my_new_str, "345"); if (offset >= 0){ if (Str.equal(my_new_str, my_second_str) == 1){ OConsole.oprint("This really should OConsole.oprint\n"); } end_offset = Str.findLastSubString(my_new_str, "345"); if (end_offset != offset){ OConsole.oprint("This should never happen\n"); } else { OConsole.oprint("This also really should OConsole.oprint\n"); } } else { OConsole.oprint("\nString Not Found"); } Util.exitSucceed(); } }

### `findLastSubString`

```java
public static int findLastSubString(java.lang.String str1, java.lang.String str2) throws OException
```

Search string for the last occurrence of a sub-string in a string. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- str1 - the first search string
- str2 - the second search string

**Throws**
- OException

**AvsFunction:** STR_FindLastSubString

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String integer_String, last_three_chars, my_new_str, my_second_str; int integer_value, offset, end_offset; double float_value; integer_String = "12345"; last_three_chars = Str.substr(integer_String, Str.len(integer_String) - 3, 3); //="345" integer_value = Str.strToInt(integer_String); //= 12345 my_new_str = Str.strNew(); my_new_str = last_three_chars + ".05"; //= "345.05" float_value = Str.strToDouble(my_new_str); //= 345.05 my_second_str = Str.copy(my_new_str); //= "345.05" offset = Str.findSubString(my_new_str, "345"); if (offset >= 0){ if (Str.equal(my_new_str, my_second_str) == 1){ OConsole.oprint("This really should OConsole.oprint\n"); } end_offset = Str.findLastSubString(my_new_str, "345"); if (end_offset != offset){ OConsole.oprint("This should never happen\n"); } else { OConsole.oprint("This also really should OConsole.oprint\n"); } } else { OConsole.oprint("\nString Not Found"); } Util.exitSucceed(); } }

### `toLower`

```java
public static java.lang.String toLower(java.lang.String string) throws OException
```

convert an entire string to lower case characters MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- string - the string variable

**Throws**
- OException

**AvsFunction:** SCRIPT_STR_ToLower

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String word1, word2, return_String, concat, lower, upper; word1 = "Hello"; word2 = " World"; concat = Str.concat(word1, word2); lower = Str.toLower(concat); upper = Str.toUpper(concat); OConsole.oprint("\n" + lower); OConsole.oprint("\n" + upper); //Compare Strings if (Str.equal(lower, upper) == 1){ return_String = "equal"; } else { return_String = "not equal"; } OConsole.oprint("\nWhen I look at both sentences they are " + return_String); //Compare Strings ignore case if (Str.iEqual(lower, upper) == 1){ return_String = "equal"; } else { return_String = "not equal"; } OConsole.oprint("\nWhen I look at both sentences(ignoring case) they are " + return_String); } }

### `toUpper`

```java
public static java.lang.String toUpper(java.lang.String string) throws OException
```

convert an entire string to upper case characters MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- string - the string variable

**Throws**
- OException

**AvsFunction:** SCRIPT_STR_ToUpper

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String word1, word2, return_String, concat, lower, upper; word1 = "Hello"; word2 = " World"; concat = Str.concat(word1, word2); lower = Str.toLower(concat); upper = Str.toUpper(concat); OConsole.oprint("\n" + lower); OConsole.oprint("\n" + upper); //Compare Strings if (Str.equal(lower, upper) == 1){ return_String = "equal"; } else { return_String = "not equal"; } OConsole.oprint("\nWhen I look at both sentences they are " + return_String); //Compare Strings ignore case if (Str.iEqual(lower, upper) == 1){ return_String = "equal"; } else { return_String = "not equal"; } OConsole.oprint("\nWhen I look at both sentences(ignoring case) they are " + return_String); } }

### `copy`

```java
public static java.lang.String copy(java.lang.String src) throws OException
```

gets a new string with the value of an existing string. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- src - the source string

**Throws**
- OException

**AvsFunction:** SCRIPT_STR_Copy

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String integer_String, last_three_chars, my_new_str, my_second_str; int integer_value, offset, end_offset; double float_value; integer_String = "12345"; last_three_chars = Str.substr(integer_String, Str.len(integer_String) - 3, 3); //="345" integer_value = Str.strToInt(integer_String); //= 12345 my_new_str = Str.strNew(); my_new_str = last_three_chars + ".05"; //= "345.05" float_value = Str.strToDouble(my_new_str); //= 345.05 my_second_str = Str.copy(my_new_str); //= "345.05" offset = Str.findSubString(my_new_str, "345"); if (offset >= 0){ if (Str.equal(my_new_str, my_second_str) == 1){ OConsole.oprint("This really should OConsole.oprint\n"); } end_offset = Str.findLastSubString(my_new_str, "345"); if (end_offset != offset){ OConsole.oprint("This should never happen\n"); } else { OConsole.oprint("This also really should OConsole.oprint\n"); } } else { OConsole.oprint("\nString Not Found"); } Util.exitSucceed(); } }

### `pureString`

```java
public static java.lang.String pureString(java.lang.String string) throws OException
```

Returns a copy of the given string with all non-printable characters converted to blank spaces. Examples of non-printable characters are carriage returns, line feeds, end of line markers, and end of file characters. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- string - The character string from which non-printable characters are to be removed.

**Throws**
- OException

**AvsFunction:** SCRIPT_STR_NonprintableToBlanks

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, append; Table tblInner = Table.tableNew("String Table"); String strValue, filename; OConsole.oprint("\n"); tblInner.addCol("Strings", COL_TYPE_ENUM.COL_STRING); tblInner.addNumRows(3); tblInner.setString(1, 1, "OpenJVS_Example1"); tblInner.setString(1, 2, ""); tblInner.setString(1, 3, "OpenJVS_Example3"); filename = "C:\\OpenJVS_Example.txt"; append = 0; num_rows = tblInner.getNumRows(); for (int i = 0; i <= num_rows; i++){ strValue = tblInner.getString(1, i); if (Str.isNotEmpty(strValue) == 1 && Str.containsSubString(strValue, "OpenJVS") == 1){ OConsole.oprint("\n Writing to file String containing OpenJVS from row: " + i); Str.printToFile(filename, strValue + "\n", append); append = 1; //Append from now on } else if (Str.isEmpty(strValue) == 1){ OConsole.oprint("\n***Found empty String in row: " + i); } } //Clear String holder strValue = ""; //Read in String from file and replace carriage returns with spaces strValue = Str.pureString(Str.readFromFile(filename)); if (Str.isNull(strValue) == 0 && Str.isNotEmpty(strValue) == 1){ OConsole.oprint("\nRetrieved String => [" + strValue + "] from " + filename); } else { OConsole.oprint("\nRecieved no String from " + filename); } tblInner.destroy(); } }

### `dtToString`

```java
public static java.lang.String dtToString( ODateTime dt) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dt -

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_TIME_ToString

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output; int date, time; ODateTime ptr_date_time; date = 37698; // 20 March 2003 time = 79261; // 10:01:01 PM ptr_date_time = ODateTime.dtNew(); ptr_date_time.setDate(date); ptr_date_time.setTime(time); OConsole.oprint("\n\n ----------- date/time displays --------------\n"); output = Str.dtToString(ptr_date_time); OConsole.oprint("\n 1) " + output); ptr_date_time.destroy(); } } // Produces: // ----------- date/time displays -------------- // // 1) 20/03/03 10:01:01 PM

### `dtToString`

```java
public static java.lang.String dtToString( ODateTime dt, int date_fmt) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dt -
- date_fmt -

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_TIME_ToString

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output; int date, time; ODateTime ptr_date_time; date = 37698; // 20 March 2003 time = 79261; // 10:01:01 PM ptr_date_time = ODateTime.dtNew(); ptr_date_time.setDate(date); ptr_date_time.setTime(time); OConsole.oprint("\n\n ----------- date/time displays --------------\n"); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_DEFAULT.toInt()); OConsole.oprint("\n 1) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_DIFF.toInt()); OConsole.oprint("\n 2) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_DMLY_NOSLASH.toInt()); OConsole.oprint("\n 3) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_DMY_NOSLASH.toInt()); OConsole.oprint("\n 4) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_IMM.toInt()); OConsole.oprint("\n 5) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_ISO8601.toInt()); OConsole.oprint("\n 6) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_ISO8601_EXTENDED.toInt()); OConsole.oprint("\n 7) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_MDSY_SLASH.toInt()); OConsole.oprint("\n 8) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_MDY_SLASH.toInt()); OConsole.oprint("\n 9) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_MINIMAL.toInt()); OConsole.oprint("\n 10) " + output); ptr_date_time.destroy(); } } // Produces: // ----------- date/time displays -------------- // // 1) Format Error 10:01:01 PM // 2) 104 y 10:01:01 PM // 3) 20-Mar-2003 10:01:01 PM // 4) 20-Mar-03 10:01:01 PM // 5) Mar-03 10:01:01 PM // 6) 20030320 10:01:01 PM // 7) 2003-03-20 10:01:01 PM // 8) 20/03/03 10:01:01 PM // 9) 20/03/2003 10:01:01 PM

### `dtToString`

```java
public static java.lang.String dtToString( ODateTime dt, int date_fmt, int time_fmt) throws OException
```

Converts the given date/time value to an equivalent string representation. The time formats are: TIME_FORMAT.TIME_FORMAT_HMS, // 1:10:00 pm TIME_FORMAT.TIME_FORMAT_HMS24, // 13:10:00 TIME_FORMAT.TIME_FORMAT_HM, // 1:10 pm TIME_FORMAT.TIME_FORMAT_HM24, // 13:10 TIME_FORMAT.TIME_FORMAT_HMS24_END, // 00:10:00 -> 24:10:00 TIME_FORMAT.TIME_FORMAT_HM24_END, // 00:10 -> 24:10 TIME_FORMAT.TIME_FORMAT_ISO8601, // 00:10 -> 24:10 The date/time value that is to be converted to a string. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dt -
- date_fmt - (optional, default=0)
- time_fmt - (optional, default=0)

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_TIME_ToString

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output; int date, time; ODateTime ptr_date_time; date = 37698; // 20 March 2003 time = 79261; // 10:01:01 PM ptr_date_time = ODateTime.dtNew(); ptr_date_time.setDate(date); ptr_date_time.setTime(time); OConsole.oprint("\n\n ----------- date/time displays --------------\n"); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_DEFAULT.toInt(), TIME_FORMAT.TIME_FORMAT_HM.toInt()); OConsole.oprint("\n 1) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_DIFF.toInt(), TIME_FORMAT.TIME_FORMAT_HM24.toInt()); OConsole.oprint("\n 2) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_DMLY_NOSLASH.toInt(), TIME_FORMAT.TIME_FORMAT_HM24_END.toInt()); OConsole.oprint("\n 3) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_DMY_NOSLASH.toInt(), TIME_FORMAT.TIME_FORMAT_HMS.toInt()); OConsole.oprint("\n 4) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_IMM.toInt(), TIME_FORMAT.TIME_FORMAT_HMS24.toInt()); OConsole.oprint("\n 5) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_ISO8601.toInt(), TIME_FORMAT.TIME_FORMAT_HMS24_END.toInt()); OConsole.oprint("\n 6) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_ISO8601_EXTENDED.toInt(), TIME_FORMAT.TIME_FORMAT_ISO8601.toInt()); OConsole.oprint("\n 7) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_MDSY_SLASH.toInt(), TIME_FORMAT.TIME_FORMAT_ISO8601.toInt()); OConsole.oprint("\n 8) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_MDY_SLASH.toInt(), TIME_FORMAT.TIME_FORMAT_ISO8601.toInt()); OConsole.oprint("\n 9) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_MINIMAL.toInt(), TIME_FORMAT.TIME_FORMAT_ISO8601.toInt()); OConsole.oprint("\n 10) " + output); ptr_date_time.destroy(); } } // Produces: // ----------- date/time displays -------------- // // 1) Format Error 10:01 PM // 2) 104 y 22:01 // 3) 20-Mar-2003 22:01 // 4) 20-Mar-03 10:01:01 PM // 5) Mar-03 22:01:01 // 6) 20030320 22:01:01 // 7) 2003-03-20 10:01:01 PM // 8) 20/03/03 10:01:01 PM // 9) 20/03/2003 10:01:01 PM

### `printToFile`

```java
public static int printToFile(java.lang.String filename, java.lang.String string) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename -
- string -

**Throws**
- OException

**AvsFunction:** SCRIPT_PrintStringToFile

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows; Table tblInner = Table.tableNew("String Table"); String strValue, filename; OConsole.oprint("\n"); tblInner.addCol("Strings", COL_TYPE_ENUM.COL_STRING); tblInner.addNumRows(3); tblInner.setString(1, 1, "OpenJVS_Example1"); tblInner.setString(1, 2, ""); tblInner.setString(1, 3, "OpenJVS_Example3"); filename = "C:\\OpenJVS_Example.txt"; num_rows = tblInner.getNumRows(); for (int i = 0; i <= num_rows; i++){ strValue = tblInner.getString(1, i); if (Str.isNotEmpty(strValue) == 1 && Str.containsSubString(strValue, "OpenJVS") == 1){ OConsole.oprint("\n Writing to file String containing OpenJVS from row: " + i); Str.printToFile(filename, strValue + "\n"); append = 1; //Append from now on } else if (Str.isEmpty(strValue) == 1){ OConsole.oprint("\n***Found empty String in row: " + i); } } //Clear String holder strValue = ""; //Read in String from file and replace carriage returns with spaces strValue = Str.pureString(Str.readFromFile(filename)); if (Str.isNull(strValue) == 0 && Str.isNotEmpty(strValue) == 1){ OConsole.oprint("\nRetrieved String => [" + strValue + "] from " + filename); } else { OConsole.oprint("\nRecieved no String from " + filename); } tblInner.destroy(); } }

### `printToFile`

```java
public static int printToFile(java.lang.String filename, java.lang.String string, int append) throws OException
```

prints to file "filename" the string "string" (if append is not equal to zero, string is appended to file) MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename - the filename string
- string - the string of strings
- append - sets append to a default of 0, a new string will be over written each time. 1 means append to end of file 0 means overwrite.

**Throws**
- OException

**AvsFunction:** SCRIPT_PrintStringToFile

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, append; Table tblInner = Table.tableNew("String Table"); String strValue, filename; OConsole.oprint("\n"); tblInner.addCol("Strings", COL_TYPE_ENUM.COL_STRING); tblInner.addNumRows(3); tblInner.setString(1, 1, "OpenJVS_Example1"); tblInner.setString(1, 2, ""); tblInner.setString(1, 3, "OpenJVS_Example3"); filename = "C:\\OpenJVS_Example.txt"; append = 0; num_rows = tblInner.getNumRows(); for (int i = 0; i <= num_rows; i++){ strValue = tblInner.getString(1, i); if (Str.isNotEmpty(strValue) == 1 && Str.containsSubString(strValue, "OpenJVS") == 1){ OConsole.oprint("\n Writing to file String containing OpenJVS from row: " + i); Str.printToFile(filename, strValue + "\n", append); append = 1; //Append from now on } else if (Str.isEmpty(strValue) == 1){ OConsole.oprint("\n***Found empty String in row: " + i); } } //Clear String holder strValue = ""; //Read in String from file and replace carriage returns with spaces strValue = Str.pureString(Str.readFromFile(filename)); if (Str.isNull(strValue) == 0 && Str.isNotEmpty(strValue) == 1){ OConsole.oprint("\nRetrieved String => [" + strValue + "] from " + filename); } else { OConsole.oprint("\nRecieved no String from " + filename); } tblInner.destroy(); } }

### `readFromFile`

```java
public static java.lang.String readFromFile(java.lang.String filename) throws OException
```

reads file "filename" and returns the text in the file. V5.0 and up MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename - the filename string

**Throws**
- OException

**AvsFunction:** SCRIPT_ReadStringFromFile

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, append; Table tblInner = Table.tableNew("String Table"); String strValue, filename; OConsole.oprint("\n"); tblInner.addCol("Strings", COL_TYPE_ENUM.COL_STRING); tblInner.addNumRows(3); tblInner.setString(1, 1, "OpenJVS_Example1"); tblInner.setString(1, 2, ""); tblInner.setString(1, 3, "OpenJVS_Example3"); filename = "C:\\OpenJVS_Example.txt"; append = 0; num_rows = tblInner.getNumRows(); for (int i = 0; i <= num_rows; i++){ strValue = tblInner.getString(1, i); if (Str.isNotEmpty(strValue) == 1 && Str.containsSubString(strValue, "OpenJVS") == 1){ OConsole.oprint("\n Writing to file String containing OpenJVS from row: " + i); Str.printToFile(filename, strValue + "\n", append); append = 1; //Append from now on } else if (Str.isEmpty(strValue) == 1){ OConsole.oprint("\n***Found empty String in row: " + i); } } //Clear String holder strValue = ""; //Read in String from file and replace carriage returns with spaces strValue = Str.pureString(Str.readFromFile(filename)); if (Str.isNull(strValue) == 0 && Str.isNotEmpty(strValue) == 1){ OConsole.oprint("\nRetrieved String => [" + strValue + "] from " + filename); } else { OConsole.oprint("\nRecieved no String from " + filename); } tblInner.destroy(); } }

### `xstringNew`

```java
public static XString xstringNew() throws OException
```

Allocates memory for an Xstring pointer. Xstring pointers are used to log errors in XML string processing. Memory allocated to an Xstring pointer must be freed with xstringDestroy . See xstringDestroy for details on freeing memory allocated to an Xstring pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** SCRIPT_Xstring_New

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String message_str; XString xstring; xstring = Str.xstringNew(); for (int i = 1; i <= 5; i++){ Str.xstringAppend(xstring, "message " + i + " - for test only!\n"); message_str = Str.xstringGetString(xstring); OConsole.oprint("\n" + message_str); } Str.xstringDestroy(xstring); } }

### `xstringDestroy`

```java
public static XString xstringDestroy( XString xstring) throws OException
```

Frees the memory allocated to the specified Xstring pointer. Memory is allocated to an Xstring pointer with xstringNew . See xstringNew for details on allocating memory to an Xstring pointer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- xstring - The Xstring pointer for which memory is to be freed.

**Throws**
- OException

**AvsFunction:** SCRIPT_Xstring_Destroy

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String message_str; XString xstring; xstring = Str.xstringNew(); for (int i = 1; i <= 5; i++){ Str.xstringAppend(xstring, "message " + i + " - for test only!\n"); message_str = Str.xstringGetString(xstring); OConsole.oprint("\n" + message_str); } Str.xstringDestroy(xstring); } }

### `xstringAppend`

```java
public static int xstringAppend( XString xstring, java.lang.String string) throws OException
```

Appends add_string to the string data held in the specified Xstring pointer. See xstringNew for details on allocating memory to an Xstring pointer. The string value to be appended to the data held in xstring. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- xstring - The Xstring pointer containing the string data to which add_string will be appended.
- string -

**Throws**
- OException

**AvsFunction:** SCRIPT_Xstring_Append

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String message_str; XString xstring; xstring = Str.xstringNew(); for (int i = 1; i <= 5; i++){ Str.xstringAppend(xstring, "message " + i + " - for test only!\n"); message_str = Str.xstringGetString(xstring); OConsole.oprint("\n" + message_str); } Str.xstringDestroy(xstring); } }

### `xstringGetString`

```java
public static java.lang.String xstringGetString( XString xstring) throws OException
```

Gets the information stored in the specified Xstring pointer and returns it as a string. Typically this function is used after the xmlStringToTable function to find out if any errors occurred. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- xstring - The Xstring pointer for which a string value is to be returned.

**Throws**
- OException

**AvsFunction:** SCRIPT_Xstring_GetString

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String message_str; XString xstring; xstring = Str.xstringNew(); for (int i = 1; i <= 5; i++){ Str.xstringAppend(xstring, "message " + i + " - for test only!\n"); message_str = Str.xstringGetString(xstring); OConsole.oprint("\n" + message_str); } Str.xstringDestroy(xstring); } }

### `formatAsNotnl`

```java
public static java.lang.String formatAsNotnl(double value, int fmt_width, int fmt_prec) throws OException
```

Converts the floating-point argument "value", into a formatted string. The format is the same as using the setColFormatAsNotnl Function. The function rounds to fmt_prec and puts a separator at the thousands place. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- value - double , The number to format.
- fmt_width - int , The maximum number of digits shown left of the decimal.
- fmt_prec - int , The number of digits shown to the right of the decimal.

**Throws**
- OException

**AvsFunction:** STR_FormatAsNotnl

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double test_number; int test_integer; String test_format; // 1,000.1235 test_number = 1000.12345; test_format = Str.formatAsNotnl(test_number, Util.NOTNL_WIDTH, 4); OConsole.oprint("\nNotnl: " + test_format + "\n"); // 1,000.12 test_format = Str.formatAsNotnlCcy(test_number, -1, -1, Util.NOTNL_WIDTH, -1); OConsole.oprint("Notnl Currency: " + test_format + "\n"); // (1000.12) test_number = -1000.12345; test_format = Str.formatAsNotnlAcct(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Notnl Acct: " + test_format + "\n"); // 1000.12 test_number = 1000.12345; test_format = Str.formatAsDouble(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Double: " + test_format + "\n"); // 3.45 test_number = 0.0345; test_format = Str.formatAsRate(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Rate: " + test_format + "\n"); // 3.5% test_format = Str.formatAsPercent(test_number, 1); OConsole.oprint("Percent: " + test_format + "\n"); // 2.5BPS test_number = 0.00025; test_format = Str.formatAsBps(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Bps: " + test_format + "\n"); // 100 and 1/32nd test_number = 1.0003125; test_format = Str.formatAs32nd(test_number); OConsole.oprint("32nd: " + test_format + "\n"); // 100 and 1/64th test_number = 1.00015625; test_format = Str.formatAs64th(test_number); OConsole.oprint("64th: " + test_format + "\n"); // 100 and 1/128th test_number = 1.000078125; test_format = Str.formatAs128th(test_number); OConsole.oprint("128th: " + test_format + "\n"); // 30days = 1m test_integer = 30; test_format = Str.formatAsPymtPeriod(test_integer); OConsole.oprint("PymtPeriod: " + test_format + "\n"); } }

### `formatAsNotnlCcy`

```java
public static java.lang.String formatAsNotnlCcy(double value, int currency, int unit, int fmt_width, int fmt_prec) throws OException
```

Converts the floating-point argument "value", into a formatted string. The format is the same as using the setColFormatAsNotnlCcy Function. The difference between STR_FormatAsNotnlCccy and formatAsNotnl is that formatAsNotnlCcy uses the currency and unit to get the rounding type. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- value - double , The number to format.
- currency - int , The currency to look up formatting parameters for.
- unit - int , The unit to look up formatting parameters for .
- fmt_width - int , The maximum number of digits shown left of the decimal.
- fmt_prec - int , The number of digits shown to the right of the decimal.

**Throws**
- OException

**AvsFunction:** STR_FormatAsNotnlCcy

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double test_number; int test_integer; String test_format; // 1,000.1235 test_number = 1000.12345; test_format = Str.formatAsNotnl(test_number, Util.NOTNL_WIDTH, 4); OConsole.oprint("\nNotnl: " + test_format + "\n"); // 1,000.12 test_format = Str.formatAsNotnlCcy(test_number, -1, -1, Util.NOTNL_WIDTH, -1); OConsole.oprint("Notnl Currency: " + test_format + "\n"); // (1000.12) test_number = -1000.12345; test_format = Str.formatAsNotnlAcct(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Notnl Acct: " + test_format + "\n"); // 1000.12 test_number = 1000.12345; test_format = Str.formatAsDouble(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Double: " + test_format + "\n"); // 3.45 test_number = 0.0345; test_format = Str.formatAsRate(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Rate: " + test_format + "\n"); // 3.5% test_format = Str.formatAsPercent(test_number, 1); OConsole.oprint("Percent: " + test_format + "\n"); // 2.5BPS test_number = 0.00025; test_format = Str.formatAsBps(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Bps: " + test_format + "\n"); // 100 and 1/32nd test_number = 1.0003125; test_format = Str.formatAs32nd(test_number); OConsole.oprint("32nd: " + test_format + "\n"); // 100 and 1/64th test_number = 1.00015625; test_format = Str.formatAs64th(test_number); OConsole.oprint("64th: " + test_format + "\n"); // 100 and 1/128th test_number = 1.000078125; test_format = Str.formatAs128th(test_number); OConsole.oprint("128th: " + test_format + "\n"); // 30days = 1m test_integer = 30; test_format = Str.formatAsPymtPeriod(test_integer); OConsole.oprint("PymtPeriod: " + test_format + "\n"); } }

### `formatAsNotnlAcct`

```java
public static java.lang.String formatAsNotnlAcct(double value, int fmt_width, int fmt_prec) throws OException
```

Converts the floating-point argument "value", into a formatted string. The format is the same as using the setColFormatAsNotnlAcct Function. The main difference between formatAsNotnl and formatAsNotnlAcct is that formatAsNotnlAcct designates negative numbers using ()'s instead of a minus sign. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- value - double , The number to format.
- fmt_width - int , The maximum number of digits shown left of the decimal.
- fmt_prec - int , The number of digits shown to the right of the decimal.

**Throws**
- OException

**AvsFunction:** STR_FormatAsNotnlAcct

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double test_number; int test_integer; String test_format; // 1,000.1235 test_number = 1000.12345; test_format = Str.formatAsNotnl(test_number, Util.NOTNL_WIDTH, 4); OConsole.oprint("\nNotnl: " + test_format + "\n"); // 1,000.12 test_format = Str.formatAsNotnlCcy(test_number, -1, -1, Util.NOTNL_WIDTH, -1); OConsole.oprint("Notnl Currency: " + test_format + "\n"); // (1000.12) test_number = -1000.12345; test_format = Str.formatAsNotnlAcct(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Notnl Acct: " + test_format + "\n"); // 1000.12 test_number = 1000.12345; test_format = Str.formatAsDouble(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Double: " + test_format + "\n"); // 3.45 test_number = 0.0345; test_format = Str.formatAsRate(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Rate: " + test_format + "\n"); // 3.5% test_format = Str.formatAsPercent(test_number, 1); OConsole.oprint("Percent: " + test_format + "\n"); // 2.5BPS test_number = 0.00025; test_format = Str.formatAsBps(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Bps: " + test_format + "\n"); // 100 and 1/32nd test_number = 1.0003125; test_format = Str.formatAs32nd(test_number); OConsole.oprint("32nd: " + test_format + "\n"); // 100 and 1/64th test_number = 1.00015625; test_format = Str.formatAs64th(test_number); OConsole.oprint("64th: " + test_format + "\n"); // 100 and 1/128th test_number = 1.000078125; test_format = Str.formatAs128th(test_number); OConsole.oprint("128th: " + test_format + "\n"); // 30days = 1m test_integer = 30; test_format = Str.formatAsPymtPeriod(test_integer); OConsole.oprint("PymtPeriod: " + test_format + "\n"); } }

### `formatAsDouble`

```java
public static java.lang.String formatAsDouble(double value, int fmt_width, int fmt_prec) throws OException
```

Converts the floating-point argument "value", into a formatted string. The format is the same as using the setColFormatAsDouble Function. The main difference between formatAsDouble and formatAsNotnl is that formatAsDouble does not put a separator at the thousands place. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- value - double , The number to format.
- fmt_width - int , The maximum number of digits shown left of the decimal.
- fmt_prec - int , The number of digits shown to the right of the decimal.

**Throws**
- OException

**AvsFunction:** STR_FormatAsDouble

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double test_number; int test_integer; String test_format; // 1,000.1235 test_number = 1000.12345; test_format = Str.formatAsNotnl(test_number, Util.NOTNL_WIDTH, 4); OConsole.oprint("\nNotnl: " + test_format + "\n"); // 1,000.12 test_format = Str.formatAsNotnlCcy(test_number, -1, -1, Util.NOTNL_WIDTH, -1); OConsole.oprint("Notnl Currency: " + test_format + "\n"); // (1000.12) test_number = -1000.12345; test_format = Str.formatAsNotnlAcct(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Notnl Acct: " + test_format + "\n"); // 1000.12 test_number = 1000.12345; test_format = Str.formatAsDouble(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Double: " + test_format + "\n"); // 3.45 test_number = 0.0345; test_format = Str.formatAsRate(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Rate: " + test_format + "\n"); // 3.5% test_format = Str.formatAsPercent(test_number, 1); OConsole.oprint("Percent: " + test_format + "\n"); // 2.5BPS test_number = 0.00025; test_format = Str.formatAsBps(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Bps: " + test_format + "\n"); // 100 and 1/32nd test_number = 1.0003125; test_format = Str.formatAs32nd(test_number); OConsole.oprint("32nd: " + test_format + "\n"); // 100 and 1/64th test_number = 1.00015625; test_format = Str.formatAs64th(test_number); OConsole.oprint("64th: " + test_format + "\n"); // 100 and 1/128th test_number = 1.000078125; test_format = Str.formatAs128th(test_number); OConsole.oprint("128th: " + test_format + "\n"); // 30days = 1m test_integer = 30; test_format = Str.formatAsPymtPeriod(test_integer); OConsole.oprint("PymtPeriod: " + test_format + "\n"); } }

### `formatAsRate`

```java
public static java.lang.String formatAsRate(double value, int fmt_width, int fmt_prec) throws OException
```

Converts the floating-point argument, "value", into a string. The value is multiplied by 100 while being converted. This is the same formatting done when calling the setColFormatAsRate function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- value - double , The number to format.
- fmt_width - int , The maximum number of digits shown left of the decimal.
- fmt_prec - int , The number of digits shown to the right of the decimal.

**Throws**
- OException

**AvsFunction:** STR_FormatAsRate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double test_number; int test_integer; String test_format; // 1,000.1235 test_number = 1000.12345; test_format = Str.formatAsNotnl(test_number, Util.NOTNL_WIDTH, 4); OConsole.oprint("\nNotnl: " + test_format + "\n"); // 1,000.12 test_format = Str.formatAsNotnlCcy(test_number, -1, -1, Util.NOTNL_WIDTH, -1); OConsole.oprint("Notnl Currency: " + test_format + "\n"); // (1000.12) test_number = -1000.12345; test_format = Str.formatAsNotnlAcct(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Notnl Acct: " + test_format + "\n"); // 1000.12 test_number = 1000.12345; test_format = Str.formatAsDouble(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Double: " + test_format + "\n"); // 3.45 test_number = 0.0345; test_format = Str.formatAsRate(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Rate: " + test_format + "\n"); // 3.5% test_format = Str.formatAsPercent(test_number, 1); OConsole.oprint("Percent: " + test_format + "\n"); // 2.5BPS test_number = 0.00025; test_format = Str.formatAsBps(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Bps: " + test_format + "\n"); // 100 and 1/32nd test_number = 1.0003125; test_format = Str.formatAs32nd(test_number); OConsole.oprint("32nd: " + test_format + "\n"); // 100 and 1/64th test_number = 1.00015625; test_format = Str.formatAs64th(test_number); OConsole.oprint("64th: " + test_format + "\n"); // 100 and 1/128th test_number = 1.000078125; test_format = Str.formatAs128th(test_number); OConsole.oprint("128th: " + test_format + "\n"); // 30days = 1m test_integer = 30; test_format = Str.formatAsPymtPeriod(test_integer); OConsole.oprint("PymtPeriod: " + test_format + "\n"); } }

### `formatAsBps`

```java
public static java.lang.String formatAsBps(double value, int fmt_width, int fmt_prec) throws OException
```

Converts the floating-point argument, "value", into a string. The value is multiplied by 10,000 while being converted. This is the same formatting used when calling the TABLE_SetColFormatAsBps function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- value - double , The number to format.
- fmt_width - int , The maximum number of digits shown left of the decimal.
- fmt_prec - int , The number of digits shown to the right of the decimal.

**Throws**
- OException

**AvsFunction:** STR_FormatAsBps

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double test_number; int test_integer; String test_format; // 1,000.1235 test_number = 1000.12345; test_format = Str.formatAsNotnl(test_number, Util.NOTNL_WIDTH, 4); OConsole.oprint("\nNotnl: " + test_format + "\n"); // 1,000.12 test_format = Str.formatAsNotnlCcy(test_number, -1, -1, Util.NOTNL_WIDTH, -1); OConsole.oprint("Notnl Currency: " + test_format + "\n"); // (1000.12) test_number = -1000.12345; test_format = Str.formatAsNotnlAcct(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Notnl Acct: " + test_format + "\n"); // 1000.12 test_number = 1000.12345; test_format = Str.formatAsDouble(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Double: " + test_format + "\n"); // 3.45 test_number = 0.0345; test_format = Str.formatAsRate(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Rate: " + test_format + "\n"); // 3.5% test_format = Str.formatAsPercent(test_number, 1); OConsole.oprint("Percent: " + test_format + "\n"); // 2.5BPS test_number = 0.00025; test_format = Str.formatAsBps(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Bps: " + test_format + "\n"); // 100 and 1/32nd test_number = 1.0003125; test_format = Str.formatAs32nd(test_number); OConsole.oprint("32nd: " + test_format + "\n"); // 100 and 1/64th test_number = 1.00015625; test_format = Str.formatAs64th(test_number); OConsole.oprint("64th: " + test_format + "\n"); // 100 and 1/128th test_number = 1.000078125; test_format = Str.formatAs128th(test_number); OConsole.oprint("128th: " + test_format + "\n"); // 30days = 1m test_integer = 30; test_format = Str.formatAsPymtPeriod(test_integer); OConsole.oprint("PymtPeriod: " + test_format + "\n"); } }

### `formatAsPercent`

```java
public static java.lang.String formatAsPercent(double value, int fmt_prec) throws OException
```

Converts the floating-point argument, "value", into a string. The value is multiplied by 100 and a percent sign is added to the end of the converted string. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- value - double , The number to format.
- fmt_prec - int , The number of digits shown to the right of the decimal.

**Throws**
- OException

**AvsFunction:** STR_FormatAsPercent

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double test_number; int test_integer; String test_format; // 1,000.1235 test_number = 1000.12345; test_format = Str.formatAsNotnl(test_number, Util.NOTNL_WIDTH, 4); OConsole.oprint("\nNotnl: " + test_format + "\n"); // 1,000.12 test_format = Str.formatAsNotnlCcy(test_number, -1, -1, Util.NOTNL_WIDTH, -1); OConsole.oprint("Notnl Currency: " + test_format + "\n"); // (1000.12) test_number = -1000.12345; test_format = Str.formatAsNotnlAcct(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Notnl Acct: " + test_format + "\n"); // 1000.12 test_number = 1000.12345; test_format = Str.formatAsDouble(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Double: " + test_format + "\n"); // 3.45 test_number = 0.0345; test_format = Str.formatAsRate(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Rate: " + test_format + "\n"); // 3.5% test_format = Str.formatAsPercent(test_number, 1); OConsole.oprint("Percent: " + test_format + "\n"); // 2.5BPS test_number = 0.00025; test_format = Str.formatAsBps(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Bps: " + test_format + "\n"); // 100 and 1/32nd test_number = 1.0003125; test_format = Str.formatAs32nd(test_number); OConsole.oprint("32nd: " + test_format + "\n"); // 100 and 1/64th test_number = 1.00015625; test_format = Str.formatAs64th(test_number); OConsole.oprint("64th: " + test_format + "\n"); // 100 and 1/128th test_number = 1.000078125; test_format = Str.formatAs128th(test_number); OConsole.oprint("128th: " + test_format + "\n"); // 30days = 1m test_integer = 30; test_format = Str.formatAsPymtPeriod(test_integer); OConsole.oprint("PymtPeriod: " + test_format + "\n"); } }

### `formatAsPymtPeriod`

```java
public static java.lang.String formatAsPymtPeriod(int pymt_period) throws OException
```

Converts the payment period into a string. This is the same format done as using the setColFormatAsPymtPeriod function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pymt_period - int , The payment period to convert to a string.

**Throws**
- OException

**AvsFunction:** STR_FormatAsPymtPeriod

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double test_number; int test_integer; String test_format; // 1,000.1235 test_number = 1000.12345; test_format = Str.formatAsNotnl(test_number, Util.NOTNL_WIDTH, 4); OConsole.oprint("\nNotnl: " + test_format + "\n"); // 1,000.12 test_format = Str.formatAsNotnlCcy(test_number, -1, -1, Util.NOTNL_WIDTH, -1); OConsole.oprint("Notnl Currency: " + test_format + "\n"); // (1000.12) test_number = -1000.12345; test_format = Str.formatAsNotnlAcct(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Notnl Acct: " + test_format + "\n"); // 1000.12 test_number = 1000.12345; test_format = Str.formatAsDouble(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Double: " + test_format + "\n"); // 3.45 test_number = 0.0345; test_format = Str.formatAsRate(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Rate: " + test_format + "\n"); // 3.5% test_format = Str.formatAsPercent(test_number, 1); OConsole.oprint("Percent: " + test_format + "\n"); // 2.5BPS test_number = 0.00025; test_format = Str.formatAsBps(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Bps: " + test_format + "\n"); // 100 and 1/32nd test_number = 1.0003125; test_format = Str.formatAs32nd(test_number); OConsole.oprint("32nd: " + test_format + "\n"); // 100 and 1/64th test_number = 1.00015625; test_format = Str.formatAs64th(test_number); OConsole.oprint("64th: " + test_format + "\n"); // 100 and 1/128th test_number = 1.000078125; test_format = Str.formatAs128th(test_number); OConsole.oprint("128th: " + test_format + "\n"); // 30days = 1m test_integer = 30; test_format = Str.formatAsPymtPeriod(test_integer); OConsole.oprint("PymtPeriod: " + test_format + "\n"); } }

### `formatAs32nd`

```java
public static java.lang.String formatAs32nd(double value) throws OException
```

Converts the decimal price into a string in the 32nd format. This is the same conversion used in setColFormatAs32nd function. double , The price to convert to a string. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- value -

**Throws**
- OException

**AvsFunction:** STR_FormatAs32nd

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double test_number; int test_integer; String test_format; // 1,000.1235 test_number = 1000.12345; test_format = Str.formatAsNotnl(test_number, Util.NOTNL_WIDTH, 4); OConsole.oprint("\nNotnl: " + test_format + "\n"); // 1,000.12 test_format = Str.formatAsNotnlCcy(test_number, -1, -1, Util.NOTNL_WIDTH, -1); OConsole.oprint("Notnl Currency: " + test_format + "\n"); // (1000.12) test_number = -1000.12345; test_format = Str.formatAsNotnlAcct(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Notnl Acct: " + test_format + "\n"); // 1000.12 test_number = 1000.12345; test_format = Str.formatAsDouble(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Double: " + test_format + "\n"); // 3.45 test_number = 0.0345; test_format = Str.formatAsRate(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Rate: " + test_format + "\n"); // 3.5% test_format = Str.formatAsPercent(test_number, 1); OConsole.oprint("Percent: " + test_format + "\n"); // 2.5BPS test_number = 0.00025; test_format = Str.formatAsBps(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Bps: " + test_format + "\n"); // 100 and 1/32nd test_number = 1.0003125; test_format = Str.formatAs32nd(test_number); OConsole.oprint("32nd: " + test_format + "\n"); // 100 and 1/64th test_number = 1.00015625; test_format = Str.formatAs64th(test_number); OConsole.oprint("64th: " + test_format + "\n"); // 100 and 1/128th test_number = 1.000078125; test_format = Str.formatAs128th(test_number); OConsole.oprint("128th: " + test_format + "\n"); // 30days = 1m test_integer = 30; test_format = Str.formatAsPymtPeriod(test_integer); OConsole.oprint("PymtPeriod: " + test_format + "\n"); } }

### `formatAs64th`

```java
public static java.lang.String formatAs64th(double value) throws OException
```

Converts the decimal price into a string in the 64th format. This is the same conversion used in setColFormatAs64th function. double , The price to convert to a string. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- value -

**Throws**
- OException

**AvsFunction:** STR_FormatAs64th

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double test_number; int test_integer; String test_format; // 1,000.1235 test_number = 1000.12345; test_format = Str.formatAsNotnl(test_number, Util.NOTNL_WIDTH, 4); OConsole.oprint("\nNotnl: " + test_format + "\n"); // 1,000.12 test_format = Str.formatAsNotnlCcy(test_number, -1, -1, Util.NOTNL_WIDTH, -1); OConsole.oprint("Notnl Currency: " + test_format + "\n"); // (1000.12) test_number = -1000.12345; test_format = Str.formatAsNotnlAcct(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Notnl Acct: " + test_format + "\n"); // 1000.12 test_number = 1000.12345; test_format = Str.formatAsDouble(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Double: " + test_format + "\n"); // 3.45 test_number = 0.0345; test_format = Str.formatAsRate(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Rate: " + test_format + "\n"); // 3.5% test_format = Str.formatAsPercent(test_number, 1); OConsole.oprint("Percent: " + test_format + "\n"); // 2.5BPS test_number = 0.00025; test_format = Str.formatAsBps(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Bps: " + test_format + "\n"); // 100 and 1/32nd test_number = 1.0003125; test_format = Str.formatAs32nd(test_number); OConsole.oprint("32nd: " + test_format + "\n"); // 100 and 1/64th test_number = 1.00015625; test_format = Str.formatAs64th(test_number); OConsole.oprint("64th: " + test_format + "\n"); // 100 and 1/128th test_number = 1.000078125; test_format = Str.formatAs128th(test_number); OConsole.oprint("128th: " + test_format + "\n"); // 30days = 1m test_integer = 30; test_format = Str.formatAsPymtPeriod(test_integer); OConsole.oprint("PymtPeriod: " + test_format + "\n"); } }

### `formatAs128th`

```java
public static java.lang.String formatAs128th(double value) throws OException
```

Converts the decimal price into a string in the 128th format. This is the same conversion used in setColFormatAs128th function. double , The price to convert to a string. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- value -

**Throws**
- OException

**AvsFunction:** STR_FormatAs128th

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double test_number; int test_integer; String test_format; // 1,000.1235 test_number = 1000.12345; test_format = Str.formatAsNotnl(test_number, Util.NOTNL_WIDTH, 4); OConsole.oprint("\nNotnl: " + test_format + "\n"); // 1,000.12 test_format = Str.formatAsNotnlCcy(test_number, -1, -1, Util.NOTNL_WIDTH, -1); OConsole.oprint("Notnl Currency: " + test_format + "\n"); // (1000.12) test_number = -1000.12345; test_format = Str.formatAsNotnlAcct(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Notnl Acct: " + test_format + "\n"); // 1000.12 test_number = 1000.12345; test_format = Str.formatAsDouble(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Double: " + test_format + "\n"); // 3.45 test_number = 0.0345; test_format = Str.formatAsRate(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Rate: " + test_format + "\n"); // 3.5% test_format = Str.formatAsPercent(test_number, 1); OConsole.oprint("Percent: " + test_format + "\n"); // 2.5BPS test_number = 0.00025; test_format = Str.formatAsBps(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Bps: " + test_format + "\n"); // 100 and 1/32nd test_number = 1.0003125; test_format = Str.formatAs32nd(test_number); OConsole.oprint("32nd: " + test_format + "\n"); // 100 and 1/64th test_number = 1.00015625; test_format = Str.formatAs64th(test_number); OConsole.oprint("64th: " + test_format + "\n"); // 100 and 1/128th test_number = 1.000078125; test_format = Str.formatAs128th(test_number); OConsole.oprint("128th: " + test_format + "\n"); // 30days = 1m test_integer = 30; test_format = Str.formatAsPymtPeriod(test_integer); OConsole.oprint("PymtPeriod: " + test_format + "\n"); } }

### `inputAsNotnl`

```java
public static double inputAsNotnl(java.lang.String value) throws OException
```

The function converts a string using the notional format into a double. Any format used on the deal input windows for a notional/volume can be used as an argument for this function (i.e. 1k, 1m, 1,000.0, etc). "1m" converts to 1000000.0 "1k" converts to 1000.0 MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- value - STRING , The string to convert

**Throws**
- OException

**AvsFunction:** STR_InputAsNotnl

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String string_value; double output_value_d; int output_value_i; string_value = "1k"; output_value_d = Str.inputAsNotnl(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "1000.50"; output_value_d = Str.inputAsDouble(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "5.250"; output_value_d = Str.inputAsRate(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "10"; output_value_d = Str.inputAsBps(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "101-16"; output_value_d = Str.inputAs32nd(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "101\32"; output_value_d = Str.inputAs64th(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "101~64"; output_value_d = Str.inputAs128th(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "6m"; output_value_i = Str.inputAsPymtPeriod(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_i); } }

### `inputAsDouble`

```java
public static double inputAsDouble(java.lang.String value) throws OException
```

The function converts a string using a double format into a double. Any format used on the deal input windows for a double can be used as an argument for this function (i.e. 0.5, 1000.0, etc). None MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- value - STRING , The string to convert

**Throws**
- OException

**AvsFunction:** STR_InputAsDouble

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String string_value; double output_value_d; int output_value_i; string_value = "1k"; output_value_d = Str.inputAsNotnl(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "1000.50"; output_value_d = Str.inputAsDouble(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "5.250"; output_value_d = Str.inputAsRate(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "10"; output_value_d = Str.inputAsBps(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "101-16"; output_value_d = Str.inputAs32nd(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "101\32"; output_value_d = Str.inputAs64th(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "101~64"; output_value_d = Str.inputAs128th(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "6m"; output_value_i = Str.inputAsPymtPeriod(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_i); } }

### `inputAsRate`

```java
public static double inputAsRate(java.lang.String value) throws OException
```

The function converts a string using a rate format into its double representation. "5.25" converts to 0.0525 MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- value - STRING , The string to convert

**Throws**
- OException

**AvsFunction:** STR_InputAsRate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String string_value; double output_value_d; int output_value_i; string_value = "1k"; output_value_d = Str.inputAsNotnl(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "1000.50"; output_value_d = Str.inputAsDouble(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "5.250"; output_value_d = Str.inputAsRate(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "10"; output_value_d = Str.inputAsBps(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "101-16"; output_value_d = Str.inputAs32nd(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "101\32"; output_value_d = Str.inputAs64th(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "101~64"; output_value_d = Str.inputAs128th(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "6m"; output_value_i = Str.inputAsPymtPeriod(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_i); } }

### `inputAsBps`

```java
public static double inputAsBps(java.lang.String value) throws OException
```

The function converts a string containing a number of basis points into its double representation. "10.0" converts to 0.0010 MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- value - STRING , The string to convert

**Throws**
- OException

**AvsFunction:** STR_InputAsBps

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String string_value; double output_value_d; int output_value_i; string_value = "1k"; output_value_d = Str.inputAsNotnl(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "1000.50"; output_value_d = Str.inputAsDouble(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "5.250"; output_value_d = Str.inputAsRate(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "10"; output_value_d = Str.inputAsBps(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "101-16"; output_value_d = Str.inputAs32nd(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "101\32"; output_value_d = Str.inputAs64th(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "101~64"; output_value_d = Str.inputAs128th(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "6m"; output_value_i = Str.inputAsPymtPeriod(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_i); } }

### `inputAsPymtPeriod`

```java
public static int inputAsPymtPeriod(java.lang.String value) throws OException
```

The function converts a string containing a symbolic payment period into is numeric representation. "3m" converts to 90 MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- value - STRING , The string to convert

**Throws**
- OException

**AvsFunction:** STR_InputAsPymtPeriod

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String string_value; double output_value_d; int output_value_i; string_value = "1k"; output_value_d = Str.inputAsNotnl(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "1000.50"; output_value_d = Str.inputAsDouble(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "5.250"; output_value_d = Str.inputAsRate(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "10"; output_value_d = Str.inputAsBps(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "101-16"; output_value_d = Str.inputAs32nd(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "101\32"; output_value_d = Str.inputAs64th(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "101~64"; output_value_d = Str.inputAs128th(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "6m"; output_value_i = Str.inputAsPymtPeriod(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_i); } }

### `inputAs32nd`

```java
public static double inputAs32nd(java.lang.String value) throws OException
```

The function converts a string containing a price in 32nds to a double. "101-16" becomes 1.015 MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- value - STRING , The string to convert

**Throws**
- OException

**AvsFunction:** STR_InputAs32nd

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String string_value; double output_value_d; int output_value_i; string_value = "1k"; output_value_d = Str.inputAsNotnl(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "1000.50"; output_value_d = Str.inputAsDouble(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "5.250"; output_value_d = Str.inputAsRate(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "10"; output_value_d = Str.inputAsBps(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "101-16"; output_value_d = Str.inputAs32nd(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "101\32"; output_value_d = Str.inputAs64th(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "101~64"; output_value_d = Str.inputAs128th(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "6m"; output_value_i = Str.inputAsPymtPeriod(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_i); } }

### `inputAs64th`

```java
public static double inputAs64th(java.lang.String value) throws OException
```

The function converts a string containing a price in 64ths to a double. "101/2" becomes 1.015 MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- value - STRING , The string to convert

**Throws**
- OException

**AvsFunction:** STR_InputAs64th

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String string_value; double output_value_d; int output_value_i; string_value = "1k"; output_value_d = Str.inputAsNotnl(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "1000.50"; output_value_d = Str.inputAsDouble(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "5.250"; output_value_d = Str.inputAsRate(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "10"; output_value_d = Str.inputAsBps(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "101-16"; output_value_d = Str.inputAs32nd(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "101\32"; output_value_d = Str.inputAs64th(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "101~64"; output_value_d = Str.inputAs128th(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "6m"; output_value_i = Str.inputAsPymtPeriod(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_i); } }

### `inputAs128th`

```java
public static double inputAs128th(java.lang.String value) throws OException
```

The function converts a string containing a price in 128ths to a double. "101~64" becomes 1.015 MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- value - STRING , The string to convert

**Throws**
- OException

**AvsFunction:** STR_InputAs128th

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String string_value; double output_value_d; int output_value_i; string_value = "1k"; output_value_d = Str.inputAsNotnl(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "1000.50"; output_value_d = Str.inputAsDouble(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "5.250"; output_value_d = Str.inputAsRate(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "10"; output_value_d = Str.inputAsBps(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "101-16"; output_value_d = Str.inputAs32nd(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "101\32"; output_value_d = Str.inputAs64th(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "101~64"; output_value_d = Str.inputAs128th(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "6m"; output_value_i = Str.inputAsPymtPeriod(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_i); } }

### `propertyStringToTable`

```java
public static Table propertyStringToTable(java.lang.String Properties) throws OException
```

Scans the properties parameter for properties and their values. The property names and values are put into a table. Properties are in the form: <name> = <value>;<name> = <value>;<name> = <value>; . . . MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- Properties - Properties string

**Returns:** Returns a new table created from the properties string.

**Throws**
- OException

**AvsFunction:** TABLE_CvtPropertyStringToTable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PropertyStringToTableTest implements IScript { public void execute(IContainerContext context) throws OException { Table dataTable = Util.NULL_TABLE; switch (ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())) { case UDW_INIT_ACTION: { dataTable = Table.tableNew("dataTable"); dataTable.addCol("test_1", COL_TYPE_ENUM.COL_STRING, "- Test -"); dataTable.setString(1, dataTable.addRow(), "edit=true; menu=stringoptions(multiselect); click=true"); dataTable.scriptDataAddWidget("button", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=680,y=15,h=25,w=150", "label=Show Table"); Table props = UserDataWorksheet.initProperties(); UserDataWorksheet.setAllTables(dataTable, props, Util.NULL_TABLE); break; } case UDW_EDIT_ACTION: { dataTable = UserDataWorksheet.getData(); switch (ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent())) { case UDW_CUSTOM_BUTTON_EVENT: { String propertyString = dataTable.getString("test_1", 1); // The property table that is returned needs to be disposed Table propertyTable = Str.propertyStringToTable(propertyString); if (propertyTable != null) { propertyTable.viewTable(); } propertyTable.dispose(); } break; } break; } } } }

### `formatAs100MinusRate`

```java
public static java.lang.String formatAs100MinusRate(double value, int fmt_width, int fmt_prec) throws OException
```

Converts the floating-point argument, "value", into a string. The value is subtracted from 100 and then multiplied by 100 while being converted. This is the same formatting done when calling the setColFormatAs100MinusRate function. MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- value - The number to format.
- fmt_width - The maximum number of digits shown left of the decimal.
- fmt_prec - The number of digits shown to the right of the decimal.

**Throws**
- OException

**AvsFunction:** STR_FormatAs100MinusRate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // 97.0000 double testNumber = .03; String testFormat = Str.formatAs100MinusRate(testNumber, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("\n100 Minus Rate: " + testFormat + "\n"); } }

### `inputAs100MinusRate`

```java
public static double inputAs100MinusRate(java.lang.String value) throws OException
```

The function converts a string using a 100 minus rate format into its double representation. "95.5" converts to 0.045 MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- value - The string to convert.

**Throws**
- OException

**AvsFunction:** STR_InputAs100MinusRate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // 0.03 String stringValue = "97"; double outputValue = Str.inputAs100MinusRate(stringValue); OConsole.oprint("Input value " + stringValue + "; output value " + outputValue); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String integer_String, last_three_chars, my_new_str, my_second_str; int integer_value, offset, end_offset; double float_value; integer_String = "12345"; last_three_chars = Str.substr(integer_String, Str.len(integer_String) - 3, 3); //="345" integer_value = Str.strToInt(integer_String); //= 12345 my_new_str = Str.strNew(); my_new_str = last_three_chars + ".05"; //= "345.05" float_value = Str.strToDouble(my_new_str); //= 345.05 my_second_str = Str.copy(my_new_str); //= "345.05" offset = Str.findSubString(my_new_str, "345"); if (offset >= 0){ if (Str.equal(my_new_str, my_second_str) == 1){ OConsole.oprint("This really should OConsole.oprint\n"); } end_offset = Str.findLastSubString(my_new_str, "345"); if (end_offset != offset){ OConsole.oprint("This should never happen\n"); } else { OConsole.oprint("This also really should OConsole.oprint\n"); } } else { OConsole.oprint("\nString Not Found"); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String integer_String, last_three_chars, my_new_str, my_second_str; int integer_value, offset, end_offset; double float_value; integer_String = "12345"; last_three_chars = Str.substr(integer_String, Str.len(integer_String) - 3, 3); //="345" integer_value = Str.strToInt(integer_String); //= 12345 my_new_str = Str.strNew(32); my_new_str = last_three_chars + ".05"; //= "345.05" float_value = Str.strToDouble(my_new_str); //= 345.05 my_second_str = Str.copy(my_new_str); //= "345.05" offset = Str.findSubString(my_new_str, "345"); if (offset >= 0){ if (Str.equal(my_new_str, my_second_str) == 1){ OConsole.oprint("This really should OConsole.oprint\n"); } end_offset = Str.findLastSubString(my_new_str, "345"); if (end_offset != offset){ OConsole.oprint("This should never happen\n"); } else { OConsole.oprint("This also really should OConsole.oprint\n"); } } else { OConsole.oprint("\nString Not Found"); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int date; String message; date = OCalendar.today(); message = "Todays Julian Date is " + Str.intToStr(date); OConsole.oprint("\n" + message); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double quantity; String message; quantity = 12120.0195; //Without precision message = "Trader1 has nominated " + Str.doubleToStr(quantity) + " MMBTU"; OConsole.oprint("\n" + message); //With Precision message = "Trader1 has nominated " + Str.doubleToStr(quantity, 2) + " MMBTU"; OConsole.oprint("\n" + message); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { private static final double DOUBLE_ERROR = 0; public void execute(IContainerContext context) throws OException { String integer_string, last_three_chars, my_new_str, my_second_str; int offset, end_offset, integer_value; double float_value; integer_string = "12345"; if (Str.isInt(integer_string) != 0){ integer_value = Str.strToInt(integer_string); } else { integer_value = -1; } last_three_chars = Str.substr(integer_string, Str.len(integer_string) - 3, 3); my_new_str = Str.strNew(); my_new_str = last_three_chars + ".05"; if (Str.isDouble(my_new_str) != 0){ float_value = Str.strToDouble(my_new_str); } else { float_value = DOUBLE_ERROR; } my_second_str = Str.copy(my_new_str); offset = Str.findSubString(my_new_str, "345"); if (offset >= 0){ if (Str.equal(my_new_str, my_second_str) == 0){ OConsole.oprint("This really should OConsole.oprint\n"); } end_offset = Str.findLastSubString(my_new_str, "345"); if (end_offset != offset){ OConsole.oprint("This should never happen\n"); } else { OConsole.oprint("This also really should OConsole.oprint\n"); } } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String integer_String, last_three_chars, my_new_str, my_second_str; int integer_value, offset, end_offset; double float_value; integer_String = "12345"; last_three_chars = Str.substr(integer_String, Str.len(integer_String) - 3, 3); //="345" integer_value = Str.strToInt(integer_String); //= 12345 my_new_str = Str.strNew(); my_new_str = last_three_chars + ".05"; //= "345.05" float_value = Str.strToDouble(my_new_str, 0); //= 345.05 my_second_str = Str.copy(my_new_str); //= "345.05" offset = Str.findSubString(my_new_str, "345"); if (offset >= 0){ if (Str.equal(my_new_str, my_second_str) == 1){ OConsole.oprint("This really should OConsole.oprint\n"); } end_offset = Str.findLastSubString(my_new_str, "345"); if (end_offset != offset){ OConsole.oprint("This should never happen\n"); } else { OConsole.oprint("This also really should OConsole.oprint\n"); } } else { OConsole.oprint("\nString Not Found"); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String word1, word2, return_String, concat, lower, upper; word1 = "Hello"; word2 = " World"; concat = Str.concat(word1, word2); lower = Str.toLower(concat); upper = Str.toUpper(concat); OConsole.oprint("\n" + lower); OConsole.oprint("\n" + upper); //Compare Strings if (Str.equal(lower, upper) == 1){ return_String = "equal"; } else { return_String = "not equal"; } OConsole.oprint("\nWhen I look at both sentences they are " + return_String); //Compare Strings ignore case if (Str.iEqual(lower, upper) == 1){ return_String = "equal"; } else { return_String = "not equal"; } OConsole.oprint("\nWhen I look at both sentences(ignoring case) they are " + return_String); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint(Str.count("Primary|Secondary|Tertiary", "ary")); // will OConsole.oprint '3'. } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String alphabet, result; alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"; //Find letters between E and P result = Str.field(alphabet, "EP", 2); OConsole.oprint("\nFound: [" + result + "]\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String what_str, from_str, where_str, reference, stripped_str; int ins_type; Table ab_tran; Double position; what_str = "tran_num, reference, ins_type, position"; from_str = "ab_tran"; where_str = "tran_status = 3 and trade_flag = 1"; ab_tran = Table.tableNew(); DBaseTable.loadFromDbWithSQL(ab_tran, what_str, from_str, where_str); ab_tran.setColFormatAsNotnlAcct("position", Util.NOTNL_WIDTH, Util.NOTNL_PREC, COL_FORMAT_BASE_ENUM.BASE_NONE.toInt()); ab_tran.setColName(3, "original_position"); for (int x = 1; x <= ab_tran.getNumRows(); x++) { reference = ab_tran.getString("reference", x); stripped_str = Str.stripBlanks(reference); ab_tran.setString("reference", x, stripped_str); ins_type = ab_tran.getInt("ins_type",x); if (ins_type == INS_TYPE_ENUM.interest_rate_swap.toInt()){ position = ab_tran.getDouble("original_position",x); position = Math.abs(position); ab_tran.setDouble("original_position",x, position); } if (ins_type == INS_TYPE_ENUM.quanto_swap.toInt()){ ab_tran.delRow(x); x--; continue; } } ab_tran.printTableDumpToFile("tran_report.txt"); ab_tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, append; Table tblInner = Table.tableNew("String Table"); String strValue, filename; OConsole.oprint("\n"); tblInner.addCol("Strings", COL_TYPE_ENUM.COL_STRING); tblInner.addNumRows(3); tblInner.setString(1, 1, "OpenJVS_Example1"); tblInner.setString(1, 2, ""); tblInner.setString(1, 3, "OpenJVS_Example3"); filename = "C:\\OpenJVS_Example.txt"; append = 0; num_rows = tblInner.getNumRows(); for (int i = 0; i <= num_rows; i++){ strValue = tblInner.getString(1, i); if (Str.isNotEmpty(strValue) == 1 && Str.containsSubString(strValue, "OpenJVS") == 1){ OConsole.oprint("\n Writing to file String containing OpenJVS from row: " + i); Str.printToFile(filename, strValue + "\n", append); append = 1; //Append from now on } else if (Str.isEmpty(strValue) == 1){ OConsole.oprint("\n***Found empty String in row: " + i); } } //Clear String holder strValue = ""; //Read in String from file and replace carriage returns with spaces strValue = Str.pureString(Str.readFromFile(filename)); if (Str.isNull(strValue) == 0 && Str.isNotEmpty(strValue) == 1){ OConsole.oprint("\nRetrieved String => [" + strValue + "] from " + filename); } else { OConsole.oprint("\nRecieved no String from " + filename); } tblInner.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { // This example must be run as a post-process operations service script triggered by a nomination booking public void execute(IContainerContext context) throws OException { Nomination nom; Transaction tran; int side, seq, new_seq; String str; Table argt = Util.NULL_TABLE; nom = Nomination.getNom(1); tran = argt.getTran("tran", 1); side = argt.getInt("side", 1); seq = argt.getInt("seq", 1); // update volume calc type in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Volume Calc Type I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // update pay/rec in the first freight str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Pay/Rec I"); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // the number of freight must be synchronized with prenom script new_seq = seq; str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party II"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party II", "Freight Rate II", "Volume Calc Type II", "Pay/Rec II"); } str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, "Freight Counter Party III"); if (0 == Str.isEmpty(str)){ new_seq = new_seq + 1; add_freight(nom, tran, side, seq, new_seq, "Freight Counter Party III", "Freight Rate III", "Volume Calc Type III", "Pay/Rec III"); } Util.exitSucceed(); } int add_freight(Nomination nom, Transaction tran, int side, int model_seq, int seq, String party_name, String rate_name, String vct_name, String pay_rec_name) throws OException{ int ret, delivery_id; String str; delivery_id = nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()); ret = tran.groupAdd(TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), side, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), model_seq, delivery_id, 0, -1); if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()!=ret) return ret; // Set counter party str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, party_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_COUNTERPARTY.toInt(), side, "", str, seq); // Set Fee(Rate) str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, rate_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE.toInt(), side, "", str, seq); // Set volume calc type str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, vct_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_FEE_CALC_TYPE.toInt(), side, "", str, seq); // Set Pay/Rec str = nom.getField(NOMF_FIELD.NOMF_NOMINATION_INFO.toInt(), 0, pay_rec_name); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_PAY_REC.toInt(), side, "", str, seq); // Toggle Volume filed ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "Actual", seq); ret = tran.setField(TRANF_FIELD.TRANF_FEE_PARM_VOLUME.toInt(), side, "", "BAV", seq); return ret; } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output; int date, time; ODateTime ptr_date_time; date = 37698; // 20 March 2003 time = 79261; // 10:01:01 PM ptr_date_time = ODateTime.dtNew(); ptr_date_time.setDate(date); ptr_date_time.setTime(time); OConsole.oprint("\n\n ----------- date/time displays --------------\n"); output = Str.dtToString(ptr_date_time); OConsole.oprint("\n 1) " + output); ptr_date_time.destroy(); } } // Produces: // ----------- date/time displays -------------- // // 1) 20/03/03 10:01:01 PM
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output; int date, time; ODateTime ptr_date_time; date = 37698; // 20 March 2003 time = 79261; // 10:01:01 PM ptr_date_time = ODateTime.dtNew(); ptr_date_time.setDate(date); ptr_date_time.setTime(time); OConsole.oprint("\n\n ----------- date/time displays --------------\n"); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_DEFAULT.toInt()); OConsole.oprint("\n 1) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_DIFF.toInt()); OConsole.oprint("\n 2) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_DMLY_NOSLASH.toInt()); OConsole.oprint("\n 3) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_DMY_NOSLASH.toInt()); OConsole.oprint("\n 4) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_IMM.toInt()); OConsole.oprint("\n 5) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_ISO8601.toInt()); OConsole.oprint("\n 6) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_ISO8601_EXTENDED.toInt()); OConsole.oprint("\n 7) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_MDSY_SLASH.toInt()); OConsole.oprint("\n 8) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_MDY_SLASH.toInt()); OConsole.oprint("\n 9) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_MINIMAL.toInt()); OConsole.oprint("\n 10) " + output); ptr_date_time.destroy(); } } // Produces: // ----------- date/time displays -------------- // // 1) Format Error 10:01:01 PM // 2) 104 y 10:01:01 PM // 3) 20-Mar-2003 10:01:01 PM // 4) 20-Mar-03 10:01:01 PM // 5) Mar-03 10:01:01 PM // 6) 20030320 10:01:01 PM // 7) 2003-03-20 10:01:01 PM // 8) 20/03/03 10:01:01 PM // 9) 20/03/2003 10:01:01 PM
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output; int date, time; ODateTime ptr_date_time; date = 37698; // 20 March 2003 time = 79261; // 10:01:01 PM ptr_date_time = ODateTime.dtNew(); ptr_date_time.setDate(date); ptr_date_time.setTime(time); OConsole.oprint("\n\n ----------- date/time displays --------------\n"); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_DEFAULT.toInt(), TIME_FORMAT.TIME_FORMAT_HM.toInt()); OConsole.oprint("\n 1) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_DIFF.toInt(), TIME_FORMAT.TIME_FORMAT_HM24.toInt()); OConsole.oprint("\n 2) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_DMLY_NOSLASH.toInt(), TIME_FORMAT.TIME_FORMAT_HM24_END.toInt()); OConsole.oprint("\n 3) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_DMY_NOSLASH.toInt(), TIME_FORMAT.TIME_FORMAT_HMS.toInt()); OConsole.oprint("\n 4) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_IMM.toInt(), TIME_FORMAT.TIME_FORMAT_HMS24.toInt()); OConsole.oprint("\n 5) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_ISO8601.toInt(), TIME_FORMAT.TIME_FORMAT_HMS24_END.toInt()); OConsole.oprint("\n 6) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_ISO8601_EXTENDED.toInt(), TIME_FORMAT.TIME_FORMAT_ISO8601.toInt()); OConsole.oprint("\n 7) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_MDSY_SLASH.toInt(), TIME_FORMAT.TIME_FORMAT_ISO8601.toInt()); OConsole.oprint("\n 8) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_MDY_SLASH.toInt(), TIME_FORMAT.TIME_FORMAT_ISO8601.toInt()); OConsole.oprint("\n 9) " + output); output = Str.dtToString(ptr_date_time, DATE_FORMAT.DATE_FORMAT_MINIMAL.toInt(), TIME_FORMAT.TIME_FORMAT_ISO8601.toInt()); OConsole.oprint("\n 10) " + output); ptr_date_time.destroy(); } } // Produces: // ----------- date/time displays -------------- // // 1) Format Error 10:01 PM // 2) 104 y 22:01 // 3) 20-Mar-2003 22:01 // 4) 20-Mar-03 10:01:01 PM // 5) Mar-03 22:01:01 // 6) 20030320 22:01:01 // 7) 2003-03-20 10:01:01 PM // 8) 20/03/03 10:01:01 PM // 9) 20/03/2003 10:01:01 PM
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows; Table tblInner = Table.tableNew("String Table"); String strValue, filename; OConsole.oprint("\n"); tblInner.addCol("Strings", COL_TYPE_ENUM.COL_STRING); tblInner.addNumRows(3); tblInner.setString(1, 1, "OpenJVS_Example1"); tblInner.setString(1, 2, ""); tblInner.setString(1, 3, "OpenJVS_Example3"); filename = "C:\\OpenJVS_Example.txt"; num_rows = tblInner.getNumRows(); for (int i = 0; i <= num_rows; i++){ strValue = tblInner.getString(1, i); if (Str.isNotEmpty(strValue) == 1 && Str.containsSubString(strValue, "OpenJVS") == 1){ OConsole.oprint("\n Writing to file String containing OpenJVS from row: " + i); Str.printToFile(filename, strValue + "\n"); append = 1; //Append from now on } else if (Str.isEmpty(strValue) == 1){ OConsole.oprint("\n***Found empty String in row: " + i); } } //Clear String holder strValue = ""; //Read in String from file and replace carriage returns with spaces strValue = Str.pureString(Str.readFromFile(filename)); if (Str.isNull(strValue) == 0 && Str.isNotEmpty(strValue) == 1){ OConsole.oprint("\nRetrieved String => [" + strValue + "] from " + filename); } else { OConsole.oprint("\nRecieved no String from " + filename); } tblInner.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String message_str; XString xstring; xstring = Str.xstringNew(); for (int i = 1; i <= 5; i++){ Str.xstringAppend(xstring, "message " + i + " - for test only!\n"); message_str = Str.xstringGetString(xstring); OConsole.oprint("\n" + message_str); } Str.xstringDestroy(xstring); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double test_number; int test_integer; String test_format; // 1,000.1235 test_number = 1000.12345; test_format = Str.formatAsNotnl(test_number, Util.NOTNL_WIDTH, 4); OConsole.oprint("\nNotnl: " + test_format + "\n"); // 1,000.12 test_format = Str.formatAsNotnlCcy(test_number, -1, -1, Util.NOTNL_WIDTH, -1); OConsole.oprint("Notnl Currency: " + test_format + "\n"); // (1000.12) test_number = -1000.12345; test_format = Str.formatAsNotnlAcct(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Notnl Acct: " + test_format + "\n"); // 1000.12 test_number = 1000.12345; test_format = Str.formatAsDouble(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Double: " + test_format + "\n"); // 3.45 test_number = 0.0345; test_format = Str.formatAsRate(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Rate: " + test_format + "\n"); // 3.5% test_format = Str.formatAsPercent(test_number, 1); OConsole.oprint("Percent: " + test_format + "\n"); // 2.5BPS test_number = 0.00025; test_format = Str.formatAsBps(test_number, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("Bps: " + test_format + "\n"); // 100 and 1/32nd test_number = 1.0003125; test_format = Str.formatAs32nd(test_number); OConsole.oprint("32nd: " + test_format + "\n"); // 100 and 1/64th test_number = 1.00015625; test_format = Str.formatAs64th(test_number); OConsole.oprint("64th: " + test_format + "\n"); // 100 and 1/128th test_number = 1.000078125; test_format = Str.formatAs128th(test_number); OConsole.oprint("128th: " + test_format + "\n"); // 30days = 1m test_integer = 30; test_format = Str.formatAsPymtPeriod(test_integer); OConsole.oprint("PymtPeriod: " + test_format + "\n"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String string_value; double output_value_d; int output_value_i; string_value = "1k"; output_value_d = Str.inputAsNotnl(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "1000.50"; output_value_d = Str.inputAsDouble(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "5.250"; output_value_d = Str.inputAsRate(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "10"; output_value_d = Str.inputAsBps(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "101-16"; output_value_d = Str.inputAs32nd(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "101\32"; output_value_d = Str.inputAs64th(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "101~64"; output_value_d = Str.inputAs128th(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_d); string_value = "6m"; output_value_i = Str.inputAsPymtPeriod(string_value); OConsole.oprint("Input value " + string_value + " output value " + output_value_i); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PropertyStringToTableTest implements IScript { public void execute(IContainerContext context) throws OException { Table dataTable = Util.NULL_TABLE; switch (ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())) { case UDW_INIT_ACTION: { dataTable = Table.tableNew("dataTable"); dataTable.addCol("test_1", COL_TYPE_ENUM.COL_STRING, "- Test -"); dataTable.setString(1, dataTable.addRow(), "edit=true; menu=stringoptions(multiselect); click=true"); dataTable.scriptDataAddWidget("button", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=680,y=15,h=25,w=150", "label=Show Table"); Table props = UserDataWorksheet.initProperties(); UserDataWorksheet.setAllTables(dataTable, props, Util.NULL_TABLE); break; } case UDW_EDIT_ACTION: { dataTable = UserDataWorksheet.getData(); switch (ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent())) { case UDW_CUSTOM_BUTTON_EVENT: { String propertyString = dataTable.getString("test_1", 1); // The property table that is returned needs to be disposed Table propertyTable = Str.propertyStringToTable(propertyString); if (propertyTable != null) { propertyTable.viewTable(); } propertyTable.dispose(); } break; } break; } } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // 97.0000 double testNumber = .03; String testFormat = Str.formatAs100MinusRate(testNumber, Util.NOTNL_WIDTH, Util.NOTNL_PREC); OConsole.oprint("\n100 Minus Rate: " + testFormat + "\n"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // 0.03 String stringValue = "97"; double outputValue = Str.inputAs100MinusRate(stringValue); OConsole.oprint("Input value " + stringValue + "; output value " + outputValue); } }
```

## Provenance

Embedded pages: `Str.html`, `Str_1.html`
