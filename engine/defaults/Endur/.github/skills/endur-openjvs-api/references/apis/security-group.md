# SecurityGroup

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class SecurityGroup extends OIntPtr`

Used to manage the Security Privileges for a Security Group

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static SecurityGroup wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `destroy`

```java
public void destroy()
```

This method destroys this SecurityGroup instance. MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: no

**AvsFunction:** SCRIPT_destroy_sec_group_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg = SecurityGroup.retrieve(1); sg.destroy(); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }

### `getID`

```java
public int getID() throws OException
```

This method returns the id that the security group belongs to. MINIMUM_SYSTEM_VERSION: V11

**Returns:** The security group id for this instance.

**Throws**
- OException - OException is thrown if the id is not valid.

**AvsFunction:** SCRIPT_get_id_of_sec_group_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg = SecurityGroup.retrieve(1); OConsole.oprint("The ID is " + sg.getID()); sg.destroy(); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }

### `getSecurityPrivileges`

```java
public SecurityPrivilegeSet getSecurityPrivileges() throws OException
```

This method returns an instance of SecurityPrivilegeSet and populates it with what is stored in the database for the Security Group. Returns a union of getEnabledPrivileges and getDisabledPrivileges. MINIMUM_SYSTEM_VERSION: V11

**Returns:** The SecurityPrivilegeSet object for this SecurityGroup

**Throws**
- OException - OException thrown if unable to get the SecurityPrivlegeSet object.

**AvsFunction:** SCRIPT_get_sec_priv_set_of_sec_group_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg = SecurityGroup.retrieve(1); SecurityPrivilegeSet sps = sg.getSecurityPrivileges(); Table all = sps.listAll(); all.viewTable(); all.destroy(); sg.destroy(); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }

### `getEnabledPrivileges`

```java
public Table getEnabledPrivileges() throws OException
```

This method returns a table containing the enabled privileges for this security group. MINIMUM_SYSTEM_VERSION: V11

**Returns:** Table with the enabled privielge ids and names for this security group. column 1 = group id column 2 = group name

**Throws**
- OException - OException thrown if unable to create a table and populate it with the enabled privileges.

**AvsFunction:** SCRIPT_get_enabled_sec_privs_of_sec_group_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg = SecurityGroup.create("TEST GROUP + " + Util.timeGetServerTimeHMS()); Table enabled = sg.getEnabledPrivileges(); enabled.viewTable(); enabled.destroy(); sg.destroy(); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }

### `getDisabledPrivileges`

```java
public Table getDisabledPrivileges() throws OException
```

This method returns a table containing the disabled privileges for this security group. MINIMUM_SYSTEM_VERSION: V11

**Returns:** Table with the disabled privielge ids and names for this security group. column 1 = group id column 2 = group name

**Throws**
- OException - OException thrown if unable to create a table and populate it with the disabled privileges.

**AvsFunction:** SCRIPT_get_disabled_sec_privs_of_sec_group_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg = SecurityGroup.create("TEST GROUP + " + Util.timeGetServerTimeHMS()); Table disabled = sg.getDisabledPrivileges(); disabled.viewTable(); disabled.destroy(); sg.destroy(); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }

### `saveSecurityPrivileges`

```java
public int saveSecurityPrivileges( SecurityPrivilegeSet sec_priv_set) throws OException
```

This method saves the security privileges of this security group to secPrivSet and commit to the database. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- sec_priv_set - The SecurityPrivilegeSet to save.

**Returns:** success = OLF_RETURN_SUCCEED fail = OLF_RETURN_APP_FAILURE

**Throws**
- OException - An OException will be thrown if unable to create save security privileges to the group.

**AvsFunction:** SCRIPT_save_sec_priv_set_of_sec_group_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg = SecurityGroup.retrieve(1); SecurityPrivilegeSet sps = sg.getSecurityPrivileges(); Table listAll = SecurityPrivilegeSet.listAll(); int num_rows = listAll.getNumRows(); //Cycle through all the privileges and enable the security // privileges that have an id that is an even number and // disable the security privilegs that have an id that is an odd number. int id = 0; for(int row = 1; row <= num_rows; row++) { id = listAll.getInt(1, row); if(id % 2 == 0) { sps.enablePrivilege(id); } else { sps.disablePrivilege(id); } } sg.saveSecurityPrivileges(sps); sg.destroy(); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }

### `getUsersInGroup`

```java
public Table getUsersInGroup() throws OException
```

This method returns a table of users of this group. MINIMUM_SYSTEM_VERSION: V11

**Returns:** The users for this group. column 1 = username.

**Throws**
- OException - OException thrown if unable to create a table and populate it with the users in this SecurityGroup

**AvsFunction:** SCRIPT_get_users_in_sec_group_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg = SecurityGroup.retrieve(1); Table users = sg.getUsersInGroup(); users.viewTable(); users.destroy(); sg.destroy(); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }

### `getName`

```java
public java.lang.String getName() throws OException
```

This method returns the name that the security group belongs to. MINIMUM_SYSTEM_VERSION: V11

**Returns:** The security group name for this instance.

**Throws**
- OException - OException thrown if the name returned is NULL

**AvsFunction:** SCRIPT_get_name_of_sec_group_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg = SecurityGroup.retrieve(1); OConsole.oprint("The NAME is " + sg.getName()); sg.destroy(); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }

### `listAll`

```java
public static Table listAll() throws OException
```

This method returns a Table of all of the possible security groups. MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: no

**Returns:** returns a table with: Column 1 = security group id Column 2 = security group name

**Throws**
- OException - exception thrown if the table being returned is NULL.

**AvsFunction:** SCRIPT_list_all_sec_groups

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { Table listAll = SecurityGroup.listAll(); listAll.viewTable(); listAll.destroy(); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }

### `retrieve`

```java
public static SecurityGroup retrieve(java.lang.String group_name) throws OException
```

This method returns a new SecurityGroup instance from a name with its SecurityPrivilegeSet populated. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- group_name - the security group name.

**Returns:** A SecurityGroup object with the name: group_name.

**Throws**
- OException - OException thrown if unable to retrieve a SecurityGroup object with name: group_name

**AvsFunction:** SCRIPT_retrieve_sec_group_from_name

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg = SecurityGroup.retrieve("Abacus Developers"); sg.destroy(); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }

### `create`

```java
public static SecurityGroup create(java.lang.String group_name) throws OException
```

This method creates a new security group in the database and return a Security Group instance. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- group_name - the security group name.

**Returns:** a newly created security group with group_name as the security group name and a generated security group id.

**Throws**
- OException - exception will be thrown if the security group that is returned is NULL.

**AvsFunction:** SCRIPT_create_sec_group_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg1 = SecurityGroup.create("TEST GROUP + " + Util.timeGetServerTimeHMS()); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }

### `delete`

```java
public static int delete( SecurityGroup ptrSecurityGroup)
```

This method deletes a security group in the database and destroy the instance. Will NOT delete if there are Security Privileges enabled for this Security Group. MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: no

**Parameters**
- ptrSecurityGroup -

**Returns:** success = OLF_RETURN_SUCCEED fail = OLF_RETURN_APP_FAILURE

**Throws**
- OException - exception thrown if a NULL table is returned.

**AvsFunction:** SCRIPT_delete_sec_group_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg = SecurityGroup.create("TEST GROUP + " + Util.timeGetServerTimeHMS()); Table listAll = SecurityPrivilegeSet.listAll(); SecurityPrivilegeSet sps = sg.getSecurityPrivileges(); sps.enablePrivilege(listAll.getInt(1, 1)); sg.saveSecurityPrivileges(sps); SecurityGroup.delete(sg); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }

### `delete`

```java
public static int delete( SecurityGroup ptrSecurityGroup, boolean fail_if_security_priv_enabled)
```

This method deletes a security group in the database and destroy the instance. Will delete even if there are Security Privileges enabled for this Security Group. MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: no

**Parameters**
- ptrSecurityGroup -
- fail_if_security_priv_enabled - if set this method will not delete the security group if there are any privileges enabled.

**Returns:** success = OLF_RETURN_SUCCEED fail = OLF_RETURN_APP_FAILURE

**Throws**
- OException - exception thrown if a NULL table is returned.

**AvsFunction:** SCRIPT_delete_sec_group_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg = SecurityGroup.create("TEST GROUP + " + Util.timeGetServerTimeHMS()); Table listAll = SecurityPrivilegeSet.listAll(); SecurityPrivilegeSet sps = sg.getSecurityPrivileges(); sps.enablePrivilege(listAll.getInt(1, 1)); sg.saveSecurityPrivileges(sps); //Exception will be thrown because there is a security privilege enabled for this group. SecurityGroup.delete(sg, false); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }

### `retrieve`

```java
public static SecurityGroup retrieve(int group_id) throws OException
```

This method returns a new SecurityGroup instance from an id with its SecurityPrivilegeSet populated. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- group_id - The security group id to retrieve.

**Returns:** A SecurityGroup object with the ID: group_id

**Throws**
- OException - OException thrown if unable to retrieve a SecurityGroup object with id: group_id

**AvsFunction:** SCRIPT_retrieve_sec_group_from_id

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg = SecurityGroup.retrieve(1); sg.destroy(); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg = SecurityGroup.retrieve(1); sg.destroy(); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg = SecurityGroup.retrieve(1); OConsole.oprint("The ID is " + sg.getID()); sg.destroy(); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg = SecurityGroup.retrieve(1); SecurityPrivilegeSet sps = sg.getSecurityPrivileges(); Table all = sps.listAll(); all.viewTable(); all.destroy(); sg.destroy(); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg = SecurityGroup.create("TEST GROUP + " + Util.timeGetServerTimeHMS()); Table enabled = sg.getEnabledPrivileges(); enabled.viewTable(); enabled.destroy(); sg.destroy(); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg = SecurityGroup.create("TEST GROUP + " + Util.timeGetServerTimeHMS()); Table disabled = sg.getDisabledPrivileges(); disabled.viewTable(); disabled.destroy(); sg.destroy(); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg = SecurityGroup.retrieve(1); SecurityPrivilegeSet sps = sg.getSecurityPrivileges(); Table listAll = SecurityPrivilegeSet.listAll(); int num_rows = listAll.getNumRows(); //Cycle through all the privileges and enable the security // privileges that have an id that is an even number and // disable the security privilegs that have an id that is an odd number. int id = 0; for(int row = 1; row <= num_rows; row++) { id = listAll.getInt(1, row); if(id % 2 == 0) { sps.enablePrivilege(id); } else { sps.disablePrivilege(id); } } sg.saveSecurityPrivileges(sps); sg.destroy(); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg = SecurityGroup.retrieve(1); Table users = sg.getUsersInGroup(); users.viewTable(); users.destroy(); sg.destroy(); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg = SecurityGroup.retrieve(1); OConsole.oprint("The NAME is " + sg.getName()); sg.destroy(); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { Table listAll = SecurityGroup.listAll(); listAll.viewTable(); listAll.destroy(); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg = SecurityGroup.retrieve("Abacus Developers"); sg.destroy(); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg1 = SecurityGroup.create("TEST GROUP + " + Util.timeGetServerTimeHMS()); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg = SecurityGroup.create("TEST GROUP + " + Util.timeGetServerTimeHMS()); Table listAll = SecurityPrivilegeSet.listAll(); SecurityPrivilegeSet sps = sg.getSecurityPrivileges(); sps.enablePrivilege(listAll.getInt(1, 1)); sg.saveSecurityPrivileges(sps); SecurityGroup.delete(sg); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg = SecurityGroup.create("TEST GROUP + " + Util.timeGetServerTimeHMS()); Table listAll = SecurityPrivilegeSet.listAll(); SecurityPrivilegeSet sps = sg.getSecurityPrivileges(); sps.enablePrivilege(listAll.getInt(1, 1)); sg.saveSecurityPrivileges(sps); //Exception will be thrown because there is a security privilege enabled for this group. SecurityGroup.delete(sg, false); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }
```

## Provenance

Embedded pages: `SecurityGroup.html`, `SecurityGroup_1.html`
