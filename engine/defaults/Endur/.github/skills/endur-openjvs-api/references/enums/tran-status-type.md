# TRAN_STATUS_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum TRAN_STATUS_TYPE extends java.lang.Enum< TRAN_STATUS_TYPE >`

No class-level description documented.

## Constants

- `TRAN_STATUS_TYPE_AMENDED`
- `TRAN_STATUS_TYPE_INTERNAL_PROCESSING`
- `TRAN_STATUS_TYPE_NO_MORE_PROCESSING`
- `TRAN_STATUS_TYPE_POST_VALIDATION`
- `TRAN_STATUS_TYPE_PRE_VALIDATION`
- `TRAN_STATUS_TYPE_SPLIT_VALIDATION`
- `TRAN_STATUS_TYPE_VALIDATION`

## Constructors

None documented.

## Methods

### `values`

```java
public static TRAN_STATUS_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (TRAN_STATUS_TYPE c : TRAN_STATUS_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static TRAN_STATUS_TYPE valueOf(java.lang.String name)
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
public static TRAN_STATUS_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (TRAN_STATUS_TYPE c : TRAN_STATUS_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `TRAN_STATUS_TYPE.html`, `TRAN_STATUS_TYPE_1.html`
