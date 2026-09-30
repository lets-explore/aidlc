# USER_RESULT_OPERATIONS

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum USER_RESULT_OPERATIONS extends java.lang.Enum< USER_RESULT_OPERATIONS >`

No class-level description documented.

## Constants

- `USER_RES_OP_AGGREGATE`
- `USER_RES_OP_CALCULATE`
- `USER_RES_OP_DWEXTRACT`
- `USER_RES_OP_FINALIZE_AGGREGATE`
- `USER_RES_OP_FORMAT`
- `USER_RES_OP_KEY_INFO`
- `USER_RES_OP_MEASURE_INFO`

## Constructors

None documented.

## Methods

### `values`

```java
public static USER_RESULT_OPERATIONS [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (USER_RESULT_OPERATIONS c : USER_RESULT_OPERATIONS.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static USER_RESULT_OPERATIONS valueOf(java.lang.String name)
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
public static USER_RESULT_OPERATIONS fromInt(int id)
```

No description documented.

## Source examples

```java
for (USER_RESULT_OPERATIONS c : USER_RESULT_OPERATIONS.values()) System.out.println(c);
```

## Provenance

Embedded pages: `USER_RESULT_OPERATIONS.html`, `USER_RESULT_OPERATIONS_1.html`
