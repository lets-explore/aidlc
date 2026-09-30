# WFLOW_RUN_STATUS

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum WFLOW_RUN_STATUS extends java.lang.Enum< WFLOW_RUN_STATUS >`

No class-level description documented.

## Constants

- `NUM_WFLOW_RUN_STATUS`
- `WFL_STATUS_BLOWN_AWAY`
- `WFL_STATUS_CANCELLED`
- `WFL_STATUS_DEAD`
- `WFL_STATUS_EXECUTING`
- `WFL_STATUS_EXECUTING_WITH_ERRORS`
- `WFL_STATUS_FAILED`
- `WFL_STATUS_FINISHED`
- `WFL_STATUS_PENDING`
- `WFL_STATUS_RUNSITE_NOT_RESPONDING`
- `WFL_STATUS_STALE`
- `WFL_STATUS_UNSTARTED`
- `WFL_STATUS_WAITING`

## Constructors

None documented.

## Methods

### `values`

```java
public static WFLOW_RUN_STATUS [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (WFLOW_RUN_STATUS c : WFLOW_RUN_STATUS.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static WFLOW_RUN_STATUS valueOf(java.lang.String name)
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
public static WFLOW_RUN_STATUS fromInt(int id)
```

No description documented.

## Source examples

```java
for (WFLOW_RUN_STATUS c : WFLOW_RUN_STATUS.values()) System.out.println(c);
```

## Provenance

Embedded pages: `WFLOW_RUN_STATUS.html`, `WFLOW_RUN_STATUS_1.html`
