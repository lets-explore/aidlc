# TASK_SUB_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum TASK_SUB_TYPE extends java.lang.Enum< TASK_SUB_TYPE >`

No class-level description documented.

## Constants

- `TASK_SUB_TYPE_BATCH_RUN`
- `TASK_SUB_TYPE_INCREMENTAL`
- `TASK_SUB_TYPE_OPS_SERVICE_POST_PROCESS`
- `TASK_SUB_TYPE_TPM`
- `TASK_SUB_TYPE_UNSET`

## Constructors

None documented.

## Methods

### `values`

```java
public static TASK_SUB_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (TASK_SUB_TYPE c : TASK_SUB_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static TASK_SUB_TYPE valueOf(java.lang.String name)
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
public static TASK_SUB_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (TASK_SUB_TYPE c : TASK_SUB_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `TASK_SUB_TYPE.html`, `TASK_SUB_TYPE_1.html`
