# SecurityPrivilege

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class SecurityPrivilege extends OIntPtr`

Decorator class for a security privilege.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static SecurityPrivilege wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `destroy`

```java
public void destroy()
```

This method destroys the instance of SecurityPrivilege from memory. MINIMUM_SYSTEM_VERSION: V11

**AvsFunction:** SCRIPT_destroy_sec_priv_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityPrivilege sp = SecurityPrivilege.retrieve(1); sp.destroy(); } catch(OException e) { OConsole.oprint("ERROR MESSAGE: " + e.getMessage()); } } }

### `getID`

```java
public int getID() throws OException
```

This method returns the id for this security privilege. MINIMUM_SYSTEM_VERSION: V11

**Returns:** The Security Privilege ID for this instance.

**Throws**
- OException - OExeption thrown if an invalid security privilege id was returned.

**AvsFunction:** SCRIPT_get_id_of_sec_priv_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityPrivilege sp = SecurityPrivilege.retrieve(1); OConsole.oprint("Security Privilege id: " + sp.getID()); sp.destroy(); } catch(OException e) { OConsole.oprint("ERROR MESSAGE: " + e.getMessage()); } } }

### `getEnabledSecurityGroups`

```java
public Table getEnabledSecurityGroups() throws OException
```

This method returns a table of the Security Groups that have this security privilege enabled. MINIMUM_SYSTEM_VERSION: V11

**Returns:** On success it wil return the security groups that have this SecurityPrivilege enabled. column 1 = group id column 2 = group name

**Throws**
- OException - OException will be thrown if unable to create a table of the security groups with this SecurityPrivilege enabled.

**AvsFunction:** SCRIPT_get_enabled_sec_groups_of_sec_priv_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityPrivilege sp = SecurityPrivilege.retrieve(1); Table enabledSecurityGroups = sp.getEnabledSecurityGroups(); enabledSecurityGroups.viewTable(); sp.destroy(); } catch(OException e) { OConsole.oprint("ERROR MESSAGE: " + e.getMessage()); } } }

### `getName`

```java
public java.lang.String getName() throws OException
```

This method returns the name for this security privilege. MINIMUM_SYSTEM_VERSION: V11

**Returns:** The name of this security privilege

**Throws**
- OException - OException thrown if the name is NULL.

**AvsFunction:** SCRIPT_get_name_of_sec_priv_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityPrivilege sp = SecurityPrivilege.retrieve(1); OConsole.oprint("Security Privilege name: " + sp.getName()); sp.destroy(); } catch(OException e) { OConsole.oprint("ERROR MESSAGE: " + e.getMessage()); } } }

### `getCategory`

```java
public java.lang.String getCategory() throws OException
```

This method returns the category that the security privilege belongs to. MINIMUM_SYSTEM_VERSION: V11

**Returns:** The category for this SecurityPrivilege.

**Throws**
- OException - OException thrown if the category is NULL

**AvsFunction:** SCRIPT_get_category_of_sec_priv_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityPrivilege sp = SecurityPrivilege.retrieve(1); OConsole.oprint("Security Privilege category: " + sp.getCategory()); sp.destroy(); } catch(OException e) { OConsole.oprint("ERROR MESSAGE: " + e.getMessage()); } } }

### `getDescription`

```java
public java.lang.String getDescription() throws OException
```

This method returns the description that the security privilege belongs to. MINIMUM_SYSTEM_VERSION: V11

**Returns:** The description of this SecurityPrivilege

**Throws**
- OException - OException thrown if description is NULL.

**AvsFunction:** SCRIPT_get_description_of_sec_priv_object

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityPrivilege sp = SecurityPrivilege.retrieve(1); OConsole.oprint("Security Privilege description: " + sp.getDescription()); sp.destroy(); } catch(OException e) { OConsole.oprint("ERROR MESSAGE: " + e.getMessage()); } } }

### `isUserDefinedSecurityPrivilege`

```java
public boolean isUserDefinedSecurityPrivilege() throws OException
```

This method returns true if this security privilege is a user-defined security privilege. MINIMUM_SYSTEM_VERSION: V11

**Returns:** true if this instance is a user-defined security privilege, false otherwise.

**Throws**
- OException

**AvsFunction:** SCRIPT_is_user_defined_sec_priv

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityPrivilege sp; sp = SecurityPrivilege.createUserDefinedSecPriv("Test Priv Name 1 + " + Util.timeGetServerTimeHMS(), "THE DESCRIPTION"); if(sp.isUserDefinedSecurityPrivilege()) { OConsole.oprint(sp.getID() + " is a user-defined security privilege.\n"); } else { OConsole.oprint(sp.getID() + " is NOT a user-defined security privilege.\n"); } sp = SecurityPrivilege.retrieve(1); if(sp.isUserDefinedSecurityPrivilege()) { OConsole.oprint(sp.getID() + " is a user-defined security privilege.\n"); } else { OConsole.oprint(sp.getID() + " is NOT a user-defined security privilege.\n"); } } catch(OException e) { OConsole.oprint("ERROR MESSAGE: " + e.getMessage()); } } }

### `createUserDefinedSecPriv`

```java
public static SecurityPrivilege createUserDefinedSecPriv(java.lang.String sec_priv_name, java.lang.String description) throws OException
```

This method saves a new user-defined security privilege and returns an instance of SecurityPrivilege with the attributes of the newly-created user-defined security privilege. MINIMUM_SYSTEM_VERSION: V11 SECURITY: security privilege: 58001 must be enabled

**Parameters**
- sec_priv_name - the user defined security privilege name
- description - the user defined security privilege description

**Returns:** a newly created user defined security privilege

**Throws**
- OException - OException will be thrown if unable to create a user defined security privilege.

**AvsFunction:** SCRIPT_create_user_defined_sec_priv

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityPrivilege sp = SecurityPrivilege.createUserDefinedSecPriv("Test Priv Name 1 + " + Util.timeGetServerTimeHMS(), "THE DESCRIPTION"); } catch(OException e) { OConsole.oprint("ERROR MESSAGE: " + e.getMessage()); } } }

### `retrieve`

```java
public static SecurityPrivilege retrieve(int privilege_id) throws OException
```

This method gets a security privilege from the database using the id as the key and returns an instance of SecurityPrivilege MINIMUM_SYSTEM_VERSION: V11 SECURITY: security privilege: 58001 must be enabled

**Parameters**
- privilege_id - the security privilege id to retrieve.

**Returns:** security privilege object.

**Throws**
- OException - OException thrown if unable to retrieve the security privilege

**AvsFunction:** SCRIPT_retrieve_sec_priv_from_id

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityPrivilege sp; sp = SecurityPrivilege.retrieve(1); } catch(OException e) { OConsole.oprint("ERROR MESSAGE: " + e.getMessage()); } } }

### `retrieve`

```java
public static SecurityPrivilege retrieve(java.lang.String sec_priv_name) throws OException
```

This method gets a security privilege from the database using the name as the key and returns an instance of SecurityPrivilege MINIMUM_SYSTEM_VERSION: V11 SECURITY: security privilege: 58000 must be enabled

**Parameters**
- sec_priv_name - the security privilege name to retrieve.

**Returns:** security privilege object.

**Throws**
- OException - OException thrown if unable to retrieve the security privilege

**AvsFunction:** SCRIPT_retrieve_sec_priv_from_name

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityPrivilege sp; sp = SecurityPrivilege.retrieve("Allow Login"); } catch(OException e) { OConsole.oprint("ERROR MESSAGE: " + e.getMessage()); } } }

### `deleteUserDefinedSecPriv`

```java
public static int deleteUserDefinedSecPriv( SecurityPrivilege sec_priv)
```

This method deletes a user-defined security privilege and destroys the instance from memory. MINIMUM_SYSTEM_VERSION: V11 SECURITY: security privilege: 58002 must be enabled

**Parameters**
- sec_priv -

**Returns:** success = OLF_RETURN_SUCCEED fail = OLF_RETURN_APP_FAILURE

**Throws**
- OException - OException thrown if unable to delete a user defined exception.

**AvsFunction:** SCRIPT_delete_user_defined_sec_priv

**Example:** package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityPrivilege sp = SecurityPrivilege.createUserDefinedSecPriv("Test Priv Name 1", "THE DESCRIPTION"); SecurityPrivilege.deleteUserDefinedSecPriv(sp); } catch(OException e) { OConsole.oprint("ERROR MESSAGE: " + e.getMessage()); } } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityPrivilege sp = SecurityPrivilege.retrieve(1); sp.destroy(); } catch(OException e) { OConsole.oprint("ERROR MESSAGE: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityPrivilege sp = SecurityPrivilege.retrieve(1); OConsole.oprint("Security Privilege id: " + sp.getID()); sp.destroy(); } catch(OException e) { OConsole.oprint("ERROR MESSAGE: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityPrivilege sp = SecurityPrivilege.retrieve(1); Table enabledSecurityGroups = sp.getEnabledSecurityGroups(); enabledSecurityGroups.viewTable(); sp.destroy(); } catch(OException e) { OConsole.oprint("ERROR MESSAGE: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityPrivilege sp = SecurityPrivilege.retrieve(1); OConsole.oprint("Security Privilege name: " + sp.getName()); sp.destroy(); } catch(OException e) { OConsole.oprint("ERROR MESSAGE: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityPrivilege sp = SecurityPrivilege.retrieve(1); OConsole.oprint("Security Privilege category: " + sp.getCategory()); sp.destroy(); } catch(OException e) { OConsole.oprint("ERROR MESSAGE: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityPrivilege sp = SecurityPrivilege.retrieve(1); OConsole.oprint("Security Privilege description: " + sp.getDescription()); sp.destroy(); } catch(OException e) { OConsole.oprint("ERROR MESSAGE: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityPrivilege sp; sp = SecurityPrivilege.createUserDefinedSecPriv("Test Priv Name 1 + " + Util.timeGetServerTimeHMS(), "THE DESCRIPTION"); if(sp.isUserDefinedSecurityPrivilege()) { OConsole.oprint(sp.getID() + " is a user-defined security privilege.\n"); } else { OConsole.oprint(sp.getID() + " is NOT a user-defined security privilege.\n"); } sp = SecurityPrivilege.retrieve(1); if(sp.isUserDefinedSecurityPrivilege()) { OConsole.oprint(sp.getID() + " is a user-defined security privilege.\n"); } else { OConsole.oprint(sp.getID() + " is NOT a user-defined security privilege.\n"); } } catch(OException e) { OConsole.oprint("ERROR MESSAGE: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityPrivilege sp = SecurityPrivilege.createUserDefinedSecPriv("Test Priv Name 1 + " + Util.timeGetServerTimeHMS(), "THE DESCRIPTION"); } catch(OException e) { OConsole.oprint("ERROR MESSAGE: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityPrivilege sp; sp = SecurityPrivilege.retrieve(1); } catch(OException e) { OConsole.oprint("ERROR MESSAGE: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityPrivilege sp; sp = SecurityPrivilege.retrieve("Allow Login"); } catch(OException e) { OConsole.oprint("ERROR MESSAGE: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class EXAMPLE implements IScript { public void execute(IContainerContext context) throws OException { try { SecurityPrivilege sp = SecurityPrivilege.createUserDefinedSecPriv("Test Priv Name 1", "THE DESCRIPTION"); SecurityPrivilege.deleteUserDefinedSecPriv(sp); } catch(OException e) { OConsole.oprint("ERROR MESSAGE: " + e.getMessage()); } } }
```

## Provenance

Embedded pages: `SecurityPrivilege.html`, `SecurityPrivilege_1.html`
