# SecurityPrivilegeSet

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class SecurityPrivilegeSet extends OIntPtr`

Used to hold a set of all of the security privileges.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static SecurityPrivilegeSet wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `destroy`

```java
public void destroy()
```

This method destroys this SecurityPrivilegeSet instance from memory. MINIMUM_SYSTEM_VERSION: V11

**AvsFunction:** SCRIPT_destroy_sec_priv_set_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { SecurityPrivilegeSet sps = SecurityPrivilegeSet.create(); sps.destroy(); } }

### `isPrivilegeEnabled`

```java
public boolean isPrivilegeEnabled(int privilege_id) throws OException
```

Given a SecurityPrivilege id, this method returns true if th security privilege is enabled, false otherwise. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- privilege_id - the privilege id to find.

**Returns:** success = TRUE of FALSE fail =-1

**Throws**
- OException

**AvsFunction:** SCRIPT_is_sec_priv_id_enabled_of_sec_priv_set_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { int row = 1; Table spsAll = SecurityPrivilegeSet.listAll(); int secPrivID = spsAll.getInt(1, row); spsAll.destroy(); SecurityGroup sg = SecurityGroup.retrieve(1); SecurityPrivilegeSet sps = sg.getSecurityPrivileges(); if(sps.isPrivilegeEnabled(secPrivID)) { OConsole.oprint("1 - secPriv is enabled\n"); } else { OConsole.oprint("1 - secPriv is disabled\n"); } } }

### `isPrivilegeEnabled`

```java
public boolean isPrivilegeEnabled(java.lang.String privilege_name) throws OException
```

Given a SecurityPrivilege name, this method returns true if th security privilege is enabled, false otherwise. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- privilege_name - the privilege name

**Returns:** success = TRUE of FALSE fail =-1

**Throws**
- OException

**AvsFunction:** SCRIPT_is_sec_priv_name_enabled_of_sec_priv_set_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { int row = 1; Table spsAll = SecurityPrivilegeSet.listAll(); String secPrivName = spsAll.getString(2, row); spsAll.destroy(); SecurityGroup sg = SecurityGroup.retrieve(1); SecurityPrivilegeSet sps = sg.getSecurityPrivileges(); if(sps.isPrivilegeEnabled(secPrivName)) { OConsole.oprint("1 - secPriv is enabled\n"); } else { OConsole.oprint("1 - secPriv is disabled\n"); } } }

### `enablePrivilege`

```java
public int enablePrivilege(int privilege_id) throws OException
```

Passing the SecurityPrivilege Id, this method will enable the specified security privilege within this SecurityPrivilegeSet. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- privilege_id - The security privilege id.

**Returns:** success = OLF_RETURN_SUCCEED fail = OLF_RETURN_APP_FAILURE

**Throws**
- OException

**AvsFunction:** SCRIPT_enable_sec_priv_id_of_sec_priv_set_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { int row = 1; Table spsAll = SecurityPrivilegeSet.listAll(); int secPrivID = spsAll.getInt(1, row); SecurityPrivilegeSet sps = SecurityPrivilegeSet.create(); sps.enablePrivilege(secPrivID); sps.destroy(); spsAll.destroy(); } }

### `enablePrivilege`

```java
public int enablePrivilege(java.lang.String privilege_name) throws OException
```

Passing the SecurityPrivilege Name, this method will enable the specified security privilege within this SecurityPrivilegeSet. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- privilege_name - The security privilege name.

**Returns:** success = OLF_RETURN_SUCCEED fail = OLF_RETURN_APP_FAILURE

**Throws**
- OException

**AvsFunction:** SCRIPT_enable_sec_priv_name_of_sec_priv_set_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { int row = 1; Table spsAll = SecurityPrivilegeSet.listAll(); String secPrivName = spsAll.getString(2, row); SecurityPrivilegeSet sps = SecurityPrivilegeSet.create(); sps.enablePrivilege(secPrivName); sps.destroy(); spsAll.destroy(); } }

### `enablePrivilege`

```java
public int enablePrivilege( SecurityPrivilege privilege) throws OException
```

Passing the SecurityPrivilege object, this method will enable the specified security privilege within this SecurityPrivilegeSet. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- privilege - The SecurityPrivilege object.

**Returns:** success = OLF_RETURN_SUCCEED fail = OLF_RETURN_APP_FAILURE

**Throws**
- OException

**AvsFunction:** SCRIPT_enable_sec_priv_of_sec_priv_set_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { int row = 1; Table spsAll = SecurityPrivilegeSet.listAll(); SecurityPrivilege secPriv = SecurityPrivilege.retrieve(spsAll.getInt(1, row)); SecurityPrivilegeSet sps = SecurityPrivilegeSet.create(); sps.enablePrivilege(secPriv); sps.destroy(); secPriv.destroy(); spsAll.destroy(); } }

### `enablePrivileges`

```java
public int enablePrivileges( Table privileges) throws OException
```

Passing a table of security privileges, this method will enable the specified security privileges within this SecurityPrivilegeSet. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- privileges - The table of privileges to enable.

**Returns:** success = OLF_RETURN_SUCCEED fail = OLF_RETURN_APP_FAILURE

**Throws**
- OException

**AvsFunction:** SCRIPT_enable_sec_priv_set_of_sec_priv_set_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg1 = SecurityGroup.retrieve(1); Table disabled = sg1.getDisabledPrivileges(); SecurityGroup sg2 = SecurityGroup.retrieve(2); SecurityPrivilegeSet sps2 = sg2.getSecurityPrivileges(); //Enabable the disabled Security Privileges of the Security Group with ID = 1 for // the Security Group with ID = 2 sps2.enablePrivileges(disabled); sg2.saveSecurityPrivileges(sps2); sps2.destroy(); sg2.destroy(); disabled.destroy(); sg1.destroy(); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }

### `disablePrivilege`

```java
public int disablePrivilege(int privilege_id) throws OException
```

Passing the SecurityPrivilege Id, this method will disable the specified security privilege within this SecurityPrivilegeSet. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- privilege_id - The privilege id

**Returns:** success = OLF_RETURN_SUCCEED fail = OLF_RETURN_APP_FAILURE

**Throws**
- OException

**AvsFunction:** SCRIPT_disable_sec_priv_id_of_sec_priv_set_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { int row = 1; Table spsAll = SecurityPrivilegeSet.listAll(); int secPrivID = spsAll.getInt(1, row); SecurityPrivilegeSet sps = SecurityPrivilegeSet.create(); sps.disablePrivilege(secPrivID); sps.destroy(); spsAll.destroy(); } }

### `disablePrivilege`

```java
public int disablePrivilege(java.lang.String privilege_name) throws OException
```

Passing the SecurityPrivilege Name, this method will disable the specified security privilege within this SecurityPrivilegeSet. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- privilege_name - The security privilege name.

**Returns:** success = OLF_RETURN_SUCCEED fail = OLF_RETURN_APP_FAILURE

**Throws**
- OException

**AvsFunction:** SCRIPT_disable_sec_priv_name_of_sec_priv_set_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { int row = 1; Table spsAll = SecurityPrivilegeSet.listAll(); String secPrivName = spsAll.getString(2, row); SecurityPrivilegeSet sps = SecurityPrivilegeSet.create(); sps.disablePrivilege(privName); sps.destroy(); spsAll.destroy(); } }

### `setPrivileges`

```java
public int setPrivileges( SecurityPrivilegeSet privileges) throws OException
```

Given another SecurityPrivlegeSet, this method copies the security privielege settings for that set onto this SecurityPrivilegetSet. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- privileges - The SecurityPrivilegeSet to copy from.

**Returns:** success = OLF_RETURN_SUCCEED fail = OLF_RETURN_APP_FAILURE

**Throws**
- OException - An exception will be thrown if the table is invalid.

**AvsFunction:** SCRIPT_set_sec_privs_of_sec_priv_set_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { SecurityPrivilegeSet sps1 = SecurityPrivilegeSet.create(); SecurityPrivilegeSet sps2 = SecurityPrivilegeSet.create(); sps2.setPrivileges(sps1); sps2.destroy(); sps1.destroy(); } }

### `getDisabledPrivileges`

```java
public Table getDisabledPrivileges() throws OException
```

This method returns a table of security privileges that are disabled within the SecurityPrivilegeSet. MINIMUM_SYSTEM_VERSION: V11

**Returns:** success = populated table fail = NULL

**Throws**
- OException

**AvsFunction:** SCRIPT_get_disabled_sec_privs_of_sec_priv_set_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { SecurityGroup sg = SecurityGroup.retrieve(1); SecurityPrivilegeSet sps = sg.getSecurityPrivileges(); Table disabled = sg.getDisabledPrivileges(); disabled.viewTable(); disabled.destroy(); sps.destroy(); sg.destroy(); } }

### `getEnabledPrivileges`

```java
public Table getEnabledPrivileges() throws OException
```

This method returns a table of security privileges that are enabled within the SecurityPrivilegeSet. MINIMUM_SYSTEM_VERSION: V11

**Returns:** success = populated table fail = NULL

**Throws**
- OException

**AvsFunction:** SCRIPT_get_enabled_sec_privs_of_sec_priv_set_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { SecurityGroup sg = SecurityGroup.retrieve(1); SecurityPrivilegeSet sps = sg.getSecurityPrivileges(); Table enabled = sg.getEnabledPrivileges(); enabled.viewTable(); enabled.destroy(); sps.destroy(); sg.destroy(); } }

### `disablePrivilege`

```java
public int disablePrivilege( SecurityPrivilege privilege) throws OException
```

Passing the SecurityPrivilege object, this method will disable the specified security privilege within this SecurityPrivilegeSet. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- privilege - the SecurityPrivilege to disable.

**Returns:** success = OLF_RETURN_SUCCEED fail = OLF_RETURN_APP_FAILURE

**Throws**
- OException

**AvsFunction:** SCRIPT_disable_sec_priv_of_sec_priv_set_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { int row = 1; Table spsAll = SecurityPrivilegeSet.listAll(); SecurityPrivilege secPriv = SecurityPrivilege.retrieve(spsAll.getInt(1, row)); SecurityPrivilegeSet sps = SecurityPrivilegeSet.create(); sps.disablePrivilege(secPriv); sps.destroy(); secPriv.destroy(); spsAll.destroy(); } }

### `disablePrivileges`

```java
public int disablePrivileges( Table privileges) throws OException
```

Passing a table of security privileges, this method will disable the specified security privileges within this SecurityPrivilegeSet. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- privileges - The set of security privileges to set to this security privilege set.

**Throws**
- OException

**AvsFunction:** SCRIPT_disable_sec_priv_set_of_sec_priv_set_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg1 = SecurityGroup.retrieve(1); Table enabled = sg1.getEnabledPrivileges(); SecurityGroup sg2 = SecurityGroup.retrieve(2); SecurityPrivilegeSet sps2 = sg2.getSecurityPrivileges(); //Disable the enabled Security Privileges of the Security Group with ID = 1 for // the Security Group with ID = 2 sps2.disablePrivileges(enabled); sg2.saveSecurityPrivileges(sps2); sps2.destroy(); sg2.destroy(); enabled.destroy(); sg1.destroy(); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }

### `isPrivilegeEnabled`

```java
public boolean isPrivilegeEnabled( SecurityPrivilege privilege) throws OException
```

Given a SecurityPrivilege object, this method returns true if th security privilege is enabled, false otherwise. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- privilege - asdf

**Throws**
- OException

**AvsFunction:** SCRIPT_is_sec_priv_set_enabled_of_sec_priv_set_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { int row = 1; Table spsAll = SecurityPrivilegeSet.listAll(); SecurityPrivilege secPriv = SecurityPrivilege.retrieve(spsAll.getInt(1, row)); spsAll.destroy(); SecurityGroup sg = SecurityGroup.retrieve(1); SecurityPrivilegeSet sps = sg.getSecurityPrivileges(); if(sps.isPrivilegeEnabled(secPriv)) { OConsole.oprint("1 - secPriv is enabled\n"); } else { OConsole.oprint("1 - secPriv is disabled\n"); } secPriv.destroy(); } }

### `listAll`

```java
public static Table listAll() throws OException
```

This method returns a table of all security privileges defined within the system. MINIMUM_SYSTEM_VERSION: V11

**Returns:** success = populated table. fail = NULL

**Throws**
- OException

**AvsFunction:** SCRIPT_list_all_sec_privs

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { Table spsAll = SecurityPrivilegeSet.listAll(); spsAll.viewTable(); spsAll.destroy(); } }

### `create`

```java
public static SecurityPrivilegeSet create() throws OException
```

This method creates a new SecurityPrivilegeSet instance. MINIMUM_SYSTEM_VERSION: V11

**Throws**
- OException

**AvsFunction:** SCRIPT_create_sec_priv_set_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { SecurityPrivilegeSet sps = SecurityPrivilegeSet.create(); sps.destroy(); } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { SecurityPrivilegeSet sps = SecurityPrivilegeSet.create(); sps.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { int row = 1; Table spsAll = SecurityPrivilegeSet.listAll(); int secPrivID = spsAll.getInt(1, row); spsAll.destroy(); SecurityGroup sg = SecurityGroup.retrieve(1); SecurityPrivilegeSet sps = sg.getSecurityPrivileges(); if(sps.isPrivilegeEnabled(secPrivID)) { OConsole.oprint("1 - secPriv is enabled\n"); } else { OConsole.oprint("1 - secPriv is disabled\n"); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { int row = 1; Table spsAll = SecurityPrivilegeSet.listAll(); String secPrivName = spsAll.getString(2, row); spsAll.destroy(); SecurityGroup sg = SecurityGroup.retrieve(1); SecurityPrivilegeSet sps = sg.getSecurityPrivileges(); if(sps.isPrivilegeEnabled(secPrivName)) { OConsole.oprint("1 - secPriv is enabled\n"); } else { OConsole.oprint("1 - secPriv is disabled\n"); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { int row = 1; Table spsAll = SecurityPrivilegeSet.listAll(); int secPrivID = spsAll.getInt(1, row); SecurityPrivilegeSet sps = SecurityPrivilegeSet.create(); sps.enablePrivilege(secPrivID); sps.destroy(); spsAll.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { int row = 1; Table spsAll = SecurityPrivilegeSet.listAll(); String secPrivName = spsAll.getString(2, row); SecurityPrivilegeSet sps = SecurityPrivilegeSet.create(); sps.enablePrivilege(secPrivName); sps.destroy(); spsAll.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { int row = 1; Table spsAll = SecurityPrivilegeSet.listAll(); SecurityPrivilege secPriv = SecurityPrivilege.retrieve(spsAll.getInt(1, row)); SecurityPrivilegeSet sps = SecurityPrivilegeSet.create(); sps.enablePrivilege(secPriv); sps.destroy(); secPriv.destroy(); spsAll.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg1 = SecurityGroup.retrieve(1); Table disabled = sg1.getDisabledPrivileges(); SecurityGroup sg2 = SecurityGroup.retrieve(2); SecurityPrivilegeSet sps2 = sg2.getSecurityPrivileges(); //Enabable the disabled Security Privileges of the Security Group with ID = 1 for // the Security Group with ID = 2 sps2.enablePrivileges(disabled); sg2.saveSecurityPrivileges(sps2); sps2.destroy(); sg2.destroy(); disabled.destroy(); sg1.destroy(); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { int row = 1; Table spsAll = SecurityPrivilegeSet.listAll(); int secPrivID = spsAll.getInt(1, row); SecurityPrivilegeSet sps = SecurityPrivilegeSet.create(); sps.disablePrivilege(secPrivID); sps.destroy(); spsAll.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { int row = 1; Table spsAll = SecurityPrivilegeSet.listAll(); String secPrivName = spsAll.getString(2, row); SecurityPrivilegeSet sps = SecurityPrivilegeSet.create(); sps.disablePrivilege(privName); sps.destroy(); spsAll.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { SecurityPrivilegeSet sps1 = SecurityPrivilegeSet.create(); SecurityPrivilegeSet sps2 = SecurityPrivilegeSet.create(); sps2.setPrivileges(sps1); sps2.destroy(); sps1.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { SecurityGroup sg = SecurityGroup.retrieve(1); SecurityPrivilegeSet sps = sg.getSecurityPrivileges(); Table disabled = sg.getDisabledPrivileges(); disabled.viewTable(); disabled.destroy(); sps.destroy(); sg.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { SecurityGroup sg = SecurityGroup.retrieve(1); SecurityPrivilegeSet sps = sg.getSecurityPrivileges(); Table enabled = sg.getEnabledPrivileges(); enabled.viewTable(); enabled.destroy(); sps.destroy(); sg.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { int row = 1; Table spsAll = SecurityPrivilegeSet.listAll(); SecurityPrivilege secPriv = SecurityPrivilege.retrieve(spsAll.getInt(1, row)); SecurityPrivilegeSet sps = SecurityPrivilegeSet.create(); sps.disablePrivilege(secPriv); sps.destroy(); secPriv.destroy(); spsAll.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityGroup sg1 = SecurityGroup.retrieve(1); Table enabled = sg1.getEnabledPrivileges(); SecurityGroup sg2 = SecurityGroup.retrieve(2); SecurityPrivilegeSet sps2 = sg2.getSecurityPrivileges(); //Disable the enabled Security Privileges of the Security Group with ID = 1 for // the Security Group with ID = 2 sps2.disablePrivileges(enabled); sg2.saveSecurityPrivileges(sps2); sps2.destroy(); sg2.destroy(); enabled.destroy(); sg1.destroy(); } catch(OException e) { OConsole.oprint(e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { int row = 1; Table spsAll = SecurityPrivilegeSet.listAll(); SecurityPrivilege secPriv = SecurityPrivilege.retrieve(spsAll.getInt(1, row)); spsAll.destroy(); SecurityGroup sg = SecurityGroup.retrieve(1); SecurityPrivilegeSet sps = sg.getSecurityPrivileges(); if(sps.isPrivilegeEnabled(secPriv)) { OConsole.oprint("1 - secPriv is enabled\n"); } else { OConsole.oprint("1 - secPriv is disabled\n"); } secPriv.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { Table spsAll = SecurityPrivilegeSet.listAll(); spsAll.viewTable(); spsAll.destroy(); } }
```

## Provenance

Embedded pages: `SecurityPrivilegeSet.html`, `SecurityPrivilegeSet_1.html`
