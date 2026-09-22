# ElectricityDelivery

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class ElectricityDelivery extends java.lang.Object`

This class contains methods related to loading objects for each tab in Electricity Delivery

## Constructors

### `ElectricityDelivery`

```java
public ElectricityDelivery()
```

No description documented.

## Methods

### `loadBalancingAreasTrProviders`

```java
public static BalancingAreaTransProvider loadBalancingAreasTrProviders() throws OException
```

This method creates a new BALANCING_AREAS object. This object can then be used to view and manipulate static data from the Balancing Areas/TR Providers tab in Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Returns:** BALANCING_AREAS object on success. NULL on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_ba_load

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ba_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { BalancingAreaTransProvider test = ElectricityDelivery.loadBalancingAreasTrProviders(); Table testTable = test.getViewableTable(); testTable.viewTable(); } }

### `loadLocations`

```java
public static PowerLocations loadLocations() throws OException
```

This method creates a new PowerLocations object. This object can then be used to view and manipulate static data from the Locations tab in Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Returns:** PowerLocations object on success. NULL on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_loc_load

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class loc_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { PowerLocations locations = ElectricityDelivery.loadLocations(); Table testTable = locations.getViewableTable(); testTable.viewTable(); } }

### `loadPorPodPaths`

```java
public static PorPodPaths loadPorPodPaths() throws OException
```

This method creates a new POR_POD_PATHS object. This object can then be used to view and manipulate static data from the Locations tab in Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Returns:** POR_POD_PATHS object on success. NULL on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_porpod_load

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); Table testTable = paths.getViewableTable(); testTable.viewTable(); } }

### `loadProvidersPhysLoss`

```java
public static ProvidersPhysLoss loadProvidersPhysLoss() throws OException
```

This method creates a new PROVIDERS_PHYS_LOSS object. This object can then be used to view and manipulate static data from the Locations tab in Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Returns:** PROVIDERS_PHYS_LOSS object on success. NULL on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_physloss_load

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class provloss_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { ProvidersPhysLoss provloss = ElectricityDelivery.loadProvidersPhysLoss(); Table testTable = provloss.getViewableTable(); testTable.viewTable(); } }

### `loadSourceSink`

```java
public static SourceSink loadSourceSink() throws OException
```

This method creates a new SOURCE_SINK object. This object can then be used to view and manipulate static data from the Locations tab in Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Returns:** SOURCE_SINK object on success. NULL on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_sourcesink_load

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sourcesink_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { SourceSink sourcesink = ElectricityDelivery.loadSourceSink(); Table testTable = sourcesink.getViewableTable(); testTable.viewTable(); } }

### `loadSubBalancingAreas`

```java
public static SubBalancingAreas loadSubBalancingAreas() throws OException
```

This method creates a new SUB_BALANCING_AREAS object. This object can then be used to view and manipulate static data from the Locations tab in Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Returns:** SUB_BALANCING_AREAS object on success. NULL on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_sub_ba_load

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class subba_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { SubBalancingAreas sub_bas = ElectricityDelivery.loadSubBalancingAreas(); Table testTable = sub_bas.getViewableTable(); testTable.viewTable(); } }

### `loadTrServicesPrices`

```java
public static TrServicesPrices loadTrServicesPrices() throws OException
```

This method creates a new TR_SERVICE_PRICES object. This object can then be used to view and manipulate static data from the Locations tab in Electricity Delivery. MINIMUM_SYSTEM_VERSION: V14

**Returns:** TR_SERVICE_PRICES object on success. NULL on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_trprices_load

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class trprices_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { TrServicesPrices trprices = ElectricityDelivery.loadTrServicesPrices(); Table testTable = trprices.getViewableTable(); testTable.viewTable(); } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ba_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { BalancingAreaTransProvider test = ElectricityDelivery.loadBalancingAreasTrProviders(); Table testTable = test.getViewableTable(); testTable.viewTable(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class loc_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { PowerLocations locations = ElectricityDelivery.loadLocations(); Table testTable = locations.getViewableTable(); testTable.viewTable(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class porpod_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { PorPodPaths paths = ElectricityDelivery.loadPorPodPaths(); Table testTable = paths.getViewableTable(); testTable.viewTable(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class provloss_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { ProvidersPhysLoss provloss = ElectricityDelivery.loadProvidersPhysLoss(); Table testTable = provloss.getViewableTable(); testTable.viewTable(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sourcesink_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { SourceSink sourcesink = ElectricityDelivery.loadSourceSink(); Table testTable = sourcesink.getViewableTable(); testTable.viewTable(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class subba_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { SubBalancingAreas sub_bas = ElectricityDelivery.loadSubBalancingAreas(); Table testTable = sub_bas.getViewableTable(); testTable.viewTable(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class trprices_getviewabletable implements IScript { public void execute(IContainerContext context) throws OException { TrServicesPrices trprices = ElectricityDelivery.loadTrServicesPrices(); Table testTable = trprices.getViewableTable(); testTable.viewTable(); } }
```

## Provenance

Embedded pages: `ElectricityDelivery.html`, `ElectricityDelivery_1.html`
