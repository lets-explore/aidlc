# SwcSubGroup

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class SwcSubGroup extends OIntPtr implements java.lang.AutoCloseable`

This class provides access to System Wide Configuration SubGroups.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static SwcSubGroup wrapCPtr(long cPtr, boolean ownPtr)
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

### `getName`

```java
public java.lang.String getName() throws OException
```

Gets the name of the SwcSubgroup. MINIMUM_SYSTEM_VERSION: V11

**Throws**
- OException - Throws an OException if NULL is returned.

**AvsFunction:** SCRIPT_swc_subgroup_get_name

**Example:** package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table swcSubGroupTable = Util.NULL_TABLE; swcSubGroupTable = SwcSubGroup.listAll(); SwcSubGroup swcSubGroup = SwcSubGroup.retrieve("Accounting", "Database"); Table swcVariableTable = swcSubGroup.getSwcVariables(); } }

### `getSwcVariables`

```java
public Table getSwcVariables() throws OException
```

Gets a list of System Wide Configuration Variables under this SubGroup. The list will have one column for the variable name. MINIMUM_SYSTEM_VERSION: V11

**Throws**
- OException - Throws an OException if NULL is returned.

**AvsFunction:** SCRIPT_swc_subgroup_get_variables

**Example:** package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table swcSubGroupTable = Util.NULL_TABLE; swcSubGroupTable = SwcSubGroup.listAll(); SwcSubGroup swcSubGroup = SwcSubGroup.retrieve("Accounting", "Database"); Table swcVariableTable = swcSubGroup.getSwcVariables(); } }

### `listAll`

```java
public static Table listAll() throws OException
```

Lists all possible System Wide Configuration SubGroups in GroupName, SubgroupName format MINIMUM_SYSTEM_VERSION: V11

**Throws**
- OException - Throws an OException if NULL is returned.

**AvsFunction:** SCRIPT_swc_subgroups_list_all

**Example:** package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table swcSubGroupTable = Util.NULL_TABLE; swcSubGroupTable = SwcSubGroup.listAll(); SwcSubGroup swcSubGroup = SwcSubGroup.retrieve("Accounting", "Database"); Table swcVariableTable = swcSubGroup.getSwcVariables(); } }

### `retrieve`

```java
public static SwcSubGroup retrieve(java.lang.String swc_group_name, java.lang.String swc_subgroup_name) throws OException
```

Retrieves a System Wide Configuration SubGroup object specified by groupName and subGroupName. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- swc_group_name - System Wide Config Group Name
- swc_subgroup_name - System Wide Config SubGroup Name

**Throws**
- OException - Throws an OException if NULL is returned.

**AvsFunction:** SCRIPT_swc_subgroup_retrieve_by_name

**Example:** package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table swcSubGroupTable = Util.NULL_TABLE; swcSubGroupTable = SwcSubGroup.listAll(); SwcSubGroup swcSubGroup = SwcSubGroup.retrieve("Accounting", "Database"); Table swcVariableTable = swcSubGroup.getSwcVariables(); } }

## Source examples

```java
package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table swcSubGroupTable = Util.NULL_TABLE; swcSubGroupTable = SwcSubGroup.listAll(); SwcSubGroup swcSubGroup = SwcSubGroup.retrieve("Accounting", "Database"); Table swcVariableTable = swcSubGroup.getSwcVariables(); } }
```

## Provenance

Embedded pages: `SwcSubGroup.html`, `SwcSubGroup_1.html`
