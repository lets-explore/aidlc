# FEE_VOLUME_CALC_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum FEE_VOLUME_CALC_TYPE extends java.lang.Enum< FEE_VOLUME_CALC_TYPE >`

No class-level description documented.

## Constants

- `FEE_VOLUME_CALC_TYPE_AVG`
- `FEE_VOLUME_CALC_TYPE_FLAT`
- `FEE_VOLUME_CALC_TYPE_FLAT_PER_COUPON`
- `FEE_VOLUME_CALC_TYPE_FLAT_PER_INIT_PRINCIPAL`
- `FEE_VOLUME_CALC_TYPE_FLAT_PER_INIT_PRINCIPAL_PER_CAL_DAY`
- `FEE_VOLUME_CALC_TYPE_FLAT_PER_INIT_PRINCIPAL_PER_GBD`
- `FEE_VOLUME_CALC_TYPE_FLAT_PER_PRINCIPAL`
- `FEE_VOLUME_CALC_TYPE_FLAT_PER_PROFILE_NOTIONAL`
- `FEE_VOLUME_CALC_TYPE_FLAT_PER_PROFILE_NOTIONAL_PER_CAL_DAY`
- `FEE_VOLUME_CALC_TYPE_FLAT_PER_PROFILE_NOTIONAL_PER_GBD`
- `FEE_VOLUME_CALC_TYPE_MAX`
- `FEE_VOLUME_CALC_TYPE_MIN`
- `FEE_VOLUME_CALC_TYPE_PER_UNIT`
- `FEE_VOLUME_CALC_TYPE_PERCENT_PER_COUPON`
- `FEE_VOLUME_CALC_TYPE_PERCENT_PER_INIT_PRINCIPAL`
- `FEE_VOLUME_CALC_TYPE_PERCENT_PER_INIT_PRINCIPAL_PER_CAL_DAY`
- `FEE_VOLUME_CALC_TYPE_PERCENT_PER_INIT_PRINCIPAL_PER_GBD`
- `FEE_VOLUME_CALC_TYPE_PERCENT_PER_PRINCIPAL`
- `FEE_VOLUME_CALC_TYPE_PERCENT_PER_PROFILE_NOTIONAL`
- `FEE_VOLUME_CALC_TYPE_PERCENT_PER_PROFILE_NOTIONAL_PER_CAL_DAY`
- `FEE_VOLUME_CALC_TYPE_PERCENT_PER_PROFILE_NOTIONAL_PER_GBD`
- `FEE_VOLUME_CALC_TYPE_VOLUMETRIC`

## Constructors

None documented.

## Methods

### `values`

```java
public static FEE_VOLUME_CALC_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (FEE_VOLUME_CALC_TYPE c : FEE_VOLUME_CALC_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static FEE_VOLUME_CALC_TYPE valueOf(java.lang.String name)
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
public static FEE_VOLUME_CALC_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (FEE_VOLUME_CALC_TYPE c : FEE_VOLUME_CALC_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `FEE_VOLUME_CALC_TYPE.html`, `FEE_VOLUME_CALC_TYPE_1.html`
