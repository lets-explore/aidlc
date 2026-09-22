# NumberFountain

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class NumberFountain extends java.lang.Object`

This class provides the functionality to retrieve information about all unique IDs and also amend the maximum value each unique ID can reach.

## Constructors

### `NumberFountain`

```java
public NumberFountain()
```

No description documented.

## Methods

### `getAllUniqueIDs`

```java
public static Table getAllUniqueIDs() throws OException
```

Retrieves information about all unique numbers from the database. MINIMUM_SYSTEM_VERSION: V14 SECURITY: No special security required. The standard database role 'olf_user' provides access to the SQL objects needed for the method to run. SPECIFIC_CONTEXT: General use.

**Returns:** Table with data about all unique IDs in Endur.

**Throws**
- OException - A null pointer exception is thrown if there is a problem with database objects (for example, when the table 'number_fountain' does not exist).

**AvsFunction:** SCRIPT_GetAllUniqueIDs

**Example:** package com.custom; import com.olf.openjvs.OConsole; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.NumberFountain; import com.olf.openjvs.OException; import com.olf.openjvs.Table; public class NumberFountainTest implements IScript { public void execute (IContainerContext context) throws OException { Table ut = null; try { ut = NumberFountain.getAllUniqueIDs (); ut.viewTable (); } catch (OException oEx) { OConsole.oprint ("ERROR: Could not retrieve data from the database."); } ut.destroy (); } }

### `incrementMaximumNumberFountainID`

```java
public static int incrementMaximumNumberFountainID(long increment, java.lang.String c_enum_desc) throws OException
```

Increments the maximum number a unique ID can reach. ASSOCIATED_GUI_PROCESS: Currently not called. MINIMUM_SYSTEM_VERSION: V14 SECURITY: Requires update, alter privileges on sequence objects in the database. The standard role 'olf_user' will provide access to this functionality. SPECIFIC_CONTEXT: General use.

**Parameters**
- increment - The value by which to increment the upper limit of the unique ID.
- c_enum_desc - Name of the unique ID to be amended.

**Returns:** Nothing.

**Throws**
- OException - Errors are logged depending on the problem at hand (e.g. invalid unique ID name, ID number too high, data type discrepancy).

**AvsFunction:** SCRIPT_IncrementMaximumNumberFountainID

**Example:** package com.custom; import com.olf.openjvs.OConsole; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.NumberFountain; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class NumberFountainTest implements IScript { public void execute (IContainerContext context) throws OException { int retval; try { retval = NumberFountain.incrementMaximumNumberFountainID (200, "UNIQUE_AB_MSG_ID"); // inc the max by 200 if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt ()) OConsole.oprint ("The max for the unique number has incremented OK."); // look into the database to verify } catch (OException oEx) { OConsole.oprint ("ERROR: Could not update the maximum for the unique ID."); } } }

## Source examples

```java
package com.custom; import com.olf.openjvs.OConsole; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.NumberFountain; import com.olf.openjvs.OException; import com.olf.openjvs.Table; public class NumberFountainTest implements IScript { public void execute (IContainerContext context) throws OException { Table ut = null; try { ut = NumberFountain.getAllUniqueIDs (); ut.viewTable (); } catch (OException oEx) { OConsole.oprint ("ERROR: Could not retrieve data from the database."); } ut.destroy (); } }
```

```java
package com.custom; import com.olf.openjvs.OConsole; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.NumberFountain; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class NumberFountainTest implements IScript { public void execute (IContainerContext context) throws OException { int retval; try { retval = NumberFountain.incrementMaximumNumberFountainID (200, "UNIQUE_AB_MSG_ID"); // inc the max by 200 if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt ()) OConsole.oprint ("The max for the unique number has incremented OK."); // look into the database to verify } catch (OException oEx) { OConsole.oprint ("ERROR: Could not update the maximum for the unique ID."); } } }
```

## Provenance

Embedded pages: `NumberFountain.html`, `NumberFountain_1.html`
