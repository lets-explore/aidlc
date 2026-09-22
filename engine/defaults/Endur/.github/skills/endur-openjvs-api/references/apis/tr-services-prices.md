# TrServicesPrices

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class TrServicesPrices extends OIntPtr`

This class provides functionality for viewing and manipulating static data from the TR Services Prices tab in Electricity Delivery.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static TrServicesPrices wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `addTrServicesPrice`

```java
public int addTrServicesPrice() throws OException
```

This method adds a new row to the table member of a TrServicesPrices object. Each newly added row will contain a decrementing negative ID in the ID field. This method will not save the newly added row to the database. Save will only occur when SaveTrServicesPrices() is called. MINIMUM_SYSTEM_VERSION: V14

**Returns:** The method returns the ID of the newly added row on success and OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** trprices_add

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class trprices_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { ODateTime start_dt, end_dt; TrServicesPrices trprices = ElectricityDelivery.loadTrServicesPrices(); int trprices_id = trprices.addTrServicesPrice(); trprices.setActive(trprices_id, 0); trprices.setCeilingPrice(trprices_id, 22.222); trprices.setEndurProduct(trprices_id, 20020); //7x24, ATC West (from pwr_product_header table) trprices.setRegion(trprices_id, 20020); //WECC (from pwr_regions table) trprices.setTp(trprices_id, 20131); //NEVP(TP) (from pwr_control_area table) trprices.setTsrProductCode(trprices_id, 20033); start_dt = ODateTime.strToDateTime("01-Oct-2013"); end_dt = ODateTime.strToDateTime("01-Nov-2013"); trprices.setPriceEndDate(trprices_id, end_dt); trprices.setPriceStartDate(trprices_id, start_dt); trprices.saveTrServicesPrices(); Table testTable = trprices.getViewableTable(); testTable.viewTable(); } }

### `setRegion`

```java
public int setRegion(int trprice_id, int region) throws OException
```

This method sets the value of the "Region" field for a given TrServicesPrices in the Tr Services Prices table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- trprice_id - TrServicesPrices ID to set.
- region - Internal Endur ID representing Region.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** trprices_set_region

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class trprices_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { ODateTime start_dt, end_dt; TrServicesPrices trprices = ElectricityDelivery.loadTrServicesPrices(); int trprices_id = trprices.addTrServicesPrice(); trprices.setActive(trprices_id, 0); trprices.setCeilingPrice(trprices_id, 22.222); trprices.setEndurProduct(trprices_id, 20020); //7x24, ATC West (from pwr_product_header table) trprices.setRegion(trprices_id, 20020); //WECC (from pwr_regions table) trprices.setTp(trprices_id, 20131); //NEVP(TP) (from pwr_control_area table) trprices.setTsrProductCode(trprices_id, 20033); start_dt = ODateTime.strToDateTime("01-Oct-2013"); end_dt = ODateTime.strToDateTime("01-Nov-2013"); trprices.setPriceEndDate(trprices_id, end_dt); trprices.setPriceStartDate(trprices_id, start_dt); trprices.saveTrServicesPrices(); Table testTable = trprices.getViewableTable(); testTable.viewTable(); } }

### `getRegion`

```java
public int getRegion(int trprice_id) throws OException
```

This method gets the value of the "Region" field for a given TR Services Prices ID in the TR Services Prices table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- trprice_id - TR Services Prices ID from which Region value will be retrieved.

**Returns:** Region value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_trprices_get_region

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class trprices_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, en_prod,region, tp, tsr_prod; double ceiling_price; ODateTime start_date, end_date; //ID passed to Get functions is a TR Services Price from the pwr_tr_services_prices table TrServicesPrices trprices = ElectricityDelivery.loadTrServicesPrices(); active = trprices.getActive(20162); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ceiling_price = trprices.getCeilingPrice(20162); OConsole.oprint("Ceiling Price:"); OConsole.oprint(ceiling_price); OConsole.oprint("\n"); en_prod = trprices.getEndurProduct(20162); OConsole.oprint("Endur Product:"); OConsole.oprint(en_prod); OConsole.oprint("\n"); region = trprices.getRegion(20162); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); tp = trprices.getTp(20162); OConsole.oprint("TP:"); OConsole.oprint(tp); OConsole.oprint("\n"); end_date = trprices.getPriceEndDate(20162); OConsole.oprint("End Date:"); OConsole.oprint(end_date); OConsole.oprint("\n"); start_date = trprices.getPriceStartDate(20162); OConsole.oprint("Start Date:"); OConsole.oprint(start_date); OConsole.oprint("\n"); tsr_prod = trprices.getTsrProductCode(20162); OConsole.oprint("TSR Product Code:"); OConsole.oprint(tsr_prod); OConsole.oprint("\n"); } }

### `setTp`

```java
public int setTp(int trprice_id, int tp) throws OException
```

This method sets the value of the "TP" field for a given TrServicesPrices in the Tr Services Prices table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- trprice_id - TrServicesPrices ID to set.
- tp - Internal Endur ID representing Transmission Provider.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** trprices_set_tp

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class trprices_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { ODateTime start_dt, end_dt; TrServicesPrices trprices = ElectricityDelivery.loadTrServicesPrices(); int trprices_id = trprices.addTrServicesPrice(); trprices.setActive(trprices_id, 0); trprices.setCeilingPrice(trprices_id, 22.222); trprices.setEndurProduct(trprices_id, 20020); //7x24, ATC West (from pwr_product_header table) trprices.setRegion(trprices_id, 20020); //WECC (from pwr_regions table) trprices.setTp(trprices_id, 20131); //NEVP(TP) (from pwr_control_area table) trprices.setTsrProductCode(trprices_id, 20033); start_dt = ODateTime.strToDateTime("01-Oct-2013"); end_dt = ODateTime.strToDateTime("01-Nov-2013"); trprices.setPriceEndDate(trprices_id, end_dt); trprices.setPriceStartDate(trprices_id, start_dt); trprices.saveTrServicesPrices(); Table testTable = trprices.getViewableTable(); testTable.viewTable(); } }

### `getTp`

```java
public int getTp(int trprice_id) throws OException
```

This method gets the value of the "TP" field for a given TR Services Prices ID in the TR Services Prices table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- trprice_id - TR Services Prices ID from which TP value will be retrieved.

**Returns:** TP value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_trprices_get_tp

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class trprices_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, en_prod,region, tp, tsr_prod; double ceiling_price; ODateTime start_date, end_date; //ID passed to Get functions is a TR Services Price from the pwr_tr_services_prices table TrServicesPrices trprices = ElectricityDelivery.loadTrServicesPrices(); active = trprices.getActive(20162); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ceiling_price = trprices.getCeilingPrice(20162); OConsole.oprint("Ceiling Price:"); OConsole.oprint(ceiling_price); OConsole.oprint("\n"); en_prod = trprices.getEndurProduct(20162); OConsole.oprint("Endur Product:"); OConsole.oprint(en_prod); OConsole.oprint("\n"); region = trprices.getRegion(20162); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); tp = trprices.getTp(20162); OConsole.oprint("TP:"); OConsole.oprint(tp); OConsole.oprint("\n"); end_date = trprices.getPriceEndDate(20162); OConsole.oprint("End Date:"); OConsole.oprint(end_date); OConsole.oprint("\n"); start_date = trprices.getPriceStartDate(20162); OConsole.oprint("Start Date:"); OConsole.oprint(start_date); OConsole.oprint("\n"); tsr_prod = trprices.getTsrProductCode(20162); OConsole.oprint("TSR Product Code:"); OConsole.oprint(tsr_prod); OConsole.oprint("\n"); } }

### `setTsrProductCode`

```java
public int setTsrProductCode(int trprice_id, int prod_code) throws OException
```

This method sets the value of the "TSR Product Code" field for a given TrServicesPrices in the Tr Services Prices table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- trprice_id - TrServicesPrices ID to set
- prod_code - Code assigned to each Transmission Service Product.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** trprices_set_tsr_prod_code

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class trprices_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { ODateTime start_dt, end_dt; TrServicesPrices trprices = ElectricityDelivery.loadTrServicesPrices(); int trprices_id = trprices.addTrServicesPrice(); trprices.setActive(trprices_id, 0); trprices.setCeilingPrice(trprices_id, 22.222); trprices.setEndurProduct(trprices_id, 20020); //7x24, ATC West (from pwr_product_header table) trprices.setRegion(trprices_id, 20020); //WECC (from pwr_regions table) trprices.setTp(trprices_id, 20131); //NEVP(TP) (from pwr_control_area table) trprices.setTsrProductCode(trprices_id, 20033); start_dt = ODateTime.strToDateTime("01-Oct-2013"); end_dt = ODateTime.strToDateTime("01-Nov-2013"); trprices.setPriceEndDate(trprices_id, end_dt); trprices.setPriceStartDate(trprices_id, start_dt); trprices.saveTrServicesPrices(); Table testTable = trprices.getViewableTable(); testTable.viewTable(); } }

### `getTsrProductCode`

```java
public int getTsrProductCode(int trprice_id) throws OException
```

This method gets the value of the "Tsr Product Code" field for a given TR Services Prices ID in the TR Services Prices table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- trprice_id - TR Services Prices ID from which TSR Product code value will be retrieved.

**Returns:** Tsr Product Code value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_trprices_get_tsr_prod_code

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class trprices_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, en_prod,region, tp, tsr_prod; double ceiling_price; ODateTime start_date, end_date; //ID passed to Get functions is a TR Services Price from the pwr_tr_services_prices table TrServicesPrices trprices = ElectricityDelivery.loadTrServicesPrices(); active = trprices.getActive(20162); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ceiling_price = trprices.getCeilingPrice(20162); OConsole.oprint("Ceiling Price:"); OConsole.oprint(ceiling_price); OConsole.oprint("\n"); en_prod = trprices.getEndurProduct(20162); OConsole.oprint("Endur Product:"); OConsole.oprint(en_prod); OConsole.oprint("\n"); region = trprices.getRegion(20162); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); tp = trprices.getTp(20162); OConsole.oprint("TP:"); OConsole.oprint(tp); OConsole.oprint("\n"); end_date = trprices.getPriceEndDate(20162); OConsole.oprint("End Date:"); OConsole.oprint(end_date); OConsole.oprint("\n"); start_date = trprices.getPriceStartDate(20162); OConsole.oprint("Start Date:"); OConsole.oprint(start_date); OConsole.oprint("\n"); tsr_prod = trprices.getTsrProductCode(20162); OConsole.oprint("TSR Product Code:"); OConsole.oprint(tsr_prod); OConsole.oprint("\n"); } }

### `setEndurProduct`

```java
public int setEndurProduct(int trprice_id, int endur_product) throws OException
```

This method sets the value of the "Endur Product" field for a given TrServicesPrices in the Tr Services Prices table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- trprice_id - TrServicesPrices ID to set.
- endur_product - Endur Power Product that will be set for the given TrServicesPrices ID.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** trprices_set_endur_product

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class trprices_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { ODateTime start_dt, end_dt; TrServicesPrices trprices = ElectricityDelivery.loadTrServicesPrices(); int trprices_id = trprices.addTrServicesPrice(); trprices.setActive(trprices_id, 0); trprices.setCeilingPrice(trprices_id, 22.222); trprices.setEndurProduct(trprices_id, 20020); //7x24, ATC West (from pwr_product_header table) trprices.setRegion(trprices_id, 20020); //WECC (from pwr_regions table) trprices.setTp(trprices_id, 20131); //NEVP(TP) (from pwr_control_area table) trprices.setTsrProductCode(trprices_id, 20033); start_dt = ODateTime.strToDateTime("01-Oct-2013"); end_dt = ODateTime.strToDateTime("01-Nov-2013"); trprices.setPriceEndDate(trprices_id, end_dt); trprices.setPriceStartDate(trprices_id, start_dt); trprices.saveTrServicesPrices(); Table testTable = trprices.getViewableTable(); testTable.viewTable(); } }

### `getEndurProduct`

```java
public int getEndurProduct(int trprice_id) throws OException
```

This method gets the value of the "Endur Product" field for a given TR Services Prices ID in the TR Services Prices table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- trprice_id - TR Services Prices ID from which Endur Product value will be retrieved.

**Returns:** Endur Product value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_trprices_get_endur_product

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class trprices_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, en_prod,region, tp, tsr_prod; double ceiling_price; ODateTime start_date, end_date; //ID passed to Get functions is a TR Services Price from the pwr_tr_services_prices table TrServicesPrices trprices = ElectricityDelivery.loadTrServicesPrices(); active = trprices.getActive(20162); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ceiling_price = trprices.getCeilingPrice(20162); OConsole.oprint("Ceiling Price:"); OConsole.oprint(ceiling_price); OConsole.oprint("\n"); en_prod = trprices.getEndurProduct(20162); OConsole.oprint("Endur Product:"); OConsole.oprint(en_prod); OConsole.oprint("\n"); region = trprices.getRegion(20162); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); tp = trprices.getTp(20162); OConsole.oprint("TP:"); OConsole.oprint(tp); OConsole.oprint("\n"); end_date = trprices.getPriceEndDate(20162); OConsole.oprint("End Date:"); OConsole.oprint(end_date); OConsole.oprint("\n"); start_date = trprices.getPriceStartDate(20162); OConsole.oprint("Start Date:"); OConsole.oprint(start_date); OConsole.oprint("\n"); tsr_prod = trprices.getTsrProductCode(20162); OConsole.oprint("TSR Product Code:"); OConsole.oprint(tsr_prod); OConsole.oprint("\n"); } }

### `setActive`

```java
public int setActive(int trprice_id, int active) throws OException
```

This method sets the value of the "Active" field for a given TrServicesPrices in the Tr Services Prices table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- trprice_id - TrServicesPrices ID to set.
- active - Indicates whether a tr service price is active for use.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** trprices_set_active_flag

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class trprices_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { ODateTime start_dt, end_dt; TrServicesPrices trprices = ElectricityDelivery.loadTrServicesPrices(); int trprices_id = trprices.addTrServicesPrice(); trprices.setActive(trprices_id, 0); trprices.setCeilingPrice(trprices_id, 22.222); trprices.setEndurProduct(trprices_id, 20020); //7x24, ATC West (from pwr_product_header table) trprices.setRegion(trprices_id, 20020); //WECC (from pwr_regions table) trprices.setTp(trprices_id, 20131); //NEVP(TP) (from pwr_control_area table) trprices.setTsrProductCode(trprices_id, 20033); start_dt = ODateTime.strToDateTime("01-Oct-2013"); end_dt = ODateTime.strToDateTime("01-Nov-2013"); trprices.setPriceEndDate(trprices_id, end_dt); trprices.setPriceStartDate(trprices_id, start_dt); trprices.saveTrServicesPrices(); Table testTable = trprices.getViewableTable(); testTable.viewTable(); } }

### `getActive`

```java
public int getActive(int trprice_id) throws OException
```

This method gets the value of the "Active" field for a given TR Services Prices ID in the TR Services Prices table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- trprice_id - TR Services Prices ID from which Active value will be retrieved.

**Returns:** Active Flag value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_trprices_get_active_flag

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class trprices_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, en_prod,region, tp, tsr_prod; double ceiling_price; ODateTime start_date, end_date; //ID passed to Get functions is a TR Services Price from the pwr_tr_services_prices table TrServicesPrices trprices = ElectricityDelivery.loadTrServicesPrices(); active = trprices.getActive(20162); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ceiling_price = trprices.getCeilingPrice(20162); OConsole.oprint("Ceiling Price:"); OConsole.oprint(ceiling_price); OConsole.oprint("\n"); en_prod = trprices.getEndurProduct(20162); OConsole.oprint("Endur Product:"); OConsole.oprint(en_prod); OConsole.oprint("\n"); region = trprices.getRegion(20162); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); tp = trprices.getTp(20162); OConsole.oprint("TP:"); OConsole.oprint(tp); OConsole.oprint("\n"); end_date = trprices.getPriceEndDate(20162); OConsole.oprint("End Date:"); OConsole.oprint(end_date); OConsole.oprint("\n"); start_date = trprices.getPriceStartDate(20162); OConsole.oprint("Start Date:"); OConsole.oprint(start_date); OConsole.oprint("\n"); tsr_prod = trprices.getTsrProductCode(20162); OConsole.oprint("TSR Product Code:"); OConsole.oprint(tsr_prod); OConsole.oprint("\n"); } }

### `getCeilingPrice`

```java
public double getCeilingPrice(int trprice_id) throws OException
```

This method gets the value of the "Ceiling Price" field for a given TR Services Prices ID in the TR Services Prices table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- trprice_id - TR Services Prices ID from which Ceiling Price value will be retrieved.

**Returns:** Ceiling Price value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_trprices_get_ceiling_price

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class trprices_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, en_prod,region, tp, tsr_prod; double ceiling_price; ODateTime start_date, end_date; //ID passed to Get functions is a TR Services Price from the pwr_tr_services_prices table TrServicesPrices trprices = ElectricityDelivery.loadTrServicesPrices(); active = trprices.getActive(20162); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ceiling_price = trprices.getCeilingPrice(20162); OConsole.oprint("Ceiling Price:"); OConsole.oprint(ceiling_price); OConsole.oprint("\n"); en_prod = trprices.getEndurProduct(20162); OConsole.oprint("Endur Product:"); OConsole.oprint(en_prod); OConsole.oprint("\n"); region = trprices.getRegion(20162); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); tp = trprices.getTp(20162); OConsole.oprint("TP:"); OConsole.oprint(tp); OConsole.oprint("\n"); end_date = trprices.getPriceEndDate(20162); OConsole.oprint("End Date:"); OConsole.oprint(end_date); OConsole.oprint("\n"); start_date = trprices.getPriceStartDate(20162); OConsole.oprint("Start Date:"); OConsole.oprint(start_date); OConsole.oprint("\n"); tsr_prod = trprices.getTsrProductCode(20162); OConsole.oprint("TSR Product Code:"); OConsole.oprint(tsr_prod); OConsole.oprint("\n"); } }

### `setPriceStartDate`

```java
public int setPriceStartDate(int trprice_id, ODateTime start_date) throws OException
```

This method sets the value of the "Price Start Date" field for a given TrServicesPrices in the Tr Services Prices table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- trprice_id - TrServicesPrices ID to set.
- start_date - Initial Date when ceiling price comes into effect.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** trprices_set_start_date

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class trprices_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { ODateTime start_dt, end_dt; TrServicesPrices trprices = ElectricityDelivery.loadTrServicesPrices(); int trprices_id = trprices.addTrServicesPrice(); trprices.setActive(trprices_id, 0); trprices.setCeilingPrice(trprices_id, 22.222); trprices.setEndurProduct(trprices_id, 20020); //7x24, ATC West (from pwr_product_header table) trprices.setRegion(trprices_id, 20020); //WECC (from pwr_regions table) trprices.setTp(trprices_id, 20131); //NEVP(TP) (from pwr_control_area table) trprices.setTsrProductCode(trprices_id, 20033); start_dt = ODateTime.strToDateTime("01-Oct-2013"); end_dt = ODateTime.strToDateTime("01-Nov-2013"); trprices.setPriceEndDate(trprices_id, end_dt); trprices.setPriceStartDate(trprices_id, start_dt); trprices.saveTrServicesPrices(); Table testTable = trprices.getViewableTable(); testTable.viewTable(); } }

### `setPriceEndDate`

```java
public int setPriceEndDate(int trprice_id, ODateTime end_date) throws OException
```

This method sets the value of the "Price End Date" field for a given TrServicesPrices in the Tr Services Prices table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- trprice_id - TrServicesPrices ID to set.
- end_date - Last date when ceiling price remains in effect.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** trprices_set_end_date

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class trprices_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { ODateTime start_dt, end_dt; TrServicesPrices trprices = ElectricityDelivery.loadTrServicesPrices(); int trprices_id = trprices.addTrServicesPrice(); trprices.setActive(trprices_id, 0); trprices.setCeilingPrice(trprices_id, 22.222); trprices.setEndurProduct(trprices_id, 20020); //7x24, ATC West (from pwr_product_header table) trprices.setRegion(trprices_id, 20020); //WECC (from pwr_regions table) trprices.setTp(trprices_id, 20131); //NEVP(TP) (from pwr_control_area table) trprices.setTsrProductCode(trprices_id, 20033); start_dt = ODateTime.strToDateTime("01-Oct-2013"); end_dt = ODateTime.strToDateTime("01-Nov-2013"); trprices.setPriceEndDate(trprices_id, end_dt); trprices.setPriceStartDate(trprices_id, start_dt); trprices.saveTrServicesPrices(); Table testTable = trprices.getViewableTable(); testTable.viewTable(); } }

### `deleteTrServicesPrice`

```java
public int deleteTrServicesPrice(int trprice_id) throws OException
```

This method deletes a row from the table member of a TrServicesPrices given the ID of that row. Rows that are already saved to the database will not be deleted from it once SaveTrServicesPrices() is called because there is no delete functionality in the TR Services Prices tab of Electricity Delivery. Instead, this function should be used in order to delete unsaved rows from the TrServicesPrices object. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- trprice_id - TR Services Price that will be deleted.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** trprices_delete

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class trprices_delete implements IScript { public void execute(IContainerContext context) throws OException { TrServicesPrices trprices = ElectricityDelivery.loadTrServicesPrices(); Table testTable = trprices.getViewableTable(); testTable.viewTable(); //IDs passed to delete function are found in pwr_tr_services_prices table trprices.deleteTrServicesPrice(20162); testTable = trprices.getViewableTable(); testTable.viewTable(); } }

### `saveTrServicesPrices`

```java
public int saveTrServicesPrices() throws OException
```

Saves the TR Services Prices table from the TrServicesPrices object to the database. ASSOCIATED_GUI_PROCESS: This is the equivalent of clicking File->Save in Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** trprices_save

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class trprices_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { ODateTime start_dt, end_dt; TrServicesPrices trprices = ElectricityDelivery.loadTrServicesPrices(); int trprices_id = trprices.addTrServicesPrice(); trprices.setActive(trprices_id, 0); trprices.setCeilingPrice(trprices_id, 22.222); trprices.setEndurProduct(trprices_id, 20020); //7x24, ATC West (from pwr_product_header table) trprices.setRegion(trprices_id, 20020); //WECC (from pwr_regions table) trprices.setTp(trprices_id, 20131); //NEVP(TP) (from pwr_control_area table) trprices.setTsrProductCode(trprices_id, 20033); start_dt = ODateTime.strToDateTime("01-Oct-2013"); end_dt = ODateTime.strToDateTime("01-Nov-2013"); trprices.setPriceEndDate(trprices_id, end_dt); trprices.setPriceStartDate(trprices_id, start_dt); trprices.saveTrServicesPrices(); Table testTable = trprices.getViewableTable(); testTable.viewTable(); } }

### `setCeilingPrice`

```java
public int setCeilingPrice(int trprice_id, double price) throws OException
```

This method sets the value of the "Ceiling Price" field for a given TrServicesPrices in the Tr Services Prices table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- trprice_id - TrServicesPrices ID to set
- price - Maximum price set by a transmission provider for a transmission service.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** trprices_set_ceiling_price

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class trprices_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { ODateTime start_dt, end_dt; TrServicesPrices trprices = ElectricityDelivery.loadTrServicesPrices(); int trprices_id = trprices.addTrServicesPrice(); trprices.setActive(trprices_id, 0); trprices.setCeilingPrice(trprices_id, 22.222); trprices.setEndurProduct(trprices_id, 20020); //7x24, ATC West (from pwr_product_header table) trprices.setRegion(trprices_id, 20020); //WECC (from pwr_regions table) trprices.setTp(trprices_id, 20131); //NEVP(TP) (from pwr_control_area table) trprices.setTsrProductCode(trprices_id, 20033); start_dt = ODateTime.strToDateTime("01-Oct-2013"); end_dt = ODateTime.strToDateTime("01-Nov-2013"); trprices.setPriceEndDate(trprices_id, end_dt); trprices.setPriceStartDate(trprices_id, start_dt); trprices.saveTrServicesPrices(); Table testTable = trprices.getViewableTable(); testTable.viewTable(); } }

### `getPriceEndDate`

```java
public ODateTime getPriceEndDate(int trprice_id) throws OException
```

This method gets the value of the "Price End Date" field for a given TR Services Prices ID in the TR Services Prices table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- trprice_id - TR Services Prices ID from which end date will be retrieved.

**Returns:** Price End Date on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_trprices_get_end_date

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class trprices_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, en_prod,region, tp, tsr_prod; double ceiling_price; ODateTime start_date, end_date; //ID passed to Get functions is a TR Services Price from the pwr_tr_services_prices table TrServicesPrices trprices = ElectricityDelivery.loadTrServicesPrices(); active = trprices.getActive(20162); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ceiling_price = trprices.getCeilingPrice(20162); OConsole.oprint("Ceiling Price:"); OConsole.oprint(ceiling_price); OConsole.oprint("\n"); en_prod = trprices.getEndurProduct(20162); OConsole.oprint("Endur Product:"); OConsole.oprint(en_prod); OConsole.oprint("\n"); region = trprices.getRegion(20162); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); tp = trprices.getTp(20162); OConsole.oprint("TP:"); OConsole.oprint(tp); OConsole.oprint("\n"); end_date = trprices.getPriceEndDate(20162); OConsole.oprint("End Date:"); OConsole.oprint(end_date); OConsole.oprint("\n"); start_date = trprices.getPriceStartDate(20162); OConsole.oprint("Start Date:"); OConsole.oprint(start_date); OConsole.oprint("\n"); tsr_prod = trprices.getTsrProductCode(20162); OConsole.oprint("TSR Product Code:"); OConsole.oprint(tsr_prod); OConsole.oprint("\n"); } }

### `getPriceStartDate`

```java
public ODateTime getPriceStartDate(int trprice_id) throws OException
```

This method gets the value of the "Price Start Date" field for a given TR Services Prices ID in the TR Services Prices table from Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- trprice_id - TR Services Prices ID from which start date will be retrieved.

**Returns:** Price Start Date value on success. OLF_RETURN_INVALID_ARG on failure.

**Throws**
- OException - OException will be thrown if OLF_RETURN_INVALID_ARG is returned.

**AvsFunction:** SCRIPT_trprices_get_start_date

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class trprices_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, en_prod,region, tp, tsr_prod; double ceiling_price; ODateTime start_date, end_date; //ID passed to Get functions is a TR Services Price from the pwr_tr_services_prices table TrServicesPrices trprices = ElectricityDelivery.loadTrServicesPrices(); active = trprices.getActive(20162); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ceiling_price = trprices.getCeilingPrice(20162); OConsole.oprint("Ceiling Price:"); OConsole.oprint(ceiling_price); OConsole.oprint("\n"); en_prod = trprices.getEndurProduct(20162); OConsole.oprint("Endur Product:"); OConsole.oprint(en_prod); OConsole.oprint("\n"); region = trprices.getRegion(20162); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); tp = trprices.getTp(20162); OConsole.oprint("TP:"); OConsole.oprint(tp); OConsole.oprint("\n"); end_date = trprices.getPriceEndDate(20162); OConsole.oprint("End Date:"); OConsole.oprint(end_date); OConsole.oprint("\n"); start_date = trprices.getPriceStartDate(20162); OConsole.oprint("Start Date:"); OConsole.oprint(start_date); OConsole.oprint("\n"); tsr_prod = trprices.getTsrProductCode(20162); OConsole.oprint("TSR Product Code:"); OConsole.oprint(tsr_prod); OConsole.oprint("\n"); } }

### `getViewableTable`

```java
public Table getViewableTable() throws OException
```

This method retrieves a formatted viewable TR Services Prices table from the TrServicesPrices object. MINIMUM_SYSTEM_VERSION: V14

**Returns:** Returns a copy of the TR Services Prices table.

**Throws**
- OException

**AvsFunction:** SCRIPT_trprices_get_viewable_table

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class trprices_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { TrServicesPrices trprices = ElectricityDelivery.loadTrServicesPrices(); Table testTable = trprices.getViewableTable(); testTable.viewTable(); } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class trprices_addandsetfields implements IScript { public void execute(IContainerContext context) throws OException { ODateTime start_dt, end_dt; TrServicesPrices trprices = ElectricityDelivery.loadTrServicesPrices(); int trprices_id = trprices.addTrServicesPrice(); trprices.setActive(trprices_id, 0); trprices.setCeilingPrice(trprices_id, 22.222); trprices.setEndurProduct(trprices_id, 20020); //7x24, ATC West (from pwr_product_header table) trprices.setRegion(trprices_id, 20020); //WECC (from pwr_regions table) trprices.setTp(trprices_id, 20131); //NEVP(TP) (from pwr_control_area table) trprices.setTsrProductCode(trprices_id, 20033); start_dt = ODateTime.strToDateTime("01-Oct-2013"); end_dt = ODateTime.strToDateTime("01-Nov-2013"); trprices.setPriceEndDate(trprices_id, end_dt); trprices.setPriceStartDate(trprices_id, start_dt); trprices.saveTrServicesPrices(); Table testTable = trprices.getViewableTable(); testTable.viewTable(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class trprices_getfuncs implements IScript { public void execute(IContainerContext context) throws OException { int active, en_prod,region, tp, tsr_prod; double ceiling_price; ODateTime start_date, end_date; //ID passed to Get functions is a TR Services Price from the pwr_tr_services_prices table TrServicesPrices trprices = ElectricityDelivery.loadTrServicesPrices(); active = trprices.getActive(20162); OConsole.oprint("Active:"); OConsole.oprint(active); OConsole.oprint("\n"); ceiling_price = trprices.getCeilingPrice(20162); OConsole.oprint("Ceiling Price:"); OConsole.oprint(ceiling_price); OConsole.oprint("\n"); en_prod = trprices.getEndurProduct(20162); OConsole.oprint("Endur Product:"); OConsole.oprint(en_prod); OConsole.oprint("\n"); region = trprices.getRegion(20162); OConsole.oprint("Region:"); OConsole.oprint(region); OConsole.oprint("\n"); tp = trprices.getTp(20162); OConsole.oprint("TP:"); OConsole.oprint(tp); OConsole.oprint("\n"); end_date = trprices.getPriceEndDate(20162); OConsole.oprint("End Date:"); OConsole.oprint(end_date); OConsole.oprint("\n"); start_date = trprices.getPriceStartDate(20162); OConsole.oprint("Start Date:"); OConsole.oprint(start_date); OConsole.oprint("\n"); tsr_prod = trprices.getTsrProductCode(20162); OConsole.oprint("TSR Product Code:"); OConsole.oprint(tsr_prod); OConsole.oprint("\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class trprices_delete implements IScript { public void execute(IContainerContext context) throws OException { TrServicesPrices trprices = ElectricityDelivery.loadTrServicesPrices(); Table testTable = trprices.getViewableTable(); testTable.viewTable(); //IDs passed to delete function are found in pwr_tr_services_prices table trprices.deleteTrServicesPrice(20162); testTable = trprices.getViewableTable(); testTable.viewTable(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class trprices_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { TrServicesPrices trprices = ElectricityDelivery.loadTrServicesPrices(); Table testTable = trprices.getViewableTable(); testTable.viewTable(); } }
```

## Provenance

Embedded pages: `TrServicesPrices.html`, `TrServicesPrices_1.html`
