# SwcGroup

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class SwcGroup extends OIntPtr implements java.lang.AutoCloseable`

This class provides access to Systemwide Configuration Groups.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static SwcGroup wrapCPtr(long cPtr, boolean ownPtr)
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

Gets the name of the SwcGroup. MINIMUM_SYSTEM_VERSION: V11

**Throws**
- OException - Throws an OException is NULL is returned.

**AvsFunction:** SCRIPT_swc_group_get_name

**Example:** package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table swcGroupTable = Util.NULL_TABLE; swcGroupTable = SwcGroup.listAll(); String groupName = swcGroupTable.getString(1, 10); SwcGroup swcGroup = SwcGroup.retrieve(groupName); Table subGroupTable = swcGroup.getSwcSubgroups(); String name = swcGroup.getName(); } }

### `getSwcSubgroups`

```java
public Table getSwcSubgroups() throws OException
```

Gets a list of System Wide Configuration Subgroups under this group. THe list will have one column for the Subgroup name. MINIMUM_SYSTEM_VERSION: V11

**Throws**
- OException - Throws an OException if NULL is returned.

**AvsFunction:** SCRIPT_swc_group_get_subgroups

**Example:** package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table swcGroupTable = Util.NULL_TABLE; swcGroupTable = SwcGroup.listAll(); String groupName = swcGroupTable.getString(1, 10); SwcGroup swcGroup = SwcGroup.retrieve(groupName); Table subGroupTable = swcGroup.getSwcSubgroups(); String name = swcGroup.getName(); } }

### `listAll`

```java
public static Table listAll() throws OException
```

This method lists all the possible System Wide Configuration Groups MINIMUM_SYSTEM_VERSION: V11

**Throws**
- OException - Throws an OException if NULL is returned.

**AvsFunction:** SCRIPT_swc_group_list_all

**Example:** package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table swcGroupTable = Util.NULL_TABLE; swcGroupTable = SwcGroup.listAll(); String groupName = swcGroupTable.getString(1, 10); SwcGroup swcGroup = SwcGroup.retrieve(groupName); Table subGroupTable = swcGroup.getSwcSubgroups(); String name = swcGroup.getName(); } }

### `retrieve`

```java
public static SwcGroup retrieve(java.lang.String swc_group_name) throws OException
```

Retrieves the System Wide Configuration Group specified by Group Name MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- swc_group_name - Name of the System Wide Configuration Group

**Throws**
- OException - Throws an OException if NULL is returned.

**AvsFunction:** SCRIPT_swc_group_retrieve_by_name

**Example:** package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table swcGroupTable = Util.NULL_TABLE; swcGroupTable = SwcGroup.listAll(); String groupName = swcGroupTable.getString(1, 10); SwcGroup swcGroup = SwcGroup.retrieve(groupName); Table subGroupTable = swcGroup.getSwcSubgroups(); String name = swcGroup.getName(); } }

## Source examples

```java
package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table swcGroupTable = Util.NULL_TABLE; swcGroupTable = SwcGroup.listAll(); String groupName = swcGroupTable.getString(1, 10); SwcGroup swcGroup = SwcGroup.retrieve(groupName); Table subGroupTable = swcGroup.getSwcSubgroups(); String name = swcGroup.getName(); } }
```

## Provenance

Embedded pages: `SwcGroup.html`, `SwcGroup_1.html`
