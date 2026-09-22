# AccessControlGroup

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class AccessControlGroup extends OIntPtr`

Access Control Group class is part of the Access Control Framework that creates a Security Permission Infrastructure capable of restricting user access to Business Objects through security permissions. Access Control Group object represents a logically related set of Business Objects for which user access shall be restricted through the use of security permissions. This class contains methods to add, modify or retrieve Access Control Configuration at an Access Control Group level.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static AccessControlGroup wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `getTypeID`

```java
public ACCESS_CONTROL_TYPE_ENUM getTypeID() throws OException
```

Gets the Access Control Type ID that the Access Control Group is associated with. MINIMUM_SYSTEM_VERSION: V14

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_getTypeId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); ACCESS_CONTROL_TYPE_ENUM groupTypeId = acg.getTypeID(); String groupName = acg.getName(); String queryName = acg.getQuery(); OConsole.oprint("*** Access Control Group: name=" + groupName + ", Type ID=" + groupTypeId + " , query name=" + queryName + " ***\r\n"); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `getName`

```java
public java.lang.String getName() throws OException
```

Gets the Access Control Group Name MINIMUM_SYSTEM_VERSION: V14

**Returns:** Returns the Access Control Group Name

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_getGroupName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); ACCESS_CONTROL_TYPE_ENUM groupTypeId = acg.getTypeID(); String groupName = acg.getName(); String queryName = acg.getQuery(); OConsole.oprint("*** Access Control Group: name=" + groupName + ", Type ID=" + groupTypeId + " , query name=" + queryName + " ***\r\n"); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `setQuery`

```java
public int setQuery(java.lang.String queryName) throws OException
```

Sets the specified Query for the Access Control Group MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- queryName - The Query Name for the Access Control Group

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_setObjectQuery

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.setQuery("LIBOR Query"); ac.save(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `getQuery`

```java
public java.lang.String getQuery() throws OException
```

Gets the name of the Query selected for the specified Access Control Group MINIMUM_SYSTEM_VERSION: V14

**Returns:** Returns the Query Name

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_getObjectQuery

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); ACCESS_CONTROL_TYPE_ENUM groupTypeId = acg.getTypeID(); String groupName = acg.getName(); String queryName = acg.getQuery(); OConsole.oprint("*** Access Control Group: name=" + groupName + ", Type ID=" + groupTypeId + " , query name=" + queryName + " ***\r\n"); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `getProfileAsTable`

```java
public int getProfileAsTable( Table tblProfiles_jvsgiveupownership) throws OException
```

Gets all the Access Control Profiles that are associated with the Access Control Group in a Table. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- tblProfiles_jvsgiveupownership - Table containing the Access Control Profiles

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_getProfilesAsTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); //Access Control Profile AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //remove all security groups and delete profiles for the group int profRow, profTotalRows = tblProfiles.getNumRows(), profId; for (profRow=profTotalRows; profRow>=1; profRow--) { Table tblProf = tblProfiles.getTable(1, profRow); profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.removeAllSecurityGroups(); ac.deleteProfile(groupId, profId); } //delete the group ac.deleteGroup(groupId); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblACTypes2.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `getProfile`

```java
public AccessControlProfile getProfile(int profileId) throws OException
```

Gets the Access Control Profile that is associated with the Access Control Group MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- profileId - Access Control Profile ID

**Returns:** The Access Control Profile Object

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_getProfileByID

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); //Access Control Profile AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //remove all security groups and delete profiles for the group int profRow, profTotalRows = tblProfiles.getNumRows(), profId; for (profRow=profTotalRows; profRow>=1; profRow--) { Table tblProf = tblProfiles.getTable(1, profRow); profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.removeAllSecurityGroups(); ac.deleteProfile(groupId, profId); } //delete the group ac.deleteGroup(groupId); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblACTypes2.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `getProfile`

```java
public AccessControlProfile getProfile(java.lang.String name) throws OException
```

Gets the Access Control Profile that is associated with the Access Control Group MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- name - Access Control Profile Name

**Returns:** The Access Control Profile Object

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_getProfileByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); String groupName = tblGroup.getString(2, 1); //Access Control Profile AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //remove all security groups and delete profiles for the group int profRow, profTotalRows = tblProfiles.getNumRows(); String profName; for (profRow=profTotalRows; profRow>=1; profRow--) { Table tblProf = tblProfiles.getTable(1, profRow); profName = tblProf.getString(2, 1); AccessControlProfile acp = acg.getProfile(profName); acp.removeAllSecurityGroups(); ac.deleteProfile(groupId, profName); } //delete the group ac.deleteGroup(groupName); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblACTypes2.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); ACCESS_CONTROL_TYPE_ENUM groupTypeId = acg.getTypeID(); String groupName = acg.getName(); String queryName = acg.getQuery(); OConsole.oprint("*** Access Control Group: name=" + groupName + ", Type ID=" + groupTypeId + " , query name=" + queryName + " ***\r\n"); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.setQuery("LIBOR Query"); ac.save(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); //Access Control Profile AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //remove all security groups and delete profiles for the group int profRow, profTotalRows = tblProfiles.getNumRows(), profId; for (profRow=profTotalRows; profRow>=1; profRow--) { Table tblProf = tblProfiles.getTable(1, profRow); profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.removeAllSecurityGroups(); ac.deleteProfile(groupId, profId); } //delete the group ac.deleteGroup(groupId); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblACTypes2.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); String groupName = tblGroup.getString(2, 1); //Access Control Profile AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //remove all security groups and delete profiles for the group int profRow, profTotalRows = tblProfiles.getNumRows(); String profName; for (profRow=profTotalRows; profRow>=1; profRow--) { Table tblProf = tblProfiles.getTable(1, profRow); profName = tblProf.getString(2, 1); AccessControlProfile acp = acg.getProfile(profName); acp.removeAllSecurityGroups(); ac.deleteProfile(groupId, profName); } //delete the group ac.deleteGroup(groupName); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblACTypes2.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

## Provenance

Embedded pages: `AccessControlGroup.html`
