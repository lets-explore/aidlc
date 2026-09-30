# RESULT_DISPLAY_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum RESULT_DISPLAY_TYPE extends java.lang.Enum< RESULT_DISPLAY_TYPE >`

No class-level description documented.

## Constants

- `DISPLAY_BY_DATE`
- `DISPLAY_BY_GRIDPOINT`
- `DISPLAY_BY_LABEL`
- `DISPLAY_BY_TRAN_LISTING`
- `DISPLAY_BY_TRAN_TICKER`
- `DISPLAY_BY_TRANSACTION`

## Constructors

None documented.

## Methods

### `values`

```java
public static RESULT_DISPLAY_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (RESULT_DISPLAY_TYPE c : RESULT_DISPLAY_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static RESULT_DISPLAY_TYPE valueOf(java.lang.String name)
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
public static RESULT_DISPLAY_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (RESULT_DISPLAY_TYPE c : RESULT_DISPLAY_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `RESULT_DISPLAY_TYPE.html`, `RESULT_DISPLAY_TYPE_1.html`
