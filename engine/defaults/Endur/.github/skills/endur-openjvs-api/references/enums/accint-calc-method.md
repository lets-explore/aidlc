# ACCINT_CALC_METHOD

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ACCINT_CALC_METHOD extends java.lang.Enum< ACCINT_CALC_METHOD >`

No class-level description documented.

## Constants

- `AICM_AVG_CMP_CURRENT_RESETS`
- `AICM_AVG_CMP_WITH_LAST_KNOWN`
- `AICM_AVG_CURRENT_RESETS`
- `AICM_DAY_COUNT_RATIO`
- `AICM_STANDARD`
- `AICM_ZERO_COUPON`

## Constructors

None documented.

## Methods

### `values`

```java
public static ACCINT_CALC_METHOD [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ACCINT_CALC_METHOD c : ACCINT_CALC_METHOD.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ACCINT_CALC_METHOD valueOf(java.lang.String name)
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
public static ACCINT_CALC_METHOD fromInt(int id)
```

No description documented.

## Source examples

```java
for (ACCINT_CALC_METHOD c : ACCINT_CALC_METHOD.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ACCINT_CALC_METHOD.html`
