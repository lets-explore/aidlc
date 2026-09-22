# SourceSink

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class SourceSink extends OIntPtr`

This class provides functionality for viewing and manipulating static data from the Source/Sink tab in Electricity Delivery.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static SourceSink wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `getViewableTable`

```java
public Table getViewableTable() throws OException
```

This method retrieves a formatted viewable Source/Sink table from the SourceSink object. MINIMUM_SYSTEM_VERSION: V14

**Returns:** Returns a copy of the Source/Sink table.

**Throws**
- OException

**AvsFunction:** SCRIPT_sourcesink_get_viewable_table

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sourcesink_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { SourceSink sourcesink = ElectricityDelivery.loadSourceSink(); Table testTable = sourcesink.getViewableTable(); testTable.viewTable(); } }

### `addSourceSink`

```java
public int addSourceSink() throws OException
```

This method adds a new row to the table member of a SourceSink object. Each newly added row will contain a decrementing negative ID in the ID field. This method will not save the newly added row to the database. Save will only occur when SaveSourceSink() is called. MINIMUM_SYSTEM_VERSION: V14

**Returns:** The method returns the ID of the newly added row on success and OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** sourcesink_add

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sourcesink_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { SourceSink sourcesink = ElectricityDelivery.loadSourceSink(); int sourcesink_id = sourcesink.addSourceSink(); sourcesink.setActive(sourcesink_id, 0); sourcesink.setBalancingArea(sourcesink_id, 20132); //NEVP(BA) (from pwr_control_area table) sourcesink.setPorPod(sourcesink_id, 20405); //NEVPSYS (from pwr_locations table) sourcesink.setRegion(sourcesink_id, 20020); //WECC (from pwr_regions table) sourcesink.setSourceSink(sourcesink_id, 20408); //RG4ECON (from pwr_locations table) sourcesink.setTp(sourcesink_id, 20131); //NEVP(TP) (from pwr_control_area table) sourcesink.saveSourceSink(); Table testTable = sourcesink.getViewableTable(); testTable.viewTable(); } }

### `setBalancingArea`

```java
public int setBalancingArea(int sourcesink_id, int bal_area) throws OException
```

This method sets the value of the "BA" field for a given SourceSink in the SourceSink table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sourcesink_id - SourceSink ID to set.
- bal_area - Internal Endur ID representing Balancing Area.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** sourcesink_set_balancing_area

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sourcesink_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { SourceSink sourcesink = ElectricityDelivery.loadSourceSink(); int sourcesink_id = sourcesink.addSourceSink(); sourcesink.setActive(sourcesink_id, 0); sourcesink.setBalancingArea(sourcesink_id, 20132); //NEVP(BA) (from pwr_control_area table) sourcesink.setPorPod(sourcesink_id, 20405); //NEVPSYS (from pwr_locations table) sourcesink.setRegion(sourcesink_id, 20020); //WECC (from pwr_regions table) sourcesink.setSourceSink(sourcesink_id, 20408); //RG4ECON (from pwr_locations table) sourcesink.setTp(sourcesink_id, 20131); //NEVP(TP) (from pwr_control_area table) sourcesink.saveSourceSink(); Table testTable = sourcesink.getViewableTable(); testTable.viewTable(); } }

### `getBalancingArea`

```java
public int getBalancingArea(int sourcesink_id) throws OException
```

This method gets the value of the "BA" field for a given Source/Sink ID in the Source/Sink table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sourcesink_id - Source/Sink ID from which Balancing area value will be retrieved.

**Returns:** BA value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_sourcesink_get_balancing_area

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sourcesink_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba, porpod, region, sourcesink_val, tp; //ID passed to Get functions is a Source/Sink from the pwr_source_sink table SourceSink sourcesink = ElectricityDelivery.loadSourceSink(); active = sourcesink.getActive(20089); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba = sourcesink.getBalancingArea(20089); OConsole.oprint("BA:"); OConsole.oprint(ba); OConsole.oprint("\n"); porpod = sourcesink.getPorPod(20089); OConsole.oprint("POR/POD:"); OConsole.oprint(porpod); OConsole.oprint("\n"); region = sourcesink.getRegion(20089); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); sourcesink_val = sourcesink.getSourceSink(20089); OConsole.oprint("Source sink:"); OConsole.oprint(sourcesink_val); OConsole.oprint("\n"); tp = sourcesink.getTp(20089); OConsole.oprint("TP:"); OConsole.oprint(tp); OConsole.oprint("\n"); } }

### `setRegion`

```java
public int setRegion(int sourcesink_id, int region) throws OException
```

This method sets the value of the "Region" field for a given SourceSink in the SourceSink table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sourcesink_id - SourceSink ID to set.
- region - Internal Endur ID representing Region.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** sourcesink_set_region

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sourcesink_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { SourceSink sourcesink = ElectricityDelivery.loadSourceSink(); int sourcesink_id = sourcesink.addSourceSink(); sourcesink.setActive(sourcesink_id, 0); sourcesink.setBalancingArea(sourcesink_id, 20132); //NEVP(BA) (from pwr_control_area table) sourcesink.setPorPod(sourcesink_id, 20405); //NEVPSYS (from pwr_locations table) sourcesink.setRegion(sourcesink_id, 20020); //WECC (from pwr_regions table) sourcesink.setSourceSink(sourcesink_id, 20408); //RG4ECON (from pwr_locations table) sourcesink.setTp(sourcesink_id, 20131); //NEVP(TP) (from pwr_control_area table) sourcesink.saveSourceSink(); Table testTable = sourcesink.getViewableTable(); testTable.viewTable(); } }

### `getRegion`

```java
public int getRegion(int sourcesink_id) throws OException
```

This method gets the value of the "Region" field for a given Source/Sink ID in the Source/Sink table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sourcesink_id - Source/Sink ID from which Region value will be retrieved.

**Returns:** Region value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_sourcesink_get_region

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sourcesink_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba, porpod, region, sourcesink_val, tp; //ID passed to Get functions is a Source/Sink from the pwr_source_sink table SourceSink sourcesink = ElectricityDelivery.loadSourceSink(); active = sourcesink.getActive(20089); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba = sourcesink.getBalancingArea(20089); OConsole.oprint("BA:"); OConsole.oprint(ba); OConsole.oprint("\n"); porpod = sourcesink.getPorPod(20089); OConsole.oprint("POR/POD:"); OConsole.oprint(porpod); OConsole.oprint("\n"); region = sourcesink.getRegion(20089); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); sourcesink_val = sourcesink.getSourceSink(20089); OConsole.oprint("Source sink:"); OConsole.oprint(sourcesink_val); OConsole.oprint("\n"); tp = sourcesink.getTp(20089); OConsole.oprint("TP:"); OConsole.oprint(tp); OConsole.oprint("\n"); } }

### `setTp`

```java
public int setTp(int sourcesink_id, int tp) throws OException
```

This method sets the value of the "TP" field for a given SourceSink in the SourceSink table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sourcesink_id - Source Sink ID to set.
- tp - Internal Endur ID representing Transmission Provider.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** sourcesink_set_tp

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sourcesink_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { SourceSink sourcesink = ElectricityDelivery.loadSourceSink(); int sourcesink_id = sourcesink.addSourceSink(); sourcesink.setActive(sourcesink_id, 0); sourcesink.setBalancingArea(sourcesink_id, 20132); //NEVP(BA) (from pwr_control_area table) sourcesink.setPorPod(sourcesink_id, 20405); //NEVPSYS (from pwr_locations table) sourcesink.setRegion(sourcesink_id, 20020); //WECC (from pwr_regions table) sourcesink.setSourceSink(sourcesink_id, 20408); //RG4ECON (from pwr_locations table) sourcesink.setTp(sourcesink_id, 20131); //NEVP(TP) (from pwr_control_area table) sourcesink.saveSourceSink(); Table testTable = sourcesink.getViewableTable(); testTable.viewTable(); } }

### `getTp`

```java
public int getTp(int sourcesink_id) throws OException
```

This method gets the value of the "TP" field for a given Source/Sink ID in the Source/Sink table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sourcesink_id - Source/Sink ID from which Transmission Provider value will be retrieved.

**Returns:** TP value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_sourcesink_get_tp

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sourcesink_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba, porpod, region, sourcesink_val, tp; //ID passed to Get functions is a Source/Sink from the pwr_source_sink table SourceSink sourcesink = ElectricityDelivery.loadSourceSink(); active = sourcesink.getActive(20089); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba = sourcesink.getBalancingArea(20089); OConsole.oprint("BA:"); OConsole.oprint(ba); OConsole.oprint("\n"); porpod = sourcesink.getPorPod(20089); OConsole.oprint("POR/POD:"); OConsole.oprint(porpod); OConsole.oprint("\n"); region = sourcesink.getRegion(20089); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); sourcesink_val = sourcesink.getSourceSink(20089); OConsole.oprint("Source sink:"); OConsole.oprint(sourcesink_val); OConsole.oprint("\n"); tp = sourcesink.getTp(20089); OConsole.oprint("TP:"); OConsole.oprint(tp); OConsole.oprint("\n"); } }

### `setPorPod`

```java
public int setPorPod(int sourcesink_id, int por_pod) throws OException
```

This method sets the value of the "Por/Pod" field for a given SourceSink in the SourceSink table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sourcesink_id - SourceSink ID to set.
- por_pod - Internal Endur ID representing Point of Receipt/Point of Delivery locations applicable to a Transmission Provider.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** sourcesink_set_porpod

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sourcesink_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { SourceSink sourcesink = ElectricityDelivery.loadSourceSink(); int sourcesink_id = sourcesink.addSourceSink(); sourcesink.setActive(sourcesink_id, 0); sourcesink.setBalancingArea(sourcesink_id, 20132); //NEVP(BA) (from pwr_control_area table) sourcesink.setPorPod(sourcesink_id, 20405); //NEVPSYS (from pwr_locations table) sourcesink.setRegion(sourcesink_id, 20020); //WECC (from pwr_regions table) sourcesink.setSourceSink(sourcesink_id, 20408); //RG4ECON (from pwr_locations table) sourcesink.setTp(sourcesink_id, 20131); //NEVP(TP) (from pwr_control_area table) sourcesink.saveSourceSink(); Table testTable = sourcesink.getViewableTable(); testTable.viewTable(); } }

### `getPorPod`

```java
public int getPorPod(int sourcesink_id) throws OException
```

This method gets the value of the "POR/POD" field for a given Source/Sink ID in the Source/Sink table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sourcesink_id - Source/Sink ID from which the POR/POD value will be retrieved.

**Returns:** POR/POD value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_sourcesink_get_porpod

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sourcesink_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba, porpod, region, sourcesink_val, tp; //ID passed to Get functions is a Source/Sink from the pwr_source_sink table SourceSink sourcesink = ElectricityDelivery.loadSourceSink(); active = sourcesink.getActive(20089); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba = sourcesink.getBalancingArea(20089); OConsole.oprint("BA:"); OConsole.oprint(ba); OConsole.oprint("\n"); porpod = sourcesink.getPorPod(20089); OConsole.oprint("POR/POD:"); OConsole.oprint(porpod); OConsole.oprint("\n"); region = sourcesink.getRegion(20089); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); sourcesink_val = sourcesink.getSourceSink(20089); OConsole.oprint("Source sink:"); OConsole.oprint(sourcesink_val); OConsole.oprint("\n"); tp = sourcesink.getTp(20089); OConsole.oprint("TP:"); OConsole.oprint(tp); OConsole.oprint("\n"); } }

### `setSourceSink`

```java
public int setSourceSink(int sourcesink_id, int sourcesink_val) throws OException
```

This method sets the value of the "SourceSink" field for a given SourceSink in the Source Sink table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sourcesink_id - SourceSink ID to set.
- sourcesink_val - Internal Endur ID representing Source/Sink locations applicable to a Transmission Provider.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** sourcesink_set_sourcesink

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sourcesink_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { SourceSink sourcesink = ElectricityDelivery.loadSourceSink(); int sourcesink_id = sourcesink.addSourceSink(); sourcesink.setActive(sourcesink_id, 0); sourcesink.setBalancingArea(sourcesink_id, 20132); //NEVP(BA) (from pwr_control_area table) sourcesink.setPorPod(sourcesink_id, 20405); //NEVPSYS (from pwr_locations table) sourcesink.setRegion(sourcesink_id, 20020); //WECC (from pwr_regions table) sourcesink.setSourceSink(sourcesink_id, 20408); //RG4ECON (from pwr_locations table) sourcesink.setTp(sourcesink_id, 20131); //NEVP(TP) (from pwr_control_area table) sourcesink.saveSourceSink(); Table testTable = sourcesink.getViewableTable(); testTable.viewTable(); } }

### `getSourceSink`

```java
public int getSourceSink(int sourcesink_id) throws OException
```

This method gets the value of the "Source/Sink" field for a given Source/Sink ID in the Source/Sink table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sourcesink_id - Source/Sink ID from which Source/Sink ID value will be retrieved.

**Returns:** Source/Sink value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_sourcesink_get_sourcesink

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sourcesink_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba, porpod, region, sourcesink_val, tp; //ID passed to Get functions is a Source/Sink from the pwr_source_sink table SourceSink sourcesink = ElectricityDelivery.loadSourceSink(); active = sourcesink.getActive(20089); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba = sourcesink.getBalancingArea(20089); OConsole.oprint("BA:"); OConsole.oprint(ba); OConsole.oprint("\n"); porpod = sourcesink.getPorPod(20089); OConsole.oprint("POR/POD:"); OConsole.oprint(porpod); OConsole.oprint("\n"); region = sourcesink.getRegion(20089); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); sourcesink_val = sourcesink.getSourceSink(20089); OConsole.oprint("Source sink:"); OConsole.oprint(sourcesink_val); OConsole.oprint("\n"); tp = sourcesink.getTp(20089); OConsole.oprint("TP:"); OConsole.oprint(tp); OConsole.oprint("\n"); } }

### `setActive`

```java
public int setActive(int sourcesink_id, int active) throws OException
```

This method sets the value of the "Active" field for a given SourceSink in the SourceSink table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sourcesink_id - SourceSink ID to set.
- active - Indicates whether a source sink is active for use.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** sourcesink_set_active_flag

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sourcesink_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { SourceSink sourcesink = ElectricityDelivery.loadSourceSink(); int sourcesink_id = sourcesink.addSourceSink(); sourcesink.setActive(sourcesink_id, 0); sourcesink.setBalancingArea(sourcesink_id, 20132); //NEVP(BA) (from pwr_control_area table) sourcesink.setPorPod(sourcesink_id, 20405); //NEVPSYS (from pwr_locations table) sourcesink.setRegion(sourcesink_id, 20020); //WECC (from pwr_regions table) sourcesink.setSourceSink(sourcesink_id, 20408); //RG4ECON (from pwr_locations table) sourcesink.setTp(sourcesink_id, 20131); //NEVP(TP) (from pwr_control_area table) sourcesink.saveSourceSink(); Table testTable = sourcesink.getViewableTable(); testTable.viewTable(); } }

### `getActive`

```java
public int getActive(int sourcesink_id) throws OException
```

This method gets the value of the "Active" field for a given Source/Sink ID in the Source/Sink table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sourcesink_id - Source/Sink ID from which Active value will be retrieved.

**Returns:** Active Flag value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_sourcesink_get_active_flag

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sourcesink_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba, porpod, region, sourcesink_val, tp; //ID passed to Get functions is a Source/Sink from the pwr_source_sink table SourceSink sourcesink = ElectricityDelivery.loadSourceSink(); active = sourcesink.getActive(20089); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba = sourcesink.getBalancingArea(20089); OConsole.oprint("BA:"); OConsole.oprint(ba); OConsole.oprint("\n"); porpod = sourcesink.getPorPod(20089); OConsole.oprint("POR/POD:"); OConsole.oprint(porpod); OConsole.oprint("\n"); region = sourcesink.getRegion(20089); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); sourcesink_val = sourcesink.getSourceSink(20089); OConsole.oprint("Source sink:"); OConsole.oprint(sourcesink_val); OConsole.oprint("\n"); tp = sourcesink.getTp(20089); OConsole.oprint("TP:"); OConsole.oprint(tp); OConsole.oprint("\n"); } }

### `deleteSourceSink`

```java
public int deleteSourceSink(int sourcesink_id) throws OException
```

This method deletes a row from the table member of a SourceSink given the ID of that row. Rows that are already saved to the database will not be deleted from it once SaveSourceSink() is called because there is no delete functionality in the Source/Sink tab of Electricity Delivery. Instead, this function should be used in order to delete unsaved rows from the SourceSink object. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- sourcesink_id - Source/Sink that will be deleted.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** sourcesink_delete

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sourcesink_delete implements IScript { public void execute(IContainerContext context) throws OException { SourceSink sourcesink = ElectricityDelivery.loadSourceSink(); Table testTable = sourcesink.getViewableTable(); testTable.viewTable(); //IDs passed to delete function are found in pwr_source_sink table sourcesink.deleteSourceSink(20089); testTable = sourcesink.getViewableTable(); testTable.viewTable(); } }

### `saveSourceSink`

```java
public int saveSourceSink() throws OException
```

Saves the Source/Sink table from the SourceSink object to the database. ASSOCIATED_GUI_PROCESS: This is the equivalent of clicking File->Save in Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** sourcesink_save

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sourcesink_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { SourceSink sourcesink = ElectricityDelivery.loadSourceSink(); int sourcesink_id = sourcesink.addSourceSink(); sourcesink.setActive(sourcesink_id, 0); sourcesink.setBalancingArea(sourcesink_id, 20132); //NEVP(BA) (from pwr_control_area table) sourcesink.setPorPod(sourcesink_id, 20405); //NEVPSYS (from pwr_locations table) sourcesink.setRegion(sourcesink_id, 20020); //WECC (from pwr_regions table) sourcesink.setSourceSink(sourcesink_id, 20408); //RG4ECON (from pwr_locations table) sourcesink.setTp(sourcesink_id, 20131); //NEVP(TP) (from pwr_control_area table) sourcesink.saveSourceSink(); Table testTable = sourcesink.getViewableTable(); testTable.viewTable(); } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sourcesink_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { SourceSink sourcesink = ElectricityDelivery.loadSourceSink(); Table testTable = sourcesink.getViewableTable(); testTable.viewTable(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sourcesink_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { SourceSink sourcesink = ElectricityDelivery.loadSourceSink(); int sourcesink_id = sourcesink.addSourceSink(); sourcesink.setActive(sourcesink_id, 0); sourcesink.setBalancingArea(sourcesink_id, 20132); //NEVP(BA) (from pwr_control_area table) sourcesink.setPorPod(sourcesink_id, 20405); //NEVPSYS (from pwr_locations table) sourcesink.setRegion(sourcesink_id, 20020); //WECC (from pwr_regions table) sourcesink.setSourceSink(sourcesink_id, 20408); //RG4ECON (from pwr_locations table) sourcesink.setTp(sourcesink_id, 20131); //NEVP(TP) (from pwr_control_area table) sourcesink.saveSourceSink(); Table testTable = sourcesink.getViewableTable(); testTable.viewTable(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sourcesink_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, ba, porpod, region, sourcesink_val, tp; //ID passed to Get functions is a Source/Sink from the pwr_source_sink table SourceSink sourcesink = ElectricityDelivery.loadSourceSink(); active = sourcesink.getActive(20089); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ba = sourcesink.getBalancingArea(20089); OConsole.oprint("BA:"); OConsole.oprint(ba); OConsole.oprint("\n"); porpod = sourcesink.getPorPod(20089); OConsole.oprint("POR/POD:"); OConsole.oprint(porpod); OConsole.oprint("\n"); region = sourcesink.getRegion(20089); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); sourcesink_val = sourcesink.getSourceSink(20089); OConsole.oprint("Source sink:"); OConsole.oprint(sourcesink_val); OConsole.oprint("\n"); tp = sourcesink.getTp(20089); OConsole.oprint("TP:"); OConsole.oprint(tp); OConsole.oprint("\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sourcesink_delete implements IScript { public void execute(IContainerContext context) throws OException { SourceSink sourcesink = ElectricityDelivery.loadSourceSink(); Table testTable = sourcesink.getViewableTable(); testTable.viewTable(); //IDs passed to delete function are found in pwr_source_sink table sourcesink.deleteSourceSink(20089); testTable = sourcesink.getViewableTable(); testTable.viewTable(); } }
```

## Provenance

Embedded pages: `SourceSink.html`, `SourceSink_1.html`
