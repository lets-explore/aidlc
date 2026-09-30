# WFL_JOB_STATUS

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum WFL_JOB_STATUS extends java.lang.Enum< WFL_JOB_STATUS >`

No class-level description documented.

## Constants

- `NUM_WFL_JOB_STATUS`
- `WFL_JOB_ACTIVE`
- `WFL_JOB_CANCELLED`
- `WFL_JOB_CANCELLED_NO_RERUN`
- `WFL_JOB_DISPATCHER_DOWN`
- `WFL_JOB_FAILED`
- `WFL_JOB_FAILED_NO_RERUN`
- `WFL_JOB_LICENSE_VIOLATION`
- `WFL_JOB_MSG_REQUESTED`
- `WFL_JOB_NOT_RESPONDING_1`
- `WFL_JOB_NOT_RESPONDING_2`
- `WFL_JOB_PENDING`
- `WFL_JOB_READY_ERRORS`
- `WFL_JOB_RUN_REMOTE_REQUESTED`
- `WFL_JOB_RUNNING`
- `WFL_JOB_RUNSITE_NOT_RESPONDING`
- `WFL_JOB_SCHEDULER_OFFLINE`
- `WFL_JOB_SKIPPED`
- `WFL_JOB_SUCCEEDED`
- `WFL_JOB_TIME_EXPIRED`
- `WFL_JOB_UNSTARTED`
- `WFL_JOB_WAITING`

## Constructors

None documented.

## Methods

### `values`

```java
public static WFL_JOB_STATUS [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (WFL_JOB_STATUS c : WFL_JOB_STATUS.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static WFL_JOB_STATUS valueOf(java.lang.String name)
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
public static WFL_JOB_STATUS fromInt(int id)
```

No description documented.

## Source examples

```java
for (WFL_JOB_STATUS c : WFL_JOB_STATUS.values()) System.out.println(c);
```

## Provenance

Embedded pages: `WFL_JOB_STATUS.html`, `WFL_JOB_STATUS_1.html`
