# NOVATION_FEE_CALC_METHOD_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum NOVATION_FEE_CALC_METHOD_ENUM extends java.lang.Enum< NOVATION_FEE_CALC_METHOD_ENUM >`

No class-level description documented.

## Constants

- `NOVATION_FEE_CALC_METHOD_ACCRUED`
- `NOVATION_FEE_CALC_METHOD_CLEAN_PV`
- `NOVATION_FEE_CALC_METHOD_NONE`
- `NUM_SYSTEM_DEFINED_NOVATION_FEE_CALC_METHODS`

## Constructors

None documented.

## Methods

### `values`

```java
public static NOVATION_FEE_CALC_METHOD_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (NOVATION_FEE_CALC_METHOD_ENUM c : NOVATION_FEE_CALC_METHOD_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static NOVATION_FEE_CALC_METHOD_ENUM valueOf(java.lang.String name)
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
public static NOVATION_FEE_CALC_METHOD_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (NOVATION_FEE_CALC_METHOD_ENUM c : NOVATION_FEE_CALC_METHOD_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `NOVATION_FEE_CALC_METHOD_ENUM.html`, `NOVATION_FEE_CALC_METHOD_ENUM_1.html`
