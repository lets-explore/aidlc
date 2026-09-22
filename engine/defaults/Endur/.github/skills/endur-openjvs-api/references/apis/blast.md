# Blast

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Blast extends java.lang.Object`

This class provides functionality for dealing with Blast (OpenLink test tool)

## Constructors

### `Blast`

```java
public Blast()
```

No description documented.

## Methods

### `argTable`

```java
public static Table argTable() throws OException
```

argTable should be used in OpenJVS scripts specifically written to be called from a BLAST test case. It returns the table pointer containing the BLAST token/value pairs passed to and from the script and the BLAST test case. This table will contain two columns named "token" and "value", both are string columns. This function should be used in OpenJVS scripts specifically written to be called from a BLAST test case. Requires a BLAST License in addition to AB_AUTOMATED_TEST=TRUE environment variable.

**Returns:** Returns the table pointer containing the BLAST token/value pairs passed to and from the script and the BLAST test case. The table returned by this function is a non-freeable table and should not be destroyed.

**Throws**
- OException

**AvsFunction:** SCRIPT_BLAST_ArgTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table args = Blast.argTable (); args.viewTable(); } }

### `findToken`

```java
public static int findToken(java.lang.String token) throws OException
```

findToken should be used in OpenJVS scripts specifically written to be called from a BLAST test case. It returns the row number where the BLAST token was found in the token/value pairs from the BLAST test case. This function should be used in OpenJVS scripts specifically written to be called from a BLAST test case. Requires BLAST License in addition to AB_AUTOMATED_TEST=TRUE environment variable.

**Parameters**
- token - token string to be found in the token/value pairs passed in from the BLAST test case.

**Returns:** Returns the row number where the BLAST token was found in the token/value pairs. Returns NOT_FOUND when the token does not exist.

**Throws**
- OException

**AvsFunction:** SCRIPT_BLAST_FindToken

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int found = Blast.findToken ("Price"); if (found != Util.NOT_FOUND) { // do something } else { // do something else } } }

### `getToken`

```java
public static java.lang.String getToken(java.lang.String token) throws OException
```

getToken should be used in OpenJVS scripts specifically written to be called from a BLAST test case. It returns the string value of the specified BLAST token if found in the token/value pairs from the BLAST test case. This function should be used in OpenJVS scripts specifically written to be called from a BLAST test case. Requires BLAST License in addition to AB_AUTOMATED_TEST=TRUE environment variable.

**Parameters**
- token - token string to be found in the token/value pairs passed in from the BLAST test case.

**Returns:** Returns the string value of the BLAST token if found in the token/value pairs. Returns NULL_STRING when the token does not exist.

**Throws**
- OException

**AvsFunction:** SCRIPT_BLAST_GetToken

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String value = Blast.getToken ("Price"); if (value != NULL_STRING) { // do something } else { // do something else } } }

### `getTokenInt`

```java
public static int getTokenInt(java.lang.String token) throws OException
```

getTokenInt should be used in OpenJVS scripts specifically written to be called from a BLAST test case. It returns the integer value of the specified BLAST token if found in the token/value pairs from the BLAST test case. This function should be used in OpenJVS scripts specifically written to be called from a BLAST test case. Security: Requires BLAST License in addition to AB_AUTOMATED_TEST=TRUE environment variable.

**Parameters**
- token - token string to be found in the token/value pairs passed in from the BLAST test case.

**Returns:** Returns the integer value of the BLAST token if found in the token/value pairs. Returns 0 when the token does not exist. Note: All values are stored as strings in the BLAST token/value pairs. This function converts the string to an integer value.

**Throws**
- OException

**AvsFunction:** SCRIPT_BLAST_GetTokenInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if(Blast.findToken ("DealNum") != 0) { int deal_num = Blast.getTokenInt ("DealNum"); } } }

### `getTokenDouble`

```java
public static double getTokenDouble(java.lang.String token) throws OException
```

getTokenDouble should be used in OpenJVS scripts specifically written to be called from a BLAST test case. It returns the double value of the specified BLAST token if found in the token/value pairs from the BLAST test case. This function should be used in OpenJVS scripts specifically written to be called from a BLAST test case. Security: Requires BLAST License in addition to AB_AUTOMATED_TEST=TRUE environment variable.

**Parameters**
- token - token string to be found in the token/value pairs passed in from the BLAST test case.

**Returns:** Returns the double value of the BLAST token if found in the token/value pairs. Returns 0.0 when the token does not exist. Note: All values are stored as strings in the BLAST token/value pairs. This function converts the string to double precision value.

**Throws**
- OException

**AvsFunction:** SCRIPT_BLAST_GetTokenDouble

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if(Blast.findToken ("Price") != 0) { double price = Blast.getTokenDouble ("Price"); } } }

### `getTokenTable`

```java
public static Table getTokenTable(java.lang.String token) throws OException
```

getTokenTable should be used in OpenJVS scripts specifically written to be called from a BLAST test case. It returns a table containing the rows and columns of data values represented by the specified BLAST token if found in the token/value pairs from the BLAST test case. The caller should destroy the returned table when done. This function should be used in OpenJVS scripts specifically written to be called from a BLAST test case. Security: Requires BLAST License in addition to AB_AUTOMATED_TEST=TRUE environment variable.

**Parameters**
- token - token string to be found in the token/value pairs passed in from the BLAST test case.

**Returns:** Returns the table containing values as a result of decoding the of the BLAST token if found in the token/value pairs. Returns NULL_TABLE when the token does not exist. Returns a table with no columns and no rows when a non-grid token is supplied. Note: All values are stored as strings in the BLAST token/value pairs. This function decodes the string to form a table.

**Throws**
- OException

**AvsFunction:** SCRIPT_BLAST_GetTokenTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if(Blast.findToken (" PriceGrid") != 0) { Table prices = Blast.getTokenTable (" PriceGrid"); prices.destroy(); } } }

### `tokenIsGrid`

```java
public static int tokenIsGrid(java.lang.String token) throws OException
```

tokenIsGrid should be used in OpenJVS scripts specifically written to be called from a BLAST test case. It returns TRUE when the indicated token is found and contains a grid string. FALSE is returned if the token is not found or the token refers to a value that is not a grid string. When tokenIsGrid () returns TRUE, the caller may subsequently call getTokenTable () on the token. This function should be used in OpenJVS scripts specifically written to be called from a BLAST test case. Security: Requires BLAST License in addition to AB_AUTOMATED_TEST=TRUE environment variable.

**Parameters**
- token - token string to be found in the token/value pairs passed in from the BLAST test case.

**Returns:** Returns TRUE when the indicated token is found and contains a grid string. Returns FALSE when the indicated token is not found or does not contain a grid string.

**Throws**
- OException

**AvsFunction:** SCRIPT_BLAST_TokenIsGrid

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if(Blast.tokenIsGrid (" mygrid") != 0) { Table mytable = Blast.getTokenTable (" mygrid"); mytable.destroy(); } } }

### `setToken`

```java
public static int setToken(java.lang.String token, java.lang.String value) throws OException
```

setToken should be used in OpenJVS scripts specifically written to be called from a BLAST test case. It sets the specified value for the indicated token. A new token will be created if the token does not already exist. This function returns the row number where the BLAST token was found or created in the token/value pairs from the BLAST test case. This function should be used in OpenJVS scripts specifically written to be called from a BLAST test case. Requires BLAST License in addition to AB_AUTOMATED_TEST=TRUE environment variable.

**Parameters**
- token - token string to be found or created in the token/value pairs passed in from the BLAST test case.
- value - string value to be stored in the token.

**Returns:** Returns the row number where the BLAST token was found or created in the token/value pairs. Returns NOT_FOUND when the token could not be set.

**Throws**
- OException

**AvsFunction:** SCRIPT_BLAST_SetToken

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.setToken ("NewPrice", "5.7"); } }

### `setTokenInt`

```java
public static int setTokenInt(java.lang.String token, int value) throws OException
```

setTokenInt should be used in OpenJVS scripts specifically written to be called from a BLAST test case. It sets the specified integer value for the indicated token. A new token will be created if the token does not already exist. This function returns the row number where the BLAST token was found or created in the token/value pairs from the BLAST test case. This function should be used in OpenJVS scripts specifically written to be called from a BLAST test case. Security: Requires BLAST License in addition to AB_AUTOMATED_TEST=TRUE environment variable.

**Parameters**
- token - token string to be found or created in the token/value pairs passed in from the BLAST test case.
- value - integer value to be stored in the token. All values are stored as strings in the BLAST token/value pairs. The integer value will be converted to a string before storing in the token/value pairs.

**Returns:** Returns the row number where the BLAST token was found or created in the token/value pairs. Returns NOT_FOUND when the token could not be set.

**Throws**
- OException

**AvsFunction:** SCRIPT_BLAST_SetTokenInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.setTokenInt ("DealNum", 57123); } }

### `setTokenDouble`

```java
public static int setTokenDouble(java.lang.String token, double value) throws OException
```

setTokenDouble should be used in OpenJVS scripts specifically written to be called from a BLAST test case. It sets the specified double precision value for the indicated token. A new token will be created if the token does not already exist. This function returns the row number where the BLAST token was found or created in the token/value pairs from the BLAST test case. This function should be used in OpenJVS scripts specifically written to be called from a BLAST test case. Security: Requires BLAST License in addition to AB_AUTOMATED_TEST=TRUE environment variable.

**Parameters**
- token - token string to be found or created in the token/value pairs passed in from the BLAST test case.
- value - double precision value to be stored in the token. All values are stored as strings in the BLAST token/value pairs. The double value will be converted to a string before storing in the token/value pairs.

**Returns:** Returns the row number where the BLAST token was found or created in the token/value pairs. Returns NOT_FOUND when the token could not be set.

**Throws**
- OException

**AvsFunction:** SCRIPT_BLAST_SetTokenDouble

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.setTokenDouble ("Rate", 2.03); } }

### `setTokenTable`

```java
public static int setTokenTable(java.lang.String token, Table value) throws OException
```

setTokenTable should be used in OpenJVS scripts specifically written to be called from a BLAST test case. It converts the specified table to a grid string, then sets the value for the indicated token to the grid string. A new token will be created if the token does not already exist. This function returns the row number where the BLAST token was found or created in the token/value pairs from the BLAST test case. This function should be used in OpenJVS scripts specifically written to be called from a BLAST test case. Security: Requires BLAST License in addition to AB_AUTOMATED_TEST=TRUE environment variable.

**Parameters**
- token - token string to be found or created in the token/value pairs passed in from the BLAST test case.
- value - Table pointer containing rows and columns of types COL_TYPE_ENUM.COL_INT, COL_TYPE_ENUM.COL_DOUBLE, COL_TYPE_ENUM.COL_STRING to be stored as a grid string for the specified token. All values are stored as strings in the BLAST token/value pairs. The table will be converted to a grid string before storing in the token/value pairs.

**Returns:** Returns the row number where the BLAST token was found or created in the token/value pairs. Returns NOT_FOUND when the token could not be set.

**Throws**
- OException

**AvsFunction:** SCRIPT_BLAST_SetTokenTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t = derive_some_table(); Blast.setTokenTable (" save", t); t.destroy(); } }

### `logMsg`

```java
public static int logMsg(java.lang.String msg) throws OException
```

BLAST_LogToken should be used in OpenJVS scripts specifically written to be called from a BLAST test case. This function creates a new log message token containing the indicated message string as its value. It returns the row number where the BLAST token was added in the token/value pairs from the BLAST test case. All log messages will be inserted into the BLAST report log once control returns to BLAST (after execution completes for current OpenJVS script). This function should be used in OpenJVS scripts specifically written to be called from a BLAST test case. Requires BLAST License in addition to AB_AUTOMATED_TEST=TRUE environment variable.

**Parameters**
- msg - message string to be used as the value for the newly created log message token.

**Returns:** Returns the row number where the BLAST log message token was created in the token/value pairs. Returns NOT_FOUND when unable to add the log message.

**Throws**
- OException

**AvsFunction:** SCRIPT_BLAST_LogMsg

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.logMsg ("Starting OpenJvs Test Script"); // do something Blast.logMsg ("Ending OpenJvs Test Script"); } }

### `logMsgPassed`

```java
public static int logMsgPassed(java.lang.String comment) throws OException
```

BLAST_LogToken should be used in OpenJVS scripts specifically written to be called from a BLAST test case. This function creates a new FAILED log message token containing the specified comment along with the expected and actual values if specified. It returns the row number where the BLAST token was added in the token/value pairs from the BLAST test case. All log messages will be inserted into the BLAST report log once control returns to BLAST (after execution completes for current OpenJVS script). This function should be used in OpenJVS scripts specifically written to be called from a BLAST test case. Requires BLAST License in addition to AB_AUTOMATED_TEST=TRUE environment variable.

**Parameters**
- comment -

**Returns:** Returns the row number where the BLAST log message token was created in the token/value pairs. Returns NOT_FOUND when unable to add the log message.

**Throws**
- OException

**AvsFunction:** SCRIPT_BLAST_LogMsgPassed

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.logMsgPassed ("Tran Status Ok"); } }

### `logMsgPassed`

```java
public static int logMsgPassed(java.lang.String comment, java.lang.String expected_value) throws OException
```

BLAST_LogToken should be used in OpenJVS scripts specifically written to be called from a BLAST test case. This function creates a new PASSED log message token containing the specified comment along with the expected and actual values if specified. It returns the row number where the BLAST token was added in the token/value pairs from the BLAST test case. All log messages will be inserted into the BLAST report log once control returns to BLAST (after execution completes for current OpenJVS script). This function should be used in OpenJVS scripts specifically written to be called from a BLAST test case. Requires BLAST License in addition to AB_AUTOMATED_TEST=TRUE environment variable.

**Parameters**
- comment - Comment string to be logged
- expected_value - 0 - String containing the expected value

**Returns:** Returns the row number where the BLAST log message token was created in the token/value pairs. Returns NOT_FOUND when unable to add the log message.

**Throws**
- OException

**AvsFunction:** SCRIPT_BLAST_LogMsgPassed

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.logMsgPassed ("Tran Status Ok", "New"); } }

### `logMsgPassed`

```java
public static int logMsgPassed(java.lang.String comment, java.lang.String expected_value, java.lang.String actual_value) throws OException
```

BLAST_LogToken should be used in OpenJVS scripts specifically written to be called from a BLAST test case. This function creates a new PASSED log message token containing the specified comment along with the expected and actual values if specified. It returns the row number where the BLAST token was added in the token/value pairs from the BLAST test case. All log messages will be inserted into the BLAST report log once control returns to BLAST (after execution completes for current OpenJVS script). This function should be used in OpenJVS scripts specifically written to be called from a BLAST test case. Requires BLAST License in addition to AB_AUTOMATED_TEST=TRUE environment variable.

**Parameters**
- comment - Comment string to be logged
- expected_value - 0 - String containing the expected value
- actual_value - 0 - String containng the actual value

**Returns:** Returns the row number where the BLAST log message token was created in the token/value pairs. Returns NOT_FOUND when unable to add the log message.

**Throws**
- OException

**AvsFunction:** SCRIPT_BLAST_LogMsgPassed

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.logMsgPassed ("Tran Status Ok", "New", "Validated"); } }

### `logMsgFailed`

```java
public static int logMsgFailed(java.lang.String comment) throws OException
```

BLAST_LogToken should be used in OpenJVS scripts specifically written to be called from a BLAST test case. This function creates a new FAILED log message token containing the specified comment along with the expected and actual values if specified. It returns the row number where the BLAST token was added in the token/value pairs from the BLAST test case. All log messages will be inserted into the BLAST report log once control returns to BLAST (after execution completes for current OpenJVS script). This function should be used in OpenJVS scripts specifically written to be called from a BLAST test case. Requires BLAST License in addition to AB_AUTOMATED_TEST=TRUE environment variable.

**Parameters**
- comment - Comment string to be logged

**Returns:** Returns the row number where the BLAST log message token was created in the token/value pairs. Returns NOT_FOUND when unable to add the log message.

**Throws**
- OException

**AvsFunction:** SCRIPT_BLAST_LogMsgFailed

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.logMsgFailed ("Tran Status BAD"); } }

### `logMsgFailed`

```java
public static int logMsgFailed(java.lang.String comment, java.lang.String expected_value) throws OException
```

BLAST_LogToken should be used in OpenJVS scripts specifically written to be called from a BLAST test case. This function creates a new FAILED log message token containing the specified comment along with the expected and actual values if specified. It returns the row number where the BLAST token was added in the token/value pairs from the BLAST test case. All log messages will be inserted into the BLAST report log once control returns to BLAST (after execution completes for current OpenJVS script). This function should be used in OpenJVS scripts specifically written to be called from a BLAST test case. Requires BLAST License in addition to AB_AUTOMATED_TEST=TRUE environment variable.

**Parameters**
- comment - Comment string to be logged
- expected_value - 0 - String containing the expected value

**Returns:** Returns the row number where the BLAST log message token was created in the token/value pairs. Returns NOT_FOUND when unable to add the log message.

**Throws**
- OException

**AvsFunction:** SCRIPT_BLAST_LogMsgFailed

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.logMsgFailed ("Tran Status BAD", "New"); } }

### `logMsgFailed`

```java
public static int logMsgFailed(java.lang.String comment, java.lang.String expected_value, java.lang.String actual_value) throws OException
```

BLAST_LogToken should be used in OpenJVS scripts specifically written to be called from a BLAST test case. This function creates a new FAILED log message token containing the specified comment along with the expected and actual values if specified. It returns the row number where the BLAST token was added in the token/value pairs from the BLAST test case. All log messages will be inserted into the BLAST report log once control returns to BLAST (after execution completes for current OpenJVS script). This function should be used in OpenJVS scripts specifically written to be called from a BLAST test case. Requires BLAST License in addition to AB_AUTOMATED_TEST=TRUE environment variable.

**Parameters**
- comment - Comment string to be logged
- expected_value - 0 - String containing the expected value
- actual_value - 0 - String containng the actual value

**Returns:** Returns the row number where the BLAST log message token was created in the token/value pairs. Returns NOT_FOUND when unable to add the log message.

**Throws**
- OException

**AvsFunction:** SCRIPT_BLAST_LogMsgFailed

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.logMsgFailed ("Tran Status BAD", "New", "Validated"); } }

### `logMsgTerminated`

```java
public static int logMsgTerminated(java.lang.String comment) throws OException
```

BLAST_LogToken should be used in OpenJVS scripts specifically written to be called from a BLAST test case. This function creates a new TERMINATED log message token containing the specified comment along with the expected and actual values if specified. It returns the row number where the BLAST token was added in the token/value pairs from the BLAST test case. All log messages will be inserted into the BLAST report log once control returns to BLAST (after execution completes for current OpenJVS script). This function should be used in OpenJVS scripts specifically written to be called from a BLAST test case. Requires BLAST License in addition to AB_AUTOMATED_TEST=TRUE environment variable.

**Parameters**
- comment - Comment string to be logged

**Returns:** Returns the row number where the BLAST log message token was created in the token/value pairs. Returns NOT_FOUND when unable to add the log message.

**Throws**
- OException

**AvsFunction:** SCRIPT_BLAST_LogMsgTerminated

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.logMsgTerminated ("Tran Status - Fatal Error"); } }

### `logMsgTerminated`

```java
public static int logMsgTerminated(java.lang.String comment, java.lang.String expected_value) throws OException
```

BLAST_LogToken should be used in OpenJVS scripts specifically written to be called from a BLAST test case. This function creates a new TERMINATED log message token containing the specified comment along with the expected and actual values if specified. It returns the row number where the BLAST token was added in the token/value pairs from the BLAST test case. All log messages will be inserted into the BLAST report log once control returns to BLAST (after execution completes for current OpenJVS script). This function should be used in OpenJVS scripts specifically written to be called from a BLAST test case. Requires BLAST License in addition to AB_AUTOMATED_TEST=TRUE environment variable.

**Parameters**
- comment - Comment string to be logged
- expected_value - 0 - String containing the expected value

**Returns:** Returns the row number where the BLAST log message token was created in the token/value pairs. Returns NOT_FOUND when unable to add the log message.

**Throws**
- OException

**AvsFunction:** SCRIPT_BLAST_LogMsgTerminated

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.logMsgTerminated ("Tran Status - Fatal Error", "New"); } }

### `logMsgTerminated`

```java
public static int logMsgTerminated(java.lang.String comment, java.lang.String expected_value, java.lang.String actual_value) throws OException
```

BLAST_LogToken should be used in OpenJVS scripts specifically written to be called from a BLAST test case. This function creates a new TERMINATED log message token containing the specified comment along with the expected and actual values if specified. It returns the row number where the BLAST token was added in the token/value pairs from the BLAST test case. All log messages will be inserted into the BLAST report log once control returns to BLAST (after execution completes for current OpenJVS script). This function should be used in OpenJVS scripts specifically written to be called from a BLAST test case. Requires BLAST License in addition to AB_AUTOMATED_TEST=TRUE environment variable.

**Parameters**
- comment - Comment string to be logged
- expected_value - 0 - String containing the expected value
- actual_value - 0 - String containng the actual value

**Returns:** Returns the row number where the BLAST log message token was created in the token/value pairs. Returns NOT_FOUND when unable to add the log message.

**Throws**
- OException

**AvsFunction:** SCRIPT_BLAST_LogMsgTerminated

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.logMsgTerminated ("Tran Status - Fatal Error", "New", "Validated"); } }

### `logComment`

```java
public static int logComment(java.lang.String comment) throws OException
```

No description documented.

**Parameters**
- comment -

**Throws**
- OException

**AvsFunction:** SCRIPT_BLAST_LogComment

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.logComment ("Starting OpenJvs Test Script"); // do something Blast.logComment("Ending OpenJvs Test Script"); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table args = Blast.argTable (); args.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int found = Blast.findToken ("Price"); if (found != Util.NOT_FOUND) { // do something } else { // do something else } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String value = Blast.getToken ("Price"); if (value != NULL_STRING) { // do something } else { // do something else } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if(Blast.findToken ("DealNum") != 0) { int deal_num = Blast.getTokenInt ("DealNum"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if(Blast.findToken ("Price") != 0) { double price = Blast.getTokenDouble ("Price"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if(Blast.findToken (" PriceGrid") != 0) { Table prices = Blast.getTokenTable (" PriceGrid"); prices.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if(Blast.tokenIsGrid (" mygrid") != 0) { Table mytable = Blast.getTokenTable (" mygrid"); mytable.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.setToken ("NewPrice", "5.7"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.setTokenInt ("DealNum", 57123); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.setTokenDouble ("Rate", 2.03); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t = derive_some_table(); Blast.setTokenTable (" save", t); t.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.logMsg ("Starting OpenJvs Test Script"); // do something Blast.logMsg ("Ending OpenJvs Test Script"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.logMsgPassed ("Tran Status Ok"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.logMsgPassed ("Tran Status Ok", "New"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.logMsgPassed ("Tran Status Ok", "New", "Validated"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.logMsgFailed ("Tran Status BAD"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.logMsgFailed ("Tran Status BAD", "New"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.logMsgFailed ("Tran Status BAD", "New", "Validated"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.logMsgTerminated ("Tran Status - Fatal Error"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.logMsgTerminated ("Tran Status - Fatal Error", "New"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.logMsgTerminated ("Tran Status - Fatal Error", "New", "Validated"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Blast.logComment ("Starting OpenJvs Test Script"); // do something Blast.logComment("Ending OpenJvs Test Script"); } }
```

## Provenance

Embedded pages: `Blast.html`, `Blast_1.html`
