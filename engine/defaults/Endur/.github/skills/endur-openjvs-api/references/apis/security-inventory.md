# SecurityInventory

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class SecurityInventory extends java.lang.Object`

This class contains methods to access Security Inventory functionality.

## Constructors

### `SecurityInventory`

```java
public SecurityInventory()
```

No description documented.

## Methods

### `getSecurityInventoryDetailsForDate`

```java
public static Table getSecurityInventoryDetailsForDate(java.lang.String screen_setup, java.lang.String inventory_date) throws OException
```

This method is used to return a details table of security inventory events up to a specified date. MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- screen_setup - Screen setup saved from "Security Inventory" screen.
- inventory_date - Symbolic date for which the inventory details should be compiled.

**Returns:** A table of inventory details on success, or an OException on failure.

**Throws**
- OException - Throws an OException on failure.

**AvsFunction:** TABLE_GetSecurityInventoryDetailsForDate

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class GetInventoryDetailsForDate implements IScript { public void execute(IContainerContext context) throws OException { Table results; results = SecurityInventory.getSecurityInventoryDetailsForDate("USER_SCREEN_1", "0d"); results.viewTable(); results.destroy(); } }

### `getSecurityInventorySummationTableForDate`

```java
public static Table getSecurityInventorySummationTableForDate(java.lang.String screen_setup, Table detailsTable, java.lang.String summation_date) throws OException
```

This method is used to return a summation table of aggregated security inventory details. PREREQUISITES: The detailsTable argument should be a details table returned from TABLE_GetSecurityInventoryDetailsForDate using the same screen setup and date. MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- screen_setup - Screen setup name, saved from "Security Inventory" screen.
- detailsTable - Table of security inventory details.
- summation_date - Symbolic date for which the inventory details should be summed.

**Returns:** A summation table of aggregated inventory details on success, or an OException on failure. An exception is thrown if this method is invoked without security privilege 1513, "Access Security Inventory Module".

**Throws**
- OException - Throws an OException on failure.

**AvsFunction:** TABLE_GetSecurityInventorySummationTableForDate

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class GetInventorySummationForDate implements IScript { public void execute(IContainerContext context) throws OException { Table details; Table summation; details = SecurityInventory.getSecurityInventoryDetailsForDate("USER_SCREEN_1", "0d"); summation = SecurityInventory.getSecurityInventorySummationTableForDate( "USER_SCREEN_1", details, "0d"); summation.viewTable(); details.destroy(); summation.destroy(); } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class GetInventoryDetailsForDate implements IScript { public void execute(IContainerContext context) throws OException { Table results; results = SecurityInventory.getSecurityInventoryDetailsForDate("USER_SCREEN_1", "0d"); results.viewTable(); results.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class GetInventorySummationForDate implements IScript { public void execute(IContainerContext context) throws OException { Table details; Table summation; details = SecurityInventory.getSecurityInventoryDetailsForDate("USER_SCREEN_1", "0d"); summation = SecurityInventory.getSecurityInventorySummationTableForDate( "USER_SCREEN_1", details, "0d"); summation.viewTable(); details.destroy(); summation.destroy(); } }
```

## Provenance

Embedded pages: `SecurityInventory.html`, `SecurityInventory_1.html`
