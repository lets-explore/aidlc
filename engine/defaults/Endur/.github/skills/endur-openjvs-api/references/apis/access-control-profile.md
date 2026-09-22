# AccessControlProfile

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class AccessControlProfile extends OIntPtr`

Access Control Profile class is part of the Access Control Framework that creates a Security Permission Infrastructure capable of restricting user access to Business Objects through security permissions. Access Control Profile objects are used to control and restrict the set of operations and actions that users may perform on Business Objects. They belong to an Access Control Group object. One or more Security Groups may be assigned to an Access Control Profile object. This class contains methods to add, modify or retrieve Access Control Configuration at an Access Control Profile level.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static AccessControlProfile wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `getName`

```java
public java.lang.String getName() throws OException
```

Gets the Access Control Profile Name MINIMUM_SYSTEM_VERSION: V14

**Returns:** Returns the name of the Access Control Profile

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_getProfileName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); String profName = acp.getName(); String profDesc = acp.getDescription(); OConsole.oprint("*** Access Control Profile: name=" + profName + ", description=" + profDesc + " ***\r\n"); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `getDescription`

```java
public java.lang.String getDescription() throws OException
```

Gets the Access Control Profile Description MINIMUM_SYSTEM_VERSION: V14

**Returns:** Returns the Description of the Access Control Profile

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_getProfileDescription

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); String profName = acp.getName(); String profDesc = acp.getDescription(); OConsole.oprint("*** Access Control Profile: name=" + profName + ", description=" + profDesc + " ***\r\n"); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `getPrivilegeAsTable`

```java
public int getPrivilegeAsTable( Table tblPrivs_jvsgiveupownership) throws OException
```

Gets all the Access Control Privileges associated with the Access Control Profile in a Table MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- tblPrivs_jvsgiveupownership - Table containing all the privileges

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_getPrivilegesAsTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); Table tblPrivs = Table.tableNew("Access Control Privileges"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.getPrivilegeAsTable(tblPrivs); tblPrivs.viewTable(); tblPrivs.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `getPrivilege`

```java
public AccessControlPrivilege getPrivilege( ACCESS_CONTROL_CATEGORY_ENUM categoryId, ACCESS_CONTROL_PRIVILEGE_ENUM privId) throws OException
```

Gets the Access Control Privilege object associated with the Access Control Profile MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- categoryId - Access Control Privilege Category ID
- privId - Access Control Privilege ID

**Returns:** The Access Control Privilege object

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_getPrivilegeByID

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_CATEGORY_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_PRIVILEGE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); Table tblPrivs = Table.tableNew("Access Control Privileges"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.getPrivilegeAsTable(tblPrivs); AccessControlPrivilege acPri = acp.getPrivilege(ACCESS_CONTROL_CATEGORY_ENUM.ACCESS_CONTROL_CATEGORY_DEFINITION, ACCESS_CONTROL_PRIVILEGE_ENUM.ACCESS_CONTROL_PRIVILEGE_VIEW); //Access Control Privilege String privName = acPri.getName(); ACCESS_CONTROL_PRIVILEGE_ENUM privilegeId = acPri.getID(); String catName = acPri.getCategoryName(); ACCESS_CONTROL_CATEGORY_ENUM privCatId = acPri.getCategoryID(); String typeName = acPri.getTypeName(); ACCESS_CONTROL_TYPE_ENUM privTypeId = acPri.getTypeID(); int selectionType = acPri.getSelectionType(); OConsole.oprint("\r\n****Privilege: name=" + privName + ", id=" + privilegeId + ", cat name=" + catName + ", cat id=" + privCatId + ", type name=" + typeName + ", type id=" + privTypeId + ", selection type=" + selectionType + "*****\r\n"); tblPrivs.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `getPrivilege`

```java
public AccessControlPrivilege getPrivilege(java.lang.String categoryName, java.lang.String privName) throws OException
```

Gets the Access Control Privilege object associated with the Access Control Profile MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- categoryName - Access Control Privilege Category Name
- privName - Access Control Privilege Name

**Returns:** The Access Control Privilege object

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_getPrivilegeByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_CATEGORY_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_PRIVILEGE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); Table tblPrivs = Table.tableNew("Access Control Privileges"); Table tblPrivSelectedPrivs = Table.tableNew("Selected Privileges"); Table tblPrivRights = Table.tableNew("Privilege Rights"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.getPrivilegeAsTable(tblPrivs); //Access Control Privilege AccessControlPrivilege acPri = acp.getPrivilege(ACCESS_CONTROL_CATEGORY_ENUM.ACCESS_CONTROL_CATEGORY_DEFINITION, ACCESS_CONTROL_PRIVILEGE_ENUM.ACCESS_CONTROL_PRIVILEGE_VIEW); String privName = acPri.getName(); String catName = acPri.getCategoryName(); AccessControlPrivilege acPri2 = acp.getPrivilege(catName, privName); tblPrivRights.destroy(); tblPrivSelectedPrivs.destroy(); tblPrivs.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `getSelectedPrivRights`

```java
public int getSelectedPrivRights( AccessControlPrivilege acPrivilege, Table tblSelectedPrivRights) throws OException
```

Gets all the selected Privilege Rights of an Access Control Privilege associated with the Access Control Profile MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- acPrivilege - Access Contro Privilege
- tblSelectedPrivRights - Table containing all selected Privilege Rights

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_getSelectedPrivRights

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_CATEGORY_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_PRIVILEGE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); Table tblPrivs = Table.tableNew("Access Control Privileges"); Table tblPrivSelectedPrivs = Table.tableNew("Selected Privileges"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.getPrivilegeAsTable(tblPrivs); //Access Control Privilege AccessControlPrivilege acPri = acp.getPrivilege(ACCESS_CONTROL_CATEGORY_ENUM.ACCESS_CONTROL_CATEGORY_DEFINITION, ACCESS_CONTROL_PRIVILEGE_ENUM.ACCESS_CONTROL_PRIVILEGE_SAVE); acp.getSelectedPrivRights(acPri, tblPrivSelectedPrivs); tblPrivSelectedPrivs.viewTable(); tblPrivSelectedPrivs.destroy(); tblPrivs.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `setSelectedPrivRight`

```java
public int setSelectedPrivRight( AccessControlPrivilege acPrivilege, int right) throws OException
```

This sets the selected right for the given Access Control Privilege. This is to be used for single-select Privileges. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- acPrivilege - Access Control Privilege
- right - Privilege Right

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause. An excption will be thrown if this is used for a multi-select Privilege

**AvsFunction:** SCRIPT_AC_setSelectedPrivRight

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_CATEGORY_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_PRIVILEGE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); Table tblPrivs = Table.tableNew("Access Control Privileges"); Table tblPrivSelectedPrivs = Table.tableNew("Selected Privileges"); Table tblPrivRights = Table.tableNew("Privilege Rights"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.getPrivilegeAsTable(tblPrivs); //Access Control Privilege AccessControlPrivilege acPri = acp.getPrivilege(ACCESS_CONTROL_CATEGORY_ENUM.ACCESS_CONTROL_CATEGORY_INPUT, ACCESS_CONTROL_PRIVILEGE_ENUM.ACCESS_CONTROL_PRIVILEGE_VIEW); acPri.getPrivilegeRights(tblPrivRights); acp.getSelectedPrivRights(acPri, tblPrivSelectedPrivs); int selectionType = acPri.getSelectionType(); if (selectionType ==0) //single select { acp.setSelectedPrivRight(acPri, tblPrivRights.getInt(1, 2)); } else //multi select { acp.appendSelectedPrivRight(acPri, tblPrivRights.getInt(1,3)); } ac.save(); tblPrivRights.destroy(); tblPrivSelectedPrivs.destroy(); tblPrivs.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `appendSelectedPrivRight`

```java
public int appendSelectedPrivRight( AccessControlPrivilege acPrivilege, int right) throws OException
```

This adds a Privilege Right to the already selected Privilege Right list. This is used for multi-select Privileges. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- acPrivilege - Access Control Privilege to be appended
- right - The Privilege Right to be appened to the Access Control Privilege

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause. An excption will be thrown if this is used for a single-select Privilege

**AvsFunction:** SCRIPT_AC_appendSelectedPrivRight

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_CATEGORY_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_PRIVILEGE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); Table tblPrivs = Table.tableNew("Access Control Privileges"); Table tblPrivSelectedPrivs = Table.tableNew("Selected Privileges"); Table tblPrivRights = Table.tableNew("Privilege Rights"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.getPrivilegeAsTable(tblPrivs); //Access Control Privilege AccessControlPrivilege acPri = acp.getPrivilege(ACCESS_CONTROL_CATEGORY_ENUM.ACCESS_CONTROL_CATEGORY_DEFINITION, ACCESS_CONTROL_PRIVILEGE_ENUM.ACCESS_CONTROL_PRIVILEGE_VIEW); acPri.getPrivilegeRights(tblPrivRights); acp.getSelectedPrivRights(acPri, tblPrivSelectedPrivs); int selectionType = acPri.getSelectionType(); if (selectionType ==0) //single select { acp.setSelectedPrivRight(acPri, tblPrivRights.getInt(1, 2)); } else //multi select { acp.appendSelectedPrivRight(acPri, tblPrivRights.getInt(1,3)); } ac.save(); tblPrivRights.destroy(); tblPrivSelectedPrivs.destroy(); tblPrivs.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `getSecurityGroups`

```java
public int getSecurityGroups( Table tblSecGroups) throws OException
```

Gets all the Security Groups associated with the Access Control Profile MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- tblSecGroups - Table containing Security Group IDs

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_getSecurityGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblSecGroups = Table.tableNew("Security Groups"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); //Access Control Profile AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //remove security group String profName; Table tblProf = tblProfiles.getTable(1, 2); profName = tblProf.getString(2, 1); AccessControlProfile acp = acg.getProfile(profName); acp.getSecurityGroups(tblSecGroups); int secGroupId = tblSecGroups.getInt(1, 1); acp.removeSecurityGroup(secGroupId); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblSecGroups.defaultFormat(); tblACTypes2.destroy(); tblProfiles.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `appendSecurityGroup`

```java
public int appendSecurityGroup(int secGroupId) throws OException
```

Adds the Security Group to the Security Group list associated with the Access Control Profile MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- secGroupId - ID of the Security Group to be appended

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_appendSecurityGroup

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.appendSecurityGroup(20008); ac.save(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `removeAllSecurityGroups`

```java
public int removeAllSecurityGroups() throws OException
```

Removes all Security Groups associated with the Access Control Profile MINIMUM_SYSTEM_VERSION: V14

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_removeAllSecurityGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACTypes = Table.tableNew("Access Control Types"); Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); //Access Control Profile AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //remove all security groups and delete profiles for the group int profRow, profTotalRows = tblProfiles.getNumRows(), profId; for (profRow=profTotalRows; profRow>=1; profRow--) { Table tblProf = tblProfiles.getTable(1, profRow); profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.removeAllSecurityGroups(); ac.deleteProfile(groupId, profId); } //delete the group ac.deleteGroup(groupId); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblACTypes2.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACTypes.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `removeSecurityGroup`

```java
public int removeSecurityGroup(int secGroup) throws OException
```

Removes a Security Group from the Secuity Group list associated with the Access Control Profile MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- secGroup - Secuity Group ID

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_removeSecurityGroup

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblSecGroups = Table.tableNew("Security Groups"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); //Access Control Profile AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //remove security group String profName; Table tblProf = tblProfiles.getTable(1, 2); profName = tblProf.getString(2, 1); AccessControlProfile acp = acg.getProfile(profName); acp.getSecurityGroups(tblSecGroups); int secGroupId = tblSecGroups.getInt(1, 1); acp.removeSecurityGroup(secGroupId); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblSecGroups.destroy(); tblACTypes2.destroy(); tblProfiles.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `setSelectedPrivRights`

```java
public int setSelectedPrivRights( AccessControlPrivilege acPrivilege, Table tblSelectedPrivRights) throws OException
```

This sets the selected right for the given Access Control Privilege. This is to be used for multi-select Privileges. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- acPrivilege - Access Control Privilege
- tblSelectedPrivRights - Table of privilege rights

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause. An excption will be thrown if this is used for a single-select Privilege

**AvsFunction:** SCRIPT_AC_setSelectedPrivRights

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_CATEGORY_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_PRIVILEGE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACTypes = Table.tableNew("Access Control Types"); Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); Table tblPrivs = Table.tableNew("Access Control Privileges"); Table tblPrivSelectedPrivs = Table.tableNew("Selected Privileges"); Table tblPrivRights = Table.tableNew("Privilege Rights"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.getPrivilegeAsTable(tblPrivs); //Access Control Privilege AccessControlPrivilege acPri = acp.getPrivilege(ACCESS_CONTROL_CATEGORY_ENUM.ACCESS_CONTROL_CATEGORY_INPUT, ACCESS_CONTROL_PRIVILEGE_ENUM.ACCESS_CONTROL_PRIVILEGE_VIEW); acp.getSelectedPrivRights(acPri, tblPrivSelectedPrivs); int selectionType = acPri.getSelectionType(); if (selectionType ==0) //single select { acp.setSelectedPrivRight(acPri, tblPrivRights.getInt(1, 2)); } else //multi select { tblPrivRights.addCol("Right ID", COL_TYPE_ENUM.COL_INT); int row = tblPrivRights.addRow(); tblPrivRights.setInt(1, row, 3); row = tblPrivRights.addRow(); tblPrivRights.setInt(1, row, 2); acp.setSelectedPrivRights(acPri, tblPrivRights); } ac.save(); tblPrivRights.destroy(); tblPrivSelectedPrivs.destroy(); tblPrivs.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACTypes.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `setSecurityGroups`

```java
public int setSecurityGroups( Table tblSecGroups) throws OException
```

Replaces the selected security groups that are associated with the Access Control Profile with the ones passed in. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- tblSecGroups - Table of Security Group IDs

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_setSecurityGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACTypes = Table.tableNew("Access Control Types"); Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblSecGroups = Table.tableNew("Security Groups"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); //Access Control Profile AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //set security groups String profName; Table tblProf = tblProfiles.getTable(1, 2); profName = tblProf.getString(2, 1); AccessControlProfile acp = acg.getProfile(profName); tblSecGroups.addCol("Sec Group ID", COL_TYPE_ENUM.COL_INT); int row = tblSecGroups.addRow(); tblSecGroups.setInt(1, row, 20008); row = tblSecGroups.addRow(); tblSecGroups.setInt(1, row, 20014); acp.setSecurityGroups(tblSecGroups); ac.save(); tblSecGroups.destroy(); tblProfiles.destroy(); tblACTypes.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `removeSecurityGroups`

```java
public int removeSecurityGroups( Table tblSecGroups) throws OException
```

Removes one or more Security Groups from the Secuity Group list associated with the Access Control Profile MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- tblSecGroups - Table of Security Group IDs

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_removeSecurityGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblSecGroups = Table.tableNew("Security Groups"); Table tblDelSecGroups = Table.tableNew("Delete Security Groups"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); //Access Control Profile AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //remove security groups String profName; Table tblProf = tblProfiles.getTable(1, 2); profName = tblProf.getString(2, 1); AccessControlProfile acp = acg.getProfile(profName); acp.getSecurityGroups(tblSecGroups); int secGroupId = tblSecGroups.getInt(1, 1); tblDelSecGroups.addCol("Sec Group ID", COL_TYPE_ENUM.COL_INT); int row = tblDelSecGroups.addRow(); tblDelSecGroups.setInt(1, row, secGroupId); secGroupId = tblSecGroups.getInt(1, 2); row = tblDelSecGroups.addRow(); tblDelSecGroups.setInt(1, row, secGroupId); acp.removeSecurityGroups(tblDelSecGroups); ac.save(); tblDelSecGroups.destroy(); tblSecGroups.destroy(); tblProfiles.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); String profName = acp.getName(); String profDesc = acp.getDescription(); OConsole.oprint("*** Access Control Profile: name=" + profName + ", description=" + profDesc + " ***\r\n"); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); Table tblPrivs = Table.tableNew("Access Control Privileges"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.getPrivilegeAsTable(tblPrivs); tblPrivs.viewTable(); tblPrivs.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_CATEGORY_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_PRIVILEGE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); Table tblPrivs = Table.tableNew("Access Control Privileges"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.getPrivilegeAsTable(tblPrivs); AccessControlPrivilege acPri = acp.getPrivilege(ACCESS_CONTROL_CATEGORY_ENUM.ACCESS_CONTROL_CATEGORY_DEFINITION, ACCESS_CONTROL_PRIVILEGE_ENUM.ACCESS_CONTROL_PRIVILEGE_VIEW); //Access Control Privilege String privName = acPri.getName(); ACCESS_CONTROL_PRIVILEGE_ENUM privilegeId = acPri.getID(); String catName = acPri.getCategoryName(); ACCESS_CONTROL_CATEGORY_ENUM privCatId = acPri.getCategoryID(); String typeName = acPri.getTypeName(); ACCESS_CONTROL_TYPE_ENUM privTypeId = acPri.getTypeID(); int selectionType = acPri.getSelectionType(); OConsole.oprint("\r\n****Privilege: name=" + privName + ", id=" + privilegeId + ", cat name=" + catName + ", cat id=" + privCatId + ", type name=" + typeName + ", type id=" + privTypeId + ", selection type=" + selectionType + "*****\r\n"); tblPrivs.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_CATEGORY_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_PRIVILEGE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); Table tblPrivs = Table.tableNew("Access Control Privileges"); Table tblPrivSelectedPrivs = Table.tableNew("Selected Privileges"); Table tblPrivRights = Table.tableNew("Privilege Rights"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.getPrivilegeAsTable(tblPrivs); //Access Control Privilege AccessControlPrivilege acPri = acp.getPrivilege(ACCESS_CONTROL_CATEGORY_ENUM.ACCESS_CONTROL_CATEGORY_DEFINITION, ACCESS_CONTROL_PRIVILEGE_ENUM.ACCESS_CONTROL_PRIVILEGE_VIEW); String privName = acPri.getName(); String catName = acPri.getCategoryName(); AccessControlPrivilege acPri2 = acp.getPrivilege(catName, privName); tblPrivRights.destroy(); tblPrivSelectedPrivs.destroy(); tblPrivs.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_CATEGORY_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_PRIVILEGE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); Table tblPrivs = Table.tableNew("Access Control Privileges"); Table tblPrivSelectedPrivs = Table.tableNew("Selected Privileges"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.getPrivilegeAsTable(tblPrivs); //Access Control Privilege AccessControlPrivilege acPri = acp.getPrivilege(ACCESS_CONTROL_CATEGORY_ENUM.ACCESS_CONTROL_CATEGORY_DEFINITION, ACCESS_CONTROL_PRIVILEGE_ENUM.ACCESS_CONTROL_PRIVILEGE_SAVE); acp.getSelectedPrivRights(acPri, tblPrivSelectedPrivs); tblPrivSelectedPrivs.viewTable(); tblPrivSelectedPrivs.destroy(); tblPrivs.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_CATEGORY_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_PRIVILEGE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); Table tblPrivs = Table.tableNew("Access Control Privileges"); Table tblPrivSelectedPrivs = Table.tableNew("Selected Privileges"); Table tblPrivRights = Table.tableNew("Privilege Rights"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.getPrivilegeAsTable(tblPrivs); //Access Control Privilege AccessControlPrivilege acPri = acp.getPrivilege(ACCESS_CONTROL_CATEGORY_ENUM.ACCESS_CONTROL_CATEGORY_INPUT, ACCESS_CONTROL_PRIVILEGE_ENUM.ACCESS_CONTROL_PRIVILEGE_VIEW); acPri.getPrivilegeRights(tblPrivRights); acp.getSelectedPrivRights(acPri, tblPrivSelectedPrivs); int selectionType = acPri.getSelectionType(); if (selectionType ==0) //single select { acp.setSelectedPrivRight(acPri, tblPrivRights.getInt(1, 2)); } else //multi select { acp.appendSelectedPrivRight(acPri, tblPrivRights.getInt(1,3)); } ac.save(); tblPrivRights.destroy(); tblPrivSelectedPrivs.destroy(); tblPrivs.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_CATEGORY_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_PRIVILEGE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); Table tblPrivs = Table.tableNew("Access Control Privileges"); Table tblPrivSelectedPrivs = Table.tableNew("Selected Privileges"); Table tblPrivRights = Table.tableNew("Privilege Rights"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.getPrivilegeAsTable(tblPrivs); //Access Control Privilege AccessControlPrivilege acPri = acp.getPrivilege(ACCESS_CONTROL_CATEGORY_ENUM.ACCESS_CONTROL_CATEGORY_DEFINITION, ACCESS_CONTROL_PRIVILEGE_ENUM.ACCESS_CONTROL_PRIVILEGE_VIEW); acPri.getPrivilegeRights(tblPrivRights); acp.getSelectedPrivRights(acPri, tblPrivSelectedPrivs); int selectionType = acPri.getSelectionType(); if (selectionType ==0) //single select { acp.setSelectedPrivRight(acPri, tblPrivRights.getInt(1, 2)); } else //multi select { acp.appendSelectedPrivRight(acPri, tblPrivRights.getInt(1,3)); } ac.save(); tblPrivRights.destroy(); tblPrivSelectedPrivs.destroy(); tblPrivs.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblSecGroups = Table.tableNew("Security Groups"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); //Access Control Profile AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //remove security group String profName; Table tblProf = tblProfiles.getTable(1, 2); profName = tblProf.getString(2, 1); AccessControlProfile acp = acg.getProfile(profName); acp.getSecurityGroups(tblSecGroups); int secGroupId = tblSecGroups.getInt(1, 1); acp.removeSecurityGroup(secGroupId); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblSecGroups.defaultFormat(); tblACTypes2.destroy(); tblProfiles.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.appendSecurityGroup(20008); ac.save(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACTypes = Table.tableNew("Access Control Types"); Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); //Access Control Profile AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //remove all security groups and delete profiles for the group int profRow, profTotalRows = tblProfiles.getNumRows(), profId; for (profRow=profTotalRows; profRow>=1; profRow--) { Table tblProf = tblProfiles.getTable(1, profRow); profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.removeAllSecurityGroups(); ac.deleteProfile(groupId, profId); } //delete the group ac.deleteGroup(groupId); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblACTypes2.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACTypes.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblSecGroups = Table.tableNew("Security Groups"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); //Access Control Profile AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //remove security group String profName; Table tblProf = tblProfiles.getTable(1, 2); profName = tblProf.getString(2, 1); AccessControlProfile acp = acg.getProfile(profName); acp.getSecurityGroups(tblSecGroups); int secGroupId = tblSecGroups.getInt(1, 1); acp.removeSecurityGroup(secGroupId); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblSecGroups.destroy(); tblACTypes2.destroy(); tblProfiles.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_CATEGORY_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_PRIVILEGE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACTypes = Table.tableNew("Access Control Types"); Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); Table tblPrivs = Table.tableNew("Access Control Privileges"); Table tblPrivSelectedPrivs = Table.tableNew("Selected Privileges"); Table tblPrivRights = Table.tableNew("Privilege Rights"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //Access Control Profile Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.getPrivilegeAsTable(tblPrivs); //Access Control Privilege AccessControlPrivilege acPri = acp.getPrivilege(ACCESS_CONTROL_CATEGORY_ENUM.ACCESS_CONTROL_CATEGORY_INPUT, ACCESS_CONTROL_PRIVILEGE_ENUM.ACCESS_CONTROL_PRIVILEGE_VIEW); acp.getSelectedPrivRights(acPri, tblPrivSelectedPrivs); int selectionType = acPri.getSelectionType(); if (selectionType ==0) //single select { acp.setSelectedPrivRight(acPri, tblPrivRights.getInt(1, 2)); } else //multi select { tblPrivRights.addCol("Right ID", COL_TYPE_ENUM.COL_INT); int row = tblPrivRights.addRow(); tblPrivRights.setInt(1, row, 3); row = tblPrivRights.addRow(); tblPrivRights.setInt(1, row, 2); acp.setSelectedPrivRights(acPri, tblPrivRights); } ac.save(); tblPrivRights.destroy(); tblPrivSelectedPrivs.destroy(); tblPrivs.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACTypes.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACTypes = Table.tableNew("Access Control Types"); Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblSecGroups = Table.tableNew("Security Groups"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); //Access Control Profile AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //set security groups String profName; Table tblProf = tblProfiles.getTable(1, 2); profName = tblProf.getString(2, 1); AccessControlProfile acp = acg.getProfile(profName); tblSecGroups.addCol("Sec Group ID", COL_TYPE_ENUM.COL_INT); int row = tblSecGroups.addRow(); tblSecGroups.setInt(1, row, 20008); row = tblSecGroups.addRow(); tblSecGroups.setInt(1, row, 20014); acp.setSecurityGroups(tblSecGroups); ac.save(); tblSecGroups.destroy(); tblProfiles.destroy(); tblACTypes.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblSecGroups = Table.tableNew("Security Groups"); Table tblDelSecGroups = Table.tableNew("Delete Security Groups"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); //Access Control Profile AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //remove security groups String profName; Table tblProf = tblProfiles.getTable(1, 2); profName = tblProf.getString(2, 1); AccessControlProfile acp = acg.getProfile(profName); acp.getSecurityGroups(tblSecGroups); int secGroupId = tblSecGroups.getInt(1, 1); tblDelSecGroups.addCol("Sec Group ID", COL_TYPE_ENUM.COL_INT); int row = tblDelSecGroups.addRow(); tblDelSecGroups.setInt(1, row, secGroupId); secGroupId = tblSecGroups.getInt(1, 2); row = tblDelSecGroups.addRow(); tblDelSecGroups.setInt(1, row, secGroupId); acp.removeSecurityGroups(tblDelSecGroups); ac.save(); tblDelSecGroups.destroy(); tblSecGroups.destroy(); tblProfiles.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

## Provenance

Embedded pages: `AccessControlProfile.html`
