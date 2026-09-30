# OC_ACTIVITY_TYPE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum OC_ACTIVITY_TYPE_ENUM extends java.lang.Enum< OC_ACTIVITY_TYPE_ENUM >`

No class-level description documented.

## Constants

- `OC_ACTIVITY_ENGINE_ABORTED_JOB`
- `OC_ACTIVITY_ENGINE_ACTIVE_SCHEDULER`
- `OC_ACTIVITY_ENGINE_ADDED`
- `OC_ACTIVITY_ENGINE_DIED`
- `OC_ACTIVITY_ENGINE_DIED_DURING_INIT`
- `OC_ACTIVITY_ENGINE_DIED_SERVER_DIED`
- `OC_ACTIVITY_ENGINE_FINISHED_JOB`
- `OC_ACTIVITY_ENGINE_FINISHED_JOB_FAIL`
- `OC_ACTIVITY_ENGINE_INACTIVE_SCHEDULER`
- `OC_ACTIVITY_ENGINE_INITIALIZED_JOB`
- `OC_ACTIVITY_ENGINE_INITIALIZING_JOB`
- `OC_ACTIVITY_ENGINE_READY`
- `OC_ACTIVITY_ENGINE_RECEIVED_JOB`
- `OC_ACTIVITY_ENGINE_REMOVED`
- `OC_ACTIVITY_ENGINE_STARTED`
- `OC_ACTIVITY_ENGINE_STARTED_JOB`
- `OC_ACTIVITY_ENGINE_STOPPED`
- `OC_ACTIVITY_MANAGER_STARTED`
- `OC_ACTIVITY_MANAGER_TERMINATED`
- `OC_ACTIVITY_METHOD_ABORTED`
- `OC_ACTIVITY_METHOD_BYPASSED`
- `OC_ACTIVITY_METHOD_FINISHED`
- `OC_ACTIVITY_METHOD_INIT_FAILED`
- `OC_ACTIVITY_METHOD_REQUEST_LOAD_FAILED`
- `OC_ACTIVITY_METHOD_RESPONSE_RETRIEVAL_FINISHED`
- `OC_ACTIVITY_METHOD_RUN_FAILED`
- `OC_ACTIVITY_METHOD_STARTED`
- `OC_ACTIVITY_POST_PROCESS_FAILED`
- `OC_ACTIVITY_POST_PROCESS_FINISHED`
- `OC_ACTIVITY_POST_PROCESS_STARTED`
- `OC_ACTIVITY_PRE_PROCESS_FAILED`
- `OC_ACTIVITY_PRE_PROCESS_FINISHED`
- `OC_ACTIVITY_PRE_PROCESS_STARTED`
- `OC_ACTIVITY_REF_MAPPING_FAILED`
- `OC_ACTIVITY_REF_MAPPING_SUCCEED`
- `OC_ACTIVITY_SERVER_ACTIVE_SCHEDULER`
- `OC_ACTIVITY_SERVER_ADDED`
- `OC_ACTIVITY_SERVER_INACTIVE_SCHEDULER`
- `OC_ACTIVITY_SERVER_READY`
- `OC_ACTIVITY_SERVER_REMOVED`
- `OC_ACTIVITY_SERVER_STARTED`
- `OC_ACTIVITY_SERVER_TERMINATED`

## Constructors

None documented.

## Methods

### `values`

```java
public static OC_ACTIVITY_TYPE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (OC_ACTIVITY_TYPE_ENUM c : OC_ACTIVITY_TYPE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static OC_ACTIVITY_TYPE_ENUM valueOf(java.lang.String name)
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
public static OC_ACTIVITY_TYPE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (OC_ACTIVITY_TYPE_ENUM c : OC_ACTIVITY_TYPE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `OC_ACTIVITY_TYPE_ENUM.html`, `OC_ACTIVITY_TYPE_ENUM_1.html`
