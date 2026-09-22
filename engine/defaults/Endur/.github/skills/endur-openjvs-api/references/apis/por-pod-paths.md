# PorPodPaths

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class PorPodPaths extends OIntPtr`

This class provides functionality for viewing and manipulating static data from the POR POD PATH tab in Electricity Delivery.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static PorPodPaths wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `getViewableTable`

```java
public Table getViewableTable() throws OException
```

This method retrieves a formatted viewable POR POD PATHS table from the PorPodPaths object. MINIMUM_SYSTEM_VERSION: V14

**Returns:** Returns a copy of the POR POD PATHS table.

**Throws**
- OException

**AvsFunction:** SCRIPT_porpod_get_viewable_table

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); Table testTable = paths.getViewableTable(); testTable.viewTable(); } }

### `addPorPodPath`

```java
public int addPorPodPath() throws OException
```

This method adds a new row to the table member of a PorPodPaths object. Each newly added row will contain a decrementing negative ID in the ID field. This method will not save the newly added row to the database. Save will only occur when SavePorPodPaths () is called. MINIMUM_SYSTEM_VERSION: V14

**Returns:** The method returns the ID of the newly added row on success and OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** porpod_add

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); int porpod_id = paths.addPorPodPath(); paths.setContractPath(porpod_id, "Test Contract Path"); paths.setDescription(porpod_id, "My Desc"); paths.setOptionalCode(porpod_id, "Opt Code"); paths.setPathCode(porpod_id, "Path Code"); paths.setPathName(porpod_id, "Test Path 1"); paths.setPor(porpod_id, 20067); //PJM EAST HUB (from pwr_locations table) paths.setPod(porpod_id, 20055); //into Cin (from pwr_locations table) paths.setReservable(porpod_id, 0); paths.setSpareCode(porpod_id, "Spare Code"); paths.savePorPodPaths(); Table testTable = paths.getViewableTable(); testTable.viewTable(); } }

### `getPor`

```java
public int getPor(int porpod_id) throws OException
```

This method gets the value of the "POR" field for a given POR POD ID in the Por Pod Paths table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- porpod_id - POR POD ID from which POR value will be retrieved.

**Returns:** POR value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_porpod_get_por

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int pod, por, reservable; String contract_pth, desc, opt_code, path_code, path_name, spare_code; //ID passed to Get functions is a POR/POD from the pwr_transmissions table PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); contract_pth = paths.getContractPath(33150); OConsole.oprint("Contract Path:"); OConsole.oprint(contract_pth); OConsole.oprint("\n"); desc= paths.getDescription(33150); OConsole.oprint("Description:"); OConsole.oprint(desc); OConsole.oprint("\n"); opt_code = paths.getOptionalCode(33150); OConsole.oprint("Optional Code:"); OConsole.oprint(opt_code); OConsole.oprint("\n"); path_code = paths.getPathCode(33150); OConsole.oprint("Path Code:"); OConsole.oprint(path_code); OConsole.oprint("\n"); path_name = paths.getPathName(33150); OConsole.oprint("Path Name:"); OConsole.oprint(path_name); OConsole.oprint("\n"); pod = paths.getPod(33150); OConsole.oprint("POD:"); OConsole.oprint(pod); OConsole.oprint("\n"); por = paths.getPor(33150); OConsole.oprint("POR:"); OConsole.oprint(por); OConsole.oprint("\n"); reservable = paths.getReservable(33150); OConsole.oprint("Reservable:"); OConsole.oprint(reservable); OConsole.oprint("\n"); spare_code = paths.getSpareCode(33150); OConsole.oprint("Spare Code:"); OConsole.oprint(spare_code); OConsole.oprint("\n"); } }

### `setPor`

```java
public int setPor(int porpod_id, int por) throws OException
```

This method sets the value of the "POR" field for a given POR POD in the Por Pod Path table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- porpod_id - POR POD ID to set.
- por - Source Location of the path.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** porpod_set_por

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); int porpod_id = paths.addPorPodPath(); paths.setContractPath(porpod_id, "Test Contract Path"); paths.setDescription(porpod_id, "My Desc"); paths.setOptionalCode(porpod_id, "Opt Code"); paths.setPathCode(porpod_id, "Path Code"); paths.setPathName(porpod_id, "Test Path 1"); paths.setPor(porpod_id, 20067); //PJM EAST HUB (from pwr_locations table) paths.setPod(porpod_id, 20055); //into Cin (from pwr_locations table) paths.setReservable(porpod_id, 0); paths.setSpareCode(porpod_id, "Spare Code"); paths.savePorPodPaths(); Table testTable = paths.getViewableTable(); testTable.viewTable(); } }

### `getPod`

```java
public int getPod(int porpod_id) throws OException
```

This method gets the value of the "POD" field for a given POR POD ID in the Por Pod Paths table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- porpod_id - POR POD ID from which POD value will be retrieved.

**Returns:** POD value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_porpod_get_pod

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int pod, por, reservable; String contract_pth, desc, opt_code, path_code, path_name, spare_code; //ID passed to Get functions is a POR/POD from the pwr_transmissions table PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); contract_pth = paths.getContractPath(33150); OConsole.oprint("Contract Path:"); OConsole.oprint(contract_pth); OConsole.oprint("\n"); desc= paths.getDescription(33150); OConsole.oprint("Description:"); OConsole.oprint(desc); OConsole.oprint("\n"); opt_code = paths.getOptionalCode(33150); OConsole.oprint("Optional Code:"); OConsole.oprint(opt_code); OConsole.oprint("\n"); path_code = paths.getPathCode(33150); OConsole.oprint("Path Code:"); OConsole.oprint(path_code); OConsole.oprint("\n"); path_name = paths.getPathName(33150); OConsole.oprint("Path Name:"); OConsole.oprint(path_name); OConsole.oprint("\n"); pod = paths.getPod(33150); OConsole.oprint("POD:"); OConsole.oprint(pod); OConsole.oprint("\n"); por = paths.getPor(33150); OConsole.oprint("POR:"); OConsole.oprint(por); OConsole.oprint("\n"); reservable = paths.getReservable(33150); OConsole.oprint("Reservable:"); OConsole.oprint(reservable); OConsole.oprint("\n"); spare_code = paths.getSpareCode(33150); OConsole.oprint("Spare Code:"); OConsole.oprint(spare_code); OConsole.oprint("\n"); } }

### `setPod`

```java
public int setPod(int porpod_id, int pod) throws OException
```

This method sets the value of the "POD" field for a given POR POD in the Por Pod Path table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- porpod_id - POR POD ID to set.
- pod - Destination Location of the path.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** porpod_set_pod

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); int porpod_id = paths.addPorPodPath(); paths.setContractPath(porpod_id, "Test Contract Path"); paths.setDescription(porpod_id, "My Desc"); paths.setOptionalCode(porpod_id, "Opt Code"); paths.setPathCode(porpod_id, "Path Code"); paths.setPathName(porpod_id, "Test Path 1"); paths.setPor(porpod_id, 20067); //PJM EAST HUB (from pwr_locations table) paths.setPod(porpod_id, 20055); //into Cin (from pwr_locations table) paths.setReservable(porpod_id, 0); paths.setSpareCode(porpod_id, "Spare Code"); paths.savePorPodPaths(); Table testTable = paths.getViewableTable(); testTable.viewTable(); } }

### `getPathName`

```java
public java.lang.String getPathName(int porpod_id) throws OException
```

This method gets the value of the "Path Name" field for a given POR POD ID in the Por Pod Paths table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- porpod_id - POR POD ID from which Path Name string will be retrieved.

**Returns:** Path Name value on success. NULL otherwise.

**Throws**
- OException

**AvsFunction:** SCRIPT_porpod_get_path_name

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int pod, por, reservable; String contract_pth, desc, opt_code, path_code, path_name, spare_code; //ID passed to Get functions is a POR/POD from the pwr_transmissions table PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); contract_pth = paths.getContractPath(33150); OConsole.oprint("Contract Path:"); OConsole.oprint(contract_pth); OConsole.oprint("\n"); desc= paths.getDescription(33150); OConsole.oprint("Description:"); OConsole.oprint(desc); OConsole.oprint("\n"); opt_code = paths.getOptionalCode(33150); OConsole.oprint("Optional Code:"); OConsole.oprint(opt_code); OConsole.oprint("\n"); path_code = paths.getPathCode(33150); OConsole.oprint("Path Code:"); OConsole.oprint(path_code); OConsole.oprint("\n"); path_name = paths.getPathName(33150); OConsole.oprint("Path Name:"); OConsole.oprint(path_name); OConsole.oprint("\n"); pod = paths.getPod(33150); OConsole.oprint("POD:"); OConsole.oprint(pod); OConsole.oprint("\n"); por = paths.getPor(33150); OConsole.oprint("POR:"); OConsole.oprint(por); OConsole.oprint("\n"); reservable = paths.getReservable(33150); OConsole.oprint("Reservable:"); OConsole.oprint(reservable); OConsole.oprint("\n"); spare_code = paths.getSpareCode(33150); OConsole.oprint("Spare Code:"); OConsole.oprint(spare_code); OConsole.oprint("\n"); } }

### `setPathName`

```java
public int setPathName(int porpod_id, java.lang.String path_name) throws OException
```

This method sets the value of the "Path Name" field for a given POR POD in the Por Pod Path table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- porpod_id - POR POD ID to set.
- path_name - The full Path for POR/POD combination.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** porpod_set_path_name

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); int porpod_id = paths.addPorPodPath(); paths.setContractPath(porpod_id, "Test Contract Path"); paths.setDescription(porpod_id, "My Desc"); paths.setOptionalCode(porpod_id, "Opt Code"); paths.setPathCode(porpod_id, "Path Code"); paths.setPathName(porpod_id, "Test Path 1"); paths.setPor(porpod_id, 20067); //PJM EAST HUB (from pwr_locations table) paths.setPod(porpod_id, 20055); //into Cin (from pwr_locations table) paths.setReservable(porpod_id, 0); paths.setSpareCode(porpod_id, "Spare Code"); paths.savePorPodPaths(); Table testTable = paths.getViewableTable(); testTable.viewTable(); } }

### `getPathCode`

```java
public java.lang.String getPathCode(int porpod_id) throws OException
```

This method gets the value of the "Path Code" field for a given POR POD ID in the Por Pod Paths table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- porpod_id - POR POD ID from which Path Code string will be retrieved.

**Returns:** Path Code value on success. NULL otherwise.

**Throws**
- OException

**AvsFunction:** SCRIPT_porpod_get_path_code

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int pod, por, reservable; String contract_pth, desc, opt_code, path_code, path_name, spare_code; //ID passed to Get functions is a POR/POD from the pwr_transmissions table PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); contract_pth = paths.getContractPath(33150); OConsole.oprint("Contract Path:"); OConsole.oprint(contract_pth); OConsole.oprint("\n"); desc= paths.getDescription(33150); OConsole.oprint("Description:"); OConsole.oprint(desc); OConsole.oprint("\n"); opt_code = paths.getOptionalCode(33150); OConsole.oprint("Optional Code:"); OConsole.oprint(opt_code); OConsole.oprint("\n"); path_code = paths.getPathCode(33150); OConsole.oprint("Path Code:"); OConsole.oprint(path_code); OConsole.oprint("\n"); path_name = paths.getPathName(33150); OConsole.oprint("Path Name:"); OConsole.oprint(path_name); OConsole.oprint("\n"); pod = paths.getPod(33150); OConsole.oprint("POD:"); OConsole.oprint(pod); OConsole.oprint("\n"); por = paths.getPor(33150); OConsole.oprint("POR:"); OConsole.oprint(por); OConsole.oprint("\n"); reservable = paths.getReservable(33150); OConsole.oprint("Reservable:"); OConsole.oprint(reservable); OConsole.oprint("\n"); spare_code = paths.getSpareCode(33150); OConsole.oprint("Spare Code:"); OConsole.oprint(spare_code); OConsole.oprint("\n"); } }

### `setPathCode`

```java
public int setPathCode(int porpod_id, java.lang.String path_code) throws OException
```

This method sets the value of the "Path Code" field for a given POR POD in the Por Pod Path table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- porpod_id - POR POD ID to set.
- path_code - The code corresponding to the Path name.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** porpod_set_path_code

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); int porpod_id = paths.addPorPodPath(); paths.setContractPath(porpod_id, "Test Contract Path"); paths.setDescription(porpod_id, "My Desc"); paths.setOptionalCode(porpod_id, "Opt Code"); paths.setPathCode(porpod_id, "Path Code"); paths.setPathName(porpod_id, "Test Path 1"); paths.setPor(porpod_id, 20067); //PJM EAST HUB (from pwr_locations table) paths.setPod(porpod_id, 20055); //into Cin (from pwr_locations table) paths.setReservable(porpod_id, 0); paths.setSpareCode(porpod_id, "Spare Code"); paths.savePorPodPaths(); Table testTable = paths.getViewableTable(); testTable.viewTable(); } }

### `getContractPath`

```java
public java.lang.String getContractPath(int porpod_id) throws OException
```

This method gets the value of the "Contract Path" field for a given POR POD ID in the Por Pod Paths table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- porpod_id - POR POD ID from which Contract Path string will be retrieved.

**Returns:** Contract Path value on success. NULL otherwise.

**Throws**
- OException

**AvsFunction:** SCRIPT_porpod_get_contract_path

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int pod, por, reservable; String contract_pth, desc, opt_code, path_code, path_name, spare_code; //ID passed to Get functions is a POR/POD from the pwr_transmissions table PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); contract_pth = paths.getContractPath(33150); OConsole.oprint("Contract Path:"); OConsole.oprint(contract_pth); OConsole.oprint("\n"); desc= paths.getDescription(33150); OConsole.oprint("Description:"); OConsole.oprint(desc); OConsole.oprint("\n"); opt_code = paths.getOptionalCode(33150); OConsole.oprint("Optional Code:"); OConsole.oprint(opt_code); OConsole.oprint("\n"); path_code = paths.getPathCode(33150); OConsole.oprint("Path Code:"); OConsole.oprint(path_code); OConsole.oprint("\n"); path_name = paths.getPathName(33150); OConsole.oprint("Path Name:"); OConsole.oprint(path_name); OConsole.oprint("\n"); pod = paths.getPod(33150); OConsole.oprint("POD:"); OConsole.oprint(pod); OConsole.oprint("\n"); por = paths.getPor(33150); OConsole.oprint("POR:"); OConsole.oprint(por); OConsole.oprint("\n"); reservable = paths.getReservable(33150); OConsole.oprint("Reservable:"); OConsole.oprint(reservable); OConsole.oprint("\n"); spare_code = paths.getSpareCode(33150); OConsole.oprint("Spare Code:"); OConsole.oprint(spare_code); OConsole.oprint("\n"); } }

### `setContractPath`

```java
public int setContractPath(int porpod_id, java.lang.String contract_path) throws OException
```

This method sets the value of the "Contract Path" field for a given POR POD in the Por Pod Path table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- porpod_id - POR POD ID to set.
- contract_path - Predetermined Transmission Service electrical path between contiguous Transmission Service Providers.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** porpod_set_contract_path

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); int porpod_id = paths.addPorPodPath(); paths.setContractPath(porpod_id, "Test Contract Path"); paths.setDescription(porpod_id, "My Desc"); paths.setOptionalCode(porpod_id, "Opt Code"); paths.setPathCode(porpod_id, "Path Code"); paths.setPathName(porpod_id, "Test Path 1"); paths.setPor(porpod_id, 20067); //PJM EAST HUB (from pwr_locations table) paths.setPod(porpod_id, 20055); //into Cin (from pwr_locations table) paths.setReservable(porpod_id, 0); paths.setSpareCode(porpod_id, "Spare Code"); paths.savePorPodPaths(); Table testTable = paths.getViewableTable(); testTable.viewTable(); } }

### `getOptionalCode`

```java
public java.lang.String getOptionalCode(int porpod_id) throws OException
```

This method gets the value of the "Optional Code" field for a given POR POD ID in the Por Pod Paths table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- porpod_id - POR POD ID from which Optional code string will be retrieved.

**Returns:** Optional Code value on success. NULL otherwise.

**Throws**
- OException

**AvsFunction:** SCRIPT_porpod_get_optional_code

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int pod, por, reservable; String contract_pth, desc, opt_code, path_code, path_name, spare_code; //ID passed to Get functions is a POR/POD from the pwr_transmissions table PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); contract_pth = paths.getContractPath(33150); OConsole.oprint("Contract Path:"); OConsole.oprint(contract_pth); OConsole.oprint("\n"); desc= paths.getDescription(33150); OConsole.oprint("Description:"); OConsole.oprint(desc); OConsole.oprint("\n"); opt_code = paths.getOptionalCode(33150); OConsole.oprint("Optional Code:"); OConsole.oprint(opt_code); OConsole.oprint("\n"); path_code = paths.getPathCode(33150); OConsole.oprint("Path Code:"); OConsole.oprint(path_code); OConsole.oprint("\n"); path_name = paths.getPathName(33150); OConsole.oprint("Path Name:"); OConsole.oprint(path_name); OConsole.oprint("\n"); pod = paths.getPod(33150); OConsole.oprint("POD:"); OConsole.oprint(pod); OConsole.oprint("\n"); por = paths.getPor(33150); OConsole.oprint("POR:"); OConsole.oprint(por); OConsole.oprint("\n"); reservable = paths.getReservable(33150); OConsole.oprint("Reservable:"); OConsole.oprint(reservable); OConsole.oprint("\n"); spare_code = paths.getSpareCode(33150); OConsole.oprint("Spare Code:"); OConsole.oprint(spare_code); OConsole.oprint("\n"); } }

### `setOptionalCode`

```java
public int setOptionalCode(int porpod_id, java.lang.String optional_code) throws OException
```

This method sets the value of the "Optional Code" field for a given POR POD in the Por Pod Path table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- porpod_id - POR POD ID to set.
- optional_code - A 25 character code that can be used to further define the transmission path.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** porpod_set_optional_code

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); int porpod_id = paths.addPorPodPath(); paths.setContractPath(porpod_id, "Test Contract Path"); paths.setDescription(porpod_id, "My Desc"); paths.setOptionalCode(porpod_id, "Opt Code"); paths.setPathCode(porpod_id, "Path Code"); paths.setPathName(porpod_id, "Test Path 1"); paths.setPor(porpod_id, 20067); //PJM EAST HUB (from pwr_locations table) paths.setPod(porpod_id, 20055); //into Cin (from pwr_locations table) paths.setReservable(porpod_id, 0); paths.setSpareCode(porpod_id, "Spare Code"); paths.savePorPodPaths(); Table testTable = paths.getViewableTable(); testTable.viewTable(); } }

### `getSpareCode`

```java
public java.lang.String getSpareCode(int porpod_id) throws OException
```

This method gets the value of the "Spare Code" field for a given POR POD ID in the Por Pod Paths table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- porpod_id - POR POD ID from which Spare Code string will be retrieved.

**Returns:** Spare Code value on success. NULL otherwise.

**Throws**
- OException

**AvsFunction:** SCRIPT_porpod_get_spare_code

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int pod, por, reservable; String contract_pth, desc, opt_code, path_code, path_name, spare_code; //ID passed to Get functions is a POR/POD from the pwr_transmissions table PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); contract_pth = paths.getContractPath(33150); OConsole.oprint("Contract Path:"); OConsole.oprint(contract_pth); OConsole.oprint("\n"); desc= paths.getDescription(33150); OConsole.oprint("Description:"); OConsole.oprint(desc); OConsole.oprint("\n"); opt_code = paths.getOptionalCode(33150); OConsole.oprint("Optional Code:"); OConsole.oprint(opt_code); OConsole.oprint("\n"); path_code = paths.getPathCode(33150); OConsole.oprint("Path Code:"); OConsole.oprint(path_code); OConsole.oprint("\n"); path_name = paths.getPathName(33150); OConsole.oprint("Path Name:"); OConsole.oprint(path_name); OConsole.oprint("\n"); pod = paths.getPod(33150); OConsole.oprint("POD:"); OConsole.oprint(pod); OConsole.oprint("\n"); por = paths.getPor(33150); OConsole.oprint("POR:"); OConsole.oprint(por); OConsole.oprint("\n"); reservable = paths.getReservable(33150); OConsole.oprint("Reservable:"); OConsole.oprint(reservable); OConsole.oprint("\n"); spare_code = paths.getSpareCode(33150); OConsole.oprint("Spare Code:"); OConsole.oprint(spare_code); OConsole.oprint("\n"); } }

### `setSpareCode`

```java
public int setSpareCode(int porpod_id, java.lang.String spare_code) throws OException
```

This method sets the value of the "Spare Code" field for a given POR POD in the Por Pod Path table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- porpod_id - POR POD ID to set.
- spare_code - A 3 character code that can be used to further define the transmission path.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** porpod_set_spare_code

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); int porpod_id = paths.addPorPodPath(); paths.setContractPath(porpod_id, "Test Contract Path"); paths.setDescription(porpod_id, "My Desc"); paths.setOptionalCode(porpod_id, "Opt Code"); paths.setPathCode(porpod_id, "Path Code"); paths.setPathName(porpod_id, "Test Path 1"); paths.setPor(porpod_id, 20067); //PJM EAST HUB (from pwr_locations table) paths.setPod(porpod_id, 20055); //into Cin (from pwr_locations table) paths.setReservable(porpod_id, 0); paths.setSpareCode(porpod_id, "Spare Code"); paths.savePorPodPaths(); Table testTable = paths.getViewableTable(); testTable.viewTable(); } }

### `getDescription`

```java
public java.lang.String getDescription(int porpod_id) throws OException
```

This method gets the value of the "Description" field for a given POR POD ID in the Por Pod Paths table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- porpod_id - POR POD ID from which Description string will be retrieved.

**Returns:** Description value on success. NULL otherwise.

**Throws**
- OException

**AvsFunction:** SCRIPT_porpod_get_description

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int pod, por, reservable; String contract_pth, desc, opt_code, path_code, path_name, spare_code; //ID passed to Get functions is a POR/POD from the pwr_transmissions table PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); contract_pth = paths.getContractPath(33150); OConsole.oprint("Contract Path:"); OConsole.oprint(contract_pth); OConsole.oprint("\n"); desc= paths.getDescription(33150); OConsole.oprint("Description:"); OConsole.oprint(desc); OConsole.oprint("\n"); opt_code = paths.getOptionalCode(33150); OConsole.oprint("Optional Code:"); OConsole.oprint(opt_code); OConsole.oprint("\n"); path_code = paths.getPathCode(33150); OConsole.oprint("Path Code:"); OConsole.oprint(path_code); OConsole.oprint("\n"); path_name = paths.getPathName(33150); OConsole.oprint("Path Name:"); OConsole.oprint(path_name); OConsole.oprint("\n"); pod = paths.getPod(33150); OConsole.oprint("POD:"); OConsole.oprint(pod); OConsole.oprint("\n"); por = paths.getPor(33150); OConsole.oprint("POR:"); OConsole.oprint(por); OConsole.oprint("\n"); reservable = paths.getReservable(33150); OConsole.oprint("Reservable:"); OConsole.oprint(reservable); OConsole.oprint("\n"); spare_code = paths.getSpareCode(33150); OConsole.oprint("Spare Code:"); OConsole.oprint(spare_code); OConsole.oprint("\n"); } }

### `setDescription`

```java
public int setDescription(int porpod_id, java.lang.String description) throws OException
```

This method sets the value of the "Description" field for a given POR POD in the Por Pod Path table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- porpod_id - POR POD ID to set.
- description - Description of the given path.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** porpod_set_description

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); int porpod_id = paths.addPorPodPath(); paths.setContractPath(porpod_id, "Test Contract Path"); paths.setDescription(porpod_id, "My Desc"); paths.setOptionalCode(porpod_id, "Opt Code"); paths.setPathCode(porpod_id, "Path Code"); paths.setPathName(porpod_id, "Test Path 1"); paths.setPor(porpod_id, 20067); //PJM EAST HUB (from pwr_locations table) paths.setPod(porpod_id, 20055); //into Cin (from pwr_locations table) paths.setReservable(porpod_id, 0); paths.setSpareCode(porpod_id, "Spare Code"); paths.savePorPodPaths(); Table testTable = paths.getViewableTable(); testTable.viewTable(); } }

### `getReservable`

```java
public int getReservable(int porpod_id) throws OException
```

This method gets the value of the "Reservable" field for a given POR POD ID in the Por Pod Paths table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- porpod_id - POR POD ID from which Reservable value will be retrieved.

**Returns:** Reservable value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_porpod_get_reservable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int pod, por, reservable; String contract_pth, desc, opt_code, path_code, path_name, spare_code; //ID passed to Get functions is a POR/POD from the pwr_transmissions table PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); contract_pth = paths.getContractPath(33150); OConsole.oprint("Contract Path:"); OConsole.oprint(contract_pth); OConsole.oprint("\n"); desc= paths.getDescription(33150); OConsole.oprint("Description:"); OConsole.oprint(desc); OConsole.oprint("\n"); opt_code = paths.getOptionalCode(33150); OConsole.oprint("Optional Code:"); OConsole.oprint(opt_code); OConsole.oprint("\n"); path_code = paths.getPathCode(33150); OConsole.oprint("Path Code:"); OConsole.oprint(path_code); OConsole.oprint("\n"); path_name = paths.getPathName(33150); OConsole.oprint("Path Name:"); OConsole.oprint(path_name); OConsole.oprint("\n"); pod = paths.getPod(33150); OConsole.oprint("POD:"); OConsole.oprint(pod); OConsole.oprint("\n"); por = paths.getPor(33150); OConsole.oprint("POR:"); OConsole.oprint(por); OConsole.oprint("\n"); reservable = paths.getReservable(33150); OConsole.oprint("Reservable:"); OConsole.oprint(reservable); OConsole.oprint("\n"); spare_code = paths.getSpareCode(33150); OConsole.oprint("Spare Code:"); OConsole.oprint(spare_code); OConsole.oprint("\n"); } }

### `setReservable`

```java
public int setReservable(int porpod_id, int reservable) throws OException
```

This method sets the value of the "Reservable" field for a given POR POD in the Por Pod Path table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- porpod_id - POR POD ID to set.
- reservable - Flag indicating whether a path is reservable or not.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** porpod_set_reservable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); int porpod_id = paths.addPorPodPath(); paths.setContractPath(porpod_id, "Test Contract Path"); paths.setDescription(porpod_id, "My Desc"); paths.setOptionalCode(porpod_id, "Opt Code"); paths.setPathCode(porpod_id, "Path Code"); paths.setPathName(porpod_id, "Test Path 1"); paths.setPor(porpod_id, 20067); //PJM EAST HUB (from pwr_locations table) paths.setPod(porpod_id, 20055); //into Cin (from pwr_locations table) paths.setReservable(porpod_id, 0); paths.setSpareCode(porpod_id, "Spare Code"); paths.savePorPodPaths(); Table testTable = paths.getViewableTable(); testTable.viewTable(); } }

### `deletePorPodPath`

```java
public int deletePorPodPath(int porpod_id) throws OException
```

This method deletes a row from the table member of a PorPodPaths given the ID of that row. Rows that are already saved to the database will not be deleted from it once SavePorPodPaths() is called because there is no delete functionality in the POR POD PATH tab of Electricity Delivery. Instead, this function should be used in order to delete unsaved rows from the PorPodPaths object. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- porpod_id - ID of the POR POD Path that will be deleted.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** porpod_delete

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_delete implements IScript { public void execute(IContainerContext context) throws OException { PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); Table testTable = paths.getViewableTable(); testTable.viewTable(); //IDs passed to delete function are found in pwr_transmissions table paths.deletePorPodPath(33150); testTable = paths.getViewableTable(); testTable.viewTable(); } }

### `savePorPodPaths`

```java
public int savePorPodPaths() throws OException
```

Saves the POR POD PATH table from the PorPodPaths object to the database. ASSOCIATED_GUI_PROCESS: This is the equivalent of clicking File->Save in Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** porpod_save

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); int porpod_id = paths.addPorPodPath(); paths.setContractPath(porpod_id, "Test Contract Path"); paths.setDescription(porpod_id, "My Desc"); paths.setOptionalCode(porpod_id, "Opt Code"); paths.setPathCode(porpod_id, "Path Code"); paths.setPathName(porpod_id, "Test Path 1"); paths.setPor(porpod_id, 20067); //PJM EAST HUB (from pwr_locations table) paths.setPod(porpod_id, 20055); //into Cin (from pwr_locations table) paths.setReservable(porpod_id, 0); paths.setSpareCode(porpod_id, "Spare Code"); paths.savePorPodPaths(); Table testTable = paths.getViewableTable(); testTable.viewTable(); } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); Table testTable = paths.getViewableTable(); testTable.viewTable(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); int porpod_id = paths.addPorPodPath(); paths.setContractPath(porpod_id, "Test Contract Path"); paths.setDescription(porpod_id, "My Desc"); paths.setOptionalCode(porpod_id, "Opt Code"); paths.setPathCode(porpod_id, "Path Code"); paths.setPathName(porpod_id, "Test Path 1"); paths.setPor(porpod_id, 20067); //PJM EAST HUB (from pwr_locations table) paths.setPod(porpod_id, 20055); //into Cin (from pwr_locations table) paths.setReservable(porpod_id, 0); paths.setSpareCode(porpod_id, "Spare Code"); paths.savePorPodPaths(); Table testTable = paths.getViewableTable(); testTable.viewTable(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int pod, por, reservable; String contract_pth, desc, opt_code, path_code, path_name, spare_code; //ID passed to Get functions is a POR/POD from the pwr_transmissions table PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); contract_pth = paths.getContractPath(33150); OConsole.oprint("Contract Path:"); OConsole.oprint(contract_pth); OConsole.oprint("\n"); desc= paths.getDescription(33150); OConsole.oprint("Description:"); OConsole.oprint(desc); OConsole.oprint("\n"); opt_code = paths.getOptionalCode(33150); OConsole.oprint("Optional Code:"); OConsole.oprint(opt_code); OConsole.oprint("\n"); path_code = paths.getPathCode(33150); OConsole.oprint("Path Code:"); OConsole.oprint(path_code); OConsole.oprint("\n"); path_name = paths.getPathName(33150); OConsole.oprint("Path Name:"); OConsole.oprint(path_name); OConsole.oprint("\n"); pod = paths.getPod(33150); OConsole.oprint("POD:"); OConsole.oprint(pod); OConsole.oprint("\n"); por = paths.getPor(33150); OConsole.oprint("POR:"); OConsole.oprint(por); OConsole.oprint("\n"); reservable = paths.getReservable(33150); OConsole.oprint("Reservable:"); OConsole.oprint(reservable); OConsole.oprint("\n"); spare_code = paths.getSpareCode(33150); OConsole.oprint("Spare Code:"); OConsole.oprint(spare_code); OConsole.oprint("\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_delete implements IScript { public void execute(IContainerContext context) throws OException { PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); Table testTable = paths.getViewableTable(); testTable.viewTable(); //IDs passed to delete function are found in pwr_transmissions table paths.deletePorPodPath(33150); testTable = paths.getViewableTable(); testTable.viewTable(); } }
```

## Provenance

Embedded pages: `PorPodPaths.html`, `PorPodPaths_1.html`
