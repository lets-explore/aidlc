# TASK_JOB_STATUS

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum TASK_JOB_STATUS extends java.lang.Enum< TASK_JOB_STATUS >`

No class-level description documented.

## Constants

- `JOB_ABORTED`
- `JOB_BLOCKED`
- `JOB_CRASHED_FAIL`
- `JOB_CRASHED_READY`
- `JOB_DISP_COMPILE_ERR`
- `JOB_FAILED`
- `JOB_INITIALIZING`
- `JOB_ORPHAN`
- `JOB_PARAM_COMPILE_ERR`
- `JOB_READY`
- `JOB_RUNNING`
- `JOB_SCRENG_COMPILE_ERR`
- `JOB_STATUS_UNKNOWN`
- `JOB_SUBMITTING`
- `JOB_SUCCEEDED`
- `JOB_WAITING`
- `JOB_XMIT_FAIL`

## Constructors

None documented.

## Methods

### `values`

```java
public static TASK_JOB_STATUS [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (TASK_JOB_STATUS c : TASK_JOB_STATUS.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static TASK_JOB_STATUS valueOf(java.lang.String name)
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
public static TASK_JOB_STATUS fromInt(int id)
```

No description documented.

## Source examples

```java
for (TASK_JOB_STATUS c : TASK_JOB_STATUS.values()) System.out.println(c);
```

## Provenance

Embedded pages: `TASK_JOB_STATUS.html`, `TASK_JOB_STATUS_1.html`
