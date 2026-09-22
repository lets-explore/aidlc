# ValuePool

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class ValuePool extends java.lang.Object`

This class contains methods for accessing information about valuation pools in Endur.

## Constructors

### `ValuePool`

```java
public ValuePool()
```

No description documented.

## Methods

### `getIsActive`

```java
public static int getIsActive(int vpool_id) throws OException
```

Determines whether a value pool is active. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vpool_id - the value pool idea

**Throws**
- OException

**AvsFunction:** COMM_IsValuePoolActive

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vpool_id, vpool_active_yn; vpool_id = 20001; vpool_active_yn = ValuePool.getIsActive (vpool_id); OConsole.oprint ("\n" + vpool_active_yn); } }

### `getIndex`

```java
public static int getIndex(int vpool_id) throws OException
```

Retrieves a value pool's index. Value pool's index: index_id in gas_phys_value_pool MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vpool_id - the value pool id

**Throws**
- OException

**AvsFunction:** COMM_GetValuePoolIndex

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vpool_id, vpool_index; vpool_id = 20001; vpool_index = ValuePool.getIndex(vpool_id); OConsole.oprint ("\n" + vpool_index); } }

### `getRefSource`

```java
public static int getRefSource(int vpool_id) throws OException
```

Retrieves a value pool's reference source MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vpool_id - the value pool id

**Throws**
- OException

**AvsFunction:** COMM_GetValuePoolRefSource

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vpool_id, ref_source; vpool_id = 20005; ref_source = ValuePool.getRefSource(vpool_id); OConsole.oprint ("\n" + ref_source); } }

### `getFocalPipeline`

```java
public static int getFocalPipeline(int vpool_id) throws OException
```

Retrieves a value pool's focal pipeline. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vpool_id - the value pool id

**Throws**
- OException

**AvsFunction:** COMM_GetValuePoolFocalPipeline

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vpool_id, focal_pipeline; vpool_id = 20005; focal_pipeline = ValuePool.getFocalPipeline (vpool_id); OConsole.oprint ("\n" + focal_pipeline); } }

### `getFocalZone`

```java
public static int getFocalZone(int vpool_id) throws OException
```

Retrieves the value pool's focal zone. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vpool_id - the value pool id

**Throws**
- OException

**AvsFunction:** COMM_GetValuePoolFocalZone

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vpool_id, focal_zone; vpool_id = 20005; focal_zone = ValuePool.getFocalZone(vpool_id); OConsole.oprint ("\n" + focal_zone); } }

### `getFocalLocation`

```java
public static int getFocalLocation(int vpool_id) throws OException
```

Retrieves the value pool's focal location. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vpool_id - the value pool id

**Throws**
- OException

**AvsFunction:** COMM_GetValuePoolFocalLocation

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vpool_id, focal_loc; vpool_id = 20005; focal_loc = ValuePool.getFocalLocation(vpool_id); OConsole.oprint ("\n" + focal_loc); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vpool_id, vpool_active_yn; vpool_id = 20001; vpool_active_yn = ValuePool.getIsActive (vpool_id); OConsole.oprint ("\n" + vpool_active_yn); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vpool_id, vpool_index; vpool_id = 20001; vpool_index = ValuePool.getIndex(vpool_id); OConsole.oprint ("\n" + vpool_index); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vpool_id, ref_source; vpool_id = 20005; ref_source = ValuePool.getRefSource(vpool_id); OConsole.oprint ("\n" + ref_source); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vpool_id, focal_pipeline; vpool_id = 20005; focal_pipeline = ValuePool.getFocalPipeline (vpool_id); OConsole.oprint ("\n" + focal_pipeline); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vpool_id, focal_zone; vpool_id = 20005; focal_zone = ValuePool.getFocalZone(vpool_id); OConsole.oprint ("\n" + focal_zone); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vpool_id, focal_loc; vpool_id = 20005; focal_loc = ValuePool.getFocalLocation(vpool_id); OConsole.oprint ("\n" + focal_loc); } }
```

## Provenance

Embedded pages: `ValuePool.html`, `ValuePool_1.html`
