# AutoMatchActivity

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class AutoMatchActivity extends com.olf.openjvs.OIntPtr implements java.lang.AutoCloseable`

This class is used to audit activities performed

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static AutoMatchActivity wrapCPtr(long cPtr, boolean ownPtr)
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

### `getActivityReference`

```java
public long getActivityReference() throws com.olf.openjvs.OException
```

This method returns the activity reference identifier. Each activity reference identifier represents a unique tuple cosisting of the Auto Match definition ID, process date and process reference. MINIMUM_SYSTEM_VERSION: V12

**Returns:** This method returns the activity reference identifier.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AmrAaApiGetActivityReference

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchActivityGetActivityReference implements IScript { public void execute(IContainerContext context) throws OException { AutoMatchActivity am = null; ODateTime odt = ODateTime.dtNew(); odt = ODateTime.strToDateTime("12/01/01 2:04:35pm"); try { am = AutoMatchActivity.createNew(20001, odt, "Portfolio Test"); } catch(OException e) { OConsole.oprint(e.toString()); return; } if(am != null) { OConsole.oprint("\n Activity reference =" + am.getActivityReference() + "\n"); OConsole.oprint("\n Activity definition ID =" + am.getDefinitionId() + "\n"); OConsole.oprint("\n Activity process date =" + am.getProcessDate() + "\n"); OConsole.oprint("\n Activity process reference =" + am.getProcessReference() + "\n"); am.dispose(); } } }

### `getDefinitionId`

```java
public int getDefinitionId() throws com.olf.openjvs.OException
```

This method returns the Auto Match definition ID for this activity object. Each activity object represents a unique tuple cosisting of the Auto Match definition ID, process date and process reference. MINIMUM_SYSTEM_VERSION: V12

**Returns:** This method returns the Auto Match definition ID for this activity object.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AmrAaApiGetDefinitionId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchActivityGetActivityReference implements IScript { public void execute(IContainerContext context) throws OException { AutoMatchActivity am = null; ODateTime odt = ODateTime.dtNew(); odt = ODateTime.strToDateTime("12/01/01 2:04:35pm"); try { am = AutoMatchActivity.createNew(20001, odt, "Portfolio Test"); } catch(OException e) { OConsole.oprint(e.toString()); return; } if(am != null) { OConsole.oprint("\n Activity reference =" + am.getActivityReference() + "\n"); OConsole.oprint("\n Activity definition ID =" + am.getDefinitionId() + "\n"); OConsole.oprint("\n Activity process date =" + am.getProcessDate() + "\n"); OConsole.oprint("\n Activity process reference =" + am.getProcessReference() + "\n"); am.dispose(); } } }

### `getProcessDate`

```java
public com.olf.openjvs.ODateTime getProcessDate() throws com.olf.openjvs.OException
```

This method returns the process date for this activity object. Each activity object represents a unique tuple cosisting of the Auto Match definition ID, process date and process reference. MINIMUM_SYSTEM_VERSION: V12

**Returns:** This method returns the process date for this activity object.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AmrAaApiGetProcessDate

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchActivityGetActivityReference implements IScript { public void execute(IContainerContext context) throws OException { AutoMatchActivity am = null; ODateTime odt = ODateTime.dtNew(); odt = ODateTime.strToDateTime("12/01/01 2:04:35pm"); try { am = AutoMatchActivity.createNew(20001, odt, "Portfolio Test"); } catch(OException e) { OConsole.oprint(e.toString()); return; } if(am != null) { OConsole.oprint("\n Activity reference =" + am.getActivityReference() + "\n"); OConsole.oprint("\n Activity definition ID =" + am.getDefinitionId() + "\n"); OConsole.oprint("\n Activity process date =" + am.getProcessDate() + "\n"); OConsole.oprint("\n Activity process reference =" + am.getProcessReference() + "\n"); am.dispose(); } } }

### `getProcessReference`

```java
public java.lang.String getProcessReference() throws com.olf.openjvs.OException
```

This method returns the process reference for this activity object.Each activity object represents a unique tuple cosisting of the Auto Match definition ID, process date and process reference. MINIMUM_SYSTEM_VERSION: V12

**Returns:** This method returns the process reference for this activity object.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AmrAaApiGetProcessReference

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchActivityGetActivityReference implements IScript { public void execute(IContainerContext context) throws OException { AutoMatchActivity am = null; ODateTime odt = ODateTime.dtNew(); odt = ODateTime.strToDateTime("12/01/01 2:04:35pm"); try { am = AutoMatchActivity.createNew(20001, odt, "Portfolio Test"); } catch(OException e) { OConsole.oprint(e.toString()); return; } if(am != null) { OConsole.oprint("\n Activity reference =" + am.getActivityReference() + "\n"); OConsole.oprint("\n Activity definition ID =" + am.getDefinitionId() + "\n"); OConsole.oprint("\n Activity process date =" + am.getProcessDate() + "\n"); OConsole.oprint("\n Activity process reference =" + am.getProcessReference() + "\n"); am.dispose(); } } }

### `addActivity`

```java
public int addActivity(com.olf.openjvs.Table activityTable) throws com.olf.openjvs.OException
```

This method add the activities specified in the activity table supplied. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- activityTable - Activity Table

**Returns:** For success OLF_RETURN_SUCCESS. For failure OLF_RETURN_APP_FAILURE.

**Throws**
- com.olf.openjvs.OException - OException if the table is not valid or if the activity could not be added.

**AvsFunction:** AmrAaApiAddActivities

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchActivityAddActivity implements IScript { public void execute(IContainerContext context) throws OException { AutoMatchActivity am = null; ODateTime odt = ODateTime.dtNew(); odt = ODateTime.strToDateTime("12/01/01 2:04:35pm"); int Activity_ApplyCash = 2; int ActivityStatus_Requested = 0; int ActivityDataType_ComparisonRowNum = 2; try { am = AutoMatchActivity.createNew(20001, odt, "Portfolio Test"); } catch(OException e) { OConsole.oprint(e.toString()); return; } Table activityTable = AutoMatchActivity.createActivityTable(); activityTable.addRow(); activityTable.setInt("amr_process_run_id", 1, 12345678); //use the run id from the argt activityTable.setInt("amr_process_id", 1, 12345678); //use the process id from the argt activityTable.setString("amr_action_name", 1, "test"); //use the action name from the argt activityTable.setInt("amr_activity_type_id", 1, Activity_ApplyCash); activityTable.setInt("amr_activity_status_id", 1, ActivityStatus_Requested); activityTable.setInt("amr_activity_data_type_id", 1, ActivityDataType_ComparisonRowNum); activityTable.setInt("amr_activity_data_id", 1, 100); //use the row number from the table in argt activityTable.setInt64("amr_object1_id", 1, 1200); //use the deal number from the table in argt activityTable.setInt64("amr_object2_id", 1, 1300); //use the event tracking number from the table in argt activityTable.setString("amr_activity_details", 1, "applied cah for xxx-yyy-zzz"); try { am.addActivity(activityTable); } catch(OException e) { OConsole.oprint("Unable to add activity: " +e.toString()); return; } activityTable.viewTable(); activityTable.dispose(); am.dispose(); } }

### `findActivities`

```java
public int findActivities(com.olf.openjvs.Table activityTable) throws com.olf.openjvs.OException
```

This method finds all activities saved under the activity reference ID associated the Activity object. The activites found will be copied into the supplied activity table. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- activityTable - An activity table crested by calling CreateActivityTable that is populated with the activities found.

**Returns:** On success OLF_RETURN_SUCCEED. On failure OLF_RETURN_APP_FAILURE.

**Throws**
- com.olf.openjvs.OException - OException for database errors.

**AvsFunction:** AmrAaApiFindActivities

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchActivityFindActivities implements IScript { public void execute(IContainerContext context) throws OException { AutoMatchActivity am = null; ODateTime odt = ODateTime.dtNew(); odt = ODateTime.strToDateTime("12/01/01 2:04:35pm"); try { am = AutoMatchActivity.createNew(20001, odt, "Portfolio Test"); } catch(OException e) { OConsole.oprint(e.toString()); return; } Table activityTable = AutoMatchActivity.createActivityTable(); try { am.findActivities(activityTable); } catch(OException e) { OConsole.oprint("Unable to add activity: " +e.toString()); return; } activityTable.viewTable(); activityTable.dispose(); am.dispose(); } }

### `updateActivities`

```java
public int updateActivities(com.olf.openjvs.Table activityTable) throws com.olf.openjvs.OException
```

This method will update one or more activities in the database.The activities are specified by their amr_activity_id. The activites to be updated are placed into a table created by calling CreateActivityTable.Only the amr_activity_status_id and amr_activity_details can be changed. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- activityTable - A table created by calling CreateActivityTable containing the activities to be updated.

**Returns:** On success OLF_RETURN_SUCCEED. On Failure OLF_RETURN_APP_FAILURE.

**Throws**
- com.olf.openjvs.OException - OException for a database error.

**AvsFunction:** AmrAaApiUpdateActivities

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchActivityUpdateActivity implements IScript { public void execute(IContainerContext context) throws OException { AutoMatchActivity am = null; ODateTime odt = ODateTime.dtNew(); odt = ODateTime.strToDateTime("12/01/01 2:04:35pm"); int Activity_ApplyCash = 2; int ActivityStatus_Requested = 0; int ActivityStatus_Authorized = 1; try { am = AutoMatchActivity.createNew(20001, odt, "Portfolio Test"); } catch(OException e) { OConsole.oprint(e.toString()); return; } Table activityTable = AutoMatchActivity.createActivityTable(); try { am.findActivities(activityTable); } catch(OException e) { OConsole.oprint("Unable to find activities: " +e.toString()); return; } activityTable.viewTable(); if(activityTable.getInt("amr_activity_status_id", 1) == ActivityStatus_Requested) activityTable.setInt("amr_activity_status_id", 1, ActivityStatus_Authorized); else activityTable.setInt("amr_activity_status_id", 1, ActivityStatus_Requested); try { am.updateActivities(activityTable); } catch(OException e) { OConsole.oprint("Unable to update activities: " +e.toString()); return; } activityTable.viewTable(); activityTable.dispose(); am.dispose(); } }

### `deleteActivities`

```java
public int deleteActivities(com.olf.openjvs.Table activityTable) throws com.olf.openjvs.OException
```

This method will delete one or more activities in the database.The activities are specified by their amr_activity_id. The activites to be deleted are placed into a table created by calling CreateActivityTable. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- activityTable - A table created by calling CreateActivityTable containing the activities to be deleted.

**Returns:** On success OLF_RETURN_SUCCEED. On Failure OLF_RETURN_APP_FAILURE.

**Throws**
- com.olf.openjvs.OException - OException for a database error.

**AvsFunction:** AmrAaApiDeleteActivities

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchActivityDeleteActivities implements IScript { public void execute(IContainerContext context) throws OException { AutoMatchActivity am = null; ODateTime odt = ODateTime.dtNew(); odt = ODateTime.strToDateTime("12/01/01 2:04:35pm"); try { am = AutoMatchActivity.createNew(20001, odt, "Portfolio Test"); } catch(OException e) { OConsole.oprint(e.toString()); return; } Table activityTable = AutoMatchActivity.createActivityTable(); try { am.findActivities(activityTable); } catch(OException e) { OConsole.oprint("Unable to find activity: " +e.toString()); return; } activityTable.viewTable(); try { am.deleteActivities(activityTable); } catch(OException e) { OConsole.oprint("Unable to delete activity: " +e.toString()); return; } activityTable.dispose(); am.dispose(); } }

### `destroy`

```java
public static void destroy( AutoMatchActivity Aao_jvsgiveupownership)
```

Destroys the Auto Match Activity object MINIMUM_SYSTEM_VERSION: V12 SPECIFIC_CONTEXT: No

**Parameters**
- Aao_jvsgiveupownership -

**AvsFunction:** AmrAaApiDestroyAutoMatchActivityObject

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchActivityCreate implements IScript { public void execute(IContainerContext context) throws OException { AutoMatchActivity am = null; ODateTime odt = ODateTime.dtNew(); odt = ODateTime.strToDateTime("12/01/01 2:04:35pm"); try { am = AutoMatchActivity.createNew(20001, odt, "Portfolio Test"); } catch(OException e) { OConsole.oprint(e.toString()); } if(am != null) am.dispose(); } }

### `createNew`

```java
public static AutoMatchActivity createNew(int amr_definition_id, com.olf.openjvs.ODateTime amr_process_date, java.lang.String amr_process_reference) throws com.olf.openjvs.OException
```

Creates and returns an Auto Match Activity object from the supplied definition ID, process date and process reference. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- amr_definition_id - Auto Match definition ID
- amr_process_date - A process date
- amr_process_reference - A process reference.

**Returns:** an Auto Match Activity object

**Throws**
- com.olf.openjvs.OException - OException if Auto Match is not licensed

**AvsFunction:** AmrAaApiCreateAutoMatchActivityObjectByDefinition

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchActivityCreate implements IScript { public void execute(IContainerContext context) throws OException { AutoMatchActivity am = null; ODateTime odt = ODateTime.dtNew(); odt = ODateTime.strToDateTime("12/01/01 2:04:35pm"); try { am = AutoMatchActivity.createNew(20001, odt, "Portfolio Test"); } catch(OException e) { OConsole.oprint(e.toString()); } if(am != null) am.dispose(); } }

### `createNew`

```java
public static AutoMatchActivity createNew(long amr_activity_reference_id) throws com.olf.openjvs.OException
```

Creates and returns an Auto Match Activity object from the supplied reference ID MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- amr_activity_reference_id - An activity reference ID.

**Returns:** an Auto Match Activity object

**Throws**
- com.olf.openjvs.OException - OException if Auto Match is not licensed

**AvsFunction:** AmrAaApiCreateAutoMatchActivityObjectByReference

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchActivityCreateById implements IScript { public void execute(IContainerContext context) throws OException { AutoMatchActivity am = null; try { long refId = 20003; am = AutoMatchActivity.createNew(refId); } catch(OException e) { OConsole.oprint(e.toString()); } if(am != null) am.dispose(); } }

### `createActivityTable`

```java
public static com.olf.openjvs.Table createActivityTable() throws com.olf.openjvs.OException
```

This function creates an empty table that is used to add, update, delete or find activities. MINIMUM_SYSTEM_VERSION: V12

**Returns:** An empty table.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AmrAaApiCreateActivityTableScriptOnly

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchActivityCreateActivityTable implements IScript { public void execute(IContainerContext context) throws OException { Table activityTable = AutoMatchActivity.createActivityTable(); activityTable.viewTable(); activityTable.dispose(); } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchActivityGetActivityReference implements IScript { public void execute(IContainerContext context) throws OException { AutoMatchActivity am = null; ODateTime odt = ODateTime.dtNew(); odt = ODateTime.strToDateTime("12/01/01 2:04:35pm"); try { am = AutoMatchActivity.createNew(20001, odt, "Portfolio Test"); } catch(OException e) { OConsole.oprint(e.toString()); return; } if(am != null) { OConsole.oprint("\n Activity reference =" + am.getActivityReference() + "\n"); OConsole.oprint("\n Activity definition ID =" + am.getDefinitionId() + "\n"); OConsole.oprint("\n Activity process date =" + am.getProcessDate() + "\n"); OConsole.oprint("\n Activity process reference =" + am.getProcessReference() + "\n"); am.dispose(); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchActivityAddActivity implements IScript { public void execute(IContainerContext context) throws OException { AutoMatchActivity am = null; ODateTime odt = ODateTime.dtNew(); odt = ODateTime.strToDateTime("12/01/01 2:04:35pm"); int Activity_ApplyCash = 2; int ActivityStatus_Requested = 0; int ActivityDataType_ComparisonRowNum = 2; try { am = AutoMatchActivity.createNew(20001, odt, "Portfolio Test"); } catch(OException e) { OConsole.oprint(e.toString()); return; } Table activityTable = AutoMatchActivity.createActivityTable(); activityTable.addRow(); activityTable.setInt("amr_process_run_id", 1, 12345678); //use the run id from the argt activityTable.setInt("amr_process_id", 1, 12345678); //use the process id from the argt activityTable.setString("amr_action_name", 1, "test"); //use the action name from the argt activityTable.setInt("amr_activity_type_id", 1, Activity_ApplyCash); activityTable.setInt("amr_activity_status_id", 1, ActivityStatus_Requested); activityTable.setInt("amr_activity_data_type_id", 1, ActivityDataType_ComparisonRowNum); activityTable.setInt("amr_activity_data_id", 1, 100); //use the row number from the table in argt activityTable.setInt64("amr_object1_id", 1, 1200); //use the deal number from the table in argt activityTable.setInt64("amr_object2_id", 1, 1300); //use the event tracking number from the table in argt activityTable.setString("amr_activity_details", 1, "applied cah for xxx-yyy-zzz"); try { am.addActivity(activityTable); } catch(OException e) { OConsole.oprint("Unable to add activity: " +e.toString()); return; } activityTable.viewTable(); activityTable.dispose(); am.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchActivityFindActivities implements IScript { public void execute(IContainerContext context) throws OException { AutoMatchActivity am = null; ODateTime odt = ODateTime.dtNew(); odt = ODateTime.strToDateTime("12/01/01 2:04:35pm"); try { am = AutoMatchActivity.createNew(20001, odt, "Portfolio Test"); } catch(OException e) { OConsole.oprint(e.toString()); return; } Table activityTable = AutoMatchActivity.createActivityTable(); try { am.findActivities(activityTable); } catch(OException e) { OConsole.oprint("Unable to add activity: " +e.toString()); return; } activityTable.viewTable(); activityTable.dispose(); am.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchActivityUpdateActivity implements IScript { public void execute(IContainerContext context) throws OException { AutoMatchActivity am = null; ODateTime odt = ODateTime.dtNew(); odt = ODateTime.strToDateTime("12/01/01 2:04:35pm"); int Activity_ApplyCash = 2; int ActivityStatus_Requested = 0; int ActivityStatus_Authorized = 1; try { am = AutoMatchActivity.createNew(20001, odt, "Portfolio Test"); } catch(OException e) { OConsole.oprint(e.toString()); return; } Table activityTable = AutoMatchActivity.createActivityTable(); try { am.findActivities(activityTable); } catch(OException e) { OConsole.oprint("Unable to find activities: " +e.toString()); return; } activityTable.viewTable(); if(activityTable.getInt("amr_activity_status_id", 1) == ActivityStatus_Requested) activityTable.setInt("amr_activity_status_id", 1, ActivityStatus_Authorized); else activityTable.setInt("amr_activity_status_id", 1, ActivityStatus_Requested); try { am.updateActivities(activityTable); } catch(OException e) { OConsole.oprint("Unable to update activities: " +e.toString()); return; } activityTable.viewTable(); activityTable.dispose(); am.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchActivityDeleteActivities implements IScript { public void execute(IContainerContext context) throws OException { AutoMatchActivity am = null; ODateTime odt = ODateTime.dtNew(); odt = ODateTime.strToDateTime("12/01/01 2:04:35pm"); try { am = AutoMatchActivity.createNew(20001, odt, "Portfolio Test"); } catch(OException e) { OConsole.oprint(e.toString()); return; } Table activityTable = AutoMatchActivity.createActivityTable(); try { am.findActivities(activityTable); } catch(OException e) { OConsole.oprint("Unable to find activity: " +e.toString()); return; } activityTable.viewTable(); try { am.deleteActivities(activityTable); } catch(OException e) { OConsole.oprint("Unable to delete activity: " +e.toString()); return; } activityTable.dispose(); am.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchActivityCreate implements IScript { public void execute(IContainerContext context) throws OException { AutoMatchActivity am = null; ODateTime odt = ODateTime.dtNew(); odt = ODateTime.strToDateTime("12/01/01 2:04:35pm"); try { am = AutoMatchActivity.createNew(20001, odt, "Portfolio Test"); } catch(OException e) { OConsole.oprint(e.toString()); } if(am != null) am.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchActivityCreateById implements IScript { public void execute(IContainerContext context) throws OException { AutoMatchActivity am = null; try { long refId = 20003; am = AutoMatchActivity.createNew(refId); } catch(OException e) { OConsole.oprint(e.toString()); } if(am != null) am.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchActivityCreateActivityTable implements IScript { public void execute(IContainerContext context) throws OException { Table activityTable = AutoMatchActivity.createActivityTable(); activityTable.viewTable(); activityTable.dispose(); } }
```

## Provenance

Embedded pages: `AutoMatchActivity.html`, `AutoMatchActivity_1.html`
