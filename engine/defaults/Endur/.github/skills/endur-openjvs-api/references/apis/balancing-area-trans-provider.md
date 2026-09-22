# BalancingAreaTransProvider

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class BalancingAreaTransProvider extends OIntPtr`

This class provides functionality for viewing and manipulating static data from the Balancing Areas/TR Providers tab in Electricity Delivery.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static BalancingAreaTransProvider wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `getViewableTable`

```java
public Table getViewableTable() throws OException
```

This method retrieves a formatted viewable BA/TR Providers table from the BalancingAreaTransProvider object. MINIMUM_SYSTEM_VERSION: V14

**Returns:** Returns a copy of the BA/TR Providers table.

**Throws**
- OException

**AvsFunction:** SCRIPT_ba_get_viewable_table

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ba_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { BalancingAreaTransProvider test = ElectricityDelivery.loadBalancingAreasTrProviders(); Table testTable = test.getViewableTable(); testTable.viewTable(); } }

### `addBalancingAreaTransProvider`

```java
public int addBalancingAreaTransProvider() throws OException
```

No description documented.

**Throws**
- OException

### `saveBalancingAreaTransProvider`

```java
public int saveBalancingAreaTransProvider() throws OException
```

Saves the BA/TR Providers table from the BalancingAreaTransProvider object to the database. ASSOCIATED_GUI_PROCESS: This is the equivalent of clicking File->Save in Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** ba_save

### `getBalancingAreaName`

```java
public java.lang.String getBalancingAreaName(int ba_id) throws OException
```

This method gets the value of the "BA/TP" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID from which Balancing Area Name will be retrieved.

**Returns:** BA name value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_ba_get_balancing_area_name

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ba_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, trans_flag, b_unit, ext_ba_id, ext_tp_id, l_entity; int loss_method, lr_type, nerc_region, region, rc_status, trans_idx; String ba_name, long_name, userinfo1, userinfo2, userinfo3; //ID passed to Get functions is a balancing area from pwr_control_area table BalancingAreaTransProvider test_ba = ElectricityDelivery.loadBalancingAreasTrProviders(); active = test_ba.getActive(20141); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); trans_flag = test_ba.getAllowTransmission(20141); OConsole.oprint("Allow Transmission:"); OConsole.oprint(trans_flag); OConsole.oprint("\n"); ba_name = test_ba.getBalancingAreaName(20141); OConsole.oprint("BA Name:"); OConsole.oprint(ba_name); OConsole.oprint("\n"); b_unit = test_ba.getBusinessUnit(20141); OConsole.oprint("Biz Unit:"); OConsole.oprint(b_unit); OConsole.oprint("\n"); ext_ba_id = test_ba.getExtBalancingAreaID(20141); OConsole.oprint("Ext BA ID:"); OConsole.oprint(ext_ba_id); OConsole.oprint("\n"); ext_tp_id = test_ba.getExtTpID(20141); OConsole.oprint("Ext TP ID:"); OConsole.oprint(ext_tp_id); OConsole.oprint("\n"); l_entity = test_ba.getLegalEntity(20141); OConsole.oprint("Legal Entity:"); OConsole.oprint(l_entity); OConsole.oprint("\n"); long_name = test_ba.getLongName(20141); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); loss_method = test_ba.getLossMethod(20141); OConsole.oprint("Loss Method:"); OConsole.oprint(loss_method); OConsole.oprint("\n"); lr_type = test_ba.getLossRoundingType(20141); OConsole.oprint("Loss Round Type:"); OConsole.oprint(lr_type); OConsole.oprint("\n"); nerc_region = test_ba.getNercRegion(20141); OConsole.oprint("Nerc Region:"); OConsole.oprint(nerc_region); OConsole.oprint("\n"); region = test_ba.getRegion(20141); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); rc_status = test_ba.getResaleConformingStatus(20141); OConsole.oprint("Resale Conforming Status:"); OConsole.oprint(rc_status); OConsole.oprint("\n"); trans_idx = test_ba.getTransmissionIndex(20141); OConsole.oprint("Transmission Idx:"); OConsole.oprint(trans_idx); OConsole.oprint("\n"); userinfo1 = test_ba.getUserInfo1(20141); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = test_ba.getUserInfo2(20141); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = test_ba.getUserInfo3(20141); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); } }

### `setBalancingAreaName`

```java
public int setBalancingAreaName(int ba_id, java.lang.String ba_name) throws OException
```

This method sets the value of the "BA/TP" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID to set.
- ba_name - Name that willl be set for the given BA ID.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** ba_set_balancing_area_name

### `getExtBalancingAreaID`

```java
public int getExtBalancingAreaID(int ba_id) throws OException
```

This method gets the value of the "Ext. BA ID" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID from which External Balancing Area ID will be retrieved.

**Returns:** Ext. BA ID value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_ba_get_ext_balancing_area_id

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ba_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, trans_flag, b_unit, ext_ba_id, ext_tp_id, l_entity; int loss_method, lr_type, nerc_region, region, rc_status, trans_idx; String ba_name, long_name, userinfo1, userinfo2, userinfo3; //ID passed to Get functions is a balancing area from pwr_control_area table BalancingAreaTransProvider test_ba = ElectricityDelivery.loadBalancingAreasTrProviders(); active = test_ba.getActive(20141); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); trans_flag = test_ba.getAllowTransmission(20141); OConsole.oprint("Allow Transmission:"); OConsole.oprint(trans_flag); OConsole.oprint("\n"); ba_name = test_ba.getBalancingAreaName(20141); OConsole.oprint("BA Name:"); OConsole.oprint(ba_name); OConsole.oprint("\n"); b_unit = test_ba.getBusinessUnit(20141); OConsole.oprint("Biz Unit:"); OConsole.oprint(b_unit); OConsole.oprint("\n"); ext_ba_id = test_ba.getExtBalancingAreaID(20141); OConsole.oprint("Ext BA ID:"); OConsole.oprint(ext_ba_id); OConsole.oprint("\n"); ext_tp_id = test_ba.getExtTpID(20141); OConsole.oprint("Ext TP ID:"); OConsole.oprint(ext_tp_id); OConsole.oprint("\n"); l_entity = test_ba.getLegalEntity(20141); OConsole.oprint("Legal Entity:"); OConsole.oprint(l_entity); OConsole.oprint("\n"); long_name = test_ba.getLongName(20141); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); loss_method = test_ba.getLossMethod(20141); OConsole.oprint("Loss Method:"); OConsole.oprint(loss_method); OConsole.oprint("\n"); lr_type = test_ba.getLossRoundingType(20141); OConsole.oprint("Loss Round Type:"); OConsole.oprint(lr_type); OConsole.oprint("\n"); nerc_region = test_ba.getNercRegion(20141); OConsole.oprint("Nerc Region:"); OConsole.oprint(nerc_region); OConsole.oprint("\n"); region = test_ba.getRegion(20141); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); rc_status = test_ba.getResaleConformingStatus(20141); OConsole.oprint("Resale Conforming Status:"); OConsole.oprint(rc_status); OConsole.oprint("\n"); trans_idx = test_ba.getTransmissionIndex(20141); OConsole.oprint("Transmission Idx:"); OConsole.oprint(trans_idx); OConsole.oprint("\n"); userinfo1 = test_ba.getUserInfo1(20141); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = test_ba.getUserInfo2(20141); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = test_ba.getUserInfo3(20141); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); } }

### `setExtBalancingAreaID`

```java
public int setExtBalancingAreaID(int ba_id, int ext_ba_id) throws OException
```

This method sets the value of the "Ext. BA ID" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID to set
- ext_ba_id - ID associated with an external Control Area, if applicable.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** ba_set_ext_balancing_area_id

### `getExtTpID`

```java
public int getExtTpID(int ba_id) throws OException
```

This method gets the value of the "Ext. TP ID" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID from which External TP ID will be retrieved.

**Returns:** Ext. TP ID value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_ba_get_ext_tp_id

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ba_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, trans_flag, b_unit, ext_ba_id, ext_tp_id, l_entity; int loss_method, lr_type, nerc_region, region, rc_status, trans_idx; String ba_name, long_name, userinfo1, userinfo2, userinfo3; //ID passed to Get functions is a balancing area from pwr_control_area table BalancingAreaTransProvider test_ba = ElectricityDelivery.loadBalancingAreasTrProviders(); active = test_ba.getActive(20141); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); trans_flag = test_ba.getAllowTransmission(20141); OConsole.oprint("Allow Transmission:"); OConsole.oprint(trans_flag); OConsole.oprint("\n"); ba_name = test_ba.getBalancingAreaName(20141); OConsole.oprint("BA Name:"); OConsole.oprint(ba_name); OConsole.oprint("\n"); b_unit = test_ba.getBusinessUnit(20141); OConsole.oprint("Biz Unit:"); OConsole.oprint(b_unit); OConsole.oprint("\n"); ext_ba_id = test_ba.getExtBalancingAreaID(20141); OConsole.oprint("Ext BA ID:"); OConsole.oprint(ext_ba_id); OConsole.oprint("\n"); ext_tp_id = test_ba.getExtTpID(20141); OConsole.oprint("Ext TP ID:"); OConsole.oprint(ext_tp_id); OConsole.oprint("\n"); l_entity = test_ba.getLegalEntity(20141); OConsole.oprint("Legal Entity:"); OConsole.oprint(l_entity); OConsole.oprint("\n"); long_name = test_ba.getLongName(20141); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); loss_method = test_ba.getLossMethod(20141); OConsole.oprint("Loss Method:"); OConsole.oprint(loss_method); OConsole.oprint("\n"); lr_type = test_ba.getLossRoundingType(20141); OConsole.oprint("Loss Round Type:"); OConsole.oprint(lr_type); OConsole.oprint("\n"); nerc_region = test_ba.getNercRegion(20141); OConsole.oprint("Nerc Region:"); OConsole.oprint(nerc_region); OConsole.oprint("\n"); region = test_ba.getRegion(20141); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); rc_status = test_ba.getResaleConformingStatus(20141); OConsole.oprint("Resale Conforming Status:"); OConsole.oprint(rc_status); OConsole.oprint("\n"); trans_idx = test_ba.getTransmissionIndex(20141); OConsole.oprint("Transmission Idx:"); OConsole.oprint(trans_idx); OConsole.oprint("\n"); userinfo1 = test_ba.getUserInfo1(20141); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = test_ba.getUserInfo2(20141); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = test_ba.getUserInfo3(20141); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); } }

### `setExtTpID`

```java
public int setExtTpID(int ba_id, int ext_tp_id) throws OException
```

This method sets the value of the "Ext. TP ID" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID to set.
- ext_tp_id - ID associated with an external Control Area or Transmission Provider, if applicable.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** ba_set_ext_tp_id

### `getRegion`

```java
public int getRegion(int ba_id) throws OException
```

This method gets the value of the "Region" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID from which Region will be retrieved.

**Returns:** Region value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_ba_get_region

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ba_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, trans_flag, b_unit, ext_ba_id, ext_tp_id, l_entity; int loss_method, lr_type, nerc_region, region, rc_status, trans_idx; String ba_name, long_name, userinfo1, userinfo2, userinfo3; //ID passed to Get functions is a balancing area from pwr_control_area table BalancingAreaTransProvider test_ba = ElectricityDelivery.loadBalancingAreasTrProviders(); active = test_ba.getActive(20141); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); trans_flag = test_ba.getAllowTransmission(20141); OConsole.oprint("Allow Transmission:"); OConsole.oprint(trans_flag); OConsole.oprint("\n"); ba_name = test_ba.getBalancingAreaName(20141); OConsole.oprint("BA Name:"); OConsole.oprint(ba_name); OConsole.oprint("\n"); b_unit = test_ba.getBusinessUnit(20141); OConsole.oprint("Biz Unit:"); OConsole.oprint(b_unit); OConsole.oprint("\n"); ext_ba_id = test_ba.getExtBalancingAreaID(20141); OConsole.oprint("Ext BA ID:"); OConsole.oprint(ext_ba_id); OConsole.oprint("\n"); ext_tp_id = test_ba.getExtTpID(20141); OConsole.oprint("Ext TP ID:"); OConsole.oprint(ext_tp_id); OConsole.oprint("\n"); l_entity = test_ba.getLegalEntity(20141); OConsole.oprint("Legal Entity:"); OConsole.oprint(l_entity); OConsole.oprint("\n"); long_name = test_ba.getLongName(20141); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); loss_method = test_ba.getLossMethod(20141); OConsole.oprint("Loss Method:"); OConsole.oprint(loss_method); OConsole.oprint("\n"); lr_type = test_ba.getLossRoundingType(20141); OConsole.oprint("Loss Round Type:"); OConsole.oprint(lr_type); OConsole.oprint("\n"); nerc_region = test_ba.getNercRegion(20141); OConsole.oprint("Nerc Region:"); OConsole.oprint(nerc_region); OConsole.oprint("\n"); region = test_ba.getRegion(20141); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); rc_status = test_ba.getResaleConformingStatus(20141); OConsole.oprint("Resale Conforming Status:"); OConsole.oprint(rc_status); OConsole.oprint("\n"); trans_idx = test_ba.getTransmissionIndex(20141); OConsole.oprint("Transmission Idx:"); OConsole.oprint(trans_idx); OConsole.oprint("\n"); userinfo1 = test_ba.getUserInfo1(20141); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = test_ba.getUserInfo2(20141); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = test_ba.getUserInfo3(20141); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); } }

### `setRegion`

```java
public int setRegion(int ba_id, int region) throws OException
```

This method sets the value of the "Region" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID to set.
- region - Region that will be associated with the given balancing area.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** ba_set_region

### `getActive`

```java
public int getActive(int ba_id) throws OException
```

This method gets the value of the "Active" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID from which Active value will be retrieved.

**Returns:** Active Flag value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_ba_get_active_flag

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ba_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, trans_flag, b_unit, ext_ba_id, ext_tp_id, l_entity; int loss_method, lr_type, nerc_region, region, rc_status, trans_idx; String ba_name, long_name, userinfo1, userinfo2, userinfo3; //ID passed to Get functions is a balancing area from pwr_control_area table BalancingAreaTransProvider test_ba = ElectricityDelivery.loadBalancingAreasTrProviders(); active = test_ba.getActive(20141); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); trans_flag = test_ba.getAllowTransmission(20141); OConsole.oprint("Allow Transmission:"); OConsole.oprint(trans_flag); OConsole.oprint("\n"); ba_name = test_ba.getBalancingAreaName(20141); OConsole.oprint("BA Name:"); OConsole.oprint(ba_name); OConsole.oprint("\n"); b_unit = test_ba.getBusinessUnit(20141); OConsole.oprint("Biz Unit:"); OConsole.oprint(b_unit); OConsole.oprint("\n"); ext_ba_id = test_ba.getExtBalancingAreaID(20141); OConsole.oprint("Ext BA ID:"); OConsole.oprint(ext_ba_id); OConsole.oprint("\n"); ext_tp_id = test_ba.getExtTpID(20141); OConsole.oprint("Ext TP ID:"); OConsole.oprint(ext_tp_id); OConsole.oprint("\n"); l_entity = test_ba.getLegalEntity(20141); OConsole.oprint("Legal Entity:"); OConsole.oprint(l_entity); OConsole.oprint("\n"); long_name = test_ba.getLongName(20141); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); loss_method = test_ba.getLossMethod(20141); OConsole.oprint("Loss Method:"); OConsole.oprint(loss_method); OConsole.oprint("\n"); lr_type = test_ba.getLossRoundingType(20141); OConsole.oprint("Loss Round Type:"); OConsole.oprint(lr_type); OConsole.oprint("\n"); nerc_region = test_ba.getNercRegion(20141); OConsole.oprint("Nerc Region:"); OConsole.oprint(nerc_region); OConsole.oprint("\n"); region = test_ba.getRegion(20141); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); rc_status = test_ba.getResaleConformingStatus(20141); OConsole.oprint("Resale Conforming Status:"); OConsole.oprint(rc_status); OConsole.oprint("\n"); trans_idx = test_ba.getTransmissionIndex(20141); OConsole.oprint("Transmission Idx:"); OConsole.oprint(trans_idx); OConsole.oprint("\n"); userinfo1 = test_ba.getUserInfo1(20141); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = test_ba.getUserInfo2(20141); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = test_ba.getUserInfo3(20141); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); } }

### `setActive`

```java
public int setActive(int ba_id, int active) throws OException
```

This method sets the value of the "Active" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID to set.
- active - Value indicating whether the indicated Balancing Area is active (0 will result in a checkmark in Electricity Delivery. 1 will uncheck).

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** ba_set_active_flag

### `getAllowTransmission`

```java
public int getAllowTransmission(int ba_id) throws OException
```

This method gets the value of the "Allow Transmission" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID from which Allow Transmission value will be retrieved.

**Returns:** Allow Transmission value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_ba_get_allow_transmission_flag

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ba_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, trans_flag, b_unit, ext_ba_id, ext_tp_id, l_entity; int loss_method, lr_type, nerc_region, region, rc_status, trans_idx; String ba_name, long_name, userinfo1, userinfo2, userinfo3; //ID passed to Get functions is a balancing area from pwr_control_area table BalancingAreaTransProvider test_ba = ElectricityDelivery.loadBalancingAreasTrProviders(); active = test_ba.getActive(20141); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); trans_flag = test_ba.getAllowTransmission(20141); OConsole.oprint("Allow Transmission:"); OConsole.oprint(trans_flag); OConsole.oprint("\n"); ba_name = test_ba.getBalancingAreaName(20141); OConsole.oprint("BA Name:"); OConsole.oprint(ba_name); OConsole.oprint("\n"); b_unit = test_ba.getBusinessUnit(20141); OConsole.oprint("Biz Unit:"); OConsole.oprint(b_unit); OConsole.oprint("\n"); ext_ba_id = test_ba.getExtBalancingAreaID(20141); OConsole.oprint("Ext BA ID:"); OConsole.oprint(ext_ba_id); OConsole.oprint("\n"); ext_tp_id = test_ba.getExtTpID(20141); OConsole.oprint("Ext TP ID:"); OConsole.oprint(ext_tp_id); OConsole.oprint("\n"); l_entity = test_ba.getLegalEntity(20141); OConsole.oprint("Legal Entity:"); OConsole.oprint(l_entity); OConsole.oprint("\n"); long_name = test_ba.getLongName(20141); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); loss_method = test_ba.getLossMethod(20141); OConsole.oprint("Loss Method:"); OConsole.oprint(loss_method); OConsole.oprint("\n"); lr_type = test_ba.getLossRoundingType(20141); OConsole.oprint("Loss Round Type:"); OConsole.oprint(lr_type); OConsole.oprint("\n"); nerc_region = test_ba.getNercRegion(20141); OConsole.oprint("Nerc Region:"); OConsole.oprint(nerc_region); OConsole.oprint("\n"); region = test_ba.getRegion(20141); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); rc_status = test_ba.getResaleConformingStatus(20141); OConsole.oprint("Resale Conforming Status:"); OConsole.oprint(rc_status); OConsole.oprint("\n"); trans_idx = test_ba.getTransmissionIndex(20141); OConsole.oprint("Transmission Idx:"); OConsole.oprint(trans_idx); OConsole.oprint("\n"); userinfo1 = test_ba.getUserInfo1(20141); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = test_ba.getUserInfo2(20141); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = test_ba.getUserInfo3(20141); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); } }

### `setAllowTransmission`

```java
public int setAllowTransmission(int ba_id, int allow_transmission) throws OException
```

This method sets the value of the "Allow Transmission" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID to set.
- allow_transmission - Value indicating whether transmission is allowed for the given BA (1 will result in a checkmark in Electricity Delivery. 0 will uncheck).

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** ba_set_allow_transmission_flag

### `getTransmissionIndex`

```java
public int getTransmissionIndex(int ba_id) throws OException
```

This method gets the value of the "Transmission Index" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID from whichTransmission Index will be retrieved.

**Returns:** Transmission Index value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_ba_get_transmission_index

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ba_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, trans_flag, b_unit, ext_ba_id, ext_tp_id, l_entity; int loss_method, lr_type, nerc_region, region, rc_status, trans_idx; String ba_name, long_name, userinfo1, userinfo2, userinfo3; //ID passed to Get functions is a balancing area from pwr_control_area table BalancingAreaTransProvider test_ba = ElectricityDelivery.loadBalancingAreasTrProviders(); active = test_ba.getActive(20141); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); trans_flag = test_ba.getAllowTransmission(20141); OConsole.oprint("Allow Transmission:"); OConsole.oprint(trans_flag); OConsole.oprint("\n"); ba_name = test_ba.getBalancingAreaName(20141); OConsole.oprint("BA Name:"); OConsole.oprint(ba_name); OConsole.oprint("\n"); b_unit = test_ba.getBusinessUnit(20141); OConsole.oprint("Biz Unit:"); OConsole.oprint(b_unit); OConsole.oprint("\n"); ext_ba_id = test_ba.getExtBalancingAreaID(20141); OConsole.oprint("Ext BA ID:"); OConsole.oprint(ext_ba_id); OConsole.oprint("\n"); ext_tp_id = test_ba.getExtTpID(20141); OConsole.oprint("Ext TP ID:"); OConsole.oprint(ext_tp_id); OConsole.oprint("\n"); l_entity = test_ba.getLegalEntity(20141); OConsole.oprint("Legal Entity:"); OConsole.oprint(l_entity); OConsole.oprint("\n"); long_name = test_ba.getLongName(20141); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); loss_method = test_ba.getLossMethod(20141); OConsole.oprint("Loss Method:"); OConsole.oprint(loss_method); OConsole.oprint("\n"); lr_type = test_ba.getLossRoundingType(20141); OConsole.oprint("Loss Round Type:"); OConsole.oprint(lr_type); OConsole.oprint("\n"); nerc_region = test_ba.getNercRegion(20141); OConsole.oprint("Nerc Region:"); OConsole.oprint(nerc_region); OConsole.oprint("\n"); region = test_ba.getRegion(20141); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); rc_status = test_ba.getResaleConformingStatus(20141); OConsole.oprint("Resale Conforming Status:"); OConsole.oprint(rc_status); OConsole.oprint("\n"); trans_idx = test_ba.getTransmissionIndex(20141); OConsole.oprint("Transmission Idx:"); OConsole.oprint(trans_idx); OConsole.oprint("\n"); userinfo1 = test_ba.getUserInfo1(20141); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = test_ba.getUserInfo2(20141); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = test_ba.getUserInfo3(20141); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); } }

### `setTransmissionIndex`

```java
public int setTransmissionIndex(int ba_id, int transmission_index) throws OException
```

This method sets the value of the "Transmission Index" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID to set.
- transmission_index - Transmission Index that will be associated with the given balancing area.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** ba_set_transmission_index

### `getUserInfo1`

```java
public java.lang.String getUserInfo1(int ba_id) throws OException
```

This method gets the value of the "User Info 1" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID from which User Info 1 string will be retrieved.

**Returns:** User Info 1 value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_ba_get_user_info_1

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ba_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, trans_flag, b_unit, ext_ba_id, ext_tp_id, l_entity; int loss_method, lr_type, nerc_region, region, rc_status, trans_idx; String ba_name, long_name, userinfo1, userinfo2, userinfo3; //ID passed to Get functions is a balancing area from pwr_control_area table BalancingAreaTransProvider test_ba = ElectricityDelivery.loadBalancingAreasTrProviders(); active = test_ba.getActive(20141); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); trans_flag = test_ba.getAllowTransmission(20141); OConsole.oprint("Allow Transmission:"); OConsole.oprint(trans_flag); OConsole.oprint("\n"); ba_name = test_ba.getBalancingAreaName(20141); OConsole.oprint("BA Name:"); OConsole.oprint(ba_name); OConsole.oprint("\n"); b_unit = test_ba.getBusinessUnit(20141); OConsole.oprint("Biz Unit:"); OConsole.oprint(b_unit); OConsole.oprint("\n"); ext_ba_id = test_ba.getExtBalancingAreaID(20141); OConsole.oprint("Ext BA ID:"); OConsole.oprint(ext_ba_id); OConsole.oprint("\n"); ext_tp_id = test_ba.getExtTpID(20141); OConsole.oprint("Ext TP ID:"); OConsole.oprint(ext_tp_id); OConsole.oprint("\n"); l_entity = test_ba.getLegalEntity(20141); OConsole.oprint("Legal Entity:"); OConsole.oprint(l_entity); OConsole.oprint("\n"); long_name = test_ba.getLongName(20141); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); loss_method = test_ba.getLossMethod(20141); OConsole.oprint("Loss Method:"); OConsole.oprint(loss_method); OConsole.oprint("\n"); lr_type = test_ba.getLossRoundingType(20141); OConsole.oprint("Loss Round Type:"); OConsole.oprint(lr_type); OConsole.oprint("\n"); nerc_region = test_ba.getNercRegion(20141); OConsole.oprint("Nerc Region:"); OConsole.oprint(nerc_region); OConsole.oprint("\n"); region = test_ba.getRegion(20141); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); rc_status = test_ba.getResaleConformingStatus(20141); OConsole.oprint("Resale Conforming Status:"); OConsole.oprint(rc_status); OConsole.oprint("\n"); trans_idx = test_ba.getTransmissionIndex(20141); OConsole.oprint("Transmission Idx:"); OConsole.oprint(trans_idx); OConsole.oprint("\n"); userinfo1 = test_ba.getUserInfo1(20141); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = test_ba.getUserInfo2(20141); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = test_ba.getUserInfo3(20141); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); } }

### `setUserInfo1`

```java
public int setUserInfo1(int ba_id, java.lang.String user_info1) throws OException
```

This method sets the value of the "User Info 1" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID to set.
- user_info1 - Additional custom information that will be associated with the given balancing area.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** ba_set_user_info_1

### `getUserInfo2`

```java
public java.lang.String getUserInfo2(int ba_id) throws OException
```

This method gets the value of the "User Info 2" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID from which User Info 2 string will be retrieved.

**Returns:** User Info 2 value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_ba_get_user_info_2

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ba_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, trans_flag, b_unit, ext_ba_id, ext_tp_id, l_entity; int loss_method, lr_type, nerc_region, region, rc_status, trans_idx; String ba_name, long_name, userinfo1, userinfo2, userinfo3; //ID passed to Get functions is a balancing area from pwr_control_area table BalancingAreaTransProvider test_ba = ElectricityDelivery.loadBalancingAreasTrProviders(); active = test_ba.getActive(20141); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); trans_flag = test_ba.getAllowTransmission(20141); OConsole.oprint("Allow Transmission:"); OConsole.oprint(trans_flag); OConsole.oprint("\n"); ba_name = test_ba.getBalancingAreaName(20141); OConsole.oprint("BA Name:"); OConsole.oprint(ba_name); OConsole.oprint("\n"); b_unit = test_ba.getBusinessUnit(20141); OConsole.oprint("Biz Unit:"); OConsole.oprint(b_unit); OConsole.oprint("\n"); ext_ba_id = test_ba.getExtBalancingAreaID(20141); OConsole.oprint("Ext BA ID:"); OConsole.oprint(ext_ba_id); OConsole.oprint("\n"); ext_tp_id = test_ba.getExtTpID(20141); OConsole.oprint("Ext TP ID:"); OConsole.oprint(ext_tp_id); OConsole.oprint("\n"); l_entity = test_ba.getLegalEntity(20141); OConsole.oprint("Legal Entity:"); OConsole.oprint(l_entity); OConsole.oprint("\n"); long_name = test_ba.getLongName(20141); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); loss_method = test_ba.getLossMethod(20141); OConsole.oprint("Loss Method:"); OConsole.oprint(loss_method); OConsole.oprint("\n"); lr_type = test_ba.getLossRoundingType(20141); OConsole.oprint("Loss Round Type:"); OConsole.oprint(lr_type); OConsole.oprint("\n"); nerc_region = test_ba.getNercRegion(20141); OConsole.oprint("Nerc Region:"); OConsole.oprint(nerc_region); OConsole.oprint("\n"); region = test_ba.getRegion(20141); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); rc_status = test_ba.getResaleConformingStatus(20141); OConsole.oprint("Resale Conforming Status:"); OConsole.oprint(rc_status); OConsole.oprint("\n"); trans_idx = test_ba.getTransmissionIndex(20141); OConsole.oprint("Transmission Idx:"); OConsole.oprint(trans_idx); OConsole.oprint("\n"); userinfo1 = test_ba.getUserInfo1(20141); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = test_ba.getUserInfo2(20141); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = test_ba.getUserInfo3(20141); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); } }

### `setUserInfo2`

```java
public int setUserInfo2(int ba_id, java.lang.String user_info2) throws OException
```

This method sets the value of the "User Info 2" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID to set.
- user_info2 - Additional custom information that will be associated with the given balancing area.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** ba_set_user_info_2

### `getUserInfo3`

```java
public java.lang.String getUserInfo3(int ba_id) throws OException
```

This method gets the value of the "User Info 3" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID from which User Info 3 string will be retrieved.

**Returns:** User Info 3 value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_ba_get_user_info_3

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ba_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, trans_flag, b_unit, ext_ba_id, ext_tp_id, l_entity; int loss_method, lr_type, nerc_region, region, rc_status, trans_idx; String ba_name, long_name, userinfo1, userinfo2, userinfo3; //ID passed to Get functions is a balancing area from pwr_control_area table BalancingAreaTransProvider test_ba = ElectricityDelivery.loadBalancingAreasTrProviders(); active = test_ba.getActive(20141); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); trans_flag = test_ba.getAllowTransmission(20141); OConsole.oprint("Allow Transmission:"); OConsole.oprint(trans_flag); OConsole.oprint("\n"); ba_name = test_ba.getBalancingAreaName(20141); OConsole.oprint("BA Name:"); OConsole.oprint(ba_name); OConsole.oprint("\n"); b_unit = test_ba.getBusinessUnit(20141); OConsole.oprint("Biz Unit:"); OConsole.oprint(b_unit); OConsole.oprint("\n"); ext_ba_id = test_ba.getExtBalancingAreaID(20141); OConsole.oprint("Ext BA ID:"); OConsole.oprint(ext_ba_id); OConsole.oprint("\n"); ext_tp_id = test_ba.getExtTpID(20141); OConsole.oprint("Ext TP ID:"); OConsole.oprint(ext_tp_id); OConsole.oprint("\n"); l_entity = test_ba.getLegalEntity(20141); OConsole.oprint("Legal Entity:"); OConsole.oprint(l_entity); OConsole.oprint("\n"); long_name = test_ba.getLongName(20141); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); loss_method = test_ba.getLossMethod(20141); OConsole.oprint("Loss Method:"); OConsole.oprint(loss_method); OConsole.oprint("\n"); lr_type = test_ba.getLossRoundingType(20141); OConsole.oprint("Loss Round Type:"); OConsole.oprint(lr_type); OConsole.oprint("\n"); nerc_region = test_ba.getNercRegion(20141); OConsole.oprint("Nerc Region:"); OConsole.oprint(nerc_region); OConsole.oprint("\n"); region = test_ba.getRegion(20141); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); rc_status = test_ba.getResaleConformingStatus(20141); OConsole.oprint("Resale Conforming Status:"); OConsole.oprint(rc_status); OConsole.oprint("\n"); trans_idx = test_ba.getTransmissionIndex(20141); OConsole.oprint("Transmission Idx:"); OConsole.oprint(trans_idx); OConsole.oprint("\n"); userinfo1 = test_ba.getUserInfo1(20141); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = test_ba.getUserInfo2(20141); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = test_ba.getUserInfo3(20141); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); } }

### `setUserInfo3`

```java
public int setUserInfo3(int ba_id, java.lang.String user_info3) throws OException
```

This method sets the value of the "User Info 3" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID to set.
- user_info3 - Additional custom information that will be associated with the given balancing area.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** ba_set_user_info_3

### `getLongName`

```java
public java.lang.String getLongName(int ba_id) throws OException
```

This method gets the value of the "Long Name" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID from which Long Name will be retrieved.

**Returns:** Long Name value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_ba_get_long_name

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ba_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, trans_flag, b_unit, ext_ba_id, ext_tp_id, l_entity; int loss_method, lr_type, nerc_region, region, rc_status, trans_idx; String ba_name, long_name, userinfo1, userinfo2, userinfo3; //ID passed to Get functions is a balancing area from pwr_control_area table BalancingAreaTransProvider test_ba = ElectricityDelivery.loadBalancingAreasTrProviders(); active = test_ba.getActive(20141); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); trans_flag = test_ba.getAllowTransmission(20141); OConsole.oprint("Allow Transmission:"); OConsole.oprint(trans_flag); OConsole.oprint("\n"); ba_name = test_ba.getBalancingAreaName(20141); OConsole.oprint("BA Name:"); OConsole.oprint(ba_name); OConsole.oprint("\n"); b_unit = test_ba.getBusinessUnit(20141); OConsole.oprint("Biz Unit:"); OConsole.oprint(b_unit); OConsole.oprint("\n"); ext_ba_id = test_ba.getExtBalancingAreaID(20141); OConsole.oprint("Ext BA ID:"); OConsole.oprint(ext_ba_id); OConsole.oprint("\n"); ext_tp_id = test_ba.getExtTpID(20141); OConsole.oprint("Ext TP ID:"); OConsole.oprint(ext_tp_id); OConsole.oprint("\n"); l_entity = test_ba.getLegalEntity(20141); OConsole.oprint("Legal Entity:"); OConsole.oprint(l_entity); OConsole.oprint("\n"); long_name = test_ba.getLongName(20141); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); loss_method = test_ba.getLossMethod(20141); OConsole.oprint("Loss Method:"); OConsole.oprint(loss_method); OConsole.oprint("\n"); lr_type = test_ba.getLossRoundingType(20141); OConsole.oprint("Loss Round Type:"); OConsole.oprint(lr_type); OConsole.oprint("\n"); nerc_region = test_ba.getNercRegion(20141); OConsole.oprint("Nerc Region:"); OConsole.oprint(nerc_region); OConsole.oprint("\n"); region = test_ba.getRegion(20141); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); rc_status = test_ba.getResaleConformingStatus(20141); OConsole.oprint("Resale Conforming Status:"); OConsole.oprint(rc_status); OConsole.oprint("\n"); trans_idx = test_ba.getTransmissionIndex(20141); OConsole.oprint("Transmission Idx:"); OConsole.oprint(trans_idx); OConsole.oprint("\n"); userinfo1 = test_ba.getUserInfo1(20141); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = test_ba.getUserInfo2(20141); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = test_ba.getUserInfo3(20141); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); } }

### `setLongName`

```java
public int setLongName(int ba_id, java.lang.String long_name) throws OException
```

This method sets the value of the "Long Name" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID to set
- long_name - Long Name that will be set for the given BA ID

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** ba_set_long_name

### `getNercRegion`

```java
public int getNercRegion(int ba_id) throws OException
```

This method gets the value of the "NERC Region" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID from which NERC Region will be retrieved.

**Returns:** NERC Region value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_ba_get_nerc_region

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ba_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, trans_flag, b_unit, ext_ba_id, ext_tp_id, l_entity; int loss_method, lr_type, nerc_region, region, rc_status, trans_idx; String ba_name, long_name, userinfo1, userinfo2, userinfo3; //ID passed to Get functions is a balancing area from pwr_control_area table BalancingAreaTransProvider test_ba = ElectricityDelivery.loadBalancingAreasTrProviders(); active = test_ba.getActive(20141); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); trans_flag = test_ba.getAllowTransmission(20141); OConsole.oprint("Allow Transmission:"); OConsole.oprint(trans_flag); OConsole.oprint("\n"); ba_name = test_ba.getBalancingAreaName(20141); OConsole.oprint("BA Name:"); OConsole.oprint(ba_name); OConsole.oprint("\n"); b_unit = test_ba.getBusinessUnit(20141); OConsole.oprint("Biz Unit:"); OConsole.oprint(b_unit); OConsole.oprint("\n"); ext_ba_id = test_ba.getExtBalancingAreaID(20141); OConsole.oprint("Ext BA ID:"); OConsole.oprint(ext_ba_id); OConsole.oprint("\n"); ext_tp_id = test_ba.getExtTpID(20141); OConsole.oprint("Ext TP ID:"); OConsole.oprint(ext_tp_id); OConsole.oprint("\n"); l_entity = test_ba.getLegalEntity(20141); OConsole.oprint("Legal Entity:"); OConsole.oprint(l_entity); OConsole.oprint("\n"); long_name = test_ba.getLongName(20141); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); loss_method = test_ba.getLossMethod(20141); OConsole.oprint("Loss Method:"); OConsole.oprint(loss_method); OConsole.oprint("\n"); lr_type = test_ba.getLossRoundingType(20141); OConsole.oprint("Loss Round Type:"); OConsole.oprint(lr_type); OConsole.oprint("\n"); nerc_region = test_ba.getNercRegion(20141); OConsole.oprint("Nerc Region:"); OConsole.oprint(nerc_region); OConsole.oprint("\n"); region = test_ba.getRegion(20141); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); rc_status = test_ba.getResaleConformingStatus(20141); OConsole.oprint("Resale Conforming Status:"); OConsole.oprint(rc_status); OConsole.oprint("\n"); trans_idx = test_ba.getTransmissionIndex(20141); OConsole.oprint("Transmission Idx:"); OConsole.oprint(trans_idx); OConsole.oprint("\n"); userinfo1 = test_ba.getUserInfo1(20141); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = test_ba.getUserInfo2(20141); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = test_ba.getUserInfo3(20141); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); } }

### `setNercRegion`

```java
public int setNercRegion(int ba_id, int nerc_region) throws OException
```

This method sets the value of the "NERC Region" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID to set.
- nerc_region - NERC Region that will be associated with the given balancing area.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** ba_set_nerc_region

### `getBusinessUnit`

```java
public int getBusinessUnit(int ba_id) throws OException
```

This method gets the value of the "Bus Unit" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID from which Business Unit will be retrieved.

**Returns:** Business unit value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_ba_get_business_unit

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ba_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, trans_flag, b_unit, ext_ba_id, ext_tp_id, l_entity; int loss_method, lr_type, nerc_region, region, rc_status, trans_idx; String ba_name, long_name, userinfo1, userinfo2, userinfo3; //ID passed to Get functions is a balancing area from pwr_control_area table BalancingAreaTransProvider test_ba = ElectricityDelivery.loadBalancingAreasTrProviders(); active = test_ba.getActive(20141); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); trans_flag = test_ba.getAllowTransmission(20141); OConsole.oprint("Allow Transmission:"); OConsole.oprint(trans_flag); OConsole.oprint("\n"); ba_name = test_ba.getBalancingAreaName(20141); OConsole.oprint("BA Name:"); OConsole.oprint(ba_name); OConsole.oprint("\n"); b_unit = test_ba.getBusinessUnit(20141); OConsole.oprint("Biz Unit:"); OConsole.oprint(b_unit); OConsole.oprint("\n"); ext_ba_id = test_ba.getExtBalancingAreaID(20141); OConsole.oprint("Ext BA ID:"); OConsole.oprint(ext_ba_id); OConsole.oprint("\n"); ext_tp_id = test_ba.getExtTpID(20141); OConsole.oprint("Ext TP ID:"); OConsole.oprint(ext_tp_id); OConsole.oprint("\n"); l_entity = test_ba.getLegalEntity(20141); OConsole.oprint("Legal Entity:"); OConsole.oprint(l_entity); OConsole.oprint("\n"); long_name = test_ba.getLongName(20141); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); loss_method = test_ba.getLossMethod(20141); OConsole.oprint("Loss Method:"); OConsole.oprint(loss_method); OConsole.oprint("\n"); lr_type = test_ba.getLossRoundingType(20141); OConsole.oprint("Loss Round Type:"); OConsole.oprint(lr_type); OConsole.oprint("\n"); nerc_region = test_ba.getNercRegion(20141); OConsole.oprint("Nerc Region:"); OConsole.oprint(nerc_region); OConsole.oprint("\n"); region = test_ba.getRegion(20141); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); rc_status = test_ba.getResaleConformingStatus(20141); OConsole.oprint("Resale Conforming Status:"); OConsole.oprint(rc_status); OConsole.oprint("\n"); trans_idx = test_ba.getTransmissionIndex(20141); OConsole.oprint("Transmission Idx:"); OConsole.oprint(trans_idx); OConsole.oprint("\n"); userinfo1 = test_ba.getUserInfo1(20141); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = test_ba.getUserInfo2(20141); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = test_ba.getUserInfo3(20141); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); } }

### `setBusinessUnit`

```java
public int setBusinessUnit(int ba_id, int business_unit) throws OException
```

This method sets the value of the "Bus Unit" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID to set.
- business_unit - Business unit that will be associated with the given balancing area.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** ba_set_business_unit

### `getLegalEntity`

```java
public int getLegalEntity(int ba_id) throws OException
```

This method gets the value of the "Legal Entity" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID from which Legal Entity will be retrieved.

**Returns:** Legal Entity value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_ba_get_legal_entity

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ba_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, trans_flag, b_unit, ext_ba_id, ext_tp_id, l_entity; int loss_method, lr_type, nerc_region, region, rc_status, trans_idx; String ba_name, long_name, userinfo1, userinfo2, userinfo3; //ID passed to Get functions is a balancing area from pwr_control_area table BalancingAreaTransProvider test_ba = ElectricityDelivery.loadBalancingAreasTrProviders(); active = test_ba.getActive(20141); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); trans_flag = test_ba.getAllowTransmission(20141); OConsole.oprint("Allow Transmission:"); OConsole.oprint(trans_flag); OConsole.oprint("\n"); ba_name = test_ba.getBalancingAreaName(20141); OConsole.oprint("BA Name:"); OConsole.oprint(ba_name); OConsole.oprint("\n"); b_unit = test_ba.getBusinessUnit(20141); OConsole.oprint("Biz Unit:"); OConsole.oprint(b_unit); OConsole.oprint("\n"); ext_ba_id = test_ba.getExtBalancingAreaID(20141); OConsole.oprint("Ext BA ID:"); OConsole.oprint(ext_ba_id); OConsole.oprint("\n"); ext_tp_id = test_ba.getExtTpID(20141); OConsole.oprint("Ext TP ID:"); OConsole.oprint(ext_tp_id); OConsole.oprint("\n"); l_entity = test_ba.getLegalEntity(20141); OConsole.oprint("Legal Entity:"); OConsole.oprint(l_entity); OConsole.oprint("\n"); long_name = test_ba.getLongName(20141); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); loss_method = test_ba.getLossMethod(20141); OConsole.oprint("Loss Method:"); OConsole.oprint(loss_method); OConsole.oprint("\n"); lr_type = test_ba.getLossRoundingType(20141); OConsole.oprint("Loss Round Type:"); OConsole.oprint(lr_type); OConsole.oprint("\n"); nerc_region = test_ba.getNercRegion(20141); OConsole.oprint("Nerc Region:"); OConsole.oprint(nerc_region); OConsole.oprint("\n"); region = test_ba.getRegion(20141); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); rc_status = test_ba.getResaleConformingStatus(20141); OConsole.oprint("Resale Conforming Status:"); OConsole.oprint(rc_status); OConsole.oprint("\n"); trans_idx = test_ba.getTransmissionIndex(20141); OConsole.oprint("Transmission Idx:"); OConsole.oprint(trans_idx); OConsole.oprint("\n"); userinfo1 = test_ba.getUserInfo1(20141); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = test_ba.getUserInfo2(20141); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = test_ba.getUserInfo3(20141); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); } }

### `setLegalEntity`

```java
public int setLegalEntity(int ba_id, int legal_entity) throws OException
```

This method sets the value of the "Legal Entity" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID to set.
- legal_entity - Legal Entity that will be associated with the given balancing area.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** ba_set_legal_entity

### `getResaleConformingStatus`

```java
public int getResaleConformingStatus(int ba_id) throws OException
```

This method gets the value of the "Resale Conforming Status" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID from which Resale Conforming Status will be retrieved.

**Returns:** Resale Conforming Status value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_ba_get_resale_conforming_status

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ba_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, trans_flag, b_unit, ext_ba_id, ext_tp_id, l_entity; int loss_method, lr_type, nerc_region, region, rc_status, trans_idx; String ba_name, long_name, userinfo1, userinfo2, userinfo3; //ID passed to Get functions is a balancing area from pwr_control_area table BalancingAreaTransProvider test_ba = ElectricityDelivery.loadBalancingAreasTrProviders(); active = test_ba.getActive(20141); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); trans_flag = test_ba.getAllowTransmission(20141); OConsole.oprint("Allow Transmission:"); OConsole.oprint(trans_flag); OConsole.oprint("\n"); ba_name = test_ba.getBalancingAreaName(20141); OConsole.oprint("BA Name:"); OConsole.oprint(ba_name); OConsole.oprint("\n"); b_unit = test_ba.getBusinessUnit(20141); OConsole.oprint("Biz Unit:"); OConsole.oprint(b_unit); OConsole.oprint("\n"); ext_ba_id = test_ba.getExtBalancingAreaID(20141); OConsole.oprint("Ext BA ID:"); OConsole.oprint(ext_ba_id); OConsole.oprint("\n"); ext_tp_id = test_ba.getExtTpID(20141); OConsole.oprint("Ext TP ID:"); OConsole.oprint(ext_tp_id); OConsole.oprint("\n"); l_entity = test_ba.getLegalEntity(20141); OConsole.oprint("Legal Entity:"); OConsole.oprint(l_entity); OConsole.oprint("\n"); long_name = test_ba.getLongName(20141); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); loss_method = test_ba.getLossMethod(20141); OConsole.oprint("Loss Method:"); OConsole.oprint(loss_method); OConsole.oprint("\n"); lr_type = test_ba.getLossRoundingType(20141); OConsole.oprint("Loss Round Type:"); OConsole.oprint(lr_type); OConsole.oprint("\n"); nerc_region = test_ba.getNercRegion(20141); OConsole.oprint("Nerc Region:"); OConsole.oprint(nerc_region); OConsole.oprint("\n"); region = test_ba.getRegion(20141); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); rc_status = test_ba.getResaleConformingStatus(20141); OConsole.oprint("Resale Conforming Status:"); OConsole.oprint(rc_status); OConsole.oprint("\n"); trans_idx = test_ba.getTransmissionIndex(20141); OConsole.oprint("Transmission Idx:"); OConsole.oprint(trans_idx); OConsole.oprint("\n"); userinfo1 = test_ba.getUserInfo1(20141); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = test_ba.getUserInfo2(20141); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = test_ba.getUserInfo3(20141); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); } }

### `setResaleConformingStatus`

```java
public int setResaleConformingStatus(int ba_id, int resale_status) throws OException
```

This method sets the value of the "Resale Conforming Status" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID to set.
- resale_status - Internal Endur ID for the Resale Status Conforming or not of a transmission provider.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** ba_set_resale_conforming_status

### `getLossMethod`

```java
public int getLossMethod(int ba_id) throws OException
```

This method gets the value of the "Loss Method" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID from which Loss Method will be retrieved.

**Returns:** Loss Method value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_ba_get_loss_method

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ba_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, trans_flag, b_unit, ext_ba_id, ext_tp_id, l_entity; int loss_method, lr_type, nerc_region, region, rc_status, trans_idx; String ba_name, long_name, userinfo1, userinfo2, userinfo3; //ID passed to Get functions is a balancing area from pwr_control_area table BalancingAreaTransProvider test_ba = ElectricityDelivery.loadBalancingAreasTrProviders(); active = test_ba.getActive(20141); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); trans_flag = test_ba.getAllowTransmission(20141); OConsole.oprint("Allow Transmission:"); OConsole.oprint(trans_flag); OConsole.oprint("\n"); ba_name = test_ba.getBalancingAreaName(20141); OConsole.oprint("BA Name:"); OConsole.oprint(ba_name); OConsole.oprint("\n"); b_unit = test_ba.getBusinessUnit(20141); OConsole.oprint("Biz Unit:"); OConsole.oprint(b_unit); OConsole.oprint("\n"); ext_ba_id = test_ba.getExtBalancingAreaID(20141); OConsole.oprint("Ext BA ID:"); OConsole.oprint(ext_ba_id); OConsole.oprint("\n"); ext_tp_id = test_ba.getExtTpID(20141); OConsole.oprint("Ext TP ID:"); OConsole.oprint(ext_tp_id); OConsole.oprint("\n"); l_entity = test_ba.getLegalEntity(20141); OConsole.oprint("Legal Entity:"); OConsole.oprint(l_entity); OConsole.oprint("\n"); long_name = test_ba.getLongName(20141); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); loss_method = test_ba.getLossMethod(20141); OConsole.oprint("Loss Method:"); OConsole.oprint(loss_method); OConsole.oprint("\n"); lr_type = test_ba.getLossRoundingType(20141); OConsole.oprint("Loss Round Type:"); OConsole.oprint(lr_type); OConsole.oprint("\n"); nerc_region = test_ba.getNercRegion(20141); OConsole.oprint("Nerc Region:"); OConsole.oprint(nerc_region); OConsole.oprint("\n"); region = test_ba.getRegion(20141); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); rc_status = test_ba.getResaleConformingStatus(20141); OConsole.oprint("Resale Conforming Status:"); OConsole.oprint(rc_status); OConsole.oprint("\n"); trans_idx = test_ba.getTransmissionIndex(20141); OConsole.oprint("Transmission Idx:"); OConsole.oprint(trans_idx); OConsole.oprint("\n"); userinfo1 = test_ba.getUserInfo1(20141); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = test_ba.getUserInfo2(20141); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = test_ba.getUserInfo3(20141); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); } }

### `setLossMethod`

```java
public int setLossMethod(int ba_id, int loss_method) throws OException
```

This method sets the value of the "Loss Method" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID to set.
- loss_method - Method of Loss Rounding for the given balancing area.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** ba_set_loss_method

### `getLossRoundingType`

```java
public int getLossRoundingType(int ba_id) throws OException
```

This method gets the value of the "Loss Rounding Type" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID from which Loss Rounding Type will be retrieved.

**Returns:** Loss Rounding Type value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_ba_get_loss_rounding_type

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ba_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, trans_flag, b_unit, ext_ba_id, ext_tp_id, l_entity; int loss_method, lr_type, nerc_region, region, rc_status, trans_idx; String ba_name, long_name, userinfo1, userinfo2, userinfo3; //ID passed to Get functions is a balancing area from pwr_control_area table BalancingAreaTransProvider test_ba = ElectricityDelivery.loadBalancingAreasTrProviders(); active = test_ba.getActive(20141); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); trans_flag = test_ba.getAllowTransmission(20141); OConsole.oprint("Allow Transmission:"); OConsole.oprint(trans_flag); OConsole.oprint("\n"); ba_name = test_ba.getBalancingAreaName(20141); OConsole.oprint("BA Name:"); OConsole.oprint(ba_name); OConsole.oprint("\n"); b_unit = test_ba.getBusinessUnit(20141); OConsole.oprint("Biz Unit:"); OConsole.oprint(b_unit); OConsole.oprint("\n"); ext_ba_id = test_ba.getExtBalancingAreaID(20141); OConsole.oprint("Ext BA ID:"); OConsole.oprint(ext_ba_id); OConsole.oprint("\n"); ext_tp_id = test_ba.getExtTpID(20141); OConsole.oprint("Ext TP ID:"); OConsole.oprint(ext_tp_id); OConsole.oprint("\n"); l_entity = test_ba.getLegalEntity(20141); OConsole.oprint("Legal Entity:"); OConsole.oprint(l_entity); OConsole.oprint("\n"); long_name = test_ba.getLongName(20141); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); loss_method = test_ba.getLossMethod(20141); OConsole.oprint("Loss Method:"); OConsole.oprint(loss_method); OConsole.oprint("\n"); lr_type = test_ba.getLossRoundingType(20141); OConsole.oprint("Loss Round Type:"); OConsole.oprint(lr_type); OConsole.oprint("\n"); nerc_region = test_ba.getNercRegion(20141); OConsole.oprint("Nerc Region:"); OConsole.oprint(nerc_region); OConsole.oprint("\n"); region = test_ba.getRegion(20141); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); rc_status = test_ba.getResaleConformingStatus(20141); OConsole.oprint("Resale Conforming Status:"); OConsole.oprint(rc_status); OConsole.oprint("\n"); trans_idx = test_ba.getTransmissionIndex(20141); OConsole.oprint("Transmission Idx:"); OConsole.oprint(trans_idx); OConsole.oprint("\n"); userinfo1 = test_ba.getUserInfo1(20141); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = test_ba.getUserInfo2(20141); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = test_ba.getUserInfo3(20141); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); } }

### `setLossRoundingType`

```java
public int setLossRoundingType(int ba_id, int loss_rounding_type) throws OException
```

This method sets the value of the "Loss Rounding Type" field for a given BA ID in the Balancing Areas/TR Providers table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID to set.
- loss_rounding_type - Rounding type that will be used to calculate loss for the given balancing area.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** ba_set_loss_rounding_type

### `deleteBalancingAreaTransProvider`

```java
public int deleteBalancingAreaTransProvider(int ba_id) throws OException
```

This method deletes a row from the table member of a BalancingAreaTransProvider given the ID of that row. Rows that are already saved to the database will not be deleted from it once SaveBalancingAreaTransProvider() is called because there is no delete functionality in the BA/TR Providers tab of Electricity Delivery. Instead, this function should be used in order to delete unsaved rows from the BalancingAreaTransProvider object. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ba_id - Balancing area ID to be deleted.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** ba_delete

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ba_delete implements IScript { public void execute(IContainerContext context) throws OException { BalancingAreaTransProvider test_ba = ElectricityDelivery.loadBalancingAreasTrProviders(); Table testTable = test_ba.getViewableTable(); testTable.viewTable(); //values passed to delete functions are balancing areas from pwr_control_area table test_ba.deleteBalancingAreaTransProvider(20143); test_ba.deleteBalancingAreaTransProvider(20142); testTable = test_ba.getViewableTable(); testTable.viewTable(); } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ba_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { BalancingAreaTransProvider test = ElectricityDelivery.loadBalancingAreasTrProviders(); Table testTable = test.getViewableTable(); testTable.viewTable(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ba_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, trans_flag, b_unit, ext_ba_id, ext_tp_id, l_entity; int loss_method, lr_type, nerc_region, region, rc_status, trans_idx; String ba_name, long_name, userinfo1, userinfo2, userinfo3; //ID passed to Get functions is a balancing area from pwr_control_area table BalancingAreaTransProvider test_ba = ElectricityDelivery.loadBalancingAreasTrProviders(); active = test_ba.getActive(20141); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); trans_flag = test_ba.getAllowTransmission(20141); OConsole.oprint("Allow Transmission:"); OConsole.oprint(trans_flag); OConsole.oprint("\n"); ba_name = test_ba.getBalancingAreaName(20141); OConsole.oprint("BA Name:"); OConsole.oprint(ba_name); OConsole.oprint("\n"); b_unit = test_ba.getBusinessUnit(20141); OConsole.oprint("Biz Unit:"); OConsole.oprint(b_unit); OConsole.oprint("\n"); ext_ba_id = test_ba.getExtBalancingAreaID(20141); OConsole.oprint("Ext BA ID:"); OConsole.oprint(ext_ba_id); OConsole.oprint("\n"); ext_tp_id = test_ba.getExtTpID(20141); OConsole.oprint("Ext TP ID:"); OConsole.oprint(ext_tp_id); OConsole.oprint("\n"); l_entity = test_ba.getLegalEntity(20141); OConsole.oprint("Legal Entity:"); OConsole.oprint(l_entity); OConsole.oprint("\n"); long_name = test_ba.getLongName(20141); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); loss_method = test_ba.getLossMethod(20141); OConsole.oprint("Loss Method:"); OConsole.oprint(loss_method); OConsole.oprint("\n"); lr_type = test_ba.getLossRoundingType(20141); OConsole.oprint("Loss Round Type:"); OConsole.oprint(lr_type); OConsole.oprint("\n"); nerc_region = test_ba.getNercRegion(20141); OConsole.oprint("Nerc Region:"); OConsole.oprint(nerc_region); OConsole.oprint("\n"); region = test_ba.getRegion(20141); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); rc_status = test_ba.getResaleConformingStatus(20141); OConsole.oprint("Resale Conforming Status:"); OConsole.oprint(rc_status); OConsole.oprint("\n"); trans_idx = test_ba.getTransmissionIndex(20141); OConsole.oprint("Transmission Idx:"); OConsole.oprint(trans_idx); OConsole.oprint("\n"); userinfo1 = test_ba.getUserInfo1(20141); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = test_ba.getUserInfo2(20141); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = test_ba.getUserInfo3(20141); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ba_delete implements IScript { public void execute(IContainerContext context) throws OException { BalancingAreaTransProvider test_ba = ElectricityDelivery.loadBalancingAreasTrProviders(); Table testTable = test_ba.getViewableTable(); testTable.viewTable(); //values passed to delete functions are balancing areas from pwr_control_area table test_ba.deleteBalancingAreaTransProvider(20143); test_ba.deleteBalancingAreaTransProvider(20142); testTable = test_ba.getViewableTable(); testTable.viewTable(); } }
```

## Provenance

Embedded pages: `BalancingAreaTransProvider.html`, `BalancingAreaTransProvider_1.html`
