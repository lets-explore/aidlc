# OLF_DEBUG_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum OLF_DEBUG_TYPE extends java.lang.Enum< OLF_DEBUG_TYPE >`

No class-level description documented.

## Constants

- `DebugType_ACCOUNTING`
- `DebugType_BACKOFFICE`
- `DebugType_BLAST`
- `DebugType_CALL_NOTICE`
- `DebugType_COMM_SUBTA`
- `DebugType_CONNEX`
- `DebugType_CREDIT_RISK`
- `DebugType_DATA_SERIES`
- `DebugType_DEAL_INTEGRITY_CHECK`
- `DebugType_DEAL_PRICING`
- `DebugType_DIR_SERVICES`
- `DebugType_ENV_VAR`
- `DebugType_EXTENSIONS`
- `DebugType_GAS_PIPELINE_EDI`
- `DebugType_GRID_SERVICES`
- `DebugType_INDEX_MARKETS`
- `DebugType_INTEX`
- `DebugType_LICENSING`
- `DebugType_MASTER_CENTRAL`
- `DebugType_MQ`
- `DebugType_NOM_BOOKING`
- `DebugType_OM_PLUGIN`
- `DebugType_OP_SRV`
- `DebugType_OPENCOMPONENT`
- `DebugType_POWER_AGM`
- `DebugType_PRINTING`
- `DebugType_PROCESS_CONTROL`
- `DebugType_PRODSERV`
- `DebugType_QUERY_INFO`
- `DebugType_QUERY_RAF`
- `DebugType_RECONCILIATION`
- `DebugType_RTPE`
- `DebugType_SCHEDULING`
- `DebugType_SECURITY`
- `DebugType_SERVICES_MGR`
- `DebugType_SIM_CACHE`
- `DebugType_SIM_RST`
- `DebugType_STATIC_DATA`
- `DebugType_TASK_SCHEDULER`
- `DebugType_TBL_PROC`
- `DebugType_TPM`
- `DebugType_TRAN_LOAD`
- `DebugType_TRAN_PROC`
- `DebugType_TRANF`
- `DebugType_USER_INTERFACE`

## Constructors

None documented.

## Methods

### `values`

```java
public static OLF_DEBUG_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (OLF_DEBUG_TYPE c : OLF_DEBUG_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static OLF_DEBUG_TYPE valueOf(java.lang.String name)
```

Returns the enum constant of this type with the specified name. The string must match exactly an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters**
- name - the name of the enum constant to be returned.

**Returns:** the enum constant with the specified name

**Throws**
- java.lang.IllegalArgumentException - if this enum type has no constant with the specified name
- java.lang.NullPointerException - if the argument is null

### `toInt`

```java
public final int toInt()
```

No description documented.

### `jvsValue`

```java
@Deprecated public final int jvsValue()
```

Deprecated.

### `fromInt`

```java
public static OLF_DEBUG_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (OLF_DEBUG_TYPE c : OLF_DEBUG_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `OLF_DEBUG_TYPE.html`, `OLF_DEBUG_TYPE_1.html`
