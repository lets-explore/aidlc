# YIELD_BASIS_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum YIELD_BASIS_ENUM extends java.lang.Enum< YIELD_BASIS_ENUM >`

No class-level description documented.

## Constants

- `NUM_YB`
- `YB_30_360`
- `YB_30_360_EURO`
- `YB_30_360_EURO_PLUS`
- `YB_30_360_EURO_UNADJUSTED`
- `YB_30_360_FIXED`
- `YB_30_365`
- `YB_30_ACT`
- `YB_365_360`
- `YB_365_360_UNADJUSTED`
- `YB_365_365`
- `YB_365_365_UNADJUSTED`
- `YB_366_UST`
- `YB_ACT_360`
- `YB_ACT_360_UNADJUSTED`
- `YB_ACT_365_FIXED`
- `YB_ACT_365_L`
- `YB_ACT_365_UNADJUSTED`
- `YB_ACT_366`
- `YB_ACT_366_UNADJUSTED`
- `YB_ACT_ACT_BOND`
- `YB_ACT_ACT_BOND_UNADJUSTED`
- `YB_ACT_ACT_ISDA`
- `YB_ACT_ACT_ISDA_UNADJUSTED`
- `YB_ACT_ACT_MONETARY`
- `YB_ACT_ACT_MONETARY_UNADJUSTED`
- `YB_AZR_30_360`
- `YB_AZR_ACT_360`
- `YB_AZR_ACT_365`
- `YB_AZR_ACT_ACT_ISDA`
- `YB_AZR_ACT_ACT_MONETARY`
- `YB_AZR_BD_252`
- `YB_AZR_BD_252_UNIFORM`
- `YB_AZR_MON_YR`
- `YB_BD_252_FIXED`
- `YB_CDN_UP`
- `YB_DISC_360`
- `YB_DISC_360_EURO`
- `YB_DISC_365`
- `YB_DISC_365_EURO`
- `YB_DISC_BD_252`
- `YB_FEE_CDAY`
- `YB_FEE_GBD`
- `YB_FEE_WEEK`
- `YB_NONE`

## Constructors

None documented.

## Methods

### `values`

```java
public static YIELD_BASIS_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (YIELD_BASIS_ENUM c : YIELD_BASIS_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static YIELD_BASIS_ENUM valueOf(java.lang.String name)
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
public static YIELD_BASIS_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (YIELD_BASIS_ENUM c : YIELD_BASIS_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `YIELD_BASIS_ENUM.html`, `YIELD_BASIS_ENUM_1.html`
