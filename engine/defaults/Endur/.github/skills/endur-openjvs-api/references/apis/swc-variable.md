# SwcVariable

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class SwcVariable extends OIntPtr implements java.lang.AutoCloseable`

This class provides access to System Wide Configuration Variables.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static SwcVariable wrapCPtr(long cPtr, boolean ownPtr)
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

### `getGroupName`

```java
public java.lang.String getGroupName() throws OException
```

Gets the Group Name of the System Wide Configuration Variable. MINIMUM_SYSTEM_VERSION: V11

**Throws**
- OException - Throws an OException if NULL is returned.

**AvsFunction:** SCRIPT_swc_var_get_group_name

**Example:** package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { SwcVariable swcVarCommEnforceLocProjMethod = SwcVariable.retrieve("AB_COMM_ENFORCE_LOCATION_PROJECTION_METHOD"); Table picklistTable = swcVarCommEnforceLocProjMethod.getPicklist(); swcVarCommEnforceLocProjMethod.setValue(20002, "False"); swcVarCommEnforceLocProjMethod.setValue("trader1", "False"); String val1 = swcVarCommEnforceLocProjMethod.getValue(20002); String val2 = swcVarCommEnforceLocProjMethod.getValue("trader1"); Table allValues = swcVarCommEnforceLocProjMethod.getValuesForAllPersonnel(); String groupName = swcVarCommEnforceLocProjMethod.getGroupName(); String subgroupName = swcVarCommEnforceLocProjMethod.getSubgroupName(); String description = swcVarCommEnforceLocProjMethod.getDescription(); String defaultValue = swcVarCommEnforceLocProjMethod.getDefaultValue(); } }

### `getSubgroupName`

```java
public java.lang.String getSubgroupName() throws OException
```

Gets the Subgroup Name of the System Wide Configuration Variable. MINIMUM_SYSTEM_VERSION: V11

**Throws**
- OException - Throws an OException if NULL is returned.

**AvsFunction:** SCRIPT_swc_var_get_subgroup_name

**Example:** package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { SwcVariable swcVarCommEnforceLocProjMethod = SwcVariable.retrieve("AB_COMM_ENFORCE_LOCATION_PROJECTION_METHOD"); Table picklistTable = swcVarCommEnforceLocProjMethod.getPicklist(); swcVarCommEnforceLocProjMethod.setValue(20002, "False"); swcVarCommEnforceLocProjMethod.setValue("trader1", "False"); String val1 = swcVarCommEnforceLocProjMethod.getValue(20002); String val2 = swcVarCommEnforceLocProjMethod.getValue("trader1"); Table allValues = swcVarCommEnforceLocProjMethod.getValuesForAllPersonnel(); String groupName = swcVarCommEnforceLocProjMethod.getGroupName(); String subgroupName = swcVarCommEnforceLocProjMethod.getSubgroupName(); String description = swcVarCommEnforceLocProjMethod.getDescription(); String defaultValue = swcVarCommEnforceLocProjMethod.getDefaultValue(); } }

### `getDescription`

```java
public java.lang.String getDescription() throws OException
```

Gets the description of the System Wide Configuration Variable. MINIMUM_SYSTEM_VERSION: V11

**Throws**
- OException - Throws an OExcepiton if NULL is returned.

**AvsFunction:** SCRIPT_swc_var_get_description

**Example:** package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { SwcVariable swcVarCommEnforceLocProjMethod = SwcVariable.retrieve("AB_COMM_ENFORCE_LOCATION_PROJECTION_METHOD"); Table picklistTable = swcVarCommEnforceLocProjMethod.getPicklist(); swcVarCommEnforceLocProjMethod.setValue(20002, "False"); swcVarCommEnforceLocProjMethod.setValue("trader1", "False"); String val1 = swcVarCommEnforceLocProjMethod.getValue(20002); String val2 = swcVarCommEnforceLocProjMethod.getValue("trader1"); Table allValues = swcVarCommEnforceLocProjMethod.getValuesForAllPersonnel(); String groupName = swcVarCommEnforceLocProjMethod.getGroupName(); String subgroupName = swcVarCommEnforceLocProjMethod.getSubgroupName(); String description = swcVarCommEnforceLocProjMethod.getDescription(); String defaultValue = swcVarCommEnforceLocProjMethod.getDefaultValue(); } }

### `getDefaultValue`

```java
public java.lang.String getDefaultValue() throws OException
```

Gets the default value of the System Wide Configuration Variable. MINIMUM_SYSTEM_VERSION: V11

**Throws**
- OException - Throws an OException if NULL is returned.

**AvsFunction:** SCRIPT_swc_var_get_default_value

**Example:** package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { SwcVariable swcVarCommEnforceLocProjMethod = SwcVariable.retrieve("AB_COMM_ENFORCE_LOCATION_PROJECTION_METHOD"); Table picklistTable = swcVarCommEnforceLocProjMethod.getPicklist(); swcVarCommEnforceLocProjMethod.setValue(20002, "False"); swcVarCommEnforceLocProjMethod.setValue("trader1", "False"); String val1 = swcVarCommEnforceLocProjMethod.getValue(20002); String val2 = swcVarCommEnforceLocProjMethod.getValue("trader1"); Table allValues = swcVarCommEnforceLocProjMethod.getValuesForAllPersonnel(); String groupName = swcVarCommEnforceLocProjMethod.getGroupName(); String subgroupName = swcVarCommEnforceLocProjMethod.getSubgroupName(); String description = swcVarCommEnforceLocProjMethod.getDescription(); String defaultValue = swcVarCommEnforceLocProjMethod.getDefaultValue(); } }

### `isSiteDefaultOnly`

```java
public boolean isSiteDefaultOnly() throws OException
```

Returns true if the System Wide Configuration Variable is Site Default Only; returns false otherwise. MINIMUM_SYSTEM_VERSION: V11

**Throws**
- OException

**AvsFunction:** SCRIPT_swc_var_is_site_default_only

**Example:** package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { SwcVariable swcVarAcctFailOnMissingFxRateSets = SwcVariable.retrieve("AB_ACCT_FAIL_ON_MISSING_FX_RATE_SETS"); if(swcVarAcctFailOnMissingFxRateSets.isSiteDefaultOnly()) { swcVarAcctFailOnMissingFxRateSets.setValue(null, "FALSE"); String str1 = swcVarAcctFailOnMissingFxRateSets.getValue(null); } if(swcVarAcctFailOnMissingFxRateSets.isSiteDefaultOnly()) { swcVarAcctFailOnMissingFxRateSets.setValue(-1, "TRUE"); String str2 = swcVarAcctFailOnMissingFxRateSets.getValue(-1); } } }

### `getPicklist`

```java
public Table getPicklist() throws OException
```

If the System Wide Configuration Variable value comes from a Picklist, returns the Picklist in a table. MINIMUM_SYSTEM_VERSION: V11

**Throws**
- OException - Throws an OException if NULL is returned.

**AvsFunction:** SCRIPT_swc_var_get_picklist

**Example:** package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { SwcVariable swcVarCommEnforceLocProjMethod = SwcVariable.retrieve("AB_COMM_ENFORCE_LOCATION_PROJECTION_METHOD"); Table picklistTable = swcVarCommEnforceLocProjMethod.getPicklist(); swcVarCommEnforceLocProjMethod.setValue(20002, "False"); swcVarCommEnforceLocProjMethod.setValue("trader1", "False"); String val1 = swcVarCommEnforceLocProjMethod.getValue(20002); String val2 = swcVarCommEnforceLocProjMethod.getValue("trader1"); Table allValues = swcVarCommEnforceLocProjMethod.getValuesForAllPersonnel(); String groupName = swcVarCommEnforceLocProjMethod.getGroupName(); String subgroupName = swcVarCommEnforceLocProjMethod.getSubgroupName(); String description = swcVarCommEnforceLocProjMethod.getDescription(); String defaultValue = swcVarCommEnforceLocProjMethod.getDefaultValue(); } }

### `getValue`

```java
public java.lang.String getValue(int personnel_id) throws OException
```

Gets the value of the System Wide Configuration Variable by the given Personnel ID. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- personnel_id - Personnel ID.

**Throws**
- OException - Throws an OException if NULL is returned.

**AvsFunction:** SCRIPT_swc_var_get_current_value_by_id

**Example:** package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { SwcVariable swcVarCommEnforceLocProjMethod = SwcVariable.retrieve("AB_COMM_ENFORCE_LOCATION_PROJECTION_METHOD"); Table picklistTable = swcVarCommEnforceLocProjMethod.getPicklist(); swcVarCommEnforceLocProjMethod.setValue(20002, "False"); swcVarCommEnforceLocProjMethod.setValue("trader1", "False"); String val1 = swcVarCommEnforceLocProjMethod.getValue(20002); String val2 = swcVarCommEnforceLocProjMethod.getValue("trader1"); Table allValues = swcVarCommEnforceLocProjMethod.getValuesForAllPersonnel(); String groupName = swcVarCommEnforceLocProjMethod.getGroupName(); String subgroupName = swcVarCommEnforceLocProjMethod.getSubgroupName(); String description = swcVarCommEnforceLocProjMethod.getDescription(); String defaultValue = swcVarCommEnforceLocProjMethod.getDefaultValue(); } }

### `setValue`

```java
public int setValue(int personnel_id, java.lang.String value) throws OException
```

Sets the System Wide Configuration Variable by given Personnel ID. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- personnel_id - Personnel ID.
- value - Value of the System Wide Configuration Variable.

**Throws**
- OException - Throws an OException in case of error.

**AvsFunction:** SCRIPT_swc_var_set_value_by_id

**Example:** package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { SwcVariable swcVarCommEnforceLocProjMethod = SwcVariable.retrieve("AB_COMM_ENFORCE_LOCATION_PROJECTION_METHOD"); Table picklistTable = swcVarCommEnforceLocProjMethod.getPicklist(); swcVarCommEnforceLocProjMethod.setValue(20002, "False"); swcVarCommEnforceLocProjMethod.setValue("trader1", "False"); String val1 = swcVarCommEnforceLocProjMethod.getValue(20002); String val2 = swcVarCommEnforceLocProjMethod.getValue("trader1"); Table allValues = swcVarCommEnforceLocProjMethod.getValuesForAllPersonnel(); String groupName = swcVarCommEnforceLocProjMethod.getGroupName(); String subgroupName = swcVarCommEnforceLocProjMethod.getSubgroupName(); String description = swcVarCommEnforceLocProjMethod.getDescription(); String defaultValue = swcVarCommEnforceLocProjMethod.getDefaultValue(); } }

### `setValue`

```java
public int setValue(java.lang.String personnel_name, java.lang.String value) throws OException
```

Sets the System Wide Configuration Variable by given Personnel Name. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- personnel_name - Personnel Name.
- value - System Wide Configuration Variable Value.

**Throws**
- OException - Throws an OException in case of error.

**AvsFunction:** SCRIPT_swc_var_set_value_by_name

**Example:** package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { SwcVariable swcVarCommEnforceLocProjMethod = SwcVariable.retrieve("AB_COMM_ENFORCE_LOCATION_PROJECTION_METHOD"); Table picklistTable = swcVarCommEnforceLocProjMethod.getPicklist(); swcVarCommEnforceLocProjMethod.setValue(20002, "False"); swcVarCommEnforceLocProjMethod.setValue("trader1", "False"); String val1 = swcVarCommEnforceLocProjMethod.getValue(20002); String val2 = swcVarCommEnforceLocProjMethod.getValue("trader1"); Table allValues = swcVarCommEnforceLocProjMethod.getValuesForAllPersonnel(); String groupName = swcVarCommEnforceLocProjMethod.getGroupName(); String subgroupName = swcVarCommEnforceLocProjMethod.getSubgroupName(); String description = swcVarCommEnforceLocProjMethod.getDescription(); String defaultValue = swcVarCommEnforceLocProjMethod.getDefaultValue(); } }

### `getValue`

```java
public java.lang.String getValue(java.lang.String personnel_name) throws OException
```

Gets the System Wide Configuration Variable by given Personnel Name. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- personnel_name - Personnel Name.

**Throws**
- OException - Throws an OException if NULL is returned.

**AvsFunction:** SCRIPT_swc_var_get_current_value_by_name

**Example:** package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { SwcVariable swcVarCommEnforceLocProjMethod = SwcVariable.retrieve("AB_COMM_ENFORCE_LOCATION_PROJECTION_METHOD"); Table picklistTable = swcVarCommEnforceLocProjMethod.getPicklist(); swcVarCommEnforceLocProjMethod.setValue(20002, "False"); swcVarCommEnforceLocProjMethod.setValue("trader1", "False"); String val1 = swcVarCommEnforceLocProjMethod.getValue(20002); String val2 = swcVarCommEnforceLocProjMethod.getValue("trader1"); Table allValues = swcVarCommEnforceLocProjMethod.getValuesForAllPersonnel(); String groupName = swcVarCommEnforceLocProjMethod.getGroupName(); String subgroupName = swcVarCommEnforceLocProjMethod.getSubgroupName(); String description = swcVarCommEnforceLocProjMethod.getDescription(); String defaultValue = swcVarCommEnforceLocProjMethod.getDefaultValue(); } }

### `getValuesForAllPersonnel`

```java
public Table getValuesForAllPersonnel() throws OException
```

Gets the System Wide Configuration Variable values for all Personnels in the system. MINIMUM_SYSTEM_VERSION: V11

**Throws**
- OException - Throws an OException if NULL is returned.

**AvsFunction:** SCRIPT_swc_var_get_current_value_for_all_users

**Example:** package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { SwcVariable swcVarCommEnforceLocProjMethod = SwcVariable.retrieve("AB_COMM_ENFORCE_LOCATION_PROJECTION_METHOD"); Table picklistTable = swcVarCommEnforceLocProjMethod.getPicklist(); swcVarCommEnforceLocProjMethod.setValue(20002, "False"); swcVarCommEnforceLocProjMethod.setValue("trader1", "False"); String val1 = swcVarCommEnforceLocProjMethod.getValue(20002); String val2 = swcVarCommEnforceLocProjMethod.getValue("trader1"); Table allValues = swcVarCommEnforceLocProjMethod.getValuesForAllPersonnel(); String groupName = swcVarCommEnforceLocProjMethod.getGroupName(); String subgroupName = swcVarCommEnforceLocProjMethod.getSubgroupName(); String description = swcVarCommEnforceLocProjMethod.getDescription(); String defaultValue = swcVarCommEnforceLocProjMethod.getDefaultValue(); } }

### `retrieve`

```java
public static SwcVariable retrieve(java.lang.String swc_var_name) throws OException
```

Retrieves a System Wide Configuration Variable object specified by the Group name and Subgroup name. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- swc_var_name - Name of the System Wide Configuration Variable.

**Throws**
- OException - Throws an OException is NULL is returned.

**AvsFunction:** SCRIPT_swc_var_retrieve_by_name

**Example:** package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { SwcVariable swcVarCommEnforceLocProjMethod = SwcVariable.retrieve("AB_COMM_ENFORCE_LOCATION_PROJECTION_METHOD"); Table picklistTable = swcVarCommEnforceLocProjMethod.getPicklist(); swcVarCommEnforceLocProjMethod.setValue(20002, "False"); swcVarCommEnforceLocProjMethod.setValue("trader1", "False"); String val1 = swcVarCommEnforceLocProjMethod.getValue(20002); String val2 = swcVarCommEnforceLocProjMethod.getValue("trader1"); Table allValues = swcVarCommEnforceLocProjMethod.getValuesForAllPersonnel(); String groupName = swcVarCommEnforceLocProjMethod.getGroupName(); String subgroupName = swcVarCommEnforceLocProjMethod.getSubgroupName(); String description = swcVarCommEnforceLocProjMethod.getDescription(); String defaultValue = swcVarCommEnforceLocProjMethod.getDefaultValue(); } }

## Source examples

```java
package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { SwcVariable swcVarCommEnforceLocProjMethod = SwcVariable.retrieve("AB_COMM_ENFORCE_LOCATION_PROJECTION_METHOD"); Table picklistTable = swcVarCommEnforceLocProjMethod.getPicklist(); swcVarCommEnforceLocProjMethod.setValue(20002, "False"); swcVarCommEnforceLocProjMethod.setValue("trader1", "False"); String val1 = swcVarCommEnforceLocProjMethod.getValue(20002); String val2 = swcVarCommEnforceLocProjMethod.getValue("trader1"); Table allValues = swcVarCommEnforceLocProjMethod.getValuesForAllPersonnel(); String groupName = swcVarCommEnforceLocProjMethod.getGroupName(); String subgroupName = swcVarCommEnforceLocProjMethod.getSubgroupName(); String description = swcVarCommEnforceLocProjMethod.getDescription(); String defaultValue = swcVarCommEnforceLocProjMethod.getDefaultValue(); } }
```

```java
package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { SwcVariable swcVarAcctFailOnMissingFxRateSets = SwcVariable.retrieve("AB_ACCT_FAIL_ON_MISSING_FX_RATE_SETS"); if(swcVarAcctFailOnMissingFxRateSets.isSiteDefaultOnly()) { swcVarAcctFailOnMissingFxRateSets.setValue(null, "FALSE"); String str1 = swcVarAcctFailOnMissingFxRateSets.getValue(null); } if(swcVarAcctFailOnMissingFxRateSets.isSiteDefaultOnly()) { swcVarAcctFailOnMissingFxRateSets.setValue(-1, "TRUE"); String str2 = swcVarAcctFailOnMissingFxRateSets.getValue(-1); } } }
```

## Provenance

Embedded pages: `SwcVariable.html`, `SwcVariable_1.html`
