# ProvidersPhysLoss

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class ProvidersPhysLoss extends OIntPtr`

This class provides functionality for viewing and manipulating static data from the Providers Phys Loss tab in Electricity Delivery.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static ProvidersPhysLoss wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `addProvidersPhysLoss`

```java
public int addProvidersPhysLoss() throws OException
```

This method adds a new row to the table member of a ProvidersPhysLoss object. Each newly added row will contain a decrementing negative ID in the ID field. This method will not save the newly added row to the database. Save will only occur when SaveProvidersPhysLoss() is called. MINIMUM_SYSTEM_VERSION: V14

**Returns:** The method returns the ID of the newly added row on success and OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** physloss_add

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class provloss_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { ODateTime start_dt, end_dt; ProvidersPhysLoss provloss = ElectricityDelivery.loadProvidersPhysLoss(); int provloss_id = provloss.addProvidersPhysLoss(); provloss.setActive(provloss_id, 1); provloss.setLossAppliesTo(provloss_id, 1); //POD (from por_pod_table) provloss.setCalcVolume(provloss_id, 1); //POD (from por_pod_table) provloss.setLossPercent(provloss_id, 5.555); provloss.setTp(provloss_id, 20131); //NEVP(TP)(from pwr_control_area table) provloss.setLossType(provloss_id, 3); //External (from transmission_loss_type table) start_dt = ODateTime.strToDateTime("01-Oct-2013"); end_dt = ODateTime.strToDateTime("01-Nov-2013"); provloss.setLossEndDate(provloss_id, end_dt); provloss.setLossStartDate(provloss_id, start_dt); provloss.saveProvidersPhysLoss(); Table testTable = provloss.getViewableTable(); testTable.viewTable(); } }

### `setTp`

```java
public int setTp(int physloss_id, int tp) throws OException
```

This method sets the value of the "TP" field for a given Loss in the Providers Phys Loss table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- physloss_id - ProvidersPhysLoss ID to set.
- tp - Internal Endur ID representing Transmission Provider.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** physloss_set_tp

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class provloss_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { ODateTime start_dt, end_dt; ProvidersPhysLoss provloss = ElectricityDelivery.loadProvidersPhysLoss(); int provloss_id = provloss.addProvidersPhysLoss(); provloss.setActive(provloss_id, 1); provloss.setLossAppliesTo(provloss_id, 1); //POD (from por_pod_table) provloss.setCalcVolume(provloss_id, 1); //POD (from por_pod_table) provloss.setLossPercent(provloss_id, 5.555); provloss.setTp(provloss_id, 20131); //NEVP(TP)(from pwr_control_area table) provloss.setLossType(provloss_id, 3); //External (from transmission_loss_type table) start_dt = ODateTime.strToDateTime("01-Oct-2013"); end_dt = ODateTime.strToDateTime("01-Nov-2013"); provloss.setLossEndDate(provloss_id, end_dt); provloss.setLossStartDate(provloss_id, start_dt); provloss.saveProvidersPhysLoss(); Table testTable = provloss.getViewableTable(); testTable.viewTable(); } }

### `getTp`

```java
public int getTp(int physloss_id) throws OException
```

This method gets the value of the "TP" field for a given Loss ID in the Providers Phys Loss table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- physloss_id - Providers Phys Loss ID from which Transmission Provider value will be retrieved.

**Returns:** TP value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_physloss_get_tp

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class provloss_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, calc_vol,loss_applies_to, tp, tsr_prod, loss_type; double loss_percent; ODateTime start_date, end_date; //ID passed to Get functions is a loss from the pwr_provider_phys_loss table ProvidersPhysLoss provloss = ElectricityDelivery.loadProvidersPhysLoss(); active = provloss.getActive(20056); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); calc_vol = provloss.getCalcVolume(20056); OConsole.oprint("Calc Vol:"); OConsole.oprint(calc_vol); OConsole.oprint("\n"); loss_applies_to = provloss.getLossAppliesTo(20056); OConsole.oprint("Loss Applies To:"); OConsole.oprint(loss_applies_to); OConsole.oprint("\n"); loss_percent = provloss.getLossPercent(20056); OConsole.oprint("Loss Percent:"); OConsole.oprint(loss_percent); OConsole.oprint("\n"); tp = provloss.getTp(20056); OConsole.oprint("TP:"); OConsole.oprint(tp); OConsole.oprint("\n"); end_date = provloss.getLossEndDate(20056); OConsole.oprint("End Date:"); OConsole.oprint(end_date); OConsole.oprint("\n"); start_date = provloss.getLossStartDate(20056); OConsole.oprint("Start Date:"); OConsole.oprint(start_date); OConsole.oprint("\n"); loss_type = provloss.getLossType(20056); OConsole.oprint("Loss Type:"); OConsole.oprint(loss_type); OConsole.oprint("\n"); } }

### `setLossPercent`

```java
public int setLossPercent(int physloss_id, double loss_percent) throws OException
```

This method sets the value of the "Loss %" field for a given Loss in the Providers Phys Loss table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- physloss_id - ProvidersPhysLoss ID to set.
- loss_percent - Loss% applicable to a Transmission Provider.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** physloss_set_loss_percent

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class provloss_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { ODateTime start_dt, end_dt; ProvidersPhysLoss provloss = ElectricityDelivery.loadProvidersPhysLoss(); int provloss_id = provloss.addProvidersPhysLoss(); provloss.setActive(provloss_id, 1); provloss.setLossAppliesTo(provloss_id, 1); //POD (from por_pod_table) provloss.setCalcVolume(provloss_id, 1); //POD (from por_pod_table) provloss.setLossPercent(provloss_id, 5.555); provloss.setTp(provloss_id, 20131); //NEVP(TP)(from pwr_control_area table) provloss.setLossType(provloss_id, 3); //External (from transmission_loss_type table) start_dt = ODateTime.strToDateTime("01-Oct-2013"); end_dt = ODateTime.strToDateTime("01-Nov-2013"); provloss.setLossEndDate(provloss_id, end_dt); provloss.setLossStartDate(provloss_id, start_dt); provloss.saveProvidersPhysLoss(); Table testTable = provloss.getViewableTable(); testTable.viewTable(); } }

### `setLossType`

```java
public int setLossType(int physloss_id, int loss_type) throws OException
```

This method sets the value of the "Loss Type" field for a given Loss in the Providers Phys Loss table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- physloss_id - ProvidersPhysLoss ID to set.
- loss_type - Loss Type populated from ?transmission_loss_type? in System Pick List.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** physloss_set_loss_type

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class provloss_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { ODateTime start_dt, end_dt; ProvidersPhysLoss provloss = ElectricityDelivery.loadProvidersPhysLoss(); int provloss_id = provloss.addProvidersPhysLoss(); provloss.setActive(provloss_id, 1); provloss.setLossAppliesTo(provloss_id, 1); //POD (from por_pod_table) provloss.setCalcVolume(provloss_id, 1); //POD (from por_pod_table) provloss.setLossPercent(provloss_id, 5.555); provloss.setTp(provloss_id, 20131); //NEVP(TP)(from pwr_control_area table) provloss.setLossType(provloss_id, 3); //External (from transmission_loss_type table) start_dt = ODateTime.strToDateTime("01-Oct-2013"); end_dt = ODateTime.strToDateTime("01-Nov-2013"); provloss.setLossEndDate(provloss_id, end_dt); provloss.setLossStartDate(provloss_id, start_dt); provloss.saveProvidersPhysLoss(); Table testTable = provloss.getViewableTable(); testTable.viewTable(); } }

### `getLossType`

```java
public int getLossType(int physloss_id) throws OException
```

This method gets the value of the "Loss Type" field for a given Loss ID in the Providers Phys Loss table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- physloss_id - Providers Phys Loss ID from which Loss Type value will be retrieved.

**Returns:** Loss Type value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_physloss_get_loss_type

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class provloss_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, calc_vol,loss_applies_to, tp, tsr_prod, loss_type; double loss_percent; ODateTime start_date, end_date; //ID passed to Get functions is a loss from the pwr_provider_phys_loss table ProvidersPhysLoss provloss = ElectricityDelivery.loadProvidersPhysLoss(); active = provloss.getActive(20056); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); calc_vol = provloss.getCalcVolume(20056); OConsole.oprint("Calc Vol:"); OConsole.oprint(calc_vol); OConsole.oprint("\n"); loss_applies_to = provloss.getLossAppliesTo(20056); OConsole.oprint("Loss Applies To:"); OConsole.oprint(loss_applies_to); OConsole.oprint("\n"); loss_percent = provloss.getLossPercent(20056); OConsole.oprint("Loss Percent:"); OConsole.oprint(loss_percent); OConsole.oprint("\n"); tp = provloss.getTp(20056); OConsole.oprint("TP:"); OConsole.oprint(tp); OConsole.oprint("\n"); end_date = provloss.getLossEndDate(20056); OConsole.oprint("End Date:"); OConsole.oprint(end_date); OConsole.oprint("\n"); start_date = provloss.getLossStartDate(20056); OConsole.oprint("Start Date:"); OConsole.oprint(start_date); OConsole.oprint("\n"); loss_type = provloss.getLossType(20056); OConsole.oprint("Loss Type:"); OConsole.oprint(loss_type); OConsole.oprint("\n"); } }

### `setCalcVolume`

```java
public int setCalcVolume(int physloss_id, int calc_volume) throws OException
```

This method sets the value of the "Calc Volume" field for a given Loss in the Providers Phys Loss table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- physloss_id - ProvidersPhysLoss ID to set.
- calc_volume - Calc Volume Type by Transmission Provider.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** physloss_set_calc_volume

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class provloss_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { ODateTime start_dt, end_dt; ProvidersPhysLoss provloss = ElectricityDelivery.loadProvidersPhysLoss(); int provloss_id = provloss.addProvidersPhysLoss(); provloss.setActive(provloss_id, 1); provloss.setLossAppliesTo(provloss_id, 1); //POD (from por_pod_table) provloss.setCalcVolume(provloss_id, 1); //POD (from por_pod_table) provloss.setLossPercent(provloss_id, 5.555); provloss.setTp(provloss_id, 20131); //NEVP(TP)(from pwr_control_area table) provloss.setLossType(provloss_id, 3); //External (from transmission_loss_type table) start_dt = ODateTime.strToDateTime("01-Oct-2013"); end_dt = ODateTime.strToDateTime("01-Nov-2013"); provloss.setLossEndDate(provloss_id, end_dt); provloss.setLossStartDate(provloss_id, start_dt); provloss.saveProvidersPhysLoss(); Table testTable = provloss.getViewableTable(); testTable.viewTable(); } }

### `getCalcVolume`

```java
public int getCalcVolume(int physloss_id) throws OException
```

This method gets the value of the "Calc Volume" field for a given Loss ID in the Providers Phys Loss table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- physloss_id - Providers Phys Loss ID from which Calc Volume value will be retrieved.

**Returns:** Active Flag value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_physloss_get_calc_volume

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class provloss_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, calc_vol,loss_applies_to, tp, tsr_prod, loss_type; double loss_percent; ODateTime start_date, end_date; //ID passed to Get functions is a loss from the pwr_provider_phys_loss table ProvidersPhysLoss provloss = ElectricityDelivery.loadProvidersPhysLoss(); active = provloss.getActive(20056); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); calc_vol = provloss.getCalcVolume(20056); OConsole.oprint("Calc Vol:"); OConsole.oprint(calc_vol); OConsole.oprint("\n"); loss_applies_to = provloss.getLossAppliesTo(20056); OConsole.oprint("Loss Applies To:"); OConsole.oprint(loss_applies_to); OConsole.oprint("\n"); loss_percent = provloss.getLossPercent(20056); OConsole.oprint("Loss Percent:"); OConsole.oprint(loss_percent); OConsole.oprint("\n"); tp = provloss.getTp(20056); OConsole.oprint("TP:"); OConsole.oprint(tp); OConsole.oprint("\n"); end_date = provloss.getLossEndDate(20056); OConsole.oprint("End Date:"); OConsole.oprint(end_date); OConsole.oprint("\n"); start_date = provloss.getLossStartDate(20056); OConsole.oprint("Start Date:"); OConsole.oprint(start_date); OConsole.oprint("\n"); loss_type = provloss.getLossType(20056); OConsole.oprint("Loss Type:"); OConsole.oprint(loss_type); OConsole.oprint("\n"); } }

### `setLossAppliesTo`

```java
public int setLossAppliesTo(int physloss_id, int loss_applies_to) throws OException
```

This method sets the value of the "Loss Applies To" field for a given Loss in the Providers Phys Loss table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- physloss_id - ProvidersPhysLoss ID to set.
- loss_applies_to - Indicate whether the Loss factor for the TP applies to the POR or the POD side.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** physloss_set_loss_applies_to

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class provloss_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { ODateTime start_dt, end_dt; ProvidersPhysLoss provloss = ElectricityDelivery.loadProvidersPhysLoss(); int provloss_id = provloss.addProvidersPhysLoss(); provloss.setActive(provloss_id, 1); provloss.setLossAppliesTo(provloss_id, 1); //POD (from por_pod_table) provloss.setCalcVolume(provloss_id, 1); //POD (from por_pod_table) provloss.setLossPercent(provloss_id, 5.555); provloss.setTp(provloss_id, 20131); //NEVP(TP)(from pwr_control_area table) provloss.setLossType(provloss_id, 3); //External (from transmission_loss_type table) start_dt = ODateTime.strToDateTime("01-Oct-2013"); end_dt = ODateTime.strToDateTime("01-Nov-2013"); provloss.setLossEndDate(provloss_id, end_dt); provloss.setLossStartDate(provloss_id, start_dt); provloss.saveProvidersPhysLoss(); Table testTable = provloss.getViewableTable(); testTable.viewTable(); } }

### `getLossAppliesTo`

```java
public int getLossAppliesTo(int physloss_id) throws OException
```

This method gets the value of the "Loss Applies To" field for a given Loss ID in the Providers Phys Loss table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- physloss_id - Providers Phys Loss ID from which Loss Applies To value will be retrieved.

**Returns:** Loss Applies To value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_physloss_get_loss_applies_to

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class provloss_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, calc_vol,loss_applies_to, tp, tsr_prod, loss_type; double loss_percent; ODateTime start_date, end_date; //ID passed to Get functions is a loss from the pwr_provider_phys_loss table ProvidersPhysLoss provloss = ElectricityDelivery.loadProvidersPhysLoss(); active = provloss.getActive(20056); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); calc_vol = provloss.getCalcVolume(20056); OConsole.oprint("Calc Vol:"); OConsole.oprint(calc_vol); OConsole.oprint("\n"); loss_applies_to = provloss.getLossAppliesTo(20056); OConsole.oprint("Loss Applies To:"); OConsole.oprint(loss_applies_to); OConsole.oprint("\n"); loss_percent = provloss.getLossPercent(20056); OConsole.oprint("Loss Percent:"); OConsole.oprint(loss_percent); OConsole.oprint("\n"); tp = provloss.getTp(20056); OConsole.oprint("TP:"); OConsole.oprint(tp); OConsole.oprint("\n"); end_date = provloss.getLossEndDate(20056); OConsole.oprint("End Date:"); OConsole.oprint(end_date); OConsole.oprint("\n"); start_date = provloss.getLossStartDate(20056); OConsole.oprint("Start Date:"); OConsole.oprint(start_date); OConsole.oprint("\n"); loss_type = provloss.getLossType(20056); OConsole.oprint("Loss Type:"); OConsole.oprint(loss_type); OConsole.oprint("\n"); } }

### `setLossStartDate`

```java
public int setLossStartDate(int physloss_id, ODateTime loss_start_date) throws OException
```

This method sets the value of the "Loss Start Date" field for a given Loss in the Providers Phys Loss table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- physloss_id - ProvidersPhysLoss ID to set.
- loss_start_date - Initial Date when transmission losses come into effect.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** physloss_set_loss_start_date

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class provloss_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { ODateTime start_dt, end_dt; ProvidersPhysLoss provloss = ElectricityDelivery.loadProvidersPhysLoss(); int provloss_id = provloss.addProvidersPhysLoss(); provloss.setActive(provloss_id, 1); provloss.setLossAppliesTo(provloss_id, 1); //POD (from por_pod_table) provloss.setCalcVolume(provloss_id, 1); //POD (from por_pod_table) provloss.setLossPercent(provloss_id, 5.555); provloss.setTp(provloss_id, 20131); //NEVP(TP)(from pwr_control_area table) provloss.setLossType(provloss_id, 3); //External (from transmission_loss_type table) start_dt = ODateTime.strToDateTime("01-Oct-2013"); end_dt = ODateTime.strToDateTime("01-Nov-2013"); provloss.setLossEndDate(provloss_id, end_dt); provloss.setLossStartDate(provloss_id, start_dt); provloss.saveProvidersPhysLoss(); Table testTable = provloss.getViewableTable(); testTable.viewTable(); } }

### `setLossEndDate`

```java
public int setLossEndDate(int physloss_id, ODateTime loss_end_date) throws OException
```

This method sets the value of the "Loss End Date" field for a given Loss in the Providers Phys Loss table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- physloss_id - ProvidersPhysLoss ID to set.
- loss_end_date - Last date when transmission losses remain in effect.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** physloss_set_loss_end_date

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class provloss_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { ODateTime start_dt, end_dt; ProvidersPhysLoss provloss = ElectricityDelivery.loadProvidersPhysLoss(); int provloss_id = provloss.addProvidersPhysLoss(); provloss.setActive(provloss_id, 1); provloss.setLossAppliesTo(provloss_id, 1); //POD (from por_pod_table) provloss.setCalcVolume(provloss_id, 1); //POD (from por_pod_table) provloss.setLossPercent(provloss_id, 5.555); provloss.setTp(provloss_id, 20131); //NEVP(TP)(from pwr_control_area table) provloss.setLossType(provloss_id, 3); //External (from transmission_loss_type table) start_dt = ODateTime.strToDateTime("01-Oct-2013"); end_dt = ODateTime.strToDateTime("01-Nov-2013"); provloss.setLossEndDate(provloss_id, end_dt); provloss.setLossStartDate(provloss_id, start_dt); provloss.saveProvidersPhysLoss(); Table testTable = provloss.getViewableTable(); testTable.viewTable(); } }

### `setActive`

```java
public int setActive(int physloss_id, int active) throws OException
```

This method sets the value of the "Active" field for a given Loss in the Providers Phys Loss table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- physloss_id - ProvidersPhysLoss ID to set.
- active - Indicates whether a provider phys loss is active for use.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** physloss_set_active_flag

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class provloss_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { ODateTime start_dt, end_dt; ProvidersPhysLoss provloss = ElectricityDelivery.loadProvidersPhysLoss(); int provloss_id = provloss.addProvidersPhysLoss(); provloss.setActive(provloss_id, 1); provloss.setLossAppliesTo(provloss_id, 1); //POD (from por_pod_table) provloss.setCalcVolume(provloss_id, 1); //POD (from por_pod_table) provloss.setLossPercent(provloss_id, 5.555); provloss.setTp(provloss_id, 20131); //NEVP(TP)(from pwr_control_area table) provloss.setLossType(provloss_id, 3); //External (from transmission_loss_type table) start_dt = ODateTime.strToDateTime("01-Oct-2013"); end_dt = ODateTime.strToDateTime("01-Nov-2013"); provloss.setLossEndDate(provloss_id, end_dt); provloss.setLossStartDate(provloss_id, start_dt); provloss.saveProvidersPhysLoss(); Table testTable = provloss.getViewableTable(); testTable.viewTable(); } }

### `getActive`

```java
public int getActive(int physloss_id) throws OException
```

This method gets the value of the "Active" field for a given Loss ID in the Providers Phys Loss table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- physloss_id - Providers Phys Loss ID from which Active value will be retrieved.

**Returns:** Active Flag value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_physloss_get_active_flag

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class provloss_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, calc_vol,loss_applies_to, tp, tsr_prod, loss_type; double loss_percent; ODateTime start_date, end_date; //ID passed to Get functions is a loss from the pwr_provider_phys_loss table ProvidersPhysLoss provloss = ElectricityDelivery.loadProvidersPhysLoss(); active = provloss.getActive(20056); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); calc_vol = provloss.getCalcVolume(20056); OConsole.oprint("Calc Vol:"); OConsole.oprint(calc_vol); OConsole.oprint("\n"); loss_applies_to = provloss.getLossAppliesTo(20056); OConsole.oprint("Loss Applies To:"); OConsole.oprint(loss_applies_to); OConsole.oprint("\n"); loss_percent = provloss.getLossPercent(20056); OConsole.oprint("Loss Percent:"); OConsole.oprint(loss_percent); OConsole.oprint("\n"); tp = provloss.getTp(20056); OConsole.oprint("TP:"); OConsole.oprint(tp); OConsole.oprint("\n"); end_date = provloss.getLossEndDate(20056); OConsole.oprint("End Date:"); OConsole.oprint(end_date); OConsole.oprint("\n"); start_date = provloss.getLossStartDate(20056); OConsole.oprint("Start Date:"); OConsole.oprint(start_date); OConsole.oprint("\n"); loss_type = provloss.getLossType(20056); OConsole.oprint("Loss Type:"); OConsole.oprint(loss_type); OConsole.oprint("\n"); } }

### `deleteProvidersPhysLoss`

```java
public int deleteProvidersPhysLoss(int physloss_id) throws OException
```

This method deletes a row from the table member of a ProvidersPhysLoss given the ID of that row. Rows that are already saved to the database will not be deleted from it once SaveProvidersPhysLoss() is called because there is no delete functionality in the Providers Phys Loss tab of Electricity Delivery. Instead, this function should be used in order to delete unsaved rows from the ProvidersPhysLoss object. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- physloss_id - Providers Phys Loss ID to delete.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** physloss_delete

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class provloss_delete implements IScript { public void execute(IContainerContext context) throws OException { ProvidersPhysLoss provloss = ElectricityDelivery.loadProvidersPhysLoss(); Table testTable = provloss.getViewableTable(); testTable.viewTable(); //IDs passed to delete function are found in pwr_provider_phys_loss table provloss.deleteProvidersPhysLoss(20056); testTable = provloss.getViewableTable(); testTable.viewTable(); } }

### `saveProvidersPhysLoss`

```java
public int saveProvidersPhysLoss() throws OException
```

Saves the Providers Phys Loss table from the ProvidersPhysLoss object to the database. ASSOCIATED_GUI_PROCESS: This is the equivalent of clicking File->Save in Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** physloss_save

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class provloss_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { ODateTime start_dt, end_dt; ProvidersPhysLoss provloss = ElectricityDelivery.loadProvidersPhysLoss(); int provloss_id = provloss.addProvidersPhysLoss(); provloss.setActive(provloss_id, 1); provloss.setLossAppliesTo(provloss_id, 1); //POD (from por_pod_table) provloss.setCalcVolume(provloss_id, 1); //POD (from por_pod_table) provloss.setLossPercent(provloss_id, 5.555); provloss.setTp(provloss_id, 20131); //NEVP(TP)(from pwr_control_area table) provloss.setLossType(provloss_id, 3); //External (from transmission_loss_type table) start_dt = ODateTime.strToDateTime("01-Oct-2013"); end_dt = ODateTime.strToDateTime("01-Nov-2013"); provloss.setLossEndDate(provloss_id, end_dt); provloss.setLossStartDate(provloss_id, start_dt); provloss.saveProvidersPhysLoss(); Table testTable = provloss.getViewableTable(); testTable.viewTable(); } }

### `getLossPercent`

```java
public double getLossPercent(int physloss_id) throws OException
```

This method gets the value of the "Loss Percent" field for a given Loss ID in the Providers Phys Loss table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- physloss_id - Providers Phys Loss ID from which Loss Percent value will be retrieved.

**Returns:** Loss Percent value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_physloss_get_loss_percent

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class provloss_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, calc_vol,loss_applies_to, tp, tsr_prod, loss_type; double loss_percent; ODateTime start_date, end_date; //ID passed to Get functions is a loss from the pwr_provider_phys_loss table ProvidersPhysLoss provloss = ElectricityDelivery.loadProvidersPhysLoss(); active = provloss.getActive(20056); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); calc_vol = provloss.getCalcVolume(20056); OConsole.oprint("Calc Vol:"); OConsole.oprint(calc_vol); OConsole.oprint("\n"); loss_applies_to = provloss.getLossAppliesTo(20056); OConsole.oprint("Loss Applies To:"); OConsole.oprint(loss_applies_to); OConsole.oprint("\n"); loss_percent = provloss.getLossPercent(20056); OConsole.oprint("Loss Percent:"); OConsole.oprint(loss_percent); OConsole.oprint("\n"); tp = provloss.getTp(20056); OConsole.oprint("TP:"); OConsole.oprint(tp); OConsole.oprint("\n"); end_date = provloss.getLossEndDate(20056); OConsole.oprint("End Date:"); OConsole.oprint(end_date); OConsole.oprint("\n"); start_date = provloss.getLossStartDate(20056); OConsole.oprint("Start Date:"); OConsole.oprint(start_date); OConsole.oprint("\n"); loss_type = provloss.getLossType(20056); OConsole.oprint("Loss Type:"); OConsole.oprint(loss_type); OConsole.oprint("\n"); } }

### `getViewableTable`

```java
public Table getViewableTable() throws OException
```

This method retrieves a formatted viewable Providers Phys Loss table from the ProvidersPhysLoss object. MINIMUM_SYSTEM_VERSION: V14

**Returns:** Returns a copy of the Providers Phys Loss table.

**Throws**
- OException

**AvsFunction:** SCRIPT_physloss_get_viewable_table

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class provloss_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { ProvidersPhysLoss provloss = ElectricityDelivery.loadProvidersPhysLoss(); Table testTable = provloss.getViewableTable(); testTable.viewTable(); } }

### `getLossEndDate`

```java
public ODateTime getLossEndDate(int physloss_id) throws OException
```

This method gets the value of the "Loss End Date" field for a given Loss ID in the Providers Phys Loss table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- physloss_id - Providers Phys Loss ID from which Loss End Date will be retrieved.

**Returns:** Loss End Date value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_physloss_get_loss_end_date

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class provloss_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, calc_vol,loss_applies_to, tp, tsr_prod, loss_type; double loss_percent; ODateTime start_date, end_date; //ID passed to Get functions is a loss from the pwr_provider_phys_loss table ProvidersPhysLoss provloss = ElectricityDelivery.loadProvidersPhysLoss(); active = provloss.getActive(20056); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); calc_vol = provloss.getCalcVolume(20056); OConsole.oprint("Calc Vol:"); OConsole.oprint(calc_vol); OConsole.oprint("\n"); loss_applies_to = provloss.getLossAppliesTo(20056); OConsole.oprint("Loss Applies To:"); OConsole.oprint(loss_applies_to); OConsole.oprint("\n"); loss_percent = provloss.getLossPercent(20056); OConsole.oprint("Loss Percent:"); OConsole.oprint(loss_percent); OConsole.oprint("\n"); tp = provloss.getTp(20056); OConsole.oprint("TP:"); OConsole.oprint(tp); OConsole.oprint("\n"); end_date = provloss.getLossEndDate(20056); OConsole.oprint("End Date:"); OConsole.oprint(end_date); OConsole.oprint("\n"); start_date = provloss.getLossStartDate(20056); OConsole.oprint("Start Date:"); OConsole.oprint(start_date); OConsole.oprint("\n"); loss_type = provloss.getLossType(20056); OConsole.oprint("Loss Type:"); OConsole.oprint(loss_type); OConsole.oprint("\n"); } }

### `getLossStartDate`

```java
public ODateTime getLossStartDate(int physloss_id) throws OException
```

This method gets the value of the "Loss Start Date" field for a given Loss ID in the Providers Phys Loss table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- physloss_id - Providers Phys Loss ID from which Loss Start Date will be retrieved.

**Returns:** Loss Start Date value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_physloss_get_loss_start_date

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class provloss_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, calc_vol,loss_applies_to, tp, tsr_prod, loss_type; double loss_percent; ODateTime start_date, end_date; //ID passed to Get functions is a loss from the pwr_provider_phys_loss table ProvidersPhysLoss provloss = ElectricityDelivery.loadProvidersPhysLoss(); active = provloss.getActive(20056); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); calc_vol = provloss.getCalcVolume(20056); OConsole.oprint("Calc Vol:"); OConsole.oprint(calc_vol); OConsole.oprint("\n"); loss_applies_to = provloss.getLossAppliesTo(20056); OConsole.oprint("Loss Applies To:"); OConsole.oprint(loss_applies_to); OConsole.oprint("\n"); loss_percent = provloss.getLossPercent(20056); OConsole.oprint("Loss Percent:"); OConsole.oprint(loss_percent); OConsole.oprint("\n"); tp = provloss.getTp(20056); OConsole.oprint("TP:"); OConsole.oprint(tp); OConsole.oprint("\n"); end_date = provloss.getLossEndDate(20056); OConsole.oprint("End Date:"); OConsole.oprint(end_date); OConsole.oprint("\n"); start_date = provloss.getLossStartDate(20056); OConsole.oprint("Start Date:"); OConsole.oprint(start_date); OConsole.oprint("\n"); loss_type = provloss.getLossType(20056); OConsole.oprint("Loss Type:"); OConsole.oprint(loss_type); OConsole.oprint("\n"); } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class provloss_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { ODateTime start_dt, end_dt; ProvidersPhysLoss provloss = ElectricityDelivery.loadProvidersPhysLoss(); int provloss_id = provloss.addProvidersPhysLoss(); provloss.setActive(provloss_id, 1); provloss.setLossAppliesTo(provloss_id, 1); //POD (from por_pod_table) provloss.setCalcVolume(provloss_id, 1); //POD (from por_pod_table) provloss.setLossPercent(provloss_id, 5.555); provloss.setTp(provloss_id, 20131); //NEVP(TP)(from pwr_control_area table) provloss.setLossType(provloss_id, 3); //External (from transmission_loss_type table) start_dt = ODateTime.strToDateTime("01-Oct-2013"); end_dt = ODateTime.strToDateTime("01-Nov-2013"); provloss.setLossEndDate(provloss_id, end_dt); provloss.setLossStartDate(provloss_id, start_dt); provloss.saveProvidersPhysLoss(); Table testTable = provloss.getViewableTable(); testTable.viewTable(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class provloss_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, calc_vol,loss_applies_to, tp, tsr_prod, loss_type; double loss_percent; ODateTime start_date, end_date; //ID passed to Get functions is a loss from the pwr_provider_phys_loss table ProvidersPhysLoss provloss = ElectricityDelivery.loadProvidersPhysLoss(); active = provloss.getActive(20056); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); calc_vol = provloss.getCalcVolume(20056); OConsole.oprint("Calc Vol:"); OConsole.oprint(calc_vol); OConsole.oprint("\n"); loss_applies_to = provloss.getLossAppliesTo(20056); OConsole.oprint("Loss Applies To:"); OConsole.oprint(loss_applies_to); OConsole.oprint("\n"); loss_percent = provloss.getLossPercent(20056); OConsole.oprint("Loss Percent:"); OConsole.oprint(loss_percent); OConsole.oprint("\n"); tp = provloss.getTp(20056); OConsole.oprint("TP:"); OConsole.oprint(tp); OConsole.oprint("\n"); end_date = provloss.getLossEndDate(20056); OConsole.oprint("End Date:"); OConsole.oprint(end_date); OConsole.oprint("\n"); start_date = provloss.getLossStartDate(20056); OConsole.oprint("Start Date:"); OConsole.oprint(start_date); OConsole.oprint("\n"); loss_type = provloss.getLossType(20056); OConsole.oprint("Loss Type:"); OConsole.oprint(loss_type); OConsole.oprint("\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class provloss_delete implements IScript { public void execute(IContainerContext context) throws OException { ProvidersPhysLoss provloss = ElectricityDelivery.loadProvidersPhysLoss(); Table testTable = provloss.getViewableTable(); testTable.viewTable(); //IDs passed to delete function are found in pwr_provider_phys_loss table provloss.deleteProvidersPhysLoss(20056); testTable = provloss.getViewableTable(); testTable.viewTable(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class provloss_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { ProvidersPhysLoss provloss = ElectricityDelivery.loadProvidersPhysLoss(); Table testTable = provloss.getViewableTable(); testTable.viewTable(); } }
```

## Provenance

Embedded pages: `ProvidersPhysLoss.html`, `ProvidersPhysLoss_1.html`
