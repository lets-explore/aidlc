# ENUM_OC_GATEWAY_ACTIVITY_CODE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ENUM_OC_GATEWAY_ACTIVITY_CODE extends java.lang.Enum< ENUM_OC_GATEWAY_ACTIVITY_CODE >`

No class-level description documented.

## Constants

- `OC_GATEWAY_LOG_ADAPTER_DOWN`
- `OC_GATEWAY_LOG_ADAPTER_ERROR`
- `OC_GATEWAY_LOG_ADAPTER_INITIALIZING`
- `OC_GATEWAY_LOG_ADAPTER_NOT_INITIALIZED`
- `OC_GATEWAY_LOG_ADAPTER_READY`
- `OC_GATEWAY_LOG_ADAPTER_REMOVED`
- `OC_GATEWAY_LOG_ADAPTER_RUNNING`
- `OC_GATEWAY_LOG_ADAPTER_STOPPED`
- `OC_GATEWAY_LOG_JOB_ABORTED`
- `OC_GATEWAY_LOG_JOB_ABORTED_SENT`
- `OC_GATEWAY_LOG_JOB_BYPASSED`
- `OC_GATEWAY_LOG_JOB_BYPASSED_SENT`
- `OC_GATEWAY_LOG_JOB_DONE`
- `OC_GATEWAY_LOG_JOB_DONE_FAIL`
- `OC_GATEWAY_LOG_JOB_DONE_FAIL_CRASH`
- `OC_GATEWAY_LOG_JOB_DONE_FAIL_HOSPITAL`
- `OC_GATEWAY_LOG_JOB_DONE_FAIL_SENT`
- `OC_GATEWAY_LOG_JOB_DONE_SENT`
- `OC_GATEWAY_LOG_JOB_DONE_SENT_RECVD`
- `OC_GATEWAY_LOG_JOB_DONE_WITH_ERRORS`
- `OC_GATEWAY_LOG_JOB_DONE_WITH_WARNINGS`
- `OC_GATEWAY_LOG_JOB_ENGINE_DIED`
- `OC_GATEWAY_LOG_JOB_INITIALIZED`
- `OC_GATEWAY_LOG_JOB_INITIALIZING`
- `OC_GATEWAY_LOG_JOB_PAUSED`
- `OC_GATEWAY_LOG_JOB_PROGRESS`
- `OC_GATEWAY_LOG_JOB_RESTARTED`
- `OC_GATEWAY_LOG_JOB_RESUMED`
- `OC_GATEWAY_LOG_JOB_STARTED`
- `OC_GATEWAY_LOG_JOB_SUBMITTED`

## Constructors

None documented.

## Methods

### `values`

```java
public static ENUM_OC_GATEWAY_ACTIVITY_CODE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ENUM_OC_GATEWAY_ACTIVITY_CODE c : ENUM_OC_GATEWAY_ACTIVITY_CODE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ENUM_OC_GATEWAY_ACTIVITY_CODE valueOf(java.lang.String name)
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
public static ENUM_OC_GATEWAY_ACTIVITY_CODE fromInt(int id)
```

No description documented.

## Source examples

```java
for (ENUM_OC_GATEWAY_ACTIVITY_CODE c : ENUM_OC_GATEWAY_ACTIVITY_CODE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ENUM_OC_GATEWAY_ACTIVITY_CODE.html`, `ENUM_OC_GATEWAY_ACTIVITY_CODE_1.html`
