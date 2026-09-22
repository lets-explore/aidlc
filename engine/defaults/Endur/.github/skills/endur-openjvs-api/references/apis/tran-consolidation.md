# TranConsolidation

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class TranConsolidation extends OIntPtr implements java.lang.AutoCloseable`

This class is for Openlink internal use only.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static TranConsolidation wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `dispose`

```java
public void dispose()
```

Dispose method, releases underlying C resources

### `close`

```java
public void close()
```

The Default method for cleaning up any resources owned by the object

**Specified by:** close in interface java.lang.AutoCloseable

### `addInputTranPurge`

```java
public int addInputTranPurge( Transaction tran_jvsgiveupownership) throws OException
```

No description documented.

**Throws**
- OException

### `addInputTran`

```java
public int addInputTran( Transaction tran_jvsgiveupownership, TRAN_STATUS_ENUM process_to_status) throws OException
```

No description documented.

**Throws**
- OException

### `addOutputTran`

```java
public int addOutputTran( Transaction tran_jvsgiveupownership) throws OException
```

No description documented.

**Throws**
- OException

### `addOutputTran`

```java
public int addOutputTran( Transaction tran_jvsgiveupownership, TRAN_STATUS_ENUM process_to_status) throws OException
```

No description documented.

**Throws**
- OException

### `setDescription`

```java
public int setDescription(java.lang.String desc) throws OException
```

No description documented.

**Throws**
- OException

### `setUserDataTable`

```java
public int setUserDataTable( Table user_data_table) throws OException
```

No description documented.

**Throws**
- OException

### `setUserDbTableName`

```java
public int setUserDbTableName(java.lang.String table_name) throws OException
```

No description documented.

**Throws**
- OException

### `setInputSnapshotCreationState`

```java
public int setInputSnapshotCreationState(boolean snapshot_creation_state) throws OException
```

No description documented.

**Throws**
- OException

### `process`

```java
public int process() throws OException
```

No description documented.

**Throws**
- OException

### `getPerformanceStatsTable`

```java
public Table getPerformanceStatsTable() throws OException
```

No description documented.

**Throws**
- OException

### `setPerformanceStatsState`

```java
public int setPerformanceStatsState(boolean perf_stats_state) throws OException
```

No description documented.

**Throws**
- OException

### `getConsId`

```java
public int getConsId() throws OException
```

No description documented.

**Throws**
- OException

### `toTable`

```java
public Table toTable() throws OException
```

No description documented.

**Throws**
- OException

### `getNumInputTrans`

```java
public int getNumInputTrans() throws OException
```

No description documented.

**Throws**
- OException

### `getInputTranNum`

```java
public int getInputTranNum(int index) throws OException
```

No description documented.

**Throws**
- OException

### `getInputTranVersion`

```java
public int getInputTranVersion(int index) throws OException
```

No description documented.

**Throws**
- OException

### `getInputSnapshotCopy`

```java
public Transaction getInputSnapshotCopy(int index) throws OException
```

No description documented.

**Throws**
- OException

### `getNumOutputTrans`

```java
public int getNumOutputTrans() throws OException
```

No description documented.

**Throws**
- OException

### `getOutputTranNum`

```java
public int getOutputTranNum(int index) throws OException
```

No description documented.

**Throws**
- OException

### `getOutputTranVersion`

```java
public int getOutputTranVersion(int index) throws OException
```

No description documented.

**Throws**
- OException

### `addInputTranPurgeNoSnapshot`

```java
public int addInputTranPurgeNoSnapshot(int deal_num, int tran_num, int version_num, int current_tran_status) throws OException
```

No description documented.

**Throws**
- OException

### `create`

```java
public static TranConsolidation create() throws OException
```

No description documented.

**Throws**
- OException

### `destroy`

```java
public static void destroy( TranConsolidation tran_cons_jvsgiveupownership)
```

No description documented.

### `create`

```java
public static TranConsolidation create(int cons_id) throws OException
```

No description documented.

**Throws**
- OException

### `create`

```java
public static TranConsolidation create(int cons_id, int load_input_snapshots) throws OException
```

No description documented.

**Throws**
- OException

### `getInputSnapshotFromDb`

```java
public static Transaction getInputSnapshotFromDb(int cons_id, int cons_sub_id) throws OException
```

No description documented.

**Throws**
- OException

### `purge`

```java
public static int purge( Table cons_id_list) throws OException
```

No description documented.

**Throws**
- OException

## Source examples

No source example documented.

## Provenance

Embedded pages: `TranConsolidation.html`, `TranConsolidation_1.html`
