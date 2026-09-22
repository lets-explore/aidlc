# PowerLocations

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class PowerLocations extends OIntPtr`

This class provides functionality for viewing and manipulating static data from the Locations tab in Electricity Delivery.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static PowerLocations wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `getViewableTable`

```java
public Table getViewableTable() throws OException
```

This method retrieves a formatted viewable Locations table from the Power Locations object. MINIMUM_SYSTEM_VERSION: V14

**Returns:** Returns a copy of the Locations table.

**Throws**
- OException

**AvsFunction:** SCRIPT_loc_get_viewable_table

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class loc_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { PowerLocations locations = ElectricityDelivery.loadLocations(); Table testTable = locations.getViewableTable(); testTable.viewTable(); } }

### `addLocation`

```java
public int addLocation() throws OException
```

This method adds a new row to the table member of a PowerLocations object. Each newly added row will contain a decrementing negative ID in the ID field. This method will not save the newly added row to the database. Save will only occur when SaveLocations() is called. MINIMUM_SYSTEM_VERSION: V14

**Returns:** The method returns the ID of the newly added row on success and OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** loc_add

### `getBalancingAreaTransProvider`

```java
public int getBalancingAreaTransProvider(int loc_id) throws OException
```

This method gets the value of the "BA/TP" field for a given Location ID in the Locations table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID from which BA/TP value will be retrieved.

**Returns:** BA/TP value on success. OLF_RETURN_INVALID_ARG on failure

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_loc_get_balancing_area

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class loc_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, defaultval, def_pricing, ext_id, idx_loc; int loc_type, ref_src, sub_ba, tax_ref, time_zone, val_idx; String ext_name, long_name, loc_name, userinfo1, userinfo2, userinfo3, userinfo4, userinfo5; //ID passed to Get functions is a Location from the pwr_locations table PowerLocations locations = ElectricityDelivery.loadLocations(); active = locations.getActive(20725); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = locations.getBalancingAreaTransProvider(20725); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); loc_name = locations.getLocationName(20725); OConsole.oprint("Location Name:"); OConsole.oprint(loc_name); OConsole.oprint("\n"); defaultval = locations.getDefault(20725); OConsole.oprint("Default:"); OConsole.oprint(defaultval); OConsole.oprint("\n"); def_pricing = locations.getDefaultPricing(20725); OConsole.oprint("Default Pricing:"); OConsole.oprint(def_pricing); OConsole.oprint("\n"); ext_id = locations.getExtId(20725); OConsole.oprint("Ext ID:"); OConsole.oprint(ext_id); OConsole.oprint("\n"); ext_name = locations.getExtName(20725); OConsole.oprint("Ext Name:"); OConsole.oprint(ext_name); OConsole.oprint("\n"); long_name = locations.getLongName(20725); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); idx_loc = locations.getIndexLocation(20725); OConsole.oprint("Index Location:"); OConsole.oprint(idx_loc); OConsole.oprint("\n"); loc_type = locations.getLocationType(20725); OConsole.oprint("Location Type:"); OConsole.oprint(loc_type); OConsole.oprint("\n"); ref_src = locations.getRefSource(20725); OConsole.oprint("Ref Source:"); OConsole.oprint(ref_src); OConsole.oprint("\n"); sub_ba = locations.getSubBalancingArea(20725); OConsole.oprint("Sub BA:"); OConsole.oprint(sub_ba); OConsole.oprint("\n"); tax_ref = locations.getTaxReference(20725); OConsole.oprint("Tax Ref:"); OConsole.oprint(tax_ref); OConsole.oprint("\n"); time_zone = locations.getTimeZone(20725); OConsole.oprint("Time Zone:"); OConsole.oprint(time_zone); OConsole.oprint("\n"); userinfo1 = locations.getUserInfo1(20725); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = locations.getUserInfo2(20725); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = locations.getUserInfo3(20725); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); userinfo4 = locations.getUserInfo4(20725); OConsole.oprint("User Info4:"); OConsole.oprint(userinfo4); OConsole.oprint("\n"); userinfo5 = locations.getUserInfo5(20725); OConsole.oprint("User Info5:"); OConsole.oprint(userinfo5); OConsole.oprint("\n"); val_idx = locations.getValuationIndex(20725); OConsole.oprint("Valuation Idx:"); OConsole.oprint(val_idx); OConsole.oprint("\n"); } }

### `setBalancingAreaTransProvider`

```java
public int setBalancingAreaTransProvider(int loc_id, int bal_area) throws OException
```

This method sets the value of the "BA/TP" field for a given Location in the Location table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID to set
- bal_area - BA/TP that will be associated with the given location.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** loc_set_balancing_area

### `getSubBalancingArea`

```java
public int getSubBalancingArea(int loc_id) throws OException
```

This method gets the value of the "Sub BA" field for a given Location ID in the Locations table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID from which Sub balancing area value will be retrieved.

**Returns:** Sub BA value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_loc_get_sub_balancing_area

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class loc_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, defaultval, def_pricing, ext_id, idx_loc; int loc_type, ref_src, sub_ba, tax_ref, time_zone, val_idx; String ext_name, long_name, loc_name, userinfo1, userinfo2, userinfo3, userinfo4, userinfo5; //ID passed to Get functions is a Location from the pwr_locations table PowerLocations locations = ElectricityDelivery.loadLocations(); active = locations.getActive(20725); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = locations.getBalancingAreaTransProvider(20725); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); loc_name = locations.getLocationName(20725); OConsole.oprint("Location Name:"); OConsole.oprint(loc_name); OConsole.oprint("\n"); defaultval = locations.getDefault(20725); OConsole.oprint("Default:"); OConsole.oprint(defaultval); OConsole.oprint("\n"); def_pricing = locations.getDefaultPricing(20725); OConsole.oprint("Default Pricing:"); OConsole.oprint(def_pricing); OConsole.oprint("\n"); ext_id = locations.getExtId(20725); OConsole.oprint("Ext ID:"); OConsole.oprint(ext_id); OConsole.oprint("\n"); ext_name = locations.getExtName(20725); OConsole.oprint("Ext Name:"); OConsole.oprint(ext_name); OConsole.oprint("\n"); long_name = locations.getLongName(20725); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); idx_loc = locations.getIndexLocation(20725); OConsole.oprint("Index Location:"); OConsole.oprint(idx_loc); OConsole.oprint("\n"); loc_type = locations.getLocationType(20725); OConsole.oprint("Location Type:"); OConsole.oprint(loc_type); OConsole.oprint("\n"); ref_src = locations.getRefSource(20725); OConsole.oprint("Ref Source:"); OConsole.oprint(ref_src); OConsole.oprint("\n"); sub_ba = locations.getSubBalancingArea(20725); OConsole.oprint("Sub BA:"); OConsole.oprint(sub_ba); OConsole.oprint("\n"); tax_ref = locations.getTaxReference(20725); OConsole.oprint("Tax Ref:"); OConsole.oprint(tax_ref); OConsole.oprint("\n"); time_zone = locations.getTimeZone(20725); OConsole.oprint("Time Zone:"); OConsole.oprint(time_zone); OConsole.oprint("\n"); userinfo1 = locations.getUserInfo1(20725); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = locations.getUserInfo2(20725); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = locations.getUserInfo3(20725); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); userinfo4 = locations.getUserInfo4(20725); OConsole.oprint("User Info4:"); OConsole.oprint(userinfo4); OConsole.oprint("\n"); userinfo5 = locations.getUserInfo5(20725); OConsole.oprint("User Info5:"); OConsole.oprint(userinfo5); OConsole.oprint("\n"); val_idx = locations.getValuationIndex(20725); OConsole.oprint("Valuation Idx:"); OConsole.oprint(val_idx); OConsole.oprint("\n"); } }

### `setSubBalancingArea`

```java
public int setSubBalancingArea(int loc_id, int sub_bal_area) throws OException
```

This method sets the value of the "Sub Balancing Area" field for a given Location in the Location table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID to set.
- sub_bal_area - Sub Balancing Area that will be associated with the given location.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** loc_set_sub_balancing_area

### `getLocationName`

```java
public java.lang.String getLocationName(int loc_id) throws OException
```

This method gets the value of the "Location" field for a given Location ID in the Locations table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID from which Location Name string will be retrieved.

**Returns:** Location Name on success. NULL otherwise..

**Throws**
- OException - OException will be thrown if NULL is returned.

**AvsFunction:** SCRIPT_loc_get_loc_name

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class loc_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, defaultval, def_pricing, ext_id, idx_loc; int loc_type, ref_src, sub_ba, tax_ref, time_zone, val_idx; String ext_name, long_name, loc_name, userinfo1, userinfo2, userinfo3, userinfo4, userinfo5; //ID passed to Get functions is a Location from the pwr_locations table PowerLocations locations = ElectricityDelivery.loadLocations(); active = locations.getActive(20725); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = locations.getBalancingAreaTransProvider(20725); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); loc_name = locations.getLocationName(20725); OConsole.oprint("Location Name:"); OConsole.oprint(loc_name); OConsole.oprint("\n"); defaultval = locations.getDefault(20725); OConsole.oprint("Default:"); OConsole.oprint(defaultval); OConsole.oprint("\n"); def_pricing = locations.getDefaultPricing(20725); OConsole.oprint("Default Pricing:"); OConsole.oprint(def_pricing); OConsole.oprint("\n"); ext_id = locations.getExtId(20725); OConsole.oprint("Ext ID:"); OConsole.oprint(ext_id); OConsole.oprint("\n"); ext_name = locations.getExtName(20725); OConsole.oprint("Ext Name:"); OConsole.oprint(ext_name); OConsole.oprint("\n"); long_name = locations.getLongName(20725); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); idx_loc = locations.getIndexLocation(20725); OConsole.oprint("Index Location:"); OConsole.oprint(idx_loc); OConsole.oprint("\n"); loc_type = locations.getLocationType(20725); OConsole.oprint("Location Type:"); OConsole.oprint(loc_type); OConsole.oprint("\n"); ref_src = locations.getRefSource(20725); OConsole.oprint("Ref Source:"); OConsole.oprint(ref_src); OConsole.oprint("\n"); sub_ba = locations.getSubBalancingArea(20725); OConsole.oprint("Sub BA:"); OConsole.oprint(sub_ba); OConsole.oprint("\n"); tax_ref = locations.getTaxReference(20725); OConsole.oprint("Tax Ref:"); OConsole.oprint(tax_ref); OConsole.oprint("\n"); time_zone = locations.getTimeZone(20725); OConsole.oprint("Time Zone:"); OConsole.oprint(time_zone); OConsole.oprint("\n"); userinfo1 = locations.getUserInfo1(20725); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = locations.getUserInfo2(20725); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = locations.getUserInfo3(20725); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); userinfo4 = locations.getUserInfo4(20725); OConsole.oprint("User Info4:"); OConsole.oprint(userinfo4); OConsole.oprint("\n"); userinfo5 = locations.getUserInfo5(20725); OConsole.oprint("User Info5:"); OConsole.oprint(userinfo5); OConsole.oprint("\n"); val_idx = locations.getValuationIndex(20725); OConsole.oprint("Valuation Idx:"); OConsole.oprint(val_idx); OConsole.oprint("\n"); } }

### `setLocationName`

```java
public int setLocationName(int loc_id, java.lang.String loc_name) throws OException
```

This method sets the value of the "Location" field for a given Location in the Location table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID to set
- loc_name - Name that will be given to the location.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** loc_set_loc_name

### `getActive`

```java
public int getActive(int loc_id) throws OException
```

This method gets the value of the "Active" field for a given Location ID in the Locations table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID from which Active value will be retrieved.

**Returns:** Active Flag value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_loc_get_active_flag

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class loc_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, defaultval, def_pricing, ext_id, idx_loc; int loc_type, ref_src, sub_ba, tax_ref, time_zone, val_idx; String ext_name, long_name, loc_name, userinfo1, userinfo2, userinfo3, userinfo4, userinfo5; //ID passed to Get functions is a Location from the pwr_locations table PowerLocations locations = ElectricityDelivery.loadLocations(); active = locations.getActive(20725); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = locations.getBalancingAreaTransProvider(20725); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); loc_name = locations.getLocationName(20725); OConsole.oprint("Location Name:"); OConsole.oprint(loc_name); OConsole.oprint("\n"); defaultval = locations.getDefault(20725); OConsole.oprint("Default:"); OConsole.oprint(defaultval); OConsole.oprint("\n"); def_pricing = locations.getDefaultPricing(20725); OConsole.oprint("Default Pricing:"); OConsole.oprint(def_pricing); OConsole.oprint("\n"); ext_id = locations.getExtId(20725); OConsole.oprint("Ext ID:"); OConsole.oprint(ext_id); OConsole.oprint("\n"); ext_name = locations.getExtName(20725); OConsole.oprint("Ext Name:"); OConsole.oprint(ext_name); OConsole.oprint("\n"); long_name = locations.getLongName(20725); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); idx_loc = locations.getIndexLocation(20725); OConsole.oprint("Index Location:"); OConsole.oprint(idx_loc); OConsole.oprint("\n"); loc_type = locations.getLocationType(20725); OConsole.oprint("Location Type:"); OConsole.oprint(loc_type); OConsole.oprint("\n"); ref_src = locations.getRefSource(20725); OConsole.oprint("Ref Source:"); OConsole.oprint(ref_src); OConsole.oprint("\n"); sub_ba = locations.getSubBalancingArea(20725); OConsole.oprint("Sub BA:"); OConsole.oprint(sub_ba); OConsole.oprint("\n"); tax_ref = locations.getTaxReference(20725); OConsole.oprint("Tax Ref:"); OConsole.oprint(tax_ref); OConsole.oprint("\n"); time_zone = locations.getTimeZone(20725); OConsole.oprint("Time Zone:"); OConsole.oprint(time_zone); OConsole.oprint("\n"); userinfo1 = locations.getUserInfo1(20725); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = locations.getUserInfo2(20725); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = locations.getUserInfo3(20725); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); userinfo4 = locations.getUserInfo4(20725); OConsole.oprint("User Info4:"); OConsole.oprint(userinfo4); OConsole.oprint("\n"); userinfo5 = locations.getUserInfo5(20725); OConsole.oprint("User Info5:"); OConsole.oprint(userinfo5); OConsole.oprint("\n"); val_idx = locations.getValuationIndex(20725); OConsole.oprint("Valuation Idx:"); OConsole.oprint(val_idx); OConsole.oprint("\n"); } }

### `setActive`

```java
public int setActive(int loc_id, int active) throws OException
```

This method sets the value of the "Active" field for a given SourceSink in the SourceSink table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID to set.
- active - Value indicating whether the indicated Location is active.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** loc_set_active_flag

### `getLocationType`

```java
public int getLocationType(int loc_id) throws OException
```

This method gets the value of the "Location Type" field for a given Location ID in the Locations table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID from which Location Type value will be retrieved.

**Returns:** Location Type value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_loc_get_loc_type

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class loc_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, defaultval, def_pricing, ext_id, idx_loc; int loc_type, ref_src, sub_ba, tax_ref, time_zone, val_idx; String ext_name, long_name, loc_name, userinfo1, userinfo2, userinfo3, userinfo4, userinfo5; //ID passed to Get functions is a Location from the pwr_locations table PowerLocations locations = ElectricityDelivery.loadLocations(); active = locations.getActive(20725); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = locations.getBalancingAreaTransProvider(20725); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); loc_name = locations.getLocationName(20725); OConsole.oprint("Location Name:"); OConsole.oprint(loc_name); OConsole.oprint("\n"); defaultval = locations.getDefault(20725); OConsole.oprint("Default:"); OConsole.oprint(defaultval); OConsole.oprint("\n"); def_pricing = locations.getDefaultPricing(20725); OConsole.oprint("Default Pricing:"); OConsole.oprint(def_pricing); OConsole.oprint("\n"); ext_id = locations.getExtId(20725); OConsole.oprint("Ext ID:"); OConsole.oprint(ext_id); OConsole.oprint("\n"); ext_name = locations.getExtName(20725); OConsole.oprint("Ext Name:"); OConsole.oprint(ext_name); OConsole.oprint("\n"); long_name = locations.getLongName(20725); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); idx_loc = locations.getIndexLocation(20725); OConsole.oprint("Index Location:"); OConsole.oprint(idx_loc); OConsole.oprint("\n"); loc_type = locations.getLocationType(20725); OConsole.oprint("Location Type:"); OConsole.oprint(loc_type); OConsole.oprint("\n"); ref_src = locations.getRefSource(20725); OConsole.oprint("Ref Source:"); OConsole.oprint(ref_src); OConsole.oprint("\n"); sub_ba = locations.getSubBalancingArea(20725); OConsole.oprint("Sub BA:"); OConsole.oprint(sub_ba); OConsole.oprint("\n"); tax_ref = locations.getTaxReference(20725); OConsole.oprint("Tax Ref:"); OConsole.oprint(tax_ref); OConsole.oprint("\n"); time_zone = locations.getTimeZone(20725); OConsole.oprint("Time Zone:"); OConsole.oprint(time_zone); OConsole.oprint("\n"); userinfo1 = locations.getUserInfo1(20725); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = locations.getUserInfo2(20725); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = locations.getUserInfo3(20725); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); userinfo4 = locations.getUserInfo4(20725); OConsole.oprint("User Info4:"); OConsole.oprint(userinfo4); OConsole.oprint("\n"); userinfo5 = locations.getUserInfo5(20725); OConsole.oprint("User Info5:"); OConsole.oprint(userinfo5); OConsole.oprint("\n"); val_idx = locations.getValuationIndex(20725); OConsole.oprint("Valuation Idx:"); OConsole.oprint(val_idx); OConsole.oprint("\n"); } }

### `setLocationType`

```java
public int setLocationType(int loc_id, int loc_type) throws OException
```

This method sets the value of the Ttype" field for a given Location in the Location table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID to set
- loc_type - Type of location. This will define how the location is used in other parts of the system.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** loc_set_loc_type

### `getTimeZone`

```java
public int getTimeZone(int loc_id) throws OException
```

This method gets the value of the "Time Zone" field for a given Location ID in the Locations table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID from which Time Zone value will be retrieved.

**Returns:** Time Zone value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_loc_get_time_zone

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class loc_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, defaultval, def_pricing, ext_id, idx_loc; int loc_type, ref_src, sub_ba, tax_ref, time_zone, val_idx; String ext_name, long_name, loc_name, userinfo1, userinfo2, userinfo3, userinfo4, userinfo5; //ID passed to Get functions is a Location from the pwr_locations table PowerLocations locations = ElectricityDelivery.loadLocations(); active = locations.getActive(20725); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = locations.getBalancingAreaTransProvider(20725); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); loc_name = locations.getLocationName(20725); OConsole.oprint("Location Name:"); OConsole.oprint(loc_name); OConsole.oprint("\n"); defaultval = locations.getDefault(20725); OConsole.oprint("Default:"); OConsole.oprint(defaultval); OConsole.oprint("\n"); def_pricing = locations.getDefaultPricing(20725); OConsole.oprint("Default Pricing:"); OConsole.oprint(def_pricing); OConsole.oprint("\n"); ext_id = locations.getExtId(20725); OConsole.oprint("Ext ID:"); OConsole.oprint(ext_id); OConsole.oprint("\n"); ext_name = locations.getExtName(20725); OConsole.oprint("Ext Name:"); OConsole.oprint(ext_name); OConsole.oprint("\n"); long_name = locations.getLongName(20725); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); idx_loc = locations.getIndexLocation(20725); OConsole.oprint("Index Location:"); OConsole.oprint(idx_loc); OConsole.oprint("\n"); loc_type = locations.getLocationType(20725); OConsole.oprint("Location Type:"); OConsole.oprint(loc_type); OConsole.oprint("\n"); ref_src = locations.getRefSource(20725); OConsole.oprint("Ref Source:"); OConsole.oprint(ref_src); OConsole.oprint("\n"); sub_ba = locations.getSubBalancingArea(20725); OConsole.oprint("Sub BA:"); OConsole.oprint(sub_ba); OConsole.oprint("\n"); tax_ref = locations.getTaxReference(20725); OConsole.oprint("Tax Ref:"); OConsole.oprint(tax_ref); OConsole.oprint("\n"); time_zone = locations.getTimeZone(20725); OConsole.oprint("Time Zone:"); OConsole.oprint(time_zone); OConsole.oprint("\n"); userinfo1 = locations.getUserInfo1(20725); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = locations.getUserInfo2(20725); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = locations.getUserInfo3(20725); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); userinfo4 = locations.getUserInfo4(20725); OConsole.oprint("User Info4:"); OConsole.oprint(userinfo4); OConsole.oprint("\n"); userinfo5 = locations.getUserInfo5(20725); OConsole.oprint("User Info5:"); OConsole.oprint(userinfo5); OConsole.oprint("\n"); val_idx = locations.getValuationIndex(20725); OConsole.oprint("Valuation Idx:"); OConsole.oprint(val_idx); OConsole.oprint("\n"); } }

### `setTimeZone`

```java
public int setTimeZone(int loc_id, int time_zone) throws OException
```

This method sets the value of the "Time Zone" field for a given Location in the Location table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID to set.
- time_zone - Time zone that will be associated with the given location.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** loc_set_time_zone

### `getTaxReference`

```java
public int getTaxReference(int loc_id) throws OException
```

This method gets the value of the "Tax Reference" field for a given Location ID in the Locations table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID from which Tax Reference value will be retrieved.

**Returns:** Tax Reference value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_loc_get_tax_ref

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class loc_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, defaultval, def_pricing, ext_id, idx_loc; int loc_type, ref_src, sub_ba, tax_ref, time_zone, val_idx; String ext_name, long_name, loc_name, userinfo1, userinfo2, userinfo3, userinfo4, userinfo5; //ID passed to Get functions is a Location from the pwr_locations table PowerLocations locations = ElectricityDelivery.loadLocations(); active = locations.getActive(20725); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = locations.getBalancingAreaTransProvider(20725); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); loc_name = locations.getLocationName(20725); OConsole.oprint("Location Name:"); OConsole.oprint(loc_name); OConsole.oprint("\n"); defaultval = locations.getDefault(20725); OConsole.oprint("Default:"); OConsole.oprint(defaultval); OConsole.oprint("\n"); def_pricing = locations.getDefaultPricing(20725); OConsole.oprint("Default Pricing:"); OConsole.oprint(def_pricing); OConsole.oprint("\n"); ext_id = locations.getExtId(20725); OConsole.oprint("Ext ID:"); OConsole.oprint(ext_id); OConsole.oprint("\n"); ext_name = locations.getExtName(20725); OConsole.oprint("Ext Name:"); OConsole.oprint(ext_name); OConsole.oprint("\n"); long_name = locations.getLongName(20725); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); idx_loc = locations.getIndexLocation(20725); OConsole.oprint("Index Location:"); OConsole.oprint(idx_loc); OConsole.oprint("\n"); loc_type = locations.getLocationType(20725); OConsole.oprint("Location Type:"); OConsole.oprint(loc_type); OConsole.oprint("\n"); ref_src = locations.getRefSource(20725); OConsole.oprint("Ref Source:"); OConsole.oprint(ref_src); OConsole.oprint("\n"); sub_ba = locations.getSubBalancingArea(20725); OConsole.oprint("Sub BA:"); OConsole.oprint(sub_ba); OConsole.oprint("\n"); tax_ref = locations.getTaxReference(20725); OConsole.oprint("Tax Ref:"); OConsole.oprint(tax_ref); OConsole.oprint("\n"); time_zone = locations.getTimeZone(20725); OConsole.oprint("Time Zone:"); OConsole.oprint(time_zone); OConsole.oprint("\n"); userinfo1 = locations.getUserInfo1(20725); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = locations.getUserInfo2(20725); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = locations.getUserInfo3(20725); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); userinfo4 = locations.getUserInfo4(20725); OConsole.oprint("User Info4:"); OConsole.oprint(userinfo4); OConsole.oprint("\n"); userinfo5 = locations.getUserInfo5(20725); OConsole.oprint("User Info5:"); OConsole.oprint(userinfo5); OConsole.oprint("\n"); val_idx = locations.getValuationIndex(20725); OConsole.oprint("Valuation Idx:"); OConsole.oprint(val_idx); OConsole.oprint("\n"); } }

### `setTaxReference`

```java
public int setTaxReference(int loc_id, int tax_ref) throws OException
```

This method sets the value of the "Tax Reference" field for a given Location in the Location table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID to set.
- tax_ref - Tax Reference (state) that will be associated with the given location.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** loc_set_tax_ref

### `getValuationIndex`

```java
public int getValuationIndex(int loc_id) throws OException
```

This method gets the value of the "Valuation Index" field for a given Location ID in the Locations table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID from which Valuation Index value will be retrieved.

**Returns:** Valuation Index value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_loc_get_value_idx

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class loc_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, defaultval, def_pricing, ext_id, idx_loc; int loc_type, ref_src, sub_ba, tax_ref, time_zone, val_idx; String ext_name, long_name, loc_name, userinfo1, userinfo2, userinfo3, userinfo4, userinfo5; //ID passed to Get functions is a Location from the pwr_locations table PowerLocations locations = ElectricityDelivery.loadLocations(); active = locations.getActive(20725); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = locations.getBalancingAreaTransProvider(20725); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); loc_name = locations.getLocationName(20725); OConsole.oprint("Location Name:"); OConsole.oprint(loc_name); OConsole.oprint("\n"); defaultval = locations.getDefault(20725); OConsole.oprint("Default:"); OConsole.oprint(defaultval); OConsole.oprint("\n"); def_pricing = locations.getDefaultPricing(20725); OConsole.oprint("Default Pricing:"); OConsole.oprint(def_pricing); OConsole.oprint("\n"); ext_id = locations.getExtId(20725); OConsole.oprint("Ext ID:"); OConsole.oprint(ext_id); OConsole.oprint("\n"); ext_name = locations.getExtName(20725); OConsole.oprint("Ext Name:"); OConsole.oprint(ext_name); OConsole.oprint("\n"); long_name = locations.getLongName(20725); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); idx_loc = locations.getIndexLocation(20725); OConsole.oprint("Index Location:"); OConsole.oprint(idx_loc); OConsole.oprint("\n"); loc_type = locations.getLocationType(20725); OConsole.oprint("Location Type:"); OConsole.oprint(loc_type); OConsole.oprint("\n"); ref_src = locations.getRefSource(20725); OConsole.oprint("Ref Source:"); OConsole.oprint(ref_src); OConsole.oprint("\n"); sub_ba = locations.getSubBalancingArea(20725); OConsole.oprint("Sub BA:"); OConsole.oprint(sub_ba); OConsole.oprint("\n"); tax_ref = locations.getTaxReference(20725); OConsole.oprint("Tax Ref:"); OConsole.oprint(tax_ref); OConsole.oprint("\n"); time_zone = locations.getTimeZone(20725); OConsole.oprint("Time Zone:"); OConsole.oprint(time_zone); OConsole.oprint("\n"); userinfo1 = locations.getUserInfo1(20725); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = locations.getUserInfo2(20725); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = locations.getUserInfo3(20725); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); userinfo4 = locations.getUserInfo4(20725); OConsole.oprint("User Info4:"); OConsole.oprint(userinfo4); OConsole.oprint("\n"); userinfo5 = locations.getUserInfo5(20725); OConsole.oprint("User Info5:"); OConsole.oprint(userinfo5); OConsole.oprint("\n"); val_idx = locations.getValuationIndex(20725); OConsole.oprint("Valuation Idx:"); OConsole.oprint(val_idx); OConsole.oprint("\n"); } }

### `setValuationIndex`

```java
public int setValuationIndex(int loc_id, int value_idx) throws OException
```

This method sets the value of the "Valuation Index" field for a given Location in the Location table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID to set.
- value_idx - Valuation Index that will be associated with the given location.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** loc_set_value_idx

### `getRefSource`

```java
public int getRefSource(int loc_id) throws OException
```

This method gets the value of the "Ref Source" field for a given Location ID in the Locations table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID from which Reference source value will be retrieved.

**Returns:** Ref Source value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_loc_get_ref_source

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class loc_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, defaultval, def_pricing, ext_id, idx_loc; int loc_type, ref_src, sub_ba, tax_ref, time_zone, val_idx; String ext_name, long_name, loc_name, userinfo1, userinfo2, userinfo3, userinfo4, userinfo5; //ID passed to Get functions is a Location from the pwr_locations table PowerLocations locations = ElectricityDelivery.loadLocations(); active = locations.getActive(20725); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = locations.getBalancingAreaTransProvider(20725); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); loc_name = locations.getLocationName(20725); OConsole.oprint("Location Name:"); OConsole.oprint(loc_name); OConsole.oprint("\n"); defaultval = locations.getDefault(20725); OConsole.oprint("Default:"); OConsole.oprint(defaultval); OConsole.oprint("\n"); def_pricing = locations.getDefaultPricing(20725); OConsole.oprint("Default Pricing:"); OConsole.oprint(def_pricing); OConsole.oprint("\n"); ext_id = locations.getExtId(20725); OConsole.oprint("Ext ID:"); OConsole.oprint(ext_id); OConsole.oprint("\n"); ext_name = locations.getExtName(20725); OConsole.oprint("Ext Name:"); OConsole.oprint(ext_name); OConsole.oprint("\n"); long_name = locations.getLongName(20725); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); idx_loc = locations.getIndexLocation(20725); OConsole.oprint("Index Location:"); OConsole.oprint(idx_loc); OConsole.oprint("\n"); loc_type = locations.getLocationType(20725); OConsole.oprint("Location Type:"); OConsole.oprint(loc_type); OConsole.oprint("\n"); ref_src = locations.getRefSource(20725); OConsole.oprint("Ref Source:"); OConsole.oprint(ref_src); OConsole.oprint("\n"); sub_ba = locations.getSubBalancingArea(20725); OConsole.oprint("Sub BA:"); OConsole.oprint(sub_ba); OConsole.oprint("\n"); tax_ref = locations.getTaxReference(20725); OConsole.oprint("Tax Ref:"); OConsole.oprint(tax_ref); OConsole.oprint("\n"); time_zone = locations.getTimeZone(20725); OConsole.oprint("Time Zone:"); OConsole.oprint(time_zone); OConsole.oprint("\n"); userinfo1 = locations.getUserInfo1(20725); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = locations.getUserInfo2(20725); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = locations.getUserInfo3(20725); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); userinfo4 = locations.getUserInfo4(20725); OConsole.oprint("User Info4:"); OConsole.oprint(userinfo4); OConsole.oprint("\n"); userinfo5 = locations.getUserInfo5(20725); OConsole.oprint("User Info5:"); OConsole.oprint(userinfo5); OConsole.oprint("\n"); val_idx = locations.getValuationIndex(20725); OConsole.oprint("Valuation Idx:"); OConsole.oprint(val_idx); OConsole.oprint("\n"); } }

### `setRefSource`

```java
public int setRefSource(int loc_id, int ref_source) throws OException
```

This method sets the value of the "Ref Source" field for a given Location in the Location table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID to set.
- ref_source - Reference Source value that will be associated with the given location.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** loc_set_ref_source

### `getIndexLocation`

```java
public int getIndexLocation(int loc_id) throws OException
```

This method gets the value of the "Index Location" field for a given Location ID in the Locations table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID from which Index Location value will be retrieved.

**Returns:** Index Location value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_loc_get_idx_loc

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class loc_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, defaultval, def_pricing, ext_id, idx_loc; int loc_type, ref_src, sub_ba, tax_ref, time_zone, val_idx; String ext_name, long_name, loc_name, userinfo1, userinfo2, userinfo3, userinfo4, userinfo5; //ID passed to Get functions is a Location from the pwr_locations table PowerLocations locations = ElectricityDelivery.loadLocations(); active = locations.getActive(20725); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = locations.getBalancingAreaTransProvider(20725); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); loc_name = locations.getLocationName(20725); OConsole.oprint("Location Name:"); OConsole.oprint(loc_name); OConsole.oprint("\n"); defaultval = locations.getDefault(20725); OConsole.oprint("Default:"); OConsole.oprint(defaultval); OConsole.oprint("\n"); def_pricing = locations.getDefaultPricing(20725); OConsole.oprint("Default Pricing:"); OConsole.oprint(def_pricing); OConsole.oprint("\n"); ext_id = locations.getExtId(20725); OConsole.oprint("Ext ID:"); OConsole.oprint(ext_id); OConsole.oprint("\n"); ext_name = locations.getExtName(20725); OConsole.oprint("Ext Name:"); OConsole.oprint(ext_name); OConsole.oprint("\n"); long_name = locations.getLongName(20725); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); idx_loc = locations.getIndexLocation(20725); OConsole.oprint("Index Location:"); OConsole.oprint(idx_loc); OConsole.oprint("\n"); loc_type = locations.getLocationType(20725); OConsole.oprint("Location Type:"); OConsole.oprint(loc_type); OConsole.oprint("\n"); ref_src = locations.getRefSource(20725); OConsole.oprint("Ref Source:"); OConsole.oprint(ref_src); OConsole.oprint("\n"); sub_ba = locations.getSubBalancingArea(20725); OConsole.oprint("Sub BA:"); OConsole.oprint(sub_ba); OConsole.oprint("\n"); tax_ref = locations.getTaxReference(20725); OConsole.oprint("Tax Ref:"); OConsole.oprint(tax_ref); OConsole.oprint("\n"); time_zone = locations.getTimeZone(20725); OConsole.oprint("Time Zone:"); OConsole.oprint(time_zone); OConsole.oprint("\n"); userinfo1 = locations.getUserInfo1(20725); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = locations.getUserInfo2(20725); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = locations.getUserInfo3(20725); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); userinfo4 = locations.getUserInfo4(20725); OConsole.oprint("User Info4:"); OConsole.oprint(userinfo4); OConsole.oprint("\n"); userinfo5 = locations.getUserInfo5(20725); OConsole.oprint("User Info5:"); OConsole.oprint(userinfo5); OConsole.oprint("\n"); val_idx = locations.getValuationIndex(20725); OConsole.oprint("Valuation Idx:"); OConsole.oprint(val_idx); OConsole.oprint("\n"); } }

### `setIndexLocation`

```java
public int setIndexLocation(int loc_id, int idx_loc) throws OException
```

This method sets the value of the "Index Location" field for a given Location in the Location table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID to set.
- idx_loc - Index Location value that will be associated with the given location.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** loc_set_idx_loc

### `getDefaultPricing`

```java
public int getDefaultPricing(int loc_id) throws OException
```

This method gets the value of the "Default Pricing" field for a given Location ID in the Locations table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID from which Default Pricing ID will be retrieved.

**Returns:** Default Pricing value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_loc_get_default_pricing

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class loc_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, defaultval, def_pricing, ext_id, idx_loc; int loc_type, ref_src, sub_ba, tax_ref, time_zone, val_idx; String ext_name, long_name, loc_name, userinfo1, userinfo2, userinfo3, userinfo4, userinfo5; //ID passed to Get functions is a Location from the pwr_locations table PowerLocations locations = ElectricityDelivery.loadLocations(); active = locations.getActive(20725); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = locations.getBalancingAreaTransProvider(20725); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); loc_name = locations.getLocationName(20725); OConsole.oprint("Location Name:"); OConsole.oprint(loc_name); OConsole.oprint("\n"); defaultval = locations.getDefault(20725); OConsole.oprint("Default:"); OConsole.oprint(defaultval); OConsole.oprint("\n"); def_pricing = locations.getDefaultPricing(20725); OConsole.oprint("Default Pricing:"); OConsole.oprint(def_pricing); OConsole.oprint("\n"); ext_id = locations.getExtId(20725); OConsole.oprint("Ext ID:"); OConsole.oprint(ext_id); OConsole.oprint("\n"); ext_name = locations.getExtName(20725); OConsole.oprint("Ext Name:"); OConsole.oprint(ext_name); OConsole.oprint("\n"); long_name = locations.getLongName(20725); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); idx_loc = locations.getIndexLocation(20725); OConsole.oprint("Index Location:"); OConsole.oprint(idx_loc); OConsole.oprint("\n"); loc_type = locations.getLocationType(20725); OConsole.oprint("Location Type:"); OConsole.oprint(loc_type); OConsole.oprint("\n"); ref_src = locations.getRefSource(20725); OConsole.oprint("Ref Source:"); OConsole.oprint(ref_src); OConsole.oprint("\n"); sub_ba = locations.getSubBalancingArea(20725); OConsole.oprint("Sub BA:"); OConsole.oprint(sub_ba); OConsole.oprint("\n"); tax_ref = locations.getTaxReference(20725); OConsole.oprint("Tax Ref:"); OConsole.oprint(tax_ref); OConsole.oprint("\n"); time_zone = locations.getTimeZone(20725); OConsole.oprint("Time Zone:"); OConsole.oprint(time_zone); OConsole.oprint("\n"); userinfo1 = locations.getUserInfo1(20725); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = locations.getUserInfo2(20725); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = locations.getUserInfo3(20725); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); userinfo4 = locations.getUserInfo4(20725); OConsole.oprint("User Info4:"); OConsole.oprint(userinfo4); OConsole.oprint("\n"); userinfo5 = locations.getUserInfo5(20725); OConsole.oprint("User Info5:"); OConsole.oprint(userinfo5); OConsole.oprint("\n"); val_idx = locations.getValuationIndex(20725); OConsole.oprint("Valuation Idx:"); OConsole.oprint(val_idx); OConsole.oprint("\n"); } }

### `setDefaultPricing`

```java
public int setDefaultPricing(int loc_id, int pricing) throws OException
```

This method sets the value of the "Default Pricing" field for a given Location in the Location table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID to set
- pricing - Price discounting that will be associated with the given location.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** loc_set_default_pricing

### `getExtName`

```java
public java.lang.String getExtName(int loc_id) throws OException
```

This method gets the value of the "Ext Name" field for a given Location ID in the Locations table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID from which External Name string will be retrieved.

**Returns:** Ext Name value on success. NULL otherwise.

**Throws**
- OException

**AvsFunction:** SCRIPT_loc_get_ext_name

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class loc_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, defaultval, def_pricing, ext_id, idx_loc; int loc_type, ref_src, sub_ba, tax_ref, time_zone, val_idx; String ext_name, long_name, loc_name, userinfo1, userinfo2, userinfo3, userinfo4, userinfo5; //ID passed to Get functions is a Location from the pwr_locations table PowerLocations locations = ElectricityDelivery.loadLocations(); active = locations.getActive(20725); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = locations.getBalancingAreaTransProvider(20725); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); loc_name = locations.getLocationName(20725); OConsole.oprint("Location Name:"); OConsole.oprint(loc_name); OConsole.oprint("\n"); defaultval = locations.getDefault(20725); OConsole.oprint("Default:"); OConsole.oprint(defaultval); OConsole.oprint("\n"); def_pricing = locations.getDefaultPricing(20725); OConsole.oprint("Default Pricing:"); OConsole.oprint(def_pricing); OConsole.oprint("\n"); ext_id = locations.getExtId(20725); OConsole.oprint("Ext ID:"); OConsole.oprint(ext_id); OConsole.oprint("\n"); ext_name = locations.getExtName(20725); OConsole.oprint("Ext Name:"); OConsole.oprint(ext_name); OConsole.oprint("\n"); long_name = locations.getLongName(20725); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); idx_loc = locations.getIndexLocation(20725); OConsole.oprint("Index Location:"); OConsole.oprint(idx_loc); OConsole.oprint("\n"); loc_type = locations.getLocationType(20725); OConsole.oprint("Location Type:"); OConsole.oprint(loc_type); OConsole.oprint("\n"); ref_src = locations.getRefSource(20725); OConsole.oprint("Ref Source:"); OConsole.oprint(ref_src); OConsole.oprint("\n"); sub_ba = locations.getSubBalancingArea(20725); OConsole.oprint("Sub BA:"); OConsole.oprint(sub_ba); OConsole.oprint("\n"); tax_ref = locations.getTaxReference(20725); OConsole.oprint("Tax Ref:"); OConsole.oprint(tax_ref); OConsole.oprint("\n"); time_zone = locations.getTimeZone(20725); OConsole.oprint("Time Zone:"); OConsole.oprint(time_zone); OConsole.oprint("\n"); userinfo1 = locations.getUserInfo1(20725); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = locations.getUserInfo2(20725); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = locations.getUserInfo3(20725); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); userinfo4 = locations.getUserInfo4(20725); OConsole.oprint("User Info4:"); OConsole.oprint(userinfo4); OConsole.oprint("\n"); userinfo5 = locations.getUserInfo5(20725); OConsole.oprint("User Info5:"); OConsole.oprint(userinfo5); OConsole.oprint("\n"); val_idx = locations.getValuationIndex(20725); OConsole.oprint("Valuation Idx:"); OConsole.oprint(val_idx); OConsole.oprint("\n"); } }

### `setExtName`

```java
public int setExtName(int loc_id, java.lang.String ext_name) throws OException
```

This method sets the value of the "Ext. Name" field for a given Location in the Location table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID to set
- ext_name - External Name value that will be associated with the given location. For instance could be used to capture an OASIS location name or a different name from another Provider or system operator

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** loc_set_ext_name

### `getExtId`

```java
public int getExtId(int loc_id) throws OException
```

This method gets the value of the "Ext ID" field for a given Location ID in the Locations table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID from which External ID value will be retrieved.

**Returns:** Ext ID value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_loc_get_ext_id

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class loc_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, defaultval, def_pricing, ext_id, idx_loc; int loc_type, ref_src, sub_ba, tax_ref, time_zone, val_idx; String ext_name, long_name, loc_name, userinfo1, userinfo2, userinfo3, userinfo4, userinfo5; //ID passed to Get functions is a Location from the pwr_locations table PowerLocations locations = ElectricityDelivery.loadLocations(); active = locations.getActive(20725); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = locations.getBalancingAreaTransProvider(20725); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); loc_name = locations.getLocationName(20725); OConsole.oprint("Location Name:"); OConsole.oprint(loc_name); OConsole.oprint("\n"); defaultval = locations.getDefault(20725); OConsole.oprint("Default:"); OConsole.oprint(defaultval); OConsole.oprint("\n"); def_pricing = locations.getDefaultPricing(20725); OConsole.oprint("Default Pricing:"); OConsole.oprint(def_pricing); OConsole.oprint("\n"); ext_id = locations.getExtId(20725); OConsole.oprint("Ext ID:"); OConsole.oprint(ext_id); OConsole.oprint("\n"); ext_name = locations.getExtName(20725); OConsole.oprint("Ext Name:"); OConsole.oprint(ext_name); OConsole.oprint("\n"); long_name = locations.getLongName(20725); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); idx_loc = locations.getIndexLocation(20725); OConsole.oprint("Index Location:"); OConsole.oprint(idx_loc); OConsole.oprint("\n"); loc_type = locations.getLocationType(20725); OConsole.oprint("Location Type:"); OConsole.oprint(loc_type); OConsole.oprint("\n"); ref_src = locations.getRefSource(20725); OConsole.oprint("Ref Source:"); OConsole.oprint(ref_src); OConsole.oprint("\n"); sub_ba = locations.getSubBalancingArea(20725); OConsole.oprint("Sub BA:"); OConsole.oprint(sub_ba); OConsole.oprint("\n"); tax_ref = locations.getTaxReference(20725); OConsole.oprint("Tax Ref:"); OConsole.oprint(tax_ref); OConsole.oprint("\n"); time_zone = locations.getTimeZone(20725); OConsole.oprint("Time Zone:"); OConsole.oprint(time_zone); OConsole.oprint("\n"); userinfo1 = locations.getUserInfo1(20725); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = locations.getUserInfo2(20725); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = locations.getUserInfo3(20725); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); userinfo4 = locations.getUserInfo4(20725); OConsole.oprint("User Info4:"); OConsole.oprint(userinfo4); OConsole.oprint("\n"); userinfo5 = locations.getUserInfo5(20725); OConsole.oprint("User Info5:"); OConsole.oprint(userinfo5); OConsole.oprint("\n"); val_idx = locations.getValuationIndex(20725); OConsole.oprint("Valuation Idx:"); OConsole.oprint(val_idx); OConsole.oprint("\n"); } }

### `setExtId`

```java
public int setExtId(int loc_id, int ext_id) throws OException
```

This method sets the value of the "Ext. ID" field for a given Location in the Location table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID to set.
- ext_id - Ext ID value that will be associated with the given location. Could be for instance the ID for an EIR location name corresponding to an OASIS name.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** loc_set_ext_id

### `getDefault`

```java
public int getDefault(int loc_id) throws OException
```

This method gets the value of the "Default" field for a given Location ID in the Locations table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID from which Default value will be retrieved.

**Returns:** Default value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_loc_get_default_val

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class loc_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, defaultval, def_pricing, ext_id, idx_loc; int loc_type, ref_src, sub_ba, tax_ref, time_zone, val_idx; String ext_name, long_name, loc_name, userinfo1, userinfo2, userinfo3, userinfo4, userinfo5; //ID passed to Get functions is a Location from the pwr_locations table PowerLocations locations = ElectricityDelivery.loadLocations(); active = locations.getActive(20725); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = locations.getBalancingAreaTransProvider(20725); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); loc_name = locations.getLocationName(20725); OConsole.oprint("Location Name:"); OConsole.oprint(loc_name); OConsole.oprint("\n"); defaultval = locations.getDefault(20725); OConsole.oprint("Default:"); OConsole.oprint(defaultval); OConsole.oprint("\n"); def_pricing = locations.getDefaultPricing(20725); OConsole.oprint("Default Pricing:"); OConsole.oprint(def_pricing); OConsole.oprint("\n"); ext_id = locations.getExtId(20725); OConsole.oprint("Ext ID:"); OConsole.oprint(ext_id); OConsole.oprint("\n"); ext_name = locations.getExtName(20725); OConsole.oprint("Ext Name:"); OConsole.oprint(ext_name); OConsole.oprint("\n"); long_name = locations.getLongName(20725); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); idx_loc = locations.getIndexLocation(20725); OConsole.oprint("Index Location:"); OConsole.oprint(idx_loc); OConsole.oprint("\n"); loc_type = locations.getLocationType(20725); OConsole.oprint("Location Type:"); OConsole.oprint(loc_type); OConsole.oprint("\n"); ref_src = locations.getRefSource(20725); OConsole.oprint("Ref Source:"); OConsole.oprint(ref_src); OConsole.oprint("\n"); sub_ba = locations.getSubBalancingArea(20725); OConsole.oprint("Sub BA:"); OConsole.oprint(sub_ba); OConsole.oprint("\n"); tax_ref = locations.getTaxReference(20725); OConsole.oprint("Tax Ref:"); OConsole.oprint(tax_ref); OConsole.oprint("\n"); time_zone = locations.getTimeZone(20725); OConsole.oprint("Time Zone:"); OConsole.oprint(time_zone); OConsole.oprint("\n"); userinfo1 = locations.getUserInfo1(20725); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = locations.getUserInfo2(20725); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = locations.getUserInfo3(20725); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); userinfo4 = locations.getUserInfo4(20725); OConsole.oprint("User Info4:"); OConsole.oprint(userinfo4); OConsole.oprint("\n"); userinfo5 = locations.getUserInfo5(20725); OConsole.oprint("User Info5:"); OConsole.oprint(userinfo5); OConsole.oprint("\n"); val_idx = locations.getValuationIndex(20725); OConsole.oprint("Valuation Idx:"); OConsole.oprint(val_idx); OConsole.oprint("\n"); } }

### `setDefault`

```java
public int setDefault(int loc_id, int default_val) throws OException
```

This method sets the value of the "Default" field for a given Location in the Location table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID to set
- default_val - Default external name to be used for the name associated with ext_id. For instance, could be the Default OASIS name for an EIR name.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** loc_set_default_val

### `getUserInfo1`

```java
public java.lang.String getUserInfo1(int loc_id) throws OException
```

This method gets the value of the "User Info 1" field for a given Location ID in the Locations table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID from which User Info 1 string will be retrieved.

**Returns:** User Info 1 value on success. NULL otherwise.

**Throws**
- OException

**AvsFunction:** SCRIPT_loc_get_user_info_1

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class loc_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, defaultval, def_pricing, ext_id, idx_loc; int loc_type, ref_src, sub_ba, tax_ref, time_zone, val_idx; String ext_name, long_name, loc_name, userinfo1, userinfo2, userinfo3, userinfo4, userinfo5; //ID passed to Get functions is a Location from the pwr_locations table PowerLocations locations = ElectricityDelivery.loadLocations(); active = locations.getActive(20725); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = locations.getBalancingAreaTransProvider(20725); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); loc_name = locations.getLocationName(20725); OConsole.oprint("Location Name:"); OConsole.oprint(loc_name); OConsole.oprint("\n"); defaultval = locations.getDefault(20725); OConsole.oprint("Default:"); OConsole.oprint(defaultval); OConsole.oprint("\n"); def_pricing = locations.getDefaultPricing(20725); OConsole.oprint("Default Pricing:"); OConsole.oprint(def_pricing); OConsole.oprint("\n"); ext_id = locations.getExtId(20725); OConsole.oprint("Ext ID:"); OConsole.oprint(ext_id); OConsole.oprint("\n"); ext_name = locations.getExtName(20725); OConsole.oprint("Ext Name:"); OConsole.oprint(ext_name); OConsole.oprint("\n"); long_name = locations.getLongName(20725); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); idx_loc = locations.getIndexLocation(20725); OConsole.oprint("Index Location:"); OConsole.oprint(idx_loc); OConsole.oprint("\n"); loc_type = locations.getLocationType(20725); OConsole.oprint("Location Type:"); OConsole.oprint(loc_type); OConsole.oprint("\n"); ref_src = locations.getRefSource(20725); OConsole.oprint("Ref Source:"); OConsole.oprint(ref_src); OConsole.oprint("\n"); sub_ba = locations.getSubBalancingArea(20725); OConsole.oprint("Sub BA:"); OConsole.oprint(sub_ba); OConsole.oprint("\n"); tax_ref = locations.getTaxReference(20725); OConsole.oprint("Tax Ref:"); OConsole.oprint(tax_ref); OConsole.oprint("\n"); time_zone = locations.getTimeZone(20725); OConsole.oprint("Time Zone:"); OConsole.oprint(time_zone); OConsole.oprint("\n"); userinfo1 = locations.getUserInfo1(20725); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = locations.getUserInfo2(20725); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = locations.getUserInfo3(20725); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); userinfo4 = locations.getUserInfo4(20725); OConsole.oprint("User Info4:"); OConsole.oprint(userinfo4); OConsole.oprint("\n"); userinfo5 = locations.getUserInfo5(20725); OConsole.oprint("User Info5:"); OConsole.oprint(userinfo5); OConsole.oprint("\n"); val_idx = locations.getValuationIndex(20725); OConsole.oprint("Valuation Idx:"); OConsole.oprint(val_idx); OConsole.oprint("\n"); } }

### `setUserInfo1`

```java
public int setUserInfo1(int loc_id, java.lang.String user_info1) throws OException
```

This method sets the value of the "User Info 1" field for a given Location in the Location table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID to set.
- user_info1 - Additional custom information that will be associated with the given location.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** loc_set_user_info_1

### `getUserInfo2`

```java
public java.lang.String getUserInfo2(int loc_id) throws OException
```

This method gets the value of the "User Info 2" field for a given Location ID in the Locations table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID from which User Info 2 string will be retrieved.

**Returns:** User Info 2 value on success. NULL otherwise.

**Throws**
- OException

**AvsFunction:** SCRIPT_loc_get_user_info_2

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class loc_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, defaultval, def_pricing, ext_id, idx_loc; int loc_type, ref_src, sub_ba, tax_ref, time_zone, val_idx; String ext_name, long_name, loc_name, userinfo1, userinfo2, userinfo3, userinfo4, userinfo5; //ID passed to Get functions is a Location from the pwr_locations table PowerLocations locations = ElectricityDelivery.loadLocations(); active = locations.getActive(20725); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = locations.getBalancingAreaTransProvider(20725); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); loc_name = locations.getLocationName(20725); OConsole.oprint("Location Name:"); OConsole.oprint(loc_name); OConsole.oprint("\n"); defaultval = locations.getDefault(20725); OConsole.oprint("Default:"); OConsole.oprint(defaultval); OConsole.oprint("\n"); def_pricing = locations.getDefaultPricing(20725); OConsole.oprint("Default Pricing:"); OConsole.oprint(def_pricing); OConsole.oprint("\n"); ext_id = locations.getExtId(20725); OConsole.oprint("Ext ID:"); OConsole.oprint(ext_id); OConsole.oprint("\n"); ext_name = locations.getExtName(20725); OConsole.oprint("Ext Name:"); OConsole.oprint(ext_name); OConsole.oprint("\n"); long_name = locations.getLongName(20725); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); idx_loc = locations.getIndexLocation(20725); OConsole.oprint("Index Location:"); OConsole.oprint(idx_loc); OConsole.oprint("\n"); loc_type = locations.getLocationType(20725); OConsole.oprint("Location Type:"); OConsole.oprint(loc_type); OConsole.oprint("\n"); ref_src = locations.getRefSource(20725); OConsole.oprint("Ref Source:"); OConsole.oprint(ref_src); OConsole.oprint("\n"); sub_ba = locations.getSubBalancingArea(20725); OConsole.oprint("Sub BA:"); OConsole.oprint(sub_ba); OConsole.oprint("\n"); tax_ref = locations.getTaxReference(20725); OConsole.oprint("Tax Ref:"); OConsole.oprint(tax_ref); OConsole.oprint("\n"); time_zone = locations.getTimeZone(20725); OConsole.oprint("Time Zone:"); OConsole.oprint(time_zone); OConsole.oprint("\n"); userinfo1 = locations.getUserInfo1(20725); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = locations.getUserInfo2(20725); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = locations.getUserInfo3(20725); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); userinfo4 = locations.getUserInfo4(20725); OConsole.oprint("User Info4:"); OConsole.oprint(userinfo4); OConsole.oprint("\n"); userinfo5 = locations.getUserInfo5(20725); OConsole.oprint("User Info5:"); OConsole.oprint(userinfo5); OConsole.oprint("\n"); val_idx = locations.getValuationIndex(20725); OConsole.oprint("Valuation Idx:"); OConsole.oprint(val_idx); OConsole.oprint("\n"); } }

### `setUserInfo2`

```java
public int setUserInfo2(int loc_id, java.lang.String user_info2) throws OException
```

This method sets the value of the "User Info 2" field for a given Location in the Location table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID to set.
- user_info2 - Additional custom information that will be associated with the given location.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** loc_set_user_info_2

### `getUserInfo3`

```java
public java.lang.String getUserInfo3(int loc_id) throws OException
```

This method gets the value of the "User Info 3" field for a given Location ID in the Locations table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID from which User Info 3 string will be retrieved.

**Returns:** User Info 3 value on success. NULL otherwise.

**Throws**
- OException

**AvsFunction:** SCRIPT_loc_get_user_info_3

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class loc_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, defaultval, def_pricing, ext_id, idx_loc; int loc_type, ref_src, sub_ba, tax_ref, time_zone, val_idx; String ext_name, long_name, loc_name, userinfo1, userinfo2, userinfo3, userinfo4, userinfo5; //ID passed to Get functions is a Location from the pwr_locations table PowerLocations locations = ElectricityDelivery.loadLocations(); active = locations.getActive(20725); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = locations.getBalancingAreaTransProvider(20725); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); loc_name = locations.getLocationName(20725); OConsole.oprint("Location Name:"); OConsole.oprint(loc_name); OConsole.oprint("\n"); defaultval = locations.getDefault(20725); OConsole.oprint("Default:"); OConsole.oprint(defaultval); OConsole.oprint("\n"); def_pricing = locations.getDefaultPricing(20725); OConsole.oprint("Default Pricing:"); OConsole.oprint(def_pricing); OConsole.oprint("\n"); ext_id = locations.getExtId(20725); OConsole.oprint("Ext ID:"); OConsole.oprint(ext_id); OConsole.oprint("\n"); ext_name = locations.getExtName(20725); OConsole.oprint("Ext Name:"); OConsole.oprint(ext_name); OConsole.oprint("\n"); long_name = locations.getLongName(20725); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); idx_loc = locations.getIndexLocation(20725); OConsole.oprint("Index Location:"); OConsole.oprint(idx_loc); OConsole.oprint("\n"); loc_type = locations.getLocationType(20725); OConsole.oprint("Location Type:"); OConsole.oprint(loc_type); OConsole.oprint("\n"); ref_src = locations.getRefSource(20725); OConsole.oprint("Ref Source:"); OConsole.oprint(ref_src); OConsole.oprint("\n"); sub_ba = locations.getSubBalancingArea(20725); OConsole.oprint("Sub BA:"); OConsole.oprint(sub_ba); OConsole.oprint("\n"); tax_ref = locations.getTaxReference(20725); OConsole.oprint("Tax Ref:"); OConsole.oprint(tax_ref); OConsole.oprint("\n"); time_zone = locations.getTimeZone(20725); OConsole.oprint("Time Zone:"); OConsole.oprint(time_zone); OConsole.oprint("\n"); userinfo1 = locations.getUserInfo1(20725); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = locations.getUserInfo2(20725); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = locations.getUserInfo3(20725); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); userinfo4 = locations.getUserInfo4(20725); OConsole.oprint("User Info4:"); OConsole.oprint(userinfo4); OConsole.oprint("\n"); userinfo5 = locations.getUserInfo5(20725); OConsole.oprint("User Info5:"); OConsole.oprint(userinfo5); OConsole.oprint("\n"); val_idx = locations.getValuationIndex(20725); OConsole.oprint("Valuation Idx:"); OConsole.oprint(val_idx); OConsole.oprint("\n"); } }

### `setUserInfo3`

```java
public int setUserInfo3(int loc_id, java.lang.String user_info3) throws OException
```

This method sets the value of the "User Info 3" field for a given Location in the Location table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID to set.
- user_info3 - Additional custom information that will be associated with the given location.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** loc_set_user_info_3

### `getUserInfo4`

```java
public java.lang.String getUserInfo4(int loc_id) throws OException
```

This method gets the value of the "User Info 4" field for a given Location ID in the Locations table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID from which User Info 4 string will be retrieved.

**Returns:** User Info 4 value on success. NULL otherwise.

**Throws**
- OException

**AvsFunction:** SCRIPT_loc_get_user_info_4

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class loc_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, defaultval, def_pricing, ext_id, idx_loc; int loc_type, ref_src, sub_ba, tax_ref, time_zone, val_idx; String ext_name, long_name, loc_name, userinfo1, userinfo2, userinfo3, userinfo4, userinfo5; //ID passed to Get functions is a Location from the pwr_locations table PowerLocations locations = ElectricityDelivery.loadLocations(); active = locations.getActive(20725); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = locations.getBalancingAreaTransProvider(20725); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); loc_name = locations.getLocationName(20725); OConsole.oprint("Location Name:"); OConsole.oprint(loc_name); OConsole.oprint("\n"); defaultval = locations.getDefault(20725); OConsole.oprint("Default:"); OConsole.oprint(defaultval); OConsole.oprint("\n"); def_pricing = locations.getDefaultPricing(20725); OConsole.oprint("Default Pricing:"); OConsole.oprint(def_pricing); OConsole.oprint("\n"); ext_id = locations.getExtId(20725); OConsole.oprint("Ext ID:"); OConsole.oprint(ext_id); OConsole.oprint("\n"); ext_name = locations.getExtName(20725); OConsole.oprint("Ext Name:"); OConsole.oprint(ext_name); OConsole.oprint("\n"); long_name = locations.getLongName(20725); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); idx_loc = locations.getIndexLocation(20725); OConsole.oprint("Index Location:"); OConsole.oprint(idx_loc); OConsole.oprint("\n"); loc_type = locations.getLocationType(20725); OConsole.oprint("Location Type:"); OConsole.oprint(loc_type); OConsole.oprint("\n"); ref_src = locations.getRefSource(20725); OConsole.oprint("Ref Source:"); OConsole.oprint(ref_src); OConsole.oprint("\n"); sub_ba = locations.getSubBalancingArea(20725); OConsole.oprint("Sub BA:"); OConsole.oprint(sub_ba); OConsole.oprint("\n"); tax_ref = locations.getTaxReference(20725); OConsole.oprint("Tax Ref:"); OConsole.oprint(tax_ref); OConsole.oprint("\n"); time_zone = locations.getTimeZone(20725); OConsole.oprint("Time Zone:"); OConsole.oprint(time_zone); OConsole.oprint("\n"); userinfo1 = locations.getUserInfo1(20725); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = locations.getUserInfo2(20725); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = locations.getUserInfo3(20725); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); userinfo4 = locations.getUserInfo4(20725); OConsole.oprint("User Info4:"); OConsole.oprint(userinfo4); OConsole.oprint("\n"); userinfo5 = locations.getUserInfo5(20725); OConsole.oprint("User Info5:"); OConsole.oprint(userinfo5); OConsole.oprint("\n"); val_idx = locations.getValuationIndex(20725); OConsole.oprint("Valuation Idx:"); OConsole.oprint(val_idx); OConsole.oprint("\n"); } }

### `setUserInfo4`

```java
public int setUserInfo4(int loc_id, java.lang.String user_info4) throws OException
```

This method sets the value of the "User Info 4" field for a given Location in the Location table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID to set.
- user_info4 - Additional custom information that will be associated with the given location.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** loc_set_user_info_4

### `getUserInfo5`

```java
public java.lang.String getUserInfo5(int loc_id) throws OException
```

This method gets the value of the "User Info 5" field for a given Location ID in the Locations table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID from which User Info 5 string will be retrieved.

**Returns:** User Info 5 value on success. NULL otherwise.

**Throws**
- OException

**AvsFunction:** SCRIPT_loc_get_user_info_5

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class loc_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, defaultval, def_pricing, ext_id, idx_loc; int loc_type, ref_src, sub_ba, tax_ref, time_zone, val_idx; String ext_name, long_name, loc_name, userinfo1, userinfo2, userinfo3, userinfo4, userinfo5; //ID passed to Get functions is a Location from the pwr_locations table PowerLocations locations = ElectricityDelivery.loadLocations(); active = locations.getActive(20725); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = locations.getBalancingAreaTransProvider(20725); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); loc_name = locations.getLocationName(20725); OConsole.oprint("Location Name:"); OConsole.oprint(loc_name); OConsole.oprint("\n"); defaultval = locations.getDefault(20725); OConsole.oprint("Default:"); OConsole.oprint(defaultval); OConsole.oprint("\n"); def_pricing = locations.getDefaultPricing(20725); OConsole.oprint("Default Pricing:"); OConsole.oprint(def_pricing); OConsole.oprint("\n"); ext_id = locations.getExtId(20725); OConsole.oprint("Ext ID:"); OConsole.oprint(ext_id); OConsole.oprint("\n"); ext_name = locations.getExtName(20725); OConsole.oprint("Ext Name:"); OConsole.oprint(ext_name); OConsole.oprint("\n"); long_name = locations.getLongName(20725); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); idx_loc = locations.getIndexLocation(20725); OConsole.oprint("Index Location:"); OConsole.oprint(idx_loc); OConsole.oprint("\n"); loc_type = locations.getLocationType(20725); OConsole.oprint("Location Type:"); OConsole.oprint(loc_type); OConsole.oprint("\n"); ref_src = locations.getRefSource(20725); OConsole.oprint("Ref Source:"); OConsole.oprint(ref_src); OConsole.oprint("\n"); sub_ba = locations.getSubBalancingArea(20725); OConsole.oprint("Sub BA:"); OConsole.oprint(sub_ba); OConsole.oprint("\n"); tax_ref = locations.getTaxReference(20725); OConsole.oprint("Tax Ref:"); OConsole.oprint(tax_ref); OConsole.oprint("\n"); time_zone = locations.getTimeZone(20725); OConsole.oprint("Time Zone:"); OConsole.oprint(time_zone); OConsole.oprint("\n"); userinfo1 = locations.getUserInfo1(20725); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = locations.getUserInfo2(20725); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = locations.getUserInfo3(20725); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); userinfo4 = locations.getUserInfo4(20725); OConsole.oprint("User Info4:"); OConsole.oprint(userinfo4); OConsole.oprint("\n"); userinfo5 = locations.getUserInfo5(20725); OConsole.oprint("User Info5:"); OConsole.oprint(userinfo5); OConsole.oprint("\n"); val_idx = locations.getValuationIndex(20725); OConsole.oprint("Valuation Idx:"); OConsole.oprint(val_idx); OConsole.oprint("\n"); } }

### `setUserInfo5`

```java
public int setUserInfo5(int loc_id, java.lang.String user_info5) throws OException
```

This method sets the value of the "User Info 5" field for a given Location in the Location table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID to set.
- user_info5 - Additional custom information that will be associated with the given location.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** loc_set_user_info_5

### `getLongName`

```java
public java.lang.String getLongName(int loc_id) throws OException
```

This method gets the value of the "Long Name" field for a given Location ID in the Locations table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID from which Long Name string will be retrieved.

**Returns:** Long Name value on success. NULL otherwise.

**Throws**
- OException

**AvsFunction:** SCRIPT_loc_get_long_name

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class loc_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, defaultval, def_pricing, ext_id, idx_loc; int loc_type, ref_src, sub_ba, tax_ref, time_zone, val_idx; String ext_name, long_name, loc_name, userinfo1, userinfo2, userinfo3, userinfo4, userinfo5; //ID passed to Get functions is a Location from the pwr_locations table PowerLocations locations = ElectricityDelivery.loadLocations(); active = locations.getActive(20725); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = locations.getBalancingAreaTransProvider(20725); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); loc_name = locations.getLocationName(20725); OConsole.oprint("Location Name:"); OConsole.oprint(loc_name); OConsole.oprint("\n"); defaultval = locations.getDefault(20725); OConsole.oprint("Default:"); OConsole.oprint(defaultval); OConsole.oprint("\n"); def_pricing = locations.getDefaultPricing(20725); OConsole.oprint("Default Pricing:"); OConsole.oprint(def_pricing); OConsole.oprint("\n"); ext_id = locations.getExtId(20725); OConsole.oprint("Ext ID:"); OConsole.oprint(ext_id); OConsole.oprint("\n"); ext_name = locations.getExtName(20725); OConsole.oprint("Ext Name:"); OConsole.oprint(ext_name); OConsole.oprint("\n"); long_name = locations.getLongName(20725); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); idx_loc = locations.getIndexLocation(20725); OConsole.oprint("Index Location:"); OConsole.oprint(idx_loc); OConsole.oprint("\n"); loc_type = locations.getLocationType(20725); OConsole.oprint("Location Type:"); OConsole.oprint(loc_type); OConsole.oprint("\n"); ref_src = locations.getRefSource(20725); OConsole.oprint("Ref Source:"); OConsole.oprint(ref_src); OConsole.oprint("\n"); sub_ba = locations.getSubBalancingArea(20725); OConsole.oprint("Sub BA:"); OConsole.oprint(sub_ba); OConsole.oprint("\n"); tax_ref = locations.getTaxReference(20725); OConsole.oprint("Tax Ref:"); OConsole.oprint(tax_ref); OConsole.oprint("\n"); time_zone = locations.getTimeZone(20725); OConsole.oprint("Time Zone:"); OConsole.oprint(time_zone); OConsole.oprint("\n"); userinfo1 = locations.getUserInfo1(20725); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = locations.getUserInfo2(20725); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = locations.getUserInfo3(20725); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); userinfo4 = locations.getUserInfo4(20725); OConsole.oprint("User Info4:"); OConsole.oprint(userinfo4); OConsole.oprint("\n"); userinfo5 = locations.getUserInfo5(20725); OConsole.oprint("User Info5:"); OConsole.oprint(userinfo5); OConsole.oprint("\n"); val_idx = locations.getValuationIndex(20725); OConsole.oprint("Valuation Idx:"); OConsole.oprint(val_idx); OConsole.oprint("\n"); } }

### `setLongName`

```java
public int setLongName(int loc_id, java.lang.String long_name) throws OException
```

This method sets the value of the "Long Name" field for a given Location in the Location table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - Location ID to set.
- long_name - Long Name that will be set for the location.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** loc_set_long_name

### `deleteLocation`

```java
public int deleteLocation(int loc_id) throws OException
```

This method deletes a row from the table member of a PowerLocations given the ID of that row. Rows that are already saved to the database will not be deleted from it once SavePowerLocations() is called because there is no delete functionality in the Locations tab of Electricity Delivery. Instead, this function should be used in order to delete unsaved rows from the PowerLocations object. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- loc_id - ID of the location that will be deleted.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** loc_delete

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class loc_delete implements IScript { public void execute(IContainerContext context) throws OException { PowerLocations locations = ElectricityDelivery.loadLocations(); Table testTable = locations.getViewableTable(); testTable.viewTable(); //IDs passed to delete function are found in pwr_locations table locations.deleteLocation(20725); testTable = locations.getViewableTable(); testTable.viewTable(); } }

### `saveLocations`

```java
public int saveLocations() throws OException
```

Saves the Locations table from the PowerLocations object to the database. ASSOCIATED_GUI_PROCESS: This is the equivalent of clicking File->Save in Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** loc_save

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class loc_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { PowerLocations locations = ElectricityDelivery.loadLocations(); Table testTable = locations.getViewableTable(); testTable.viewTable(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class loc_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba_tp, defaultval, def_pricing, ext_id, idx_loc; int loc_type, ref_src, sub_ba, tax_ref, time_zone, val_idx; String ext_name, long_name, loc_name, userinfo1, userinfo2, userinfo3, userinfo4, userinfo5; //ID passed to Get functions is a Location from the pwr_locations table PowerLocations locations = ElectricityDelivery.loadLocations(); active = locations.getActive(20725); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba_tp = locations.getBalancingAreaTransProvider(20725); OConsole.oprint("BA/TP:"); OConsole.oprint(ba_tp); OConsole.oprint("\n"); loc_name = locations.getLocationName(20725); OConsole.oprint("Location Name:"); OConsole.oprint(loc_name); OConsole.oprint("\n"); defaultval = locations.getDefault(20725); OConsole.oprint("Default:"); OConsole.oprint(defaultval); OConsole.oprint("\n"); def_pricing = locations.getDefaultPricing(20725); OConsole.oprint("Default Pricing:"); OConsole.oprint(def_pricing); OConsole.oprint("\n"); ext_id = locations.getExtId(20725); OConsole.oprint("Ext ID:"); OConsole.oprint(ext_id); OConsole.oprint("\n"); ext_name = locations.getExtName(20725); OConsole.oprint("Ext Name:"); OConsole.oprint(ext_name); OConsole.oprint("\n"); long_name = locations.getLongName(20725); OConsole.oprint("Long Name:"); OConsole.oprint(long_name); OConsole.oprint("\n"); idx_loc = locations.getIndexLocation(20725); OConsole.oprint("Index Location:"); OConsole.oprint(idx_loc); OConsole.oprint("\n"); loc_type = locations.getLocationType(20725); OConsole.oprint("Location Type:"); OConsole.oprint(loc_type); OConsole.oprint("\n"); ref_src = locations.getRefSource(20725); OConsole.oprint("Ref Source:"); OConsole.oprint(ref_src); OConsole.oprint("\n"); sub_ba = locations.getSubBalancingArea(20725); OConsole.oprint("Sub BA:"); OConsole.oprint(sub_ba); OConsole.oprint("\n"); tax_ref = locations.getTaxReference(20725); OConsole.oprint("Tax Ref:"); OConsole.oprint(tax_ref); OConsole.oprint("\n"); time_zone = locations.getTimeZone(20725); OConsole.oprint("Time Zone:"); OConsole.oprint(time_zone); OConsole.oprint("\n"); userinfo1 = locations.getUserInfo1(20725); OConsole.oprint("User Info1:"); OConsole.oprint(userinfo1); OConsole.oprint("\n"); userinfo2 = locations.getUserInfo2(20725); OConsole.oprint("User Info2:"); OConsole.oprint(userinfo2); OConsole.oprint("\n"); userinfo3 = locations.getUserInfo3(20725); OConsole.oprint("User Info3:"); OConsole.oprint(userinfo3); OConsole.oprint("\n"); userinfo4 = locations.getUserInfo4(20725); OConsole.oprint("User Info4:"); OConsole.oprint(userinfo4); OConsole.oprint("\n"); userinfo5 = locations.getUserInfo5(20725); OConsole.oprint("User Info5:"); OConsole.oprint(userinfo5); OConsole.oprint("\n"); val_idx = locations.getValuationIndex(20725); OConsole.oprint("Valuation Idx:"); OConsole.oprint(val_idx); OConsole.oprint("\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class loc_delete implements IScript { public void execute(IContainerContext context) throws OException { PowerLocations locations = ElectricityDelivery.loadLocations(); Table testTable = locations.getViewableTable(); testTable.viewTable(); //IDs passed to delete function are found in pwr_locations table locations.deleteLocation(20725); testTable = locations.getViewableTable(); testTable.viewTable(); } }
```

## Provenance

Embedded pages: `PowerLocations.html`, `PowerLocations_1.html`
