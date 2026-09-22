# AccessControlPrivilege

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class AccessControlPrivilege extends OIntPtr`

Access Control Privilege class is part of the Access Control Framework that creates a Security Permission Infrastructure capable of restricting user access to Business Objects through security permissions. Access Control Privilege object represents a collection of finite set of distinct actions or operations that users may perform on Business Objects. This class contains methods to retrieve Access Control Configuration at an Access Control Privilege level.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static AccessControlPrivilege wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `getName`

```java
public java.lang.String getName() throws OException
```

Gets the name of the Access Control Privilege MINIMUM_SYSTEM_VERSION: V14

**Returns:** Returns the name of the Access Control Privilege

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_getPrivName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_CATEGORY_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_PRIVILEGE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); Table tblPrivs = Table.tableNew("Access Control Privileges"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.getPrivilegeAsTable(tblPrivs); AccessControlPrivilege acPri = acp.getPrivilege(ACCESS_CONTROL_CATEGORY_ENUM.ACCESS_CONTROL_CATEGORY_DEFINITION, ACCESS_CONTROL_PRIVILEGE_ENUM.ACCESS_CONTROL_PRIVILEGE_VIEW); //Access Control Privilege String privName = acPri.getName(); ACCESS_CONTROL_PRIVILEGE_ENUM privilegeId = acPri.getID(); String catName = acPri.getCategoryName(); ACCESS_CONTROL_CATEGORY_ENUM privCatId = acPri.getCategoryID(); String typeName = acPri.getTypeName(); ACCESS_CONTROL_TYPE_ENUM privTypeId = acPri.getTypeID(); int selectionType = acPri.getSelectionType(); OConsole.oprint("\r\n****Privilege: name=" + privName + ", id=" + privilegeId + ", cat name=" + catName + ", cat id=" + privCatId + ", type name=" + typeName + ", type id=" + privTypeId + ", selection type=" + selectionType + "*****\r\n"); tblPrivs.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `getID`

```java
public ACCESS_CONTROL_PRIVILEGE_ENUM getID() throws OException
```

Gets the Access Control Privilege ID MINIMUM_SYSTEM_VERSION: V14

**Returns:** Returns the Access Control Privilege ID

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_getPrivID

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_CATEGORY_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_PRIVILEGE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); Table tblPrivs = Table.tableNew("Access Control Privileges"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.getPrivilegeAsTable(tblPrivs); AccessControlPrivilege acPri = acp.getPrivilege(ACCESS_CONTROL_CATEGORY_ENUM.ACCESS_CONTROL_CATEGORY_DEFINITION, ACCESS_CONTROL_PRIVILEGE_ENUM.ACCESS_CONTROL_PRIVILEGE_VIEW); //Access Control Privilege String privName = acPri.getName(); ACCESS_CONTROL_PRIVILEGE_ENUM privilegeId = acPri.getID(); String catName = acPri.getCategoryName(); ACCESS_CONTROL_CATEGORY_ENUM privCatId = acPri.getCategoryID(); String typeName = acPri.getTypeName(); ACCESS_CONTROL_TYPE_ENUM privTypeId = acPri.getTypeID(); int selectionType = acPri.getSelectionType(); OConsole.oprint("\r\n****Privilege: name=" + privName + ", id=" + privilegeId + ", cat name=" + catName + ", cat id=" + privCatId + ", type name=" + typeName + ", type id=" + privTypeId + ", selection type=" + selectionType + "*****\r\n"); tblPrivs.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `getCategoryName`

```java
public java.lang.String getCategoryName() throws OException
```

Gets the Access Control Category Name associated with the Access Control Privilege MINIMUM_SYSTEM_VERSION: V14

**Returns:** Returns the Access Control Category Name

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_getCategoryName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_CATEGORY_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_PRIVILEGE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); Table tblPrivs = Table.tableNew("Access Control Privileges"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.getPrivilegeAsTable(tblPrivs); AccessControlPrivilege acPri = acp.getPrivilege(ACCESS_CONTROL_CATEGORY_ENUM.ACCESS_CONTROL_CATEGORY_DEFINITION, ACCESS_CONTROL_PRIVILEGE_ENUM.ACCESS_CONTROL_PRIVILEGE_VIEW); //Access Control Privilege String privName = acPri.getName(); ACCESS_CONTROL_PRIVILEGE_ENUM privilegeId = acPri.getID(); String catName = acPri.getCategoryName(); ACCESS_CONTROL_CATEGORY_ENUM privCatId = acPri.getCategoryID(); String typeName = acPri.getTypeName(); ACCESS_CONTROL_TYPE_ENUM privTypeId = acPri.getTypeID(); int selectionType = acPri.getSelectionType(); OConsole.oprint("\r\n****Privilege: name=" + privName + ", id=" + privilegeId + ", cat name=" + catName + ", cat id=" + privCatId + ", type name=" + typeName + ", type id=" + privTypeId + ", selection type=" + selectionType + "*****\r\n"); tblPrivs.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `getCategoryID`

```java
public ACCESS_CONTROL_CATEGORY_ENUM getCategoryID() throws OException
```

Gets the Access Control Category ID associated with the Access Control Privilege MINIMUM_SYSTEM_VERSION: V14

**Returns:** Returns the Access Control Category ID

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_getCategoryID

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_CATEGORY_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_PRIVILEGE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); Table tblPrivs = Table.tableNew("Access Control Privileges"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.getPrivilegeAsTable(tblPrivs); AccessControlPrivilege acPri = acp.getPrivilege(ACCESS_CONTROL_CATEGORY_ENUM.ACCESS_CONTROL_CATEGORY_DEFINITION, ACCESS_CONTROL_PRIVILEGE_ENUM.ACCESS_CONTROL_PRIVILEGE_VIEW); //Access Control Privilege String privName = acPri.getName(); ACCESS_CONTROL_PRIVILEGE_ENUM privilegeId = acPri.getID(); String catName = acPri.getCategoryName(); ACCESS_CONTROL_CATEGORY_ENUM privCatId = acPri.getCategoryID(); String typeName = acPri.getTypeName(); ACCESS_CONTROL_TYPE_ENUM privTypeId = acPri.getTypeID(); int selectionType = acPri.getSelectionType(); OConsole.oprint("\r\n****Privilege: name=" + privName + ", id=" + privilegeId + ", cat name=" + catName + ", cat id=" + privCatId + ", type name=" + typeName + ", type id=" + privTypeId + ", selection type=" + selectionType + "*****\r\n"); tblPrivs.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `getTypeName`

```java
public java.lang.String getTypeName() throws OException
```

Gets the Access Control Type Name associated with the Access Control Privilege MINIMUM_SYSTEM_VERSION: V14

**Returns:** Returns the Access Control Type Name

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_getTypeName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_CATEGORY_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_PRIVILEGE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); Table tblPrivs = Table.tableNew("Access Control Privileges"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.getPrivilegeAsTable(tblPrivs); AccessControlPrivilege acPri = acp.getPrivilege(ACCESS_CONTROL_CATEGORY_ENUM.ACCESS_CONTROL_CATEGORY_DEFINITION, ACCESS_CONTROL_PRIVILEGE_ENUM.ACCESS_CONTROL_PRIVILEGE_VIEW); //Access Control Privilege String privName = acPri.getName(); ACCESS_CONTROL_PRIVILEGE_ENUM privilegeId = acPri.getID(); String catName = acPri.getCategoryName(); ACCESS_CONTROL_CATEGORY_ENUM privCatId = acPri.getCategoryID(); String typeName = acPri.getTypeName(); ACCESS_CONTROL_TYPE_ENUM privTypeId = acPri.getTypeID(); int selectionType = acPri.getSelectionType(); OConsole.oprint("\r\n****Privilege: name=" + privName + ", id=" + privilegeId + ", cat name=" + catName + ", cat id=" + privCatId + ", type name=" + typeName + ", type id=" + privTypeId + ", selection type=" + selectionType + "*****\r\n"); tblPrivs.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `getTypeID`

```java
public ACCESS_CONTROL_TYPE_ENUM getTypeID() throws OException
```

Gets the Access Control Type ID associated with the Access Control Privilege MINIMUM_SYSTEM_VERSION: V14

**Returns:** Returns the Access Control Type ID

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_getPrivTypeID

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_CATEGORY_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_PRIVILEGE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); Table tblPrivs = Table.tableNew("Access Control Privileges"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.getPrivilegeAsTable(tblPrivs); AccessControlPrivilege acPri = acp.getPrivilege(ACCESS_CONTROL_CATEGORY_ENUM.ACCESS_CONTROL_CATEGORY_DEFINITION, ACCESS_CONTROL_PRIVILEGE_ENUM.ACCESS_CONTROL_PRIVILEGE_VIEW); //Access Control Privilege String privName = acPri.getName(); ACCESS_CONTROL_PRIVILEGE_ENUM privilegeId = acPri.getID(); String catName = acPri.getCategoryName(); ACCESS_CONTROL_CATEGORY_ENUM privCatId = acPri.getCategoryID(); String typeName = acPri.getTypeName(); ACCESS_CONTROL_TYPE_ENUM privTypeId = acPri.getTypeID(); int selectionType = acPri.getSelectionType(); OConsole.oprint("\r\n****Privilege: name=" + privName + ", id=" + privilegeId + ", cat name=" + catName + ", cat id=" + privCatId + ", type name=" + typeName + ", type id=" + privTypeId + ", selection type=" + selectionType + "*****\r\n"); tblPrivs.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `getPrivilegeRights`

```java
public int getPrivilegeRights( Table tblPrivRights_jvsgiveupownership) throws OException
```

Gets all the available Privilege Rights of a Access Control Privilege MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- tblPrivRights_jvsgiveupownership - Table containing all available Privilege Rights

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_getPrivilegeRights

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_CATEGORY_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_PRIVILEGE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); Table tblPrivs = Table.tableNew("Access Control Privileges"); Table tblPrivRights = Table.tableNew("Privilege Rights"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.getPrivilegeAsTable(tblPrivs); AccessControlPrivilege acPri = acp.getPrivilege(ACCESS_CONTROL_CATEGORY_ENUM.ACCESS_CONTROL_CATEGORY_DEFINITION, ACCESS_CONTROL_PRIVILEGE_ENUM.ACCESS_CONTROL_PRIVILEGE_VIEW); //Access Control Privilege acPri.getPrivilegeRights(tblPrivRights); tblPrivRights.viewTable(); tblPrivRights.destroy(); tblPrivs.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `getSelectionType`

```java
public int getSelectionType() throws OException
```

Gets the Selection Type of the Access Control Privilege MINIMUM_SYSTEM_VERSION: V14

**Returns:** Returns the Selection Type of the Access Control Privilege

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_getSelectionType

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_CATEGORY_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_PRIVILEGE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); Table tblPrivs = Table.tableNew("Access Control Privileges"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.getPrivilegeAsTable(tblPrivs); AccessControlPrivilege acPri = acp.getPrivilege(ACCESS_CONTROL_CATEGORY_ENUM.ACCESS_CONTROL_CATEGORY_DEFINITION, ACCESS_CONTROL_PRIVILEGE_ENUM.ACCESS_CONTROL_PRIVILEGE_VIEW); //Access Control Privilege String privName = acPri.getName(); ACCESS_CONTROL_PRIVILEGE_ENUM privilegeId = acPri.getID(); String catName = acPri.getCategoryName(); ACCESS_CONTROL_CATEGORY_ENUM privCatId = acPri.getCategoryID(); String typeName = acPri.getTypeName(); ACCESS_CONTROL_TYPE_ENUM privTypeId = acPri.getTypeID(); int selectionType = acPri.getSelectionType(); OConsole.oprint("\r\n****Privilege: name=" + privName + ", id=" + privilegeId + ", cat name=" + catName + ", cat id=" + privCatId + ", type name=" + typeName + ", type id=" + privTypeId + ", selection type=" + selectionType + "*****\r\n"); tblPrivs.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_CATEGORY_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_PRIVILEGE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); Table tblPrivs = Table.tableNew("Access Control Privileges"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.getPrivilegeAsTable(tblPrivs); AccessControlPrivilege acPri = acp.getPrivilege(ACCESS_CONTROL_CATEGORY_ENUM.ACCESS_CONTROL_CATEGORY_DEFINITION, ACCESS_CONTROL_PRIVILEGE_ENUM.ACCESS_CONTROL_PRIVILEGE_VIEW); //Access Control Privilege String privName = acPri.getName(); ACCESS_CONTROL_PRIVILEGE_ENUM privilegeId = acPri.getID(); String catName = acPri.getCategoryName(); ACCESS_CONTROL_CATEGORY_ENUM privCatId = acPri.getCategoryID(); String typeName = acPri.getTypeName(); ACCESS_CONTROL_TYPE_ENUM privTypeId = acPri.getTypeID(); int selectionType = acPri.getSelectionType(); OConsole.oprint("\r\n****Privilege: name=" + privName + ", id=" + privilegeId + ", cat name=" + catName + ", cat id=" + privCatId + ", type name=" + typeName + ", type id=" + privTypeId + ", selection type=" + selectionType + "*****\r\n"); tblPrivs.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_CATEGORY_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_PRIVILEGE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); Table tblPrivs = Table.tableNew("Access Control Privileges"); Table tblPrivRights = Table.tableNew("Privilege Rights"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.getPrivilegeAsTable(tblPrivs); AccessControlPrivilege acPri = acp.getPrivilege(ACCESS_CONTROL_CATEGORY_ENUM.ACCESS_CONTROL_CATEGORY_DEFINITION, ACCESS_CONTROL_PRIVILEGE_ENUM.ACCESS_CONTROL_PRIVILEGE_VIEW); //Access Control Privilege acPri.getPrivilegeRights(tblPrivRights); tblPrivRights.viewTable(); tblPrivRights.destroy(); tblPrivs.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

## Provenance

Embedded pages: `AccessControlPrivilege.html`
