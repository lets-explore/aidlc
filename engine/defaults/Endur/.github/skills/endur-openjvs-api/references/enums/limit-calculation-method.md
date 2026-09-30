# LIMIT_CALCULATION_METHOD

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum LIMIT_CALCULATION_METHOD extends java.lang.Enum< LIMIT_CALCULATION_METHOD >`

No class-level description documented.

## Constants

- `LIMIT_CALC_METHOD_USE_HOURLY_PRICES`
- `LIMIT_CALC_METHOD_USE_PROFILE_AVG_PRICE`

## Constructors

None documented.

## Methods

### `values`

```java
public static LIMIT_CALCULATION_METHOD [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (LIMIT_CALCULATION_METHOD c : LIMIT_CALCULATION_METHOD.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static LIMIT_CALCULATION_METHOD valueOf(java.lang.String name)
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
public static LIMIT_CALCULATION_METHOD fromInt(int id)
```

No description documented.

## Source examples

```java
for (LIMIT_CALCULATION_METHOD c : LIMIT_CALCULATION_METHOD.values()) System.out.println(c);
```

## Provenance

Embedded pages: `LIMIT_CALCULATION_METHOD.html`, `LIMIT_CALCULATION_METHOD_1.html`
