# SubBalancingAreas

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class SubBalancingAreas extends OIntPtr`

This class provides functionality for viewing and manipulating static data from the Sub Balancing Areas tab in Electricity Delivery.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static SubBalancingAreas wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `getViewableTable`

```java
public Table getViewableTable() throws OException
```

This method retrieves a formatted viewable Sub Balancing Areas table from the SubBalancingAreas object. MINIMUM_SYSTEM_VERSION: V14

**Returns:** Returns a copy of the Sub Balancing Areas table.

**Throws**
- OException

**AvsFunction:** SCRIPT_sub_ba_get_viewable_table

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class subba_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { SubBalancingAreas sub_bas = ElectricityDelivery.loadSubBalancingAreas(); Table testTable = sub_bas.getViewableTable(); testTable.viewTable(); } }

### `addSubBalancingArea`

```java
public int addSubBalancingArea() throws OException
```

This method adds a new row to the table member of a SubBalancingAreas object. Each newly added row will contain a decrementing negative ID in the ID field. This method will not save the newly added row to the database. Save will only occur when SaveSubBalancingAreas() is called. MINIMUM_SYSTEM_VERSION: V14

**Returns:** The method returns the ID of the newly added row on success and OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** sub_ba_add

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class subba_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { SubBalancingAreas sub_bas = ElectricityDelivery.loadSubBalancingAreas(); int sub_ba_id = sub_bas.addSubBalancingArea(); sub_bas.setActive(sub_ba_id, 0); sub_bas.setBalancingAreaTransProvider(sub_ba_id, 20131); //NEVP(TP) (from pwr_control_area table) sub_bas.setSubBalancingAreaName(sub_ba_id, "Test_Sub_BA_1"); sub_bas.setLongName(sub_ba_id, "My Test Sub BA 1 Long Name"); sub_bas.setRegion(sub_ba_id, 20020); //WECC (from pwr_regions table) sub_bas.setUserInfo1(sub_ba_id, "User Info Oneee"); sub_bas.setUserInfo2(sub_ba_id, "User Info Twooo"); sub_bas.setUserInfo3(sub_ba_id, "User Info Three"); sub_bas.saveSubBalancingAreas(); Table testTable = sub_bas.getViewableTable(); testTable.viewTable(); } }

### `getSubBalancingAreaName`

```java
public java.lang.String getSubBalancingAreaName(int sub_ba_id) throws OException
```

This method gets the value of the "Sub Balancing Area" field for a given Sub BA ID in the Sub BA table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sub_ba_id - Sub Balancing area ID from which Sub Balancing Area name will be retrieved.

**Returns:** Sub BA Name on success. NULL otherwise.

**Throws**
- OException - OException will be thrown if NULL is returned.

**AvsFunction:** SCRIPT_sub_ba_get_balancing_area_name

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class subba_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, region; String sub_ba_name, long_name, userinfo1, userinfo2, userinfo3; //ID passed to Get functions is a sub balancing area from pwr_sub_ctl_area table SubBalancingAreas sub_bas = ElectricityDelivery.loadSubBalancingAreas(); active = sub_bas.getActive(100093); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = sub_bas.getBalancingAreaTransProvider(100093); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); sub_ba_name = sub_bas.getSubBalancingAreaName(100093); OConsole.oprint("Sub BA Name:"); OConsole.oprint(sub_ba_name); OConsole.oprint("\n"); long_name = sub_bas.getLongName(100093); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); region = sub_bas.getRegion(100093); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); userinfo1 = sub_bas.getUserInfo1(100093); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = sub_bas.getUserInfo2(100093); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = sub_bas.getUserInfo3(100093); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); } }

### `setSubBalancingAreaName`

```java
public int setSubBalancingAreaName(int sub_ba_id, java.lang.String sub_ba_name) throws OException
```

This method sets the value of the "Sub Balancing Area" field for a given Sub BA ID in the Sub Balancing Areas table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sub_ba_id - Sub Balancing area ID to set
- sub_ba_name - Sub Balancing Area name that will be set for the given Sub Balancing area ID

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** sub_ba_set_balancing_area_name

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class subba_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { SubBalancingAreas sub_bas = ElectricityDelivery.loadSubBalancingAreas(); int sub_ba_id = sub_bas.addSubBalancingArea(); sub_bas.setActive(sub_ba_id, 0); sub_bas.setBalancingAreaTransProvider(sub_ba_id, 20131); //NEVP(TP) (from pwr_control_area table) sub_bas.setSubBalancingAreaName(sub_ba_id, "Test_Sub_BA_1"); sub_bas.setLongName(sub_ba_id, "My Test Sub BA 1 Long Name"); sub_bas.setRegion(sub_ba_id, 20020); //WECC (from pwr_regions table) sub_bas.setUserInfo1(sub_ba_id, "User Info Oneee"); sub_bas.setUserInfo2(sub_ba_id, "User Info Twooo"); sub_bas.setUserInfo3(sub_ba_id, "User Info Three"); sub_bas.saveSubBalancingAreas(); Table testTable = sub_bas.getViewableTable(); testTable.viewTable(); } }

### `getLongName`

```java
public java.lang.String getLongName(int sub_ba_id) throws OException
```

This method gets the value of the "Long Name" field for a given Sub BA ID in the Sub BA table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sub_ba_id - Sub Balancing area ID from which Long Name will be retrieved.

**Returns:** Long Name on success. NULL otherwise.

**Throws**
- OException

**AvsFunction:** SCRIPT_sub_ba_get_long_name

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class subba_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, region; String sub_ba_name, long_name, userinfo1, userinfo2, userinfo3; //ID passed to Get functions is a sub balancing area from pwr_sub_ctl_area table SubBalancingAreas sub_bas = ElectricityDelivery.loadSubBalancingAreas(); active = sub_bas.getActive(100093); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = sub_bas.getBalancingAreaTransProvider(100093); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); sub_ba_name = sub_bas.getSubBalancingAreaName(100093); OConsole.oprint("Sub BA Name:"); OConsole.oprint(sub_ba_name); OConsole.oprint("\n"); long_name = sub_bas.getLongName(100093); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); region = sub_bas.getRegion(100093); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); userinfo1 = sub_bas.getUserInfo1(100093); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = sub_bas.getUserInfo2(100093); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = sub_bas.getUserInfo3(100093); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); } }

### `setLongName`

```java
public int setLongName(int sub_ba_id, java.lang.String long_name) throws OException
```

This method sets the value of the "Long Name" field for a given Sub BA ID in the Sub Balancing Areas table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sub_ba_id - Sub Balancing area ID to set.
- long_name - Long Name that will be set for the given sub balancing area.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** sub_ba_set_long_name

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class subba_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { SubBalancingAreas sub_bas = ElectricityDelivery.loadSubBalancingAreas(); int sub_ba_id = sub_bas.addSubBalancingArea(); sub_bas.setActive(sub_ba_id, 0); sub_bas.setBalancingAreaTransProvider(sub_ba_id, 20131); //NEVP(TP) (from pwr_control_area table) sub_bas.setSubBalancingAreaName(sub_ba_id, "Test_Sub_BA_1"); sub_bas.setLongName(sub_ba_id, "My Test Sub BA 1 Long Name"); sub_bas.setRegion(sub_ba_id, 20020); //WECC (from pwr_regions table) sub_bas.setUserInfo1(sub_ba_id, "User Info Oneee"); sub_bas.setUserInfo2(sub_ba_id, "User Info Twooo"); sub_bas.setUserInfo3(sub_ba_id, "User Info Three"); sub_bas.saveSubBalancingAreas(); Table testTable = sub_bas.getViewableTable(); testTable.viewTable(); } }

### `getActive`

```java
public int getActive(int sub_ba_id) throws OException
```

This method gets the value of the "Active" field for a given Sub BA ID in the Sub BA table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sub_ba_id - Sub Balancing area ID from which Active value will be retrieved.

**Returns:** Active Flag value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned

**AvsFunction:** SCRIPT_sub_ba_get_active_flag

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class subba_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, region; String sub_ba_name, long_name, userinfo1, userinfo2, userinfo3; //ID passed to Get functions is a sub balancing area from pwr_sub_ctl_area table SubBalancingAreas sub_bas = ElectricityDelivery.loadSubBalancingAreas(); active = sub_bas.getActive(100093); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = sub_bas.getBalancingAreaTransProvider(100093); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); sub_ba_name = sub_bas.getSubBalancingAreaName(100093); OConsole.oprint("Sub BA Name:"); OConsole.oprint(sub_ba_name); OConsole.oprint("\n"); long_name = sub_bas.getLongName(100093); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); region = sub_bas.getRegion(100093); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); userinfo1 = sub_bas.getUserInfo1(100093); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = sub_bas.getUserInfo2(100093); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = sub_bas.getUserInfo3(100093); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); } }

### `setActive`

```java
public int setActive(int sub_ba_id, int active) throws OException
```

This method sets the value of the "Active" field for a given Sub BA ID in the Sub Balancing Areas table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sub_ba_id - Sub Balancing area ID to set.
- active - Value indicating whether the indicated Sub Balancing Area is active.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** sub_ba_set_active_flag

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class subba_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { SubBalancingAreas sub_bas = ElectricityDelivery.loadSubBalancingAreas(); int sub_ba_id = sub_bas.addSubBalancingArea(); sub_bas.setActive(sub_ba_id, 0); sub_bas.setBalancingAreaTransProvider(sub_ba_id, 20131); //NEVP(TP) (from pwr_control_area table) sub_bas.setSubBalancingAreaName(sub_ba_id, "Test_Sub_BA_1"); sub_bas.setLongName(sub_ba_id, "My Test Sub BA 1 Long Name"); sub_bas.setRegion(sub_ba_id, 20020); //WECC (from pwr_regions table) sub_bas.setUserInfo1(sub_ba_id, "User Info Oneee"); sub_bas.setUserInfo2(sub_ba_id, "User Info Twooo"); sub_bas.setUserInfo3(sub_ba_id, "User Info Three"); sub_bas.saveSubBalancingAreas(); Table testTable = sub_bas.getViewableTable(); testTable.viewTable(); } }

### `getUserInfo1`

```java
public java.lang.String getUserInfo1(int sub_ba_id) throws OException
```

This method gets the value of the "User Info 1" field for a given Sub BA ID in the Sub BA table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sub_ba_id - Sub Balancing area ID from which User Info 1 string will be retrieved.

**Returns:** User Info 1 value on success. NULL otherwise.

**Throws**
- OException

**AvsFunction:** SCRIPT_sub_ba_get_user_info_1

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class subba_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, region; String sub_ba_name, long_name, userinfo1, userinfo2, userinfo3; //ID passed to Get functions is a sub balancing area from pwr_sub_ctl_area table SubBalancingAreas sub_bas = ElectricityDelivery.loadSubBalancingAreas(); active = sub_bas.getActive(100093); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = sub_bas.getBalancingAreaTransProvider(100093); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); sub_ba_name = sub_bas.getSubBalancingAreaName(100093); OConsole.oprint("Sub BA Name:"); OConsole.oprint(sub_ba_name); OConsole.oprint("\n"); long_name = sub_bas.getLongName(100093); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); region = sub_bas.getRegion(100093); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); userinfo1 = sub_bas.getUserInfo1(100093); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = sub_bas.getUserInfo2(100093); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = sub_bas.getUserInfo3(100093); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); } }

### `setUserInfo1`

```java
public int setUserInfo1(int sub_ba_id, java.lang.String user_info1) throws OException
```

This method sets the value of the "User Info 1" field for a given Sub BA ID in the Sub Balancing Areas table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sub_ba_id - Sub Balancing area ID to set.
- user_info1 - Additional custom information that will be associated with the given Sub balancing area.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** sub_ba_set_user_info_1

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class subba_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { SubBalancingAreas sub_bas = ElectricityDelivery.loadSubBalancingAreas(); int sub_ba_id = sub_bas.addSubBalancingArea(); sub_bas.setActive(sub_ba_id, 0); sub_bas.setBalancingAreaTransProvider(sub_ba_id, 20131); //NEVP(TP) (from pwr_control_area table) sub_bas.setSubBalancingAreaName(sub_ba_id, "Test_Sub_BA_1"); sub_bas.setLongName(sub_ba_id, "My Test Sub BA 1 Long Name"); sub_bas.setRegion(sub_ba_id, 20020); //WECC (from pwr_regions table) sub_bas.setUserInfo1(sub_ba_id, "User Info Oneee"); sub_bas.setUserInfo2(sub_ba_id, "User Info Twooo"); sub_bas.setUserInfo3(sub_ba_id, "User Info Three"); sub_bas.saveSubBalancingAreas(); Table testTable = sub_bas.getViewableTable(); testTable.viewTable(); } }

### `getUserInfo2`

```java
public java.lang.String getUserInfo2(int sub_ba_id) throws OException
```

This method gets the value of the "User Info 2" field for a given Sub BA ID in the Sub BA table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sub_ba_id - Sub Balancing area ID from which User Info 2 string will be retrieved.

**Returns:** User Info 2 value on success. NULL otherwise.

**Throws**
- OException

**AvsFunction:** SCRIPT_sub_ba_get_user_info_2

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class subba_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, region; String sub_ba_name, long_name, userinfo1, userinfo2, userinfo3; //ID passed to Get functions is a sub balancing area from pwr_sub_ctl_area table SubBalancingAreas sub_bas = ElectricityDelivery.loadSubBalancingAreas(); active = sub_bas.getActive(100093); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = sub_bas.getBalancingAreaTransProvider(100093); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); sub_ba_name = sub_bas.getSubBalancingAreaName(100093); OConsole.oprint("Sub BA Name:"); OConsole.oprint(sub_ba_name); OConsole.oprint("\n"); long_name = sub_bas.getLongName(100093); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); region = sub_bas.getRegion(100093); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); userinfo1 = sub_bas.getUserInfo1(100093); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = sub_bas.getUserInfo2(100093); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = sub_bas.getUserInfo3(100093); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); } }

### `setUserInfo2`

```java
public int setUserInfo2(int sub_ba_id, java.lang.String user_info2) throws OException
```

This method sets the value of the "User Info 2" field for a given Sub BA ID in the Sub Balancing Areas table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sub_ba_id - Sub Balancing area ID to set.
- user_info2 - Additional custom information that will be associated with the given Sub balancing area.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** sub_ba_set_user_info_2

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class subba_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { SubBalancingAreas sub_bas = ElectricityDelivery.loadSubBalancingAreas(); int sub_ba_id = sub_bas.addSubBalancingArea(); sub_bas.setActive(sub_ba_id, 0); sub_bas.setBalancingAreaTransProvider(sub_ba_id, 20131); //NEVP(TP) (from pwr_control_area table) sub_bas.setSubBalancingAreaName(sub_ba_id, "Test_Sub_BA_1"); sub_bas.setLongName(sub_ba_id, "My Test Sub BA 1 Long Name"); sub_bas.setRegion(sub_ba_id, 20020); //WECC (from pwr_regions table) sub_bas.setUserInfo1(sub_ba_id, "User Info Oneee"); sub_bas.setUserInfo2(sub_ba_id, "User Info Twooo"); sub_bas.setUserInfo3(sub_ba_id, "User Info Three"); sub_bas.saveSubBalancingAreas(); Table testTable = sub_bas.getViewableTable(); testTable.viewTable(); } }

### `getUserInfo3`

```java
public java.lang.String getUserInfo3(int sub_ba_id) throws OException
```

This method gets the value of the "User Info 3" field for a given Sub BA ID in the Sub BA table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sub_ba_id - Sub Balancing area ID from which User Info 3 string will be retrieved.

**Returns:** User Info 3 value on success. NULL otherwise.

**Throws**
- OException

**AvsFunction:** SCRIPT_sub_ba_get_user_info_3

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class subba_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, region; String sub_ba_name, long_name, userinfo1, userinfo2, userinfo3; //ID passed to Get functions is a sub balancing area from pwr_sub_ctl_area table SubBalancingAreas sub_bas = ElectricityDelivery.loadSubBalancingAreas(); active = sub_bas.getActive(100093); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = sub_bas.getBalancingAreaTransProvider(100093); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); sub_ba_name = sub_bas.getSubBalancingAreaName(100093); OConsole.oprint("Sub BA Name:"); OConsole.oprint(sub_ba_name); OConsole.oprint("\n"); long_name = sub_bas.getLongName(100093); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); region = sub_bas.getRegion(100093); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); userinfo1 = sub_bas.getUserInfo1(100093); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = sub_bas.getUserInfo2(100093); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = sub_bas.getUserInfo3(100093); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); } }

### `setUserInfo3`

```java
public int setUserInfo3(int sub_ba_id, java.lang.String user_info3) throws OException
```

This method sets the value of the "User Info 3" field for a given Sub BA ID in the Sub Balancing Areas table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sub_ba_id - Sub Balancing area ID to set.
- user_info3 - Additional custom information that will be associated with the given Sub balancing area.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** sub_ba_set_user_info_3

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class subba_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { SubBalancingAreas sub_bas = ElectricityDelivery.loadSubBalancingAreas(); int sub_ba_id = sub_bas.addSubBalancingArea(); sub_bas.setActive(sub_ba_id, 0); sub_bas.setBalancingAreaTransProvider(sub_ba_id, 20131); //NEVP(TP) (from pwr_control_area table) sub_bas.setSubBalancingAreaName(sub_ba_id, "Test_Sub_BA_1"); sub_bas.setLongName(sub_ba_id, "My Test Sub BA 1 Long Name"); sub_bas.setRegion(sub_ba_id, 20020); //WECC (from pwr_regions table) sub_bas.setUserInfo1(sub_ba_id, "User Info Oneee"); sub_bas.setUserInfo2(sub_ba_id, "User Info Twooo"); sub_bas.setUserInfo3(sub_ba_id, "User Info Three"); sub_bas.saveSubBalancingAreas(); Table testTable = sub_bas.getViewableTable(); testTable.viewTable(); } }

### `getRegion`

```java
public int getRegion(int sub_ba_id) throws OException
```

This method gets the value of the "Region" field for a given Sub BA ID in the Sub BA table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sub_ba_id - Sub Balancing area ID from which Region value will be retrieved.

**Returns:** Region value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_sub_ba_get_region

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class subba_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, region; String sub_ba_name, long_name, userinfo1, userinfo2, userinfo3; //ID passed to Get functions is a sub balancing area from pwr_sub_ctl_area table SubBalancingAreas sub_bas = ElectricityDelivery.loadSubBalancingAreas(); active = sub_bas.getActive(100093); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = sub_bas.getBalancingAreaTransProvider(100093); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); sub_ba_name = sub_bas.getSubBalancingAreaName(100093); OConsole.oprint("Sub BA Name:"); OConsole.oprint(sub_ba_name); OConsole.oprint("\n"); long_name = sub_bas.getLongName(100093); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); region = sub_bas.getRegion(100093); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); userinfo1 = sub_bas.getUserInfo1(100093); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = sub_bas.getUserInfo2(100093); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = sub_bas.getUserInfo3(100093); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); } }

### `setRegion`

```java
public int setRegion(int sub_ba_id, int region) throws OException
```

This method sets the value of the "Region" field for a given Sub BA ID in the Sub Balancing Areas table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sub_ba_id - Sub Balancing area ID to set
- region - Region ID that will be associated with the given sub balancing area.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** sub_ba_set_region

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class subba_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { SubBalancingAreas sub_bas = ElectricityDelivery.loadSubBalancingAreas(); int sub_ba_id = sub_bas.addSubBalancingArea(); sub_bas.setActive(sub_ba_id, 0); sub_bas.setBalancingAreaTransProvider(sub_ba_id, 20131); //NEVP(TP) (from pwr_control_area table) sub_bas.setSubBalancingAreaName(sub_ba_id, "Test_Sub_BA_1"); sub_bas.setLongName(sub_ba_id, "My Test Sub BA 1 Long Name"); sub_bas.setRegion(sub_ba_id, 20020); //WECC (from pwr_regions table) sub_bas.setUserInfo1(sub_ba_id, "User Info Oneee"); sub_bas.setUserInfo2(sub_ba_id, "User Info Twooo"); sub_bas.setUserInfo3(sub_ba_id, "User Info Three"); sub_bas.saveSubBalancingAreas(); Table testTable = sub_bas.getViewableTable(); testTable.viewTable(); } }

### `setBalancingAreaTransProvider`

```java
public int setBalancingAreaTransProvider(int sub_ba_id, int ctl_area) throws OException
```

This method sets the value of the "BA/TP" field for a given Sub BA ID in the Sub Balancing Areas table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sub_ba_id - Sub Balancing area ID to set.
- ctl_area - BA/TP value that will beassociated with the given sub balancing area.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** sub_ba_set_ctl_area

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class subba_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { SubBalancingAreas sub_bas = ElectricityDelivery.loadSubBalancingAreas(); int sub_ba_id = sub_bas.addSubBalancingArea(); sub_bas.setActive(sub_ba_id, 0); sub_bas.setBalancingAreaTransProvider(sub_ba_id, 20131); //NEVP(TP) (from pwr_control_area table) sub_bas.setSubBalancingAreaName(sub_ba_id, "Test_Sub_BA_1"); sub_bas.setLongName(sub_ba_id, "My Test Sub BA 1 Long Name"); sub_bas.setRegion(sub_ba_id, 20020); //WECC (from pwr_regions table) sub_bas.setUserInfo1(sub_ba_id, "User Info Oneee"); sub_bas.setUserInfo2(sub_ba_id, "User Info Twooo"); sub_bas.setUserInfo3(sub_ba_id, "User Info Three"); sub_bas.saveSubBalancingAreas(); Table testTable = sub_bas.getViewableTable(); testTable.viewTable(); } }

### `getBalancingAreaTransProvider`

```java
public int getBalancingAreaTransProvider(int sub_ba_id) throws OException
```

This method gets the value of the "BA/TP" field for a given Sub BA ID in the Sub BA table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sub_ba_id - Sub Balancing area ID from which BA/TP value will be retrieved.

**Returns:** BA/TP value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned

**AvsFunction:** SCRIPT_sub_ba_get_ctl_area

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class subba_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, region; String sub_ba_name, long_name, userinfo1, userinfo2, userinfo3; //ID passed to Get functions is a sub balancing area from pwr_sub_ctl_area table SubBalancingAreas sub_bas = ElectricityDelivery.loadSubBalancingAreas(); active = sub_bas.getActive(100093); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = sub_bas.getBalancingAreaTransProvider(100093); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); sub_ba_name = sub_bas.getSubBalancingAreaName(100093); OConsole.oprint("Sub BA Name:"); OConsole.oprint(sub_ba_name); OConsole.oprint("\n"); long_name = sub_bas.getLongName(100093); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); region = sub_bas.getRegion(100093); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); userinfo1 = sub_bas.getUserInfo1(100093); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = sub_bas.getUserInfo2(100093); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = sub_bas.getUserInfo3(100093); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); } }

### `deleteSubBalancingArea`

```java
public int deleteSubBalancingArea(int sub_ba_id) throws OException
```

This method deletes a row from the table member of a SubBalancingArea given the ID of that row. Rows that are already saved to the database will not be deleted from it once SaveSubBalancingAreas() is called because there is no delete functionality in the Sub Balancing Areas tab of Electricity Delivery. Instead, this function should be used in order to delete unsaved rows from the SubBalancingAreas object. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sub_ba_id - Sub Balancing Area ID that will be deleted.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** sub_ba_delete

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class subba_delete implements IScript { public void execute(IContainerContext context) throws OException { SubBalancingAreas sub_bas = ElectricityDelivery.loadSubBalancingAreas(); Table testTable = sub_bas.getViewableTable(); testTable.viewTable(); //IDs passed to delete function are found in pwr_sub_ctl_area table sub_bas.deleteSubBalancingArea(100093); testTable = sub_bas.getViewableTable(); testTable.viewTable(); } }

### `saveSubBalancingAreas`

```java
public int saveSubBalancingAreas() throws OException
```

Saves the Sub Balancing Areas table from the SubBalancingAreas object to the database. ASSOCIATED_GUI_PROCESS: This is the equivalent of clicking File->Save in Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** sub_ba_save

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class subba_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { SubBalancingAreas sub_bas = ElectricityDelivery.loadSubBalancingAreas(); int sub_ba_id = sub_bas.addSubBalancingArea(); sub_bas.setActive(sub_ba_id, 0); sub_bas.setBalancingAreaTransProvider(sub_ba_id, 20131); //NEVP(TP) (from pwr_control_area table) sub_bas.setSubBalancingAreaName(sub_ba_id, "Test_Sub_BA_1"); sub_bas.setLongName(sub_ba_id, "My Test Sub BA 1 Long Name"); sub_bas.setRegion(sub_ba_id, 20020); //WECC (from pwr_regions table) sub_bas.setUserInfo1(sub_ba_id, "User Info Oneee"); sub_bas.setUserInfo2(sub_ba_id, "User Info Twooo"); sub_bas.setUserInfo3(sub_ba_id, "User Info Three"); sub_bas.saveSubBalancingAreas(); Table testTable = sub_bas.getViewableTable(); testTable.viewTable(); } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class subba_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { SubBalancingAreas sub_bas = ElectricityDelivery.loadSubBalancingAreas(); Table testTable = sub_bas.getViewableTable(); testTable.viewTable(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class subba_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { SubBalancingAreas sub_bas = ElectricityDelivery.loadSubBalancingAreas(); int sub_ba_id = sub_bas.addSubBalancingArea(); sub_bas.setActive(sub_ba_id, 0); sub_bas.setBalancingAreaTransProvider(sub_ba_id, 20131); //NEVP(TP) (from pwr_control_area table) sub_bas.setSubBalancingAreaName(sub_ba_id, "Test_Sub_BA_1"); sub_bas.setLongName(sub_ba_id, "My Test Sub BA 1 Long Name"); sub_bas.setRegion(sub_ba_id, 20020); //WECC (from pwr_regions table) sub_bas.setUserInfo1(sub_ba_id, "User Info Oneee"); sub_bas.setUserInfo2(sub_ba_id, "User Info Twooo"); sub_bas.setUserInfo3(sub_ba_id, "User Info Three"); sub_bas.saveSubBalancingAreas(); Table testTable = sub_bas.getViewableTable(); testTable.viewTable(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class subba_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, region; String sub_ba_name, long_name, userinfo1, userinfo2, userinfo3; //ID passed to Get functions is a sub balancing area from pwr_sub_ctl_area table SubBalancingAreas sub_bas = ElectricityDelivery.loadSubBalancingAreas(); active = sub_bas.getActive(100093); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = sub_bas.getBalancingAreaTransProvider(100093); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); sub_ba_name = sub_bas.getSubBalancingAreaName(100093); OConsole.oprint("Sub BA Name:"); OConsole.oprint(sub_ba_name); OConsole.oprint("\n"); long_name = sub_bas.getLongName(100093); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); region = sub_bas.getRegion(100093); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); userinfo1 = sub_bas.getUserInfo1(100093); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = sub_bas.getUserInfo2(100093); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = sub_bas.getUserInfo3(100093); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class subba_delete implements IScript { public void execute(IContainerContext context) throws OException { SubBalancingAreas sub_bas = ElectricityDelivery.loadSubBalancingAreas(); Table testTable = sub_bas.getViewableTable(); testTable.viewTable(); //IDs passed to delete function are found in pwr_sub_ctl_area table sub_bas.deleteSubBalancingArea(100093); testTable = sub_bas.getViewableTable(); testTable.viewTable(); } }
```

## Provenance

Embedded pages: `SubBalancingAreas.html`, `SubBalancingAreas_1.html`
