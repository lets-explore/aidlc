# Zone

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Zone extends java.lang.Object`

This method contains classes to get information about zones in Endur.

## Constructors

### `Zone`

```java
public Zone()
```

No description documented.

## Methods

### `getIsActive`

```java
public static int getIsActive(int zone_id) throws OException
```

Determines whether a zone is active or not. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- zone_id - the zone's id number

**Throws**
- OException

**AvsFunction:** COMM_IsZoneActive

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int is_zone_active, zone_id; zone_id = 40001; is_zone_active = Zone.getIsActive(zone_id); OConsole.oprint (is_zone_active); } }

### `getActiveStartDate`

```java
public static int getActiveStartDate(int zone_id) throws OException
```

Gets the active start date for a zone. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- zone_id -

**Throws**
- OException

**AvsFunction:** Comm_GetActiveStartDateForZone

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int is_zone_active, zone_id, start_date; zone_id = 40001; is_zone_active = Zone.getIsActive(zone_id); start_date = Zone.getActiveStartDate(zone_id); OConsole.oprint ("\n" + start_date); } }

### `getActiveEndDate`

```java
public static int getActiveEndDate(int zone_id) throws OException
```

Gets the active end date for a zone. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- zone_id - the zone id

**Throws**
- OException

**AvsFunction:** Comm_GetActiveEndDateForZone

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int is_zone_active, zone_id, end_date; zone_id = 40001; is_zone_active = Zone.getIsActive(zone_id); end_date = Zone.getActiveEndDate(zone_id); OConsole.oprint ("\n" + end_date); } }

### `getPipeline`

```java
public static int getPipeline(int zone_id) throws OException
```

Retrieves a specified zone's pipeline id. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- zone_id - the zone id

**Throws**
- OException

**AvsFunction:** COMM_GetPipelineForZone

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int zone_id, pipeline_id; zone_id = 40001; pipeline_id = Zone.getPipeline(zone_id); OConsole.oprint ("\n" + pipeline_id); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int is_zone_active, zone_id; zone_id = 40001; is_zone_active = Zone.getIsActive(zone_id); OConsole.oprint (is_zone_active); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int is_zone_active, zone_id, start_date; zone_id = 40001; is_zone_active = Zone.getIsActive(zone_id); start_date = Zone.getActiveStartDate(zone_id); OConsole.oprint ("\n" + start_date); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int is_zone_active, zone_id, end_date; zone_id = 40001; is_zone_active = Zone.getIsActive(zone_id); end_date = Zone.getActiveEndDate(zone_id); OConsole.oprint ("\n" + end_date); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int zone_id, pipeline_id; zone_id = 40001; pipeline_id = Zone.getPipeline(zone_id); OConsole.oprint ("\n" + pipeline_id); } }
```

## Provenance

Embedded pages: `Zone.html`, `Zone_1.html`
