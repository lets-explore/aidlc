# WFLOW_DISPLAY_MODE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum WFLOW_DISPLAY_MODE extends java.lang.Enum< WFLOW_DISPLAY_MODE >`

No class-level description documented.

## Constants

- `WFLOW_TYPE_ADS_SERVICE`
- `WFLOW_TYPE_ALL`
- `WFLOW_TYPE_BUSINESS_PROCESS_SERVICE`
- `WFLOW_TYPE_CLUSTER_SERVICE`
- `WFLOW_TYPE_INTERNAL_SERVICE`
- `WFLOW_TYPE_MAX_ENUM`
- `WFLOW_TYPE_OC_ENGINE_SERVICE`
- `WFLOW_TYPE_OC_GATEWAY_SERVICE`
- `WFLOW_TYPE_OC_INTEGRATION_SERVICE`
- `WFLOW_TYPE_RUNSITE_SERVICE`
- `WFLOW_TYPE_SCHEDULER_SERVICE`
- `WFLOW_TYPE_STATEFUL_CLUSTER_SERVICE`
- `WFLOW_TYPE_WORKFLOW_SERVICE`

## Constructors

None documented.

## Methods

### `values`

```java
public static WFLOW_DISPLAY_MODE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (WFLOW_DISPLAY_MODE c : WFLOW_DISPLAY_MODE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static WFLOW_DISPLAY_MODE valueOf(java.lang.String name)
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
public static WFLOW_DISPLAY_MODE fromInt(int id)
```

No description documented.

## Source examples

```java
for (WFLOW_DISPLAY_MODE c : WFLOW_DISPLAY_MODE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `WFLOW_DISPLAY_MODE.html`, `WFLOW_DISPLAY_MODE_1.html`
