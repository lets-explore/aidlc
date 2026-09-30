# PIVOT_RETURN_STATUS

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum PIVOT_RETURN_STATUS extends java.lang.Enum< PIVOT_RETURN_STATUS >`

No class-level description documented.

## Constants

- `PIVOT_STATUS_BAD_COL_CONFIG`
- `PIVOT_STATUS_BAD_DATA_CONFIG`
- `PIVOT_STATUS_BAD_PIVOT_STATE`
- `PIVOT_STATUS_BAD_ROW_CONFIG`
- `PIVOT_STATUS_DRILL_INIT_FAILED`
- `PIVOT_STATUS_FATAL`
- `PIVOT_STATUS_ILLEGAL`
- `PIVOT_STATUS_NONE`
- `PIVOT_STATUS_NULL_OUTPUT`
- `PIVOT_STATUS_OK`
- `PIVOT_STATUS_OK_ATTRIB`
- `PIVOT_STATUS_OK_GROUP`
- `PIVOT_STATUS_OK_PIVOT`
- `PIVOT_STATUS_SOURCE_NOT_VALID`

## Constructors

None documented.

## Methods

### `values`

```java
public static PIVOT_RETURN_STATUS [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (PIVOT_RETURN_STATUS c : PIVOT_RETURN_STATUS.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static PIVOT_RETURN_STATUS valueOf(java.lang.String name)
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
public static PIVOT_RETURN_STATUS fromInt(int id)
```

No description documented.

## Source examples

```java
for (PIVOT_RETURN_STATUS c : PIVOT_RETURN_STATUS.values()) System.out.println(c);
```

## Provenance

Embedded pages: `PIVOT_RETURN_STATUS.html`, `PIVOT_RETURN_STATUS_1.html`
