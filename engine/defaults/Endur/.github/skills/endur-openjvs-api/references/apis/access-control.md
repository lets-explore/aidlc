# AccessControl

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class AccessControl extends OIntPtr`

Access Control class is part of the Access Control Framework that creates a Security Permission Infrastructure capable of restricting user access to Business Objects through security permissions. Access Control object represents a collection of all Business Object Types currently modeled in the Access Control Framework. This class contains methods to: 1. Generate reports to view Access Control Configuration modeled in the database 2. Verify user access to perform a given operation for a specific Business Object 3. Add/Modify/Retrieve Access Control Configuration at an Access Control level

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static AccessControl wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `isAccessTurnedOn`

```java
public static int isAccessTurnedOn(int objectId, int typeId, int privilegeId, int categoryId, int rightId, java.lang.StringBuffer msg) throws OException
```

No description documented.

**Throws**
- OException

### `save`

```java
public int save() throws OException
```

Saves all the changes made to Access Control Configuration, including Access Control Groups, Access Control Profiles and Access Control Privilege Rights to the database MINIMUM_SYSTEM_VERSION: V14

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_Save

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACTypes = Table.tableNew("Access Control Types"); Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblTypeIds = Table.tableNew(); AccessControl ac = AccessControl.retrieve(); int typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX.toInt(); tblTypeIds.addCol("TypeID", COL_TYPE_ENUM.COL_INT); int row = tblTypeIds.addRow(); tblTypeIds.setInt(1, row, typeId); ac.addGroup("Test Group", "Test Group Description", tblTypeIds); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblTypeIds.destroy(); tblACTypes.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint(" AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `getTypesAsTable`

```java
public int getTypesAsTable( Table tblACTypes_jvsgiveupownership) throws OException
```

Gets all Access Control Types data in a Table format. Table tblACTypes contains the collection of Access Control Types. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- tblACTypes_jvsgiveupownership - The tables containing all Access Control Types information.

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_getTypesAsTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.AccessControl; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACTypes = Table.tableNew("Access Control Types"); AccessControl ac = AccessControl.retrieve(); ac.getTypesAsTable(tblACTypes); tblACTypes.viewTable(); tblACTypes.destroy(); } catch (OException exception) { OConsole.oprint(" AccessControl.retrieve() failed\n"); } } }

### `getGroupsAsTable`

```java
public int getGroupsAsTable( ACCESS_CONTROL_TYPE_ENUM typeId, Table tblGroups_jvsgiveupownership) throws OException
```

Gets all the Access Control Groups for a given Access Control Type. Table tblGroups contains the Access Control Group Table. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- typeId - The Access Control Type ID
- tblGroups_jvsgiveupownership - The table containing all Access Control Groups

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_getGroupsAsTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACTypes = Table.tableNew("Access Control Types"); Table tblACGroups = Table.tableNew("Access Control Groups"); AccessControl ac = AccessControl.retrieve(); ac.getGroupsAsTable(ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX, tblACGroups); tblACGroups.viewTable(); tblACTypes.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint(" AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `getGroup`

```java
public AccessControlGroup getGroup(int groupId, ACCESS_CONTROL_TYPE_ENUM typeId) throws OException
```

Gets the Access Control Group Object with the selected Access Control Type ID and Access Control Group ID. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- groupId - Access Control Group ID
- typeId - ID of the Access Control Type of the Access Control Group

**Returns:** Returns the Access Control Group Object.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_getGroup

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACTypes = Table.tableNew("Access Control Types"); Table tblACGroups = Table.tableNew("Access Control Groups"); AccessControl ac = AccessControl.retrieve(); ac.getGroupsAsTable(ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX); String name = acg.getName(); OConsole.oprint("\r\n**** Group Name : " + name + " ****\r\n"); tblACTypes.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint(" AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `addGroup`

```java
public int addGroup(java.lang.String groupName, java.lang.String groupDescription, Table tblTypeIds) throws OException
```

Adds a new Access Control Group for the selected Access Control Type MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- groupName - Name of the new Access Control Group
- groupDescription - Description of the new Access Control Group
- tblTypeIds - Table containing Access Control Type IDs where the new Access Conrol Group will be added to.

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_addGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACTypes = Table.tableNew("Access Control Types"); Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblTypeIds = Table.tableNew(); AccessControl ac = AccessControl.retrieve(); int typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX.toInt(); tblTypeIds.addCol("TypeID", COL_TYPE_ENUM.COL_INT); int row = tblTypeIds.addRow(); tblTypeIds.setInt(1, row, typeId); ac.addGroup("Test Group", "Test Group Description", tblTypeIds); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblTypeIds.destroy(); tblACTypes.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint(" AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `deleteGroup`

```java
public int deleteGroup(int groupId) throws OException
```

Deletes an Access Control Group from all Access Control Types MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- groupId - ID of the Access Control Group to be deleted

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_deleteGroupByID

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); //Access Control Profile AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //remove all security groups and delete profiles for the group int profRow, profTotalRows = tblProfiles.getNumRows(), profId; for (profRow=profTotalRows; profRow>=1; profRow--) { Table tblProf = tblProfiles.getTable(1, profRow); profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.removeAllSecurityGroups(); ac.deleteProfile(groupId, profId); } //delete the group ac.deleteGroup(groupId); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblACTypes2.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `deleteGroup`

```java
public int deleteGroup(java.lang.String name) throws OException
```

Deletes an Access Control Group from all Access Control Types MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- name - Name of the Access Control Group to be deleted

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_deleteGroupByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACTypes = Table.tableNew("Access Control Types"); Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); String groupName = tblGroup.getString(2, 1); //Access Control Profile AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //remove all security groups and delete profiles for the group int profRow, profTotalRows = tblProfiles.getNumRows(); String profName; for (profRow=profTotalRows; profRow>=1; profRow--) { Table tblProf = tblProfiles.getTable(1, profRow); profName = tblProf.getString(2, 1); AccessControlProfile acp = acg.getProfile(profName); acp.removeAllSecurityGroups(); ac.deleteProfile(groupId, profName); } //delete the group ac.deleteGroup(groupName); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblACTypes2.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACTypes.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `renameGroup`

```java
public int renameGroup(int groupID, java.lang.String newName, java.lang.String description) throws OException
```

Renames an Access Control Group. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- groupID - ID of the Access Control Group to be renamed
- newName - New Access Control Group Name
- description - New Access Control Group Description

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_renameGroup

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); ac.renameGroup(groupId, "New Group Name", "new group description"); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblACTypes2.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `addProfile`

```java
public int addProfile(int groupID, java.lang.String profileName, java.lang.String profileDescription) throws OException
```

Adds an Access Control Profile to the specified Access Control Group MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- groupID - Access Control Group ID you want to add the new profile to
- profileName - Name of the new Access Control Profile
- profileDescription - Description of the new Access Control Profile

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_addProfile

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACTypes = Table.tableNew("Access Control Types"); Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblTypeIds = Table.tableNew(); AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); ac.addProfile(groupId, "my new profile", "my new profile Description"); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblACTypes2.destroy(); tblTypeIds.destroy(); tblACTypes.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint(" AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `deleteProfile`

```java
public int deleteProfile(int groupId, java.lang.String profileName) throws OException
```

Deletes an Access Control Profile from an Access Control Group MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- groupId - ID of the Access Control Group of the Access Control Profile to be deleted
- profileName - Name of the Access Control Profile to be deleted

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_deleteProfileByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); String groupName = tblGroup.getString(2, 1); //Access Control Profile AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //remove all security groups and delete profiles for the group int profRow, profTotalRows = tblProfiles.getNumRows(); String profName; for (profRow=profTotalRows; profRow>=1; profRow--) { Table tblProf = tblProfiles.getTable(1, profRow); profName = tblProf.getString(2, 1); AccessControlProfile acp = acg.getProfile(profName); acp.removeAllSecurityGroups(); ac.deleteProfile(groupId, profName); } //delete the group ac.deleteGroup(groupName); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblACTypes2.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `deleteProfile`

```java
public int deleteProfile(int groupID, int profileID) throws OException
```

Deletes an Access Control Profile from an Access Control Group MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- groupID - ID of the Access Control Group of the Access Control Profile to be deleted
- profileID - ID of the Access Control Profile to be deleted

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_deleteProfileByID

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); //Access Control Profile AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //remove all security groups and delete profiles for the group int profRow, profTotalRows = tblProfiles.getNumRows(), profId; for (profRow=profTotalRows; profRow>=1; profRow--) { Table tblProf = tblProfiles.getTable(1, profRow); profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.removeAllSecurityGroups(); ac.deleteProfile(groupId, profId); } //delete the group ac.deleteGroup(groupId); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblACTypes2.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `deleteProfile`

```java
public int deleteProfile(int groupID, AccessControlProfile acProfile) throws OException
```

Deletes an Access Control Profile from an Access Control Group MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- groupID - ID of the Access Control Group of the Access Control Profile to be deleted
- acProfile - Pointer to Access Control Profile Object to be deleted

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_deleteProfileByPtr

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); String groupName = tblGroup.getString(2, 1); //Access Control Profile AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //remove all security groups and delete profiles for the group int profRow, profTotalRows = tblProfiles.getNumRows(); String profName; for (profRow=profTotalRows; profRow>=1; profRow--) { Table tblProf = tblProfiles.getTable(1, profRow); profName = tblProf.getString(2, 1); AccessControlProfile acp = acg.getProfile(profName); acp.removeAllSecurityGroups(); ac.deleteProfile(groupId, acp); } //delete the group ac.deleteGroup(groupName); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblACTypes2.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `renameProfile`

```java
public int renameProfile(int profileID, java.lang.String newName, java.lang.String description) throws OException
```

Renames an Access Control Profile MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- profileID - ID of the Access Control Profile to be renamed
- newName - The new Access Control Profile Name
- description - The new Access Control Profile Description

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_renameProfile

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); //Access Control Profile AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); ac.renameProfile(profId, "New Profile", "New description"); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblACTypes2.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }

### `getReportList`

```java
public static int getReportList( ACCESS_CONTROL_TYPE_ENUM typeId, Table tblReport) throws OException
```

Gets the list of available reports for Access Control with the given Access Control Type ID MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- typeId - Access Control Type ID of the reports
- tblReport - The table containing all available reports for the specified Access Control Type.

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_getReportList

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { Table ReportList=null; try{ ReportList = Table.tableNew("Report List"); AccessControl.getReportList(ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX, ReportList); if (ReportList != Util.NULL_TABLE) { ReportList.viewTable(); } else { OConsole.oprint("There are no reports"); } } catch (OException exception) { OConsole.oprint(" AccessControl.getReportList() failed\n"); ReportList.destroy(); } ReportList.destroy(); } }

### `getReportParams`

```java
public static int getReportParams( ACCESS_CONTROL_TYPE_ENUM typeId, ACCESS_CONTROL_REPORT_ID_ENUM reportId, Table tblParams) throws OException
```

Retrieves the report parameters table of the specified Access Control Type and Report ID. The report parameters table contains a list of tables that specify the input parameters needed to run the selected report. For example, Security Group,User etc. For each of the input parameter table the user needs to specify their selections. If a report does not require any input parameters, the tblParams table will be blank. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- typeId - Access Control Type ID of the report
- reportId - Report ID
- tblParams - Table containing all the inputs for the report. This table has the following columns: ReporeID, ParamID, ParamName, ParamTbl, ParamDataType.

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_getReportParamsTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_REPORT_ID_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { Table ParamList = Table.tableNew("Report Params"); try{ AccessControl.getReportParams(ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX, ACCESS_CONTROL_REPORT_ID_ENUM.INDEX_REPORT_SECGROUP_BY_CTRLGROUP, ParamList); if (ParamList != Util.NULL_TABLE) { ParamList.viewTable(); } else { OConsole.oprint("There are no report params"); } } catch (OException exception) { OConsole.oprint(" AccessControl.getReportParamsTable() failed\n"); ParamList.destroy(); } ParamList.destroy(); } }

### `generateReport`

```java
public static int generateReport( ACCESS_CONTROL_TYPE_ENUM typeId, ACCESS_CONTROL_REPORT_ID_ENUM reportId, Table tblParams, Table tblReport) throws OException
```

Generates a Access Control report using the Access Control Type ID, Report ID and the Table of Input Parameters. The generated report is contained in tblReport. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- typeId - Access Control Type ID for the report
- reportId - Report ID
- tblParams - Table containing all the report input parameters. This table has the following columns: ReporeID, ParamID, ParamName, ParamTbl, ParamDataType.
- tblReport - Table containing the results of the report

**Returns:** The method returns OLF_RETURN_SUCCEED on sucess. The methods throws an OException if it fails.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_generateReport

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_REPORT_ID_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblParams = Table.tableNew("Report Param"); Table tblReport = Table.tableNew(""); try{ ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; ACCESS_CONTROL_REPORT_ID_ENUM reportId = ACCESS_CONTROL_REPORT_ID_ENUM.INDEX_REPORT_SECGROUP_BY_CTRLGROUP; AccessControl.getReportParams(typeId, reportId, tblParams); if (tblParams != Util.NULL_TABLE) { // The tblParams table has the following columns: ReporeID, ParamID, ParamName, ParamTbl, ParamDataType. // User will use column 4(ParamTbl) to specify all input selections. Table tblSecGroup; int row; tblSecGroup = tblParams.getTable(4, 1); row = tblSecGroup.addRow(); tblSecGroup.setInt(1, row, 20015); row = tblSecGroup.addRow(); tblSecGroup.setInt(1, row, 20013); Table tblACGroup = tblParams.getTable(4, 2); row = tblACGroup.addRow(); tblACGroup.setInt(1, row, 20068); Table tblPriv = tblParams.getTable(4, 3); row = tblPriv.addRow(); tblPriv.setInt(1, row, 1); tblPriv.setInt(2, row, 1); row = tblPriv.addRow(); tblPriv.setInt(1, row, 2); tblPriv.setInt(2, row, 1); AccessControl.generateReport(typeId, reportId, tblParams, tblReport); tblReport.viewTable(); tblSecGroup.destroy(); tblACGroup.destroy(); tblPriv.destroy(); } else { OConsole.oprint("There are no report params"); } } catch (OException exception) { OConsole.oprint(" AccessControl.generateReport() failed\n"); tblParams.destroy(); tblReport.destroy(); } tblParams.destroy(); tblReport.destroy(); } }

### `retrieve`

```java
public static AccessControl retrieve() throws OException
```

Retrieves the Access Control Configuration Data modeled in the database. MINIMUM_SYSTEM_VERSION: V14

**Returns:** Contains pointer to the Access Control Data

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining the cause.

**AvsFunction:** SCRIPT_AC_retrieve

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.AccessControl; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACTypes = Table.tableNew("Access Control Types"); AccessControl ac = AccessControl.retrieve(); ac.getTypesAsTable(tblACTypes); tblACTypes.viewTable(); tblACTypes.destroy(); } catch (OException exception) { OConsole.oprint(" AccessControl.retrieve() failed\n"); } } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACTypes = Table.tableNew("Access Control Types"); Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblTypeIds = Table.tableNew(); AccessControl ac = AccessControl.retrieve(); int typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX.toInt(); tblTypeIds.addCol("TypeID", COL_TYPE_ENUM.COL_INT); int row = tblTypeIds.addRow(); tblTypeIds.setInt(1, row, typeId); ac.addGroup("Test Group", "Test Group Description", tblTypeIds); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblTypeIds.destroy(); tblACTypes.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint(" AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.AccessControl; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACTypes = Table.tableNew("Access Control Types"); AccessControl ac = AccessControl.retrieve(); ac.getTypesAsTable(tblACTypes); tblACTypes.viewTable(); tblACTypes.destroy(); } catch (OException exception) { OConsole.oprint(" AccessControl.retrieve() failed\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACTypes = Table.tableNew("Access Control Types"); Table tblACGroups = Table.tableNew("Access Control Groups"); AccessControl ac = AccessControl.retrieve(); ac.getGroupsAsTable(ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX, tblACGroups); tblACGroups.viewTable(); tblACTypes.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint(" AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACTypes = Table.tableNew("Access Control Types"); Table tblACGroups = Table.tableNew("Access Control Groups"); AccessControl ac = AccessControl.retrieve(); ac.getGroupsAsTable(ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); AccessControlGroup acg = ac.getGroup(groupId, ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX); String name = acg.getName(); OConsole.oprint("\r\n**** Group Name : " + name + " ****\r\n"); tblACTypes.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint(" AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); //Access Control Profile AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //remove all security groups and delete profiles for the group int profRow, profTotalRows = tblProfiles.getNumRows(), profId; for (profRow=profTotalRows; profRow>=1; profRow--) { Table tblProf = tblProfiles.getTable(1, profRow); profId = tblProf.getInt(1, 1); AccessControlProfile acp = acg.getProfile(profId); acp.removeAllSecurityGroups(); ac.deleteProfile(groupId, profId); } //delete the group ac.deleteGroup(groupId); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblACTypes2.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACTypes = Table.tableNew("Access Control Types"); Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); String groupName = tblGroup.getString(2, 1); //Access Control Profile AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //remove all security groups and delete profiles for the group int profRow, profTotalRows = tblProfiles.getNumRows(); String profName; for (profRow=profTotalRows; profRow>=1; profRow--) { Table tblProf = tblProfiles.getTable(1, profRow); profName = tblProf.getString(2, 1); AccessControlProfile acp = acg.getProfile(profName); acp.removeAllSecurityGroups(); ac.deleteProfile(groupId, profName); } //delete the group ac.deleteGroup(groupName); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblACTypes2.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACTypes.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); ac.renameGroup(groupId, "New Group Name", "new group description"); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblACTypes2.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACTypes = Table.tableNew("Access Control Types"); Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblTypeIds = Table.tableNew(); AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); ac.addProfile(groupId, "my new profile", "my new profile Description"); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblACTypes2.destroy(); tblTypeIds.destroy(); tblACTypes.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint(" AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); String groupName = tblGroup.getString(2, 1); //Access Control Profile AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //remove all security groups and delete profiles for the group int profRow, profTotalRows = tblProfiles.getNumRows(); String profName; for (profRow=profTotalRows; profRow>=1; profRow--) { Table tblProf = tblProfiles.getTable(1, profRow); profName = tblProf.getString(2, 1); AccessControlProfile acp = acg.getProfile(profName); acp.removeAllSecurityGroups(); ac.deleteProfile(groupId, profName); } //delete the group ac.deleteGroup(groupName); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblACTypes2.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); String groupName = tblGroup.getString(2, 1); //Access Control Profile AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); //remove all security groups and delete profiles for the group int profRow, profTotalRows = tblProfiles.getNumRows(); String profName; for (profRow=profTotalRows; profRow>=1; profRow--) { Table tblProf = tblProfiles.getTable(1, profRow); profName = tblProf.getString(2, 1); AccessControlProfile acp = acg.getProfile(profName); acp.removeAllSecurityGroups(); ac.deleteProfile(groupId, acp); } //delete the group ac.deleteGroup(groupName); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblACTypes2.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { try{ Table tblACGroups = Table.tableNew("Access Control Groups"); Table tblProfiles = Table.tableNew("Access Control Profiles"); Table tblTypeIds = Table.tableNew(); //Access Control Type AccessControl ac = AccessControl.retrieve(); ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; //Access Control Group ac.getGroupsAsTable(typeId, tblACGroups); Table tblGroup = tblACGroups.getTable(1, 1); int groupId = tblGroup.getInt(1, 1); //Access Control Profile AccessControlGroup acg = ac.getGroup(groupId, typeId); acg.getProfileAsTable(tblProfiles); Table tblProf = tblProfiles.getTable(1, 2); int profId = tblProf.getInt(1, 1); ac.renameProfile(profId, "New Profile", "New description"); ac.save(); Table tblACTypes2 = Table.tableNew("Access Control Types2"); ac.getTypesAsTable(tblACTypes2); tblACTypes2.viewTable(); tblACTypes2.destroy(); tblProfiles.destroy(); tblTypeIds.destroy(); tblACGroups.destroy(); } catch (OException exception) { OConsole.oprint("AccessControl failed.\n"); OConsole.oprint(exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { Table ReportList=null; try{ ReportList = Table.tableNew("Report List"); AccessControl.getReportList(ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX, ReportList); if (ReportList != Util.NULL_TABLE) { ReportList.viewTable(); } else { OConsole.oprint("There are no reports"); } } catch (OException exception) { OConsole.oprint(" AccessControl.getReportList() failed\n"); ReportList.destroy(); } ReportList.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_REPORT_ID_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { Table ParamList = Table.tableNew("Report Params"); try{ AccessControl.getReportParams(ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX, ACCESS_CONTROL_REPORT_ID_ENUM.INDEX_REPORT_SECGROUP_BY_CTRLGROUP, ParamList); if (ParamList != Util.NULL_TABLE) { ParamList.viewTable(); } else { OConsole.oprint("There are no report params"); } } catch (OException exception) { OConsole.oprint(" AccessControl.getReportParamsTable() failed\n"); ParamList.destroy(); } ParamList.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.ACCESS_CONTROL_TYPE_ENUM; import com.olf.openjvs.enums.ACCESS_CONTROL_REPORT_ID_ENUM; public class AccessControlTestScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblParams = Table.tableNew("Report Param"); Table tblReport = Table.tableNew(""); try{ ACCESS_CONTROL_TYPE_ENUM typeId = ACCESS_CONTROL_TYPE_ENUM.ACCESS_CONTROL_TYPE_INDEX; ACCESS_CONTROL_REPORT_ID_ENUM reportId = ACCESS_CONTROL_REPORT_ID_ENUM.INDEX_REPORT_SECGROUP_BY_CTRLGROUP; AccessControl.getReportParams(typeId, reportId, tblParams); if (tblParams != Util.NULL_TABLE) { // The tblParams table has the following columns: ReporeID, ParamID, ParamName, ParamTbl, ParamDataType. // User will use column 4(ParamTbl) to specify all input selections. Table tblSecGroup; int row; tblSecGroup = tblParams.getTable(4, 1); row = tblSecGroup.addRow(); tblSecGroup.setInt(1, row, 20015); row = tblSecGroup.addRow(); tblSecGroup.setInt(1, row, 20013); Table tblACGroup = tblParams.getTable(4, 2); row = tblACGroup.addRow(); tblACGroup.setInt(1, row, 20068); Table tblPriv = tblParams.getTable(4, 3); row = tblPriv.addRow(); tblPriv.setInt(1, row, 1); tblPriv.setInt(2, row, 1); row = tblPriv.addRow(); tblPriv.setInt(1, row, 2); tblPriv.setInt(2, row, 1); AccessControl.generateReport(typeId, reportId, tblParams, tblReport); tblReport.viewTable(); tblSecGroup.destroy(); tblACGroup.destroy(); tblPriv.destroy(); } else { OConsole.oprint("There are no report params"); } } catch (OException exception) { OConsole.oprint(" AccessControl.generateReport() failed\n"); tblParams.destroy(); tblReport.destroy(); } tblParams.destroy(); tblReport.destroy(); } }
```

## Provenance

Embedded pages: `AccessControl.html`
