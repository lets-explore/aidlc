# ENUM_OC_LOG_METHOD_ACTIVITY_CODE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ENUM_OC_LOG_METHOD_ACTIVITY_CODE extends java.lang.Enum< ENUM_OC_LOG_METHOD_ACTIVITY_CODE >`

No class-level description documented.

## Constants

- `OC_ACT_LOG_METHOD_ABORTED`
- `OC_ACT_LOG_METHOD_ABORTED_SENT`
- `OC_ACT_LOG_METHOD_ACCEPTED`
- `OC_ACT_LOG_METHOD_BYPASSED`
- `OC_ACT_LOG_METHOD_BYPASSED_SENT`
- `OC_ACT_LOG_METHOD_DONE`
- `OC_ACT_LOG_METHOD_DONE_FAIL`
- `OC_ACT_LOG_METHOD_DONE_FAIL_HOSPITAL`
- `OC_ACT_LOG_METHOD_DONE_FAIL_SENT`
- `OC_ACT_LOG_METHOD_DONE_RESP_RECVD`
- `OC_ACT_LOG_METHOD_DONE_SENT`
- `OC_ACT_LOG_METHOD_DONE_SENT_RECVD`
- `OC_ACT_LOG_METHOD_INITIALIZED`
- `OC_ACT_LOG_METHOD_INITIALIZING`
- `OC_ACT_LOG_METHOD_OPSERVICE_END`
- `OC_ACT_LOG_METHOD_OPSERVICE_START`
- `OC_ACT_LOG_METHOD_PAUSED`
- `OC_ACT_LOG_METHOD_POST_JOB_DONE`
- `OC_ACT_LOG_METHOD_POST_JOB_DONE_FAIL`
- `OC_ACT_LOG_METHOD_POST_JOB_STARTED`
- `OC_ACT_LOG_METHOD_PRE_JOB_DONE`
- `OC_ACT_LOG_METHOD_PRE_JOB_DONE_FAIL`
- `OC_ACT_LOG_METHOD_PRE_JOB_STARTED`
- `OC_ACT_LOG_METHOD_PROGRESS`
- `OC_ACT_LOG_METHOD_REJECTED`
- `OC_ACT_LOG_METHOD_RESTARTED`
- `OC_ACT_LOG_METHOD_RESUMED`
- `OC_ACT_LOG_METHOD_STARTED`
- `OC_ACT_LOG_METHOD_SUPPORTING_FAILURE_DATA`

## Constructors

None documented.

## Methods

### `values`

```java
public static ENUM_OC_LOG_METHOD_ACTIVITY_CODE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ENUM_OC_LOG_METHOD_ACTIVITY_CODE c : ENUM_OC_LOG_METHOD_ACTIVITY_CODE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ENUM_OC_LOG_METHOD_ACTIVITY_CODE valueOf(java.lang.String name)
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
public static ENUM_OC_LOG_METHOD_ACTIVITY_CODE fromInt(int id)
```

No description documented.

## Source examples

```java
for (ENUM_OC_LOG_METHOD_ACTIVITY_CODE c : ENUM_OC_LOG_METHOD_ACTIVITY_CODE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ENUM_OC_LOG_METHOD_ACTIVITY_CODE.html`, `ENUM_OC_LOG_METHOD_ACTIVITY_CODE_1.html`
