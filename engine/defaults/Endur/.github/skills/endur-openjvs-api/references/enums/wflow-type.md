# WFLOW_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum WFLOW_TYPE extends java.lang.Enum< WFLOW_TYPE >`

No class-level description documented.

## Constants

- `NUM_WFLOW_TYPES`
- `WF_ANNOUNCE`
- `WF_BPM`
- `WF_CLUSTER_ADS`
- `WF_CLUSTER_INTERNAL`
- `WF_CLUSTER_RESERVE`
- `WF_CLUSTER_SHARED`
- `WF_CLUSTER_STANDARD`
- `WF_CLUSTER_STATEFUL_STREAM_APPS`
- `WF_CRYSTAL_REPORT`
- `WF_ENGINE`
- `WF_EXCEPTION`
- `WF_JBO`
- `WF_MESSAGE`
- `WF_OC_BROKER`
- `WF_OC_BROKER_BRIDGE_ECOM`
- `WF_OC_BROKER_BRIDGE_FILE`
- `WF_OC_BROKER_BRIDGE_JMS`
- `WF_OC_BROKER_BRIDGE_MAX_DEFINED`
- `WF_OC_BROKER_BRIDGE_MQ`
- `WF_OC_BROKER_BRIDGE_REST`
- `WF_OC_BROKER_BRIDGE_REST_CLIENT`
- `WF_OC_BROKER_BRIDGE_SWIFT_SOAPHA`
- `WF_OC_ENGINE`
- `WF_OC_ENGINE_RESERVE`
- `WF_OC_GATEWAY`
- `WF_OC_SERVICE_GROUP`
- `WF_SCRIPT`
- `WF_SERVICE_METHOD`
- `WF_SHELL_SCRIPT`
- `WF_TASK`
- `WF_WFLOW`
- `WF_WFLOW_JOB`

## Constructors

None documented.

## Methods

### `values`

```java
public static WFLOW_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (WFLOW_TYPE c : WFLOW_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static WFLOW_TYPE valueOf(java.lang.String name)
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
public static WFLOW_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (WFLOW_TYPE c : WFLOW_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `WFLOW_TYPE.html`, `WFLOW_TYPE_1.html`
