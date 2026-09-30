# RESET_CALC_TYPE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum RESET_CALC_TYPE_ENUM extends java.lang.Enum< RESET_CALC_TYPE_ENUM >`

No class-level description documented.

## Constants

- `NUM_RESET_CALC_TYPE_ENUM`
- `RESETCALC_AVG`
- `RESETCALC_BEVR`
- `RESETCALC_CMP`
- `RESETCALC_COMD`
- `RESETCALC_ERROR`
- `RESETCALC_FUNC`
- `RESETCALC_LOCR`

## Constructors

None documented.

## Methods

### `values`

```java
public static RESET_CALC_TYPE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (RESET_CALC_TYPE_ENUM c : RESET_CALC_TYPE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static RESET_CALC_TYPE_ENUM valueOf(java.lang.String name)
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
public static RESET_CALC_TYPE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (RESET_CALC_TYPE_ENUM c : RESET_CALC_TYPE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `RESET_CALC_TYPE_ENUM.html`, `RESET_CALC_TYPE_ENUM_1.html`
